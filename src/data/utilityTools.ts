import { ToolMeta } from '../types/tool';

export const utilityTools: ToolMeta[] = [
  {
    id: 'qr-code-generator',
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    shortTitle: 'QR Code Generator',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Create crisp QR codes for URLs, UPI payments, Wi-Fi, text, email, and phone numbers.',
    seoTitle: 'Free QR Code Generator Online – PNG & SVG Downloads | Convertly Tool',
    seoDescription:
      'Generate custom QR codes online free for links, Wi-Fi networks, UPI payments, text, email, and phone. Customize colors and download high-res PNG or SVG.',
    h1: 'Free QR Code Generator',
    keywords: ['free QR code generator', 'create QR code PNG SVG', 'UPI Wi-Fi QR generator'],
    popular: true,
    iconName: 'QrCode',
    accentColor: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50',
    supportedFormats: ['PNG', 'SVG'],
    features: [
      'Dedicated modes for Website URL, Plain Text, Wi-Fi Login, UPI Payment, Email, and Phone',
      'Custom foreground & background colors, size, margin, and error-correction levels (L/M/Q/H)',
      'Instant live preview with crisp PNG and scalable vector SVG downloads',
      'Generates static QR codes with zero expiration or tracking redirects',
    ],
    howToSteps: [
      'Select the QR type (Website URL, Text, Wi-Fi, UPI, Email, or Phone).',
      'Enter your details—the QR preview updates instantaneously.',
      'Optionally customize colors, pixel size, or error correction level.',
      'Download as a high-resolution PNG for digital sharing or SVG for crisp print.',
    ],
    explanatoryIntro: [
      'Many online QR generators sneak in tracking shortlinks that expire after a trial period. Convertly Tool builds direct, permanent static QR codes straight from your input data—meaning they never expire and never redirect users through third-party trackers.',
      'Along with standard URL, Wi-Fi, email, and phone QR codes, we include a built-in UPI Payment mode tailored for Indian merchants, freelancers, and peer-to-peer transfers.',
    ],
    privacyNote:
      'QR codes are generated locally in your browser using the open-source qrcode library. Wi-Fi passwords and UPI IDs never leave your device.',
    faqs: [
      {
        question: 'Do QR codes created here ever expire?',
        answer:
          'No. Because your data is encoded directly into the QR pattern without a redirect server, the code works forever.',
      },
      {
        question: 'Should I download PNG or SVG for printing posters and menus?',
        answer:
          'Download SVG for print materials like flyers, menus, or standees because vector graphics stay razor-sharp at any scale.',
      },
    ],
    relatedSlugs: ['password-generator', 'word-counter', 'case-converter', 'resize-image'],
  },
  {
    id: 'password-generator',
    slug: 'password-generator',
    name: 'Password Generator',
    shortTitle: 'Password Generator',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Generate cryptographically strong, random passwords locally using Web Crypto API.',
    seoTitle: 'Strong Password Generator Online – Cryptographic & Private | Convertly Tool',
    seoDescription:
      'Generate secure, random passwords online free using your browser Web Crypto API. Customize length, symbols, numbers, and avoid ambiguous characters.',
    h1: 'Strong Random Password Generator',
    keywords: ['password generator', 'strong random password', 'Web Crypto password tool'],
    popular: true,
    iconName: 'KeyRound',
    accentColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50',
    supportedFormats: ['Plain Text', 'One-click Copy'],
    features: [
      'Uses browser-native window.crypto.getRandomValues() for true cryptographic randomness',
      'Configurable length from 6 to 128 characters',
      'Toggle uppercase, lowercase, digits, symbols, and exclude look-alike characters (0, O, 1, l, I)',
      'Real-time entropy estimation in bits and batch generation (1 to 10 passwords)',
    ],
    howToSteps: [
      'Set your desired password length using the slider (16+ characters recommended).',
      'Choose which character sets to include (uppercase, lowercase, numbers, symbols).',
      'Click "Generate" to create fresh random passwords immediately.',
      'Click "Copy" next to any generated password to place it on your clipboard.',
    ],
    explanatoryIntro: [
      'Reusing passwords across email, banking, and social accounts is one of the biggest security risks online. Strong, unique passwords defeat credential stuffing and brute-force attacks.',
      'Instead of predictable Math.random(), Convertly Tool uses the browser Web Crypto API (crypto.getRandomValues) with unbiased rejection sampling so every character has an equal probability.',
    ],
    privacyNote:
      'Passwords are generated exclusively inside your browser memory and are never logged, stored, or sent over the network.',
    faqs: [
      {
        question: 'How long should a strong password be?',
        answer:
          'At least 14 to 16 characters with mixed uppercase, lowercase, numbers, and symbols gives strong protection for important accounts.',
      },
      {
        question: 'Are generated passwords saved anywhere?',
        answer:
          'No. Once you refresh or close the tab, generated passwords disappear completely.',
      },
    ],
    relatedSlugs: ['qr-code-generator', 'character-counter', 'text-reverser', 'word-counter'],
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Word Counter',
    shortTitle: 'Word Counter',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Count words, characters, sentences, paragraphs, reading time, and top keywords live.',
    seoTitle: 'Online Word Counter Free – Words, Characters & Reading Time | Convertly Tool',
    seoDescription:
      'Count words, characters, sentences, paragraphs, reading time, and top keyword frequency in real time with Convertly Tool’s free online word counter.',
    h1: 'Online Word Counter',
    keywords: ['online word counter', 'word count tool', 'essay word counter free'],
    popular: true,
    iconName: 'FileText',
    accentColor: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50',
    supportedFormats: ['Plain Text'],
    features: [
      'Instant live count of words, characters (with & without spaces), sentences, paragraphs, and lines',
      'Estimated silent reading time and speaking time',
      'Top keyword frequency table to spot overused words in essays or SEO articles',
      'Optional target word-count progress indicator',
    ],
    howToSteps: [
      'Type or paste your essay, blog post, or assignment into the editor.',
      'Watch word, character, sentence, and reading-time metrics update automatically.',
      'Check the top keywords section to review word repetition.',
      'Use Copy or Clear buttons whenever you are ready for the next draft.',
    ],
    explanatoryIntro: [
      'Students writing university essays, journalists hitting editorial limits, and content marketers optimizing blog posts all need fast, accurate word and reading-time statistics without opening heavy word processors.',
      'Convertly Tool analyzes your text instantaneously as you type and highlights frequent words so you can refine clarity and avoid accidental repetition.',
    ],
    privacyNote:
      'Your drafts remain completely private inside your browser tab and are never saved on a server.',
    faqs: [
      {
        question: 'How is reading time calculated?',
        answer:
          'Reading time is estimated using an average adult reading speed of 200 words per minute, and speaking time at 130 words per minute.',
      },
      {
        question: 'Does the word counter support Unicode and Indian languages?',
        answer:
          'Yes, whitespace-delimited word counting works cleanly with English as well as Hindi, Tamil, Bengali, and other Unicode scripts.',
      },
    ],
    relatedSlugs: ['character-counter', 'case-converter', 'text-reverser', 'percentage-calculator'],
  },
  {
    id: 'character-counter',
    slug: 'character-counter',
    name: 'Character Counter',
    shortTitle: 'Character Counter',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Measure exact characters, spaces, UTF-8 bytes, and social/SEO character limits.',
    seoTitle: 'Character Counter Online Free – Check Length & Social Limits | Convertly Tool',
    seoDescription:
      'Count characters with and without spaces, UTF-8 bytes, words, and check limits for Meta Titles, Meta Descriptions, X/Twitter, Instagram, and SMS.',
    h1: 'Online Character Counter',
    keywords: ['character counter online', 'letter count with spaces', 'meta description length checker'],
    iconName: 'Hash',
    accentColor: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50',
    supportedFormats: ['Plain Text'],
    features: [
      'Counts total characters, characters excluding spaces, letters, digits, words, and UTF-8 bytes',
      'Live progress bars for Google SEO Title (60), Meta Description (160), X/Twitter (280), Instagram Bio (150), SMS (160), and LinkedIn (3000)',
      'Instant warning state when a platform limit is exceeded',
      'Zero lag even on long documents',
    ],
    howToSteps: [
      'Paste or type your headline, caption, SMS, or meta description.',
      'Inspect total characters, non-space characters, and UTF-8 byte count.',
      'Use the built-in platform limit bars to verify whether your copy fits without truncation.',
    ],
    explanatoryIntro: [
      'Writing a Google meta description that gets cut off at 160 characters, an SMS campaign that splits into two billable messages, or a social bio that refuses to save is frustrating.',
      'Our Character Counter pairs exact character and byte counts with real-time platform limit meters so you hit every limit cleanly on the first try.',
    ],
    privacyNote:
      'Text analysis runs locally in JavaScript with zero server transmission.',
    faqs: [
      {
        question: 'Why does UTF-8 byte count differ from character count?',
        answer:
          'Standard English letters take 1 byte in UTF-8, while emojis and non-Latin characters can take 2 to 4 bytes—important for database fields and API limits.',
      },
      {
        question: 'Do spaces count toward social media character limits?',
        answer:
          'Yes, spaces and punctuation count as characters on X/Twitter, Instagram, LinkedIn, and Google search snippets.',
      },
    ],
    relatedSlugs: ['word-counter', 'case-converter', 'text-reverser', 'qr-code-generator'],
  },
  {
    id: 'case-converter',
    slug: 'case-converter',
    name: 'Case Converter',
    shortTitle: 'Case Converter',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Transform text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, and more.',
    seoTitle: 'Text Case Converter Online Free – Upper, Lower, Title & Code Cases | Convertly Tool',
    seoDescription:
      'Convert text case online free. Switch between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case in one click.',
    h1: 'Text Case Converter',
    keywords: ['case converter online', 'uppercase to lowercase', 'title case converter'],
    iconName: 'CaseSensitive',
    accentColor: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50',
    supportedFormats: ['Plain Text', '.txt Download'],
    features: [
      '10 instant transformations: UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Words, camelCase, PascalCase, snake_case, kebab-case, and Alternating/Inverse Case',
      'Clean extra whitespace & line-break normalizer button',
      'One-click copy to clipboard and download as .txt',
    ],
    howToSteps: [
      'Paste or type your text into the input editor.',
      'Click any case transformation button such as "Title Case" or "snake_case".',
      'Copy the transformed output or download it as a .txt file.',
    ],
    explanatoryIntro: [
      'Accidental Caps Lock, messy pasted headings, and converting variable names or URL slugs between formats happen every day.',
      'Convertly Tool’s Case Converter handles both editorial writing styles (Sentence case and smart Title Case) and developer naming conventions (camelCase, snake_case, kebab-case) instantly.',
    ],
    privacyNote:
      'All text transformations execute strictly inside your browser.',
    faqs: [
      {
        question: 'What is the difference between Sentence case and Title Case?',
        answer:
          'Sentence case capitalizes only the first letter of each sentence, whereas Title Case capitalizes major words in headings while keeping short articles and conjunctions lowercase.',
      },
      {
        question: 'Can developers use this for URL slugs and variable names?',
        answer:
          'Yes—kebab-case creates clean hyphenated URL slugs, while camelCase, PascalCase, and snake_case format code identifiers quickly.',
      },
    ],
    relatedSlugs: ['word-counter', 'character-counter', 'text-reverser', 'password-generator'],
  },
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortTitle: 'Percentage Calculator',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Compute percentages, percentage change, discounts, markups, and tax/GST amounts.',
    seoTitle: 'Percentage Calculator Online Free – % Change, Discounts & Tax | Convertly Tool',
    seoDescription:
      'Free online percentage calculator with step-by-step formulas. Calculate X% of Y, percentage increase or decrease, discounts, and GST/VAT tax additions.',
    h1: 'Free Online Percentage Calculator',
    keywords: ['percentage calculator', 'percent increase decrease calculator', 'discount GST calculator'],
    popular: true,
    iconName: 'Percent',
    accentColor: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50',
    supportedFormats: ['Interactive Numbers'],
    features: [
      'Mode 1: What is X% of Y? (great for exam marks, tips, and tax amounts)',
      'Mode 2: X is what percentage of Y? (score and ratio breakdown)',
      'Mode 3: Percentage Increase or Decrease from X to Y (returns, inflation, price changes)',
      'Mode 4: Add or Subtract X% from a price (discounts and GST/VAT calculations)',
    ],
    howToSteps: [
      'Pick the calculation card you need or fill in multiple calculators on the same page.',
      'Enter your numbers—results and clear calculation steps appear immediately.',
      'Copy any computed number with one click.',
    ],
    explanatoryIntro: [
      'Percentages show up everywhere: calculating student exam scores, checking store discounts, comparing salary hikes, or adding 18% GST or local sales tax to an invoice.',
      'Rather than forcing you to remember which formula goes where, Convertly Tool displays four practical calculators side by side with clear mathematical breakdowns.',
    ],
    privacyNote:
      'Calculations happen instantly in your browser; no financial numbers are stored or sent anywhere.',
    faqs: [
      {
        question: 'How do I calculate percentage increase or decrease?',
        answer:
          'Subtract the old value from the new value, divide by the old value, and multiply by 100. Our third calculator performs this automatically and tells you whether it is an increase or decrease.',
      },
      {
        question: 'Can I calculate GST or shopping discounts?',
        answer:
          'Yes! Use the fourth calculator ("Add or Subtract %") to add tax rates like 5%, 12%, or 18% GST or subtract discount percentages.',
      },
    ],
    relatedSlugs: ['age-calculator', 'word-counter', 'character-counter', 'case-converter'],
  },
  {
    id: 'age-calculator',
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortTitle: 'Age Calculator',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Find exact age in years, months, days, total weeks, and next birthday countdown.',
    seoTitle: 'Age Calculator Online Free – Exact Age in Years, Months & Days | Convertly Tool',
    seoDescription:
      'Calculate your exact age from date of birth in years, months, days, weeks, and hours, plus see your next birthday countdown and day of birth.',
    h1: 'Exact Age Calculator',
    keywords: ['age calculator', 'date of birth age calculator', 'exact age in days'],
    iconName: 'CalendarDays',
    accentColor: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50',
    supportedFormats: ['Calendar Date Input'],
    features: [
      'Exact breakdown in years, months, and days accounting for leap years and varying month lengths',
      'Optional "Calculate age as of" date for exam eligibility and job application cutoffs',
      'Summary totals in months, weeks, days, hours, and minutes',
      'Shows the weekday you were born and days remaining until your next birthday',
    ],
    howToSteps: [
      'Select your Date of Birth.',
      'Leave the target date on Today, or set a custom reference date (such as an exam cutoff date).',
      'View your exact age, lifetime totals, birth weekday, and next birthday countdown.',
    ],
    explanatoryIntro: [
      'Competitive exams, passport applications, school admissions, and official forms often require your exact age in years, months, and days as of a specific cutoff date.',
      'Our Age Calculator handles leap years and 28/30/31-day calendar differences accurately so you never miscount eligibility dates.',
    ],
    privacyNote:
      'Dates are calculated directly in your browser and are never saved or transmitted.',
    faqs: [
      {
        question: 'Can I check my age on a future or past cutoff date?',
        answer:
          'Yes! Simply change the "Age at the Date of" field to any cutoff date to verify exam or job eligibility.',
      },
      {
        question: 'Does it account for leap years?',
        answer:
          'Yes, calendar arithmetic accounts accurately for February 29 in leap years as well as 30- and 31-day months.',
      },
    ],
    relatedSlugs: ['percentage-calculator', 'word-counter', 'qr-code-generator', 'password-generator'],
  },
  {
    id: 'text-reverser',
    slug: 'text-reverser',
    name: 'Text Reverser',
    shortTitle: 'Text Reverser',
    category: 'utilities',
    categoryLabel: 'Other Utilities',
    description: 'Reverse text character-by-character, reverse word order, flip each word, or reverse lines.',
    seoTitle: 'Text Reverser Online Free – Reverse Letters, Words & Lines | Convertly Tool',
    seoDescription:
      'Reverse text online free. Flip characters backwards, reverse word order, reverse letters inside each word, or reverse list lines safely with Unicode support.',
    h1: 'Online Text Reverser',
    keywords: ['text reverser online', 'reverse words', 'backwards text generator'],
    iconName: 'Undo2',
    accentColor: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-950/50',
    supportedFormats: ['Plain Text', 'Unicode / Emoji Safe'],
    features: [
      'Reverse entire text character-by-character (Unicode & emoji safe)',
      'Reverse word order while keeping individual words readable',
      'Reverse characters inside each word while keeping sentence word order',
      'Reverse line order for sorting lists bottom-to-top',
    ],
    howToSteps: [
      'Enter or paste your text or multi-line list into the input box.',
      'Choose a reversal mode: Full Text, Word Order, Per-Word Letters, or Lines.',
      'Copy the reversed result or download it as a .txt file.',
    ],
    explanatoryIntro: [
      'From testing palindromes and reversing chronological lists to playful social posts or quick string checks during coding, reversing text manually is tedious and error-prone with emojis or accented letters.',
      'Convertly Tool uses Unicode-aware character iteration (Intl.Segmenter / code-point spreading) so emojis and multi-byte symbols stay intact rather than turning into broken boxes.',
    ],
    privacyNote:
      'Text reversal happens instantly in your browser memory.',
    faqs: [
      {
        question: 'Will reversing text break emojis or special characters?',
        answer:
          'No. We split graphemes cleanly so emojis and accented Unicode letters reverse intact.',
      },
      {
        question: 'How do I flip a list upside down without reversing the words?',
        answer:
          'Select the "Reverse Lines" mode to flip line order from bottom to top while keeping each line readable.',
      },
    ],
    relatedSlugs: ['case-converter', 'word-counter', 'character-counter', 'password-generator'],
  },
];
