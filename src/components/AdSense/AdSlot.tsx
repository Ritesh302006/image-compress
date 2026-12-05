import { useEffect, useRef } from 'react';
import { siteConfig } from '../../config/site';

interface AdSlotProps {
  /** AdSense ad unit slot ID provided after AdSense approval */
  slotId?: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

/**
 * Reusable Google AdSense placement component.
 * Remains completely inactive (renders nothing) until VITE_ADSENSE_ENABLED=true
 * and a genuine publisher ID (VITE_ADSENSE_CLIENT_ID) + slotId are configured.
 *
 * Placement rule: Never place AdSlot adjacent to upload, processing, or download buttons,
 * and never render on loading screens.
 */
export function AdSlot({ slotId, format = 'auto', className = '' }: AdSlotProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!siteConfig.adsenseEnabled || !siteConfig.adsenseClientId || !slotId || pushedRef.current) {
      return;
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // AdSense script not ready or blocked
    }
  }, [slotId]);

  if (!siteConfig.adsenseEnabled || !siteConfig.adsenseClientId || !slotId) {
    return null;
  }

  return (
    <aside aria-label="Advertisement" className={`my-8 flex justify-center ${className}`}>
      <div className="w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200/70 bg-white/60 p-2 text-center dark:border-slate-800 dark:bg-slate-900/40">
        <span className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-slate-400">
          Advertisement
        </span>
        <ins
          className="adsbygoogle block"
          style={{ display: 'block' }}
          data-ad-client={siteConfig.adsenseClientId}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
