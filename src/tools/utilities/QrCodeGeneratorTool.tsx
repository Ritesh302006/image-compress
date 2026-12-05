import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';
import { downloadBlob } from '../../utils/fileHelpers';

type QrMode = 'url' | 'text' | 'wifi' | 'upi' | 'email' | 'phone';

export function QrCodeGeneratorTool() {
  const [mode, setMode] = useState<QrMode>('url');
  const [urlVal, setUrlVal] = useState('https://convertlytool.com');
  const [textVal, setTextVal] = useState('Hello from Convertly Tool!');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiEnc, setWifiEnc] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [upiId, setUpiId] = useState('');
  const [upiName, setUpiName] = useState('');
  const [upiAmount, setUpiAmount] = useState('');
  const [emailTo, setEmailTo] = useState('');
  const [emailSubj, setEmailSubj] = useState('');
  const [phoneVal, setPhoneVal] = useState('');

  const [size, setSize] = useState(320);
  const [fgColor, setFgColor] = useState('#0f172a');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [ecLevel, setEcLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const payload = useMemo(() => {
    switch (mode) {
      case 'url':
        return urlVal.trim();
      case 'text':
        return textVal;
      case 'wifi':
        if (!wifiSsid.trim()) return '';
        return `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiEnc === 'nopass' ? '' : wifiPass};;`;
      case 'upi': {
        if (!upiId.trim()) return '';
        const params = new URLSearchParams({ pa: upiId.trim() });
        if (upiName.trim()) params.set('pn', upiName.trim());
        if (upiAmount.trim()) params.set('am', upiAmount.trim());
        params.set('cu', 'INR');
        return `upi://pay?${params.toString()}`;
      }
      case 'email':
        if (!emailTo.trim()) return '';
        return `mailto:${emailTo.trim()}${emailSubj.trim() ? `?subject=${encodeURIComponent(emailSubj.trim())}` : ''}`;
      case 'phone':
        if (!phoneVal.trim()) return '';
        return `tel:${phoneVal.trim()}`;
    }
  }, [mode, urlVal, textVal, wifiSsid, wifiPass, wifiEnc, upiId, upiName, upiAmount, emailTo, emailSubj, phoneVal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!payload) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      setError(null);
      return;
    }

    QRCode.toCanvas(canvas, payload, {
      width: Math.min(size, 360),
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: { dark: fgColor, light: bgColor },
    })
      .then(() => setError(null))
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to encode QR data.'));
  }, [payload, size, fgColor, bgColor, ecLevel]);

  const downloadPng = async () => {
    if (!payload) return;
    const dataUrl = await QRCode.toDataURL(payload, {
      width: size,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: { dark: fgColor, light: bgColor },
    });
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    downloadBlob(blob, `convertly-qr-${mode}.png`);
  };

  const downloadSvg = async () => {
    if (!payload) return;
    const svgString = await QRCode.toString(payload, {
      type: 'svg',
      width: size,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: { dark: fgColor, light: bgColor },
    });
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, `convertly-qr-${mode}.svg`);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-7">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['url', 'Website URL'],
              ['text', 'Plain Text'],
              ['wifi', 'Wi-Fi'],
              ['upi', 'UPI Payment'],
              ['email', 'Email'],
              ['phone', 'Phone'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                mode === id
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'url' && (
          <div>
            <label htmlFor="qr-url" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Website URL
            </label>
            <input
              id="qr-url"
              type="url"
              value={urlVal}
              onChange={(e) => setUrlVal(e.target.value)}
              placeholder="https://example.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        )}

        {mode === 'text' && (
          <div>
            <label htmlFor="qr-text" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Text Content
            </label>
            <textarea
              id="qr-text"
              rows={4}
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              placeholder="Enter any message or note…"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        )}

        {mode === 'wifi' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="qr-ssid" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Network Name (SSID)
              </label>
              <input
                id="qr-ssid"
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                placeholder="MyHomeWiFi"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label htmlFor="qr-enc" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Security
              </label>
              <select
                id="qr-enc"
                value={wifiEnc}
                onChange={(e) => setWifiEnc(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Open (No Password)</option>
              </select>
            </div>
            <div>
              <label htmlFor="qr-wpass" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Password
              </label>
              <input
                id="qr-wpass"
                type="text"
                disabled={wifiEnc === 'nopass'}
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                placeholder="Wi-Fi password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>
        )}

        {mode === 'upi' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="qr-upi-id" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                UPI ID (VPA)
              </label>
              <input
                id="qr-upi-id"
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@upi"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label htmlFor="qr-upi-name" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Payee Name (Optional)
              </label>
              <input
                id="qr-upi-name"
                type="text"
                value={upiName}
                onChange={(e) => setUpiName(e.target.value)}
                placeholder="Store or Personal Name"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label htmlFor="qr-upi-amt" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Amount in INR (Optional)
              </label>
              <input
                id="qr-upi-amt"
                type="number"
                min="0"
                step="0.01"
                value={upiAmount}
                onChange={(e) => setUpiAmount(e.target.value)}
                placeholder="e.g. 500"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>
        )}

        {mode === 'email' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qr-email" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Email Address
              </label>
              <input
                id="qr-email"
                type="email"
                value={emailTo}
                onChange={(e) => setEmailTo(e.target.value)}
                placeholder="hello@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div>
              <label htmlFor="qr-esubj" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Subject (Optional)
              </label>
              <input
                id="qr-esubj"
                type="text"
                value={emailSubj}
                onChange={(e) => setEmailSubj(e.target.value)}
                placeholder="Inquiry"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>
        )}

        {mode === 'phone' && (
          <div>
            <label htmlFor="qr-phone" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Phone Number (with country code)
            </label>
            <input
              id="qr-phone"
              type="tel"
              value={phoneVal}
              onChange={(e) => setPhoneVal(e.target.value)}
              placeholder="+91 98765 43210"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        )}

        <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div>
            <label htmlFor="qr-size" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Export Size
            </label>
            <select
              id="qr-size"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <option value={256}>256 × 256</option>
              <option value={512}>512 × 512</option>
              <option value={1024}>1024 × 1024</option>
            </select>
          </div>
          <div>
            <label htmlFor="qr-ec" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Error Level
            </label>
            <select
              id="qr-ec"
              value={ecLevel}
              onChange={(e) => setEcLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="L">L (7%)</option>
              <option value="M">M (15%)</option>
              <option value="Q">Q (25%)</option>
              <option value="H">H (30%)</option>
            </select>
          </div>
          <div>
            <label htmlFor="qr-fg" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Foreground
            </label>
            <input
              id="qr-fg"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="mt-1.5 h-9 w-full cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div>
            <label htmlFor="qr-bg" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Background
            </label>
            <input
              id="qr-bg"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="mt-1.5 h-9 w-full cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/50">
        {error ? (
          <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
        ) : payload ? (
          <>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700">
              <canvas ref={canvasRef} className="block h-auto max-w-full" />
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={downloadPng}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
              >
                <Download className="h-4 w-4" />
                <span>Download PNG</span>
              </button>
              <button
                type="button"
                onClick={downloadSvg}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <Download className="h-4 w-4" />
                <span>Download SVG</span>
              </button>
            </div>
          </>
        ) : (
          <p className="text-center text-sm text-slate-500">
            Enter your details on the left to generate a live QR code preview.
          </p>
        )}
      </div>
    </div>
  );
}
