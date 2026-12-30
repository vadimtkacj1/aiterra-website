export type ToolIconName =
  | 'accessibility'
  | 'calculator'
  | 'calendar'
  | 'calendarRange'
  | 'clock'
  | 'file'
  | 'hourglass'
  | 'image'
  | 'landmark'
  | 'lock'
  | 'mail'
  | 'message'
  | 'percent'
  | 'qr'
  | 'receipt'
  | 'scroll'
  | 'search'
  | 'shield'
  | 'signature'
  | 'type'
  | 'wrench'

export type ToolCategory = 'marketing' | 'ai' | 'money' | 'work' | 'dates'

export type ToolEntry = {
  path: string
  title: string
  description: string
  category: ToolCategory
  icon: ToolIconName
  reviewed?: string
}

export const TOOLS_HUB_PATH = '/tools'

export const TOOLS_REVIEWED = '2026-10-22'

export type ToolCategoryInfo = {
  id: ToolCategory
  label: string
  title: string
  description: string
  heading: string
  intro: string[]
  metaDescription?: string
  service: { label: string; text: string; href: string }
}

export const toolCategories: ToolCategoryInfo[] = [
  {
    id: 'marketing',
    label: 'שיווק ועיצוב',
    title: 'שיווק ועיצוב',
    description: 'קישורים לוואטסאפ, חתימות, תמונות ופונטים לעסק ולאתר.',
    heading: 'כלים חינמיים לשיווק ועיצוב לעסק',
    intro: [
      'כאן נמצאים הכלים שעסק קטן צריך כדי להופיע נכון מול לקוחות: קישור ישיר לוואטסאפ, קישור לביקורת בגוגל, חתימת מייל, הקטנת תמונות ומידות לרשתות החברתיות.',
      'כל כלי עובד בדפדפן, בלי הרשמה, והתוצאה מוכנה להורדה או להעתקה.',
    ],
    metaDescription:
      'הכלים שעסק קטן צריך כדי להופיע נכון מול לקוחות: קישור ישיר לוואטסאפ, קישור לביקורת בגוגל, חתימת מייל, הקטנת תמונות ומידות לרשתות החברתיות.',
    service: {
      label: 'שיווק ופרסום ממומן',
      text: 'קמפיינים בגוגל ובמטא, קריאייטיב ודפי נחיתה שנמדדים בעלות לליד.',
      href: '/services/marketing',
    },
  },
  {
    id: 'ai',
    label: 'בינה מלאכותית',
    title: 'בינה מלאכותית',
    description: 'פרומפטים, מחירי ChatGPT, טוקנים, נראות בבינה מלאכותית ובוטים בוואטסאפ.',
    heading: 'כלי בינה מלאכותית בעברית',
    intro: [
      'כלים שעוזרים להבין ולהשתמש בבינה מלאכותית בעסק: מחולל פרומפטים בעברית, מחשבון טוקנים ועלויות API, השוואת מחירי מנויים, מילון מונחים, ובדיקה אם האתר שלכם מוכן לחיפוש של ChatGPT ו-Google AI.',
      'המטרה היא להחליט על סמך מספרים: כמה יעלה בוט בוואטסאפ, איזה מנוי מתאים, ומה צריך לשנות באתר כדי שמנועי ה-AI יצטטו אותו.',
    ],
    metaDescription:
      'כלים להבנת הבינה המלאכותית ולשימוש בה בעסק: מחולל פרומפטים בעברית, מחשבון טוקנים ועלויות API, השוואת מחירי מנויים, מילון מונחים ובדיקת מוכנות האתר לחיפוש AI.',
    service: {
      label: 'סוכני AI לעסקים',
      text: 'סוכן AI שמכיר את העסק, עונה ללקוחות בוואטסאפ ומעביר לידים ל-CRM.',
      href: '/services/ai-agents',
    },
  },
  {
    id: 'money',
    label: 'כספים וחישובים',
    title: 'כספים וחישובים',
    description: 'מע״מ, אחוזים והצעות מחיר: החישובים שעסק עושה כל יום.',
    heading: 'מחשבונים פיננסיים לעסקים ולעצמאים',
    intro: [
      'מחשבוני הכסף שעסק וחשבון משק בית משתמשים בהם כל שבוע: מע״מ, אחוזים, הלוואות, מס הכנסה לעצמאים, נקודות זיכוי, הצמדה למדד, מס רכישה, עמלות סליקה ותמחור מוצרים.',
      'כל מחשבון מציג את הנוסחה ואת מקור הנתונים, כמו שיעור המע״מ או מדרגות המס, ומתעדכן כשהם משתנים. התוצאות מחושבות בדפדפן ולא נשמרות.',
    ],
    service: {
      label: 'אוטומציה לעסקים',
      text: 'הצעות מחיר, חשבוניות ותזכורות תשלום שיוצאים לבד מה-CRM.',
      href: '/services/automation',
    },
  },
  {
    id: 'work',
    label: 'עובדים ושכר',
    title: 'עובדים ושכר',
    description: 'שכר מינימום, ימי חופשה ומחלה, דמי הבראה, הודעה מוקדמת, משמרות ונוכחות.',
    heading: 'מחשבוני שכר וזכויות עובדים',
    intro: [
      'כלים לחישוב זכויות עובדים בישראל לפי החוק: שכר מינימום, שכר נטו, שעות נוספות, ימי חופשה ומחלה, דמי הבראה, פיצויי פיטורים, הודעה מוקדמת וחופשת לידה.',
      'הכלים מיועדים גם לעובדים שרוצים לבדוק את התלוש וגם למעסיקים שרוצים לחשב נכון. כל חישוב מפנה לחוק או לצו ההרחבה שעליו הוא מבוסס.',
    ],
    service: {
      label: 'אוטומציה לעסקים',
      text: 'נוכחות, משמרות ומסמכי עובדים שמתעדכנים לבד מתוך ה-CRM.',
      href: '/services/automation',
    },
  },
  {
    id: 'dates',
    label: 'תאריכים וזמנים',
    title: 'תאריכים וזמנים',
    description: 'תאריך עברי, ימי עבודה ושעות: חישובי זמן בלוח העברי והלועזי.',
    heading: 'מחשבוני תאריכים וזמנים',
    intro: [
      'המרת תאריך עברי ולועזי, ימים בין תאריכים, ימי עבודה בלי חגים ושבתות וגיל פרישה.',
      'שנה עברית רגילה קצרה בכ-11 ימים משנה לועזית, ולכן בכל מחזור של 19 שנים יש 7 שנים מעוברות עם חודש אדר נוסף. התאריך העברי זז בלוח הלועזי בטווח של כחודש, ומי שנולד אחרי השקיעה שייך כבר לתאריך העברי של היום הבא.',
      'בשבוע עבודה של ראשון עד חמישי, חג שחל בשבת לא גורע יום עבודה, ומספר הימים בשנה תלוי גם בשאלה אם סופרים ערבי חג וחול המועד. בתנאי תשלום של שוטף + 30 סופרים 30 ימים מסוף החודש שבו הוגשה החשבונית, ולא מיום החשבונית.',
      'גיל הפרישה לגברים הוא 67, ולנשים הוא עולה בהדרגה מ-62 ל-65 לפי שנת הלידה. ילידות ינואר 1970 ואילך פורשות בגיל 65.',
    ],
    service: {
      label: 'פיתוח תוכנה לעסקים',
      text: 'מערכות תורים, נוכחות ולוחות זמנים שמחשבים תאריכים בדיוק.',
      href: '/services/development',
    },
  },
]

export const tools: ToolEntry[] = [
  {
    path: '/tools/barcode-generator',
    title: 'יצירת ברקוד למוצר',
    description: 'ברקוד EAN-13, UPC-A, EAN-8 או Code 128 עם ספרת ביקורת אוטומטית, להורדה ב-SVG או PNG ולהדפסה על דף מדבקות A4.',
    category: 'marketing',
    reviewed: '2026-10-23',
    icon: 'qr',
  },
  {
    path: '/tools/holiday-greetings',
    title: 'ברכות לחג ללקוחות ולעובדים',
    description: 'ברכות מוכנות לחנוכה, לראש השנה, לפסח ולכל חג, ללקוחות, לעובדים ולספקים, עם שם העסק ושליחה ישירה בוואטסאפ.',
    category: 'marketing',
    icon: 'message',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/google-review-link-generator',
    title: 'קישור לביקורת בגוגל וקוד QR',
    description: 'קישור ישיר לכתיבת ביקורת בגוגל לפי Place ID, קוד QR להורדה והודעה מוכנה ללקוחות, בלי הטבות ובלי סינון, לפי מדיניות גוגל.',
    category: 'marketing',
    reviewed: '2026-10-25',
    icon: 'qr',
  },
  {
    path: '/tools/whatsapp-link-generator',
    title: 'יצירת קישור לוואטסאפ',
    description: 'קישור ישיר לוואטסאפ עם הודעה מוכנה, קוד QR וכפתור לאתר.',
    category: 'marketing',
    icon: 'message',
  },
  {
    path: '/tools/whatsapp-auto-reply-messages',
    title: 'הודעות אוטומטיות לוואטסאפ עסקי',
    description: 'נוסחים מוכנים להודעת פתיחה, להודעת היעדרות ולתשובות מהירות בוואטסאפ עסקי לפי סוג העסק, וגם מענה אוטומטי למייל.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'message',
  },
  {
    path: '/tools/website-spec-template',
    title: 'מסמך אפיון אתר לדוגמה',
    description: 'שאלון אפיון מודרך שיוצר מסמך אפיון מסודר: מטרות, טבלת עמודים, תוכן, פונקציות, נגישות ותקציב, מוכן לשליחה לחברות בניית אתרים.',
    category: 'marketing',
    icon: 'file',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/image-to-text',
    title: 'המרת תמונה לטקסט בעברית',
    description: 'ממירים תמונה או צילום מסך לטקסט בעברית ובאנגלית, מתקנים, מעתיקים או פותחים ב-Word. התמונה לא עולה לשרת.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'search',
  },
  {
    path: '/tools/israeli-phone-format',
    title: 'קידומת ישראל +972 למספר טלפון',
    description: 'מספר ישראלי בפורמט בינלאומי לוואטסאפ, לחיוג מחו״ל ול-CRM, עם סוג המספר, וניקוי רשימה שלמה לקובץ CSV.',
    category: 'marketing',
    reviewed: '2026-10-23',
    icon: 'message',
  },
  {
    path: '/tools/creative-brief-template',
    title: 'תבנית בריף לקמפיין ולמיתוג',
    description: 'שאלון מודרך שיוצר בריף מסודר לקמפיין, למיתוג, ללוגו, לסרטון, לאתר או לסושיאל, מוכן להדפסה ולשליחה.',
    category: 'marketing',
    reviewed: '2026-10-23',
    icon: 'file',
  },
  {
    path: '/tools/email-signature-generator',
    title: 'מחולל חתימה למייל',
    description: 'חתימה מעוצבת למייל בעברית או באנגלית, מוכנה להדבקה ב-Gmail, ב-Outlook וב-Apple Mail.',
    category: 'marketing',
    icon: 'mail',
  },
  {
    path: '/tools/image-to-pdf',
    title: 'המרת תמונה ל-PDF',
    description: 'ממירים תמונות JPG, PNG או WebP לקובץ PDF אחד: כמה תמונות יחד, סידור העמודים, A4 או בגודל התמונה. בלי העלאה לשרת.',
    category: 'marketing',
    icon: 'image',
    reviewed: '2026-11-04',
  },
  {
    path: '/tools/image-compressor',
    title: 'הקטנת תמונות והמרה ל-WebP',
    description: 'דוחסים תמונות, ממירים ל-WebP, JPEG או PNG ומגבילים רוחב, עם השוואה של לפני ואחרי. התמונות לא עולות לשרת.',
    category: 'marketing',
    icon: 'image',
  },
  {
    path: '/tools/hebrew-fonts',
    title: 'פונטים בעברית',
    description: '62 פונטים חינמיים עם עברית מ-Google Fonts: תצוגה עם הטקסט שלכם, סינון לפי סגנון וקוד מוכן לאתר.',
    category: 'marketing',
    icon: 'type',
  },
  {
    path: '/tools/google-snippet-preview',
    title: 'בדיקת כותרת ותיאור לגוגל',
    description: 'תצוגה של התוצאה בגוגל במחשב ובטלפון, עם ספירת תווים ומילים ומדידה בפיקסלים של הכותרת והתיאור.',
    category: 'marketing',
    icon: 'search',
  },
  {
    path: '/tools/percentage-calculator',
    title: 'מחשבון אחוזים',
    description: 'אחוז ממספר, שינוי באחוזים, מחיר אחרי ולפני הנחה, ומרווח רווח מול תוספת.',
    category: 'money',
    icon: 'percent',
  },
  {
    path: '/tools/allocation-number',
    title: 'בדיקת מספר הקצאה לחשבונית',
    description: 'האם חשבונית מס צריכה מספר הקצאה: הסף לפי תאריך החשבונית, מ-25,000 ₪ ב-2024 ועד 5,000 ₪ מיוני 2026.',
    category: 'money',
    icon: 'receipt',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/vat-calculator',
    title: 'מחשבון מע״מ',
    description: 'מוסיפים או מחלצים מע״מ של 18% מכל סכום, כולל 0% לאילת וכמה סכומים יחד.',
    category: 'money',
    icon: 'receipt',
  },
  {
    path: '/tools/amount-in-words',
    title: "סכום במילים לצ'ק",
    description: "סכום בספרות למילים בנוסח של צ'ק, חשבונית או קבלה, עם שקלים חדשים ואגורות, וגם מספרים במילים בזכר ובנקבה.",
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'receipt',
  },
  {
    path: '/tools/company-lookup',
    title: 'בדיקת חברה לפי ח.פ. או שם',
    description: 'בודקים לפי ח.פ. או לפי שם אם חברה פעילה, מחוקה, בפירוק או מפרת חוק, ממאגר רשם החברות שמתעדכן כל יום.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'search',
  },
  {
    path: '/tools/id-number-check',
    title: 'בדיקת תעודת זהות וספרת ביקורת',
    description: 'בודקים אם מספר תעודת זהות, ח.פ. או עוסק מורשה תקין לפי ספרת הביקורת, מחשבים ספרת ביקורת ומקבלים נוסחה לאקסל.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'shield',
  },
  {
    path: '/tools/minimum-wage-2026',
    title: 'שכר מינימום 2026',
    description: 'שכר המינימום מ-1.4.2026: 6,443.85 ₪ לחודש ו-35.40 ₪ לשעה, לנוער לפי גיל ולמשרה חלקית, ובדיקה אם השכר עומד במינימום.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'calculator',
  },
  {
    path: '/tools/self-employed-tax-calculator',
    title: 'מחשבון מס הכנסה לעצמאי 2026',
    description: 'מס הכנסה, ביטוח לאומי ודמי בריאות לעצמאי לפי מדרגות 2026, עם נטו לחודש ולשנה ומקדמה משוערת.',
    category: 'money',
    icon: 'landmark',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/self-employed-pension-deposits',
    title: 'מחשבון קרן השתלמות ופנסיה לעצמאי',
    description: 'כמה להפקיד עד 31.12 לקרן השתלמות ולפנסיה לפי תקרות 2026, כולל פנסיה חובה, וכמה מס תחסכו.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'calculator',
  },
  {
    path: '/tools/loan-calculator',
    title: 'מחשבון הלוואה',
    description: 'החזר חודשי, סך הריבית ולוח סילוקין מלא בשפיצר, קרן שווה, בלון או גרייס, עם עמלות והשוואה בין שתי הצעות.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/price-quote-generator',
    title: 'מחולל הצעת מחיר',
    description: 'הצעת מחיר מסודרת עם הנחות, מע״מ או עוסק פטור, מוכנה להדפסה או לשמירה כ-PDF בגודל A4.',
    category: 'money',
    icon: 'file',
  },
  {
    path: '/tools/employment-confirmation-letter',
    title: 'מכתב אישור העסקה לעובד',
    description: 'אישור העסקה לבנק, למשכנתא, לשכירות, לגן או לשגרירות, בעברית או באנגלית, מוכן להדפסה או ל-PDF.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'file',
  },
  {
    path: '/tools/signature-generator',
    title: 'יצירת חתימה אונליין',
    description: 'חתימה בכתב יד כקובץ PNG שקוף: מציירים עם העכבר, האצבע או עט, או מקלידים שם, ומוסיפים למסמך Word או PDF.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'signature',
  },
  {
    path: '/tools/hebrew-date-converter',
    title: 'המרת תאריך עברי ללועזי',
    description: 'ממירים תאריך עברי ללועזי ולהפך, כולל אחרי השקיעה ואדר א׳ וב׳, עם גיל עברי ותאריך בר ובת מצווה.',
    category: 'dates',
    icon: 'calendarRange',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/vacation-days-calculator',
    title: 'מחשבון ימי חופשה לפי ותק',
    description: 'כמה ימי חופשה מגיעים לפי ותק, לפי החוק וצו ההרחבה, בשבוע של 5 או 6 ימים, כולל חלק יחסי לשנה חלקית.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'calendarRange',
  },
  {
    path: '/tools/maternity-leave-calculator',
    title: 'מחשבון חופשת לידה',
    description: 'תאריך סיום חופשת הלידה ויום החזרה לעבודה, 26 או 15 שבועות, שבועות בתשלום מביטוח לאומי והגנה מפיטורים.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'calendar',
  },
  {
    path: '/tools/retirement-age-calculator',
    title: 'מחשבון גיל פרישה',
    description: 'גיל הפרישה לנשים ולגברים לפי החוק והתיקון של 2022, התאריך המדויק וכמה זמן נשאר.',
    category: 'dates',
    icon: 'hourglass',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/work-days-calculator',
    title: 'מחשבון ימי עבודה',
    description: 'ימי עבודה בין תאריכים לפי החגים בישראל, מועד יעד בימי עסקים ותאריך תשלום בשוטף + 30 עד 90.',
    category: 'dates',
    icon: 'calendar',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/shift-schedule-maker',
    title: 'סידור עבודה שבועי למשמרות',
    description: 'בונים סידור משמרות לשבוע עם אילוצים ומילוי אוטומטי, מדפיסים, מורידים לאקסל ושולחים לעובדים בוואטסאפ.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'calendarRange',
  },
  {
    path: '/tools/monthly-timesheet',
    title: 'דוח שעות עבודה חודשי להדפסה',
    description: 'טופס נוכחות חודשי עם שבתות וחגים מסומנים, להדפסה ריק או עם שעות, עם שעות נוספות 125% ו-150% וקובץ ל-Excel.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'calendar',
  },
  {
    path: '/tools/work-hours-calculator',
    title: 'מחשבון שעות עבודה',
    description: 'כמה שעות עבדתם, גם במשמרת לילה, בשעות ודקות ובשבר עשרוני, ודוח חודשי עם שעות נוספות ושכר.',
    category: 'work',
    icon: 'clock',
    reviewed: '2026-10-23',
  },
  {
    path: '/tools/sick-days-calculator',
    title: 'מחשבון ימי מחלה לפי חוק',
    description: 'כמה ימי מחלה צברתם, יום וחצי לחודש ועד 90, וכמה משלמים על תקופת מחלה: יום ראשון לא, שני ושלישי חצי, מהרביעי מלא.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'calculator',
  },
  {
    path: '/tools/notice-period-calculator',
    title: 'מחשבון הודעה מוקדמת',
    description: 'כמה ימי הודעה מוקדמת מגיעים בפיטורים ובהתפטרות, לעובד חודשי ולעובד שעתי, ובאיזה תאריך תקופת ההודעה מסתיימת.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'hourglass',
  },
  {
    path: '/tools/recuperation-pay-calculator',
    title: 'מחשבון דמי הבראה 2026',
    description: 'דמי הבראה 2026 במגזר הפרטי לפי 451.50 ₪ ליום: 5 עד 10 ימים לפי ותק, משרה חלקית, חלק משנה והשלמה מ-418 ₪.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'receipt',
  },
  {
    path: '/tools/exchange-rate-invoice',
    title: 'שער יציג לחשבונית לפי תאריך',
    description: 'השער היציג של בנק ישראל לכל תאריך, המרה לשקלים ובחזרה עם מע״מ, ושורה מוכנה לחשבונית במטבע חוץ.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'landmark',
  },
  {
    path: '/tools/days-between-dates',
    title: 'מחשבון ימים בין תאריכים',
    description: 'כמה ימים, שבועות וחודשים יש בין תאריכים, הוספת ימים לתאריך וספירה לאחור לחגים, עם קישור לשיתוף.',
    category: 'dates',
    reviewed: '2026-10-23',
    icon: 'calendarRange',
  },
  {
    path: '/tools/cpi-indexation-calculator',
    title: 'מחשבון הצמדה למדד',
    description: 'שכר דירה או כל סכום צמוד למדד המחירים לצרכן, לפי מדד ידוע או מדד בגין, עם רצפה והודעה מוכנה למשכיר.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'percent',
  },
  {
    path: '/tools/whatsapp-api-cost-calculator',
    title: 'מחשבון עלות WhatsApp Business API',
    description: 'כמה עולה וואטסאפ עסקי API בחודש: תעריפי Meta לישראל מ-1.10.2026 לכל סוג הודעה, בדולרים ובשקלים.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'message',
  },
  {
    path: '/tools/website-security-check',
    title: 'בדיקת אבטחת אתר',
    description: 'בודקים את אבטחת האתר שלכם: SSL, הפניה ל-HTTPS, כותרות אבטחה, קבצים חשופים, SPF ו-DMARC, וציון A עד F עם הסבר מה לתקן.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'shield',
  },
  {
    path: '/tools/maaser-calculator',
    title: 'מחשבון מעשר כספים',
    description: 'מחשבים מעשר או חומש מהמשכורת, מעסק וממתנות, מנכים הוצאות עבודה ורושמים ביומן כמה נתתם וכמה נותר.',
    category: 'money',
    reviewed: '2026-10-28',
    icon: 'calculator',
  },
  {
    path: '/tools/fancy-text-generator',
    title: 'מחולל טקסט מודגש ומעוצב',
    description: 'אותיות מודגשות ומעוצבות לאינסטגרם ולרשתות בהעתקה בלחיצה, ולעברית עיצוב וואטסאפ, קו תחתון, קו חוצה ומסגרות.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'type',
  },
  {
    path: '/tools/net-salary-calculator',
    title: 'מחשבון שכר נטו ועלות מעביד',
    description: 'שכר נטו מברוטו ומנטו לברוטו לפי מדרגות 2026: מס הכנסה, נקודות זיכוי, ביטוח לאומי, בריאות, פנסיה וקרן השתלמות, ועלות עובד למעסיק.',
    category: 'money',
    reviewed: '2026-10-28',
    icon: 'calculator',
  },
  {
    path: '/tools/payment-fees-calculator',
    title: 'מחשבון עמלות',
    description: 'מחשבון עמלות PayPal, Grow ו-eBay: כמה עמלה ומע״מ יורדים מכל תשלום, כמה נשאר נטו וכמה לגבות כדי לקבל סכום מסוים.',
    category: 'money',
    reviewed: '2026-10-28',
    icon: 'calculator',
  },
  {
    path: '/tools/product-pricing-calculator',
    title: 'מחשבון תמחור מוצר לחנות אונליין',
    description: 'מחיר מומלץ למוצר בחנות אונליין: עלות נחיתה, משלוח, מכס, עמלות סליקה ופלטפורמה, פרסום והחזרות. כולל מע״מ, רווח ליחידה ו-ROAS לאיזון.',
    category: 'money',
    reviewed: '2026-10-28',
    icon: 'calculator',
  },
  {
    path: '/tools/inventory-count-sheet',
    title: 'טופס ספירת מלאי להדפסה',
    description: 'גיליונות ספירת מלאי ממוספרים להדפסה עם הפרטים שסעיף 10 להוראות ניהול ספרים דורש, תבנית ל-Excel, ייבוא מוצרים מ-Shopify ומ-WooCommerce והפרשים מול המערכת.',
    category: 'money',
    reviewed: '2026-11-26',
    icon: 'file',
  },
  {
    path: '/tools/price-labels',
    title: 'מדבקות למוצרים להדפסה עם מחיר וברקוד',
    description: 'מדבקות מחיר על דף A4 במדפסת רגילה: שם המוצר, מחיר בשקלים וברקוד EAN-13 או Code 128, ייבוא מ-Shopify, מ-WooCommerce או מ-Excel ומדבקה לכל יחידה במלאי.',
    category: 'money',
    reviewed: '2026-11-26',
    icon: 'receipt',
  },
  {
    path: '/tools/keyword-ideas',
    title: 'מחולל מילות מפתח',
    description: 'רעיונות למילות מפתח מההשלמה האוטומטית של גוגל בישראל: שאלות, המשכים לפי אותיות, העתקה ו-CSV.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'search',
  },
  {
    path: '/tools/business-name-generator',
    title: 'מחולל שמות לעסק',
    description: 'מחולל שמות לעסק בחינם: בוחרים תחום ומילות מפתח ומקבלים 36 רעיונות לשם בעברית, באנגלית או משולב, עם דומיין .co.il לבדיקה.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'type',
  },
  {
    path: '/tools/website-trust-check',
    title: 'בדיקת אתר אמין או מזויף',
    description: 'בדיקה אם אתר אמין או מזויף: גיל דומיין, תעודת SSL, התחזות לבנקים ומותגים, פרטי קשר, תקנון והצהרת נגישות, עם ציון מ-0 עד 100.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'shield',
  },
  {
    path: '/tools/suspicious-link-checker',
    title: 'בדיקת קישור חשוד',
    description: 'הדביקו קישור או הודעת SMS וגלו אם הקישור מתחזה לרשות המסים, לדואר ישראל או לבנק: סביר, חשוד או מסוכן, עם הסבר.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'shield',
  },
  {
    path: '/tools/domain-lookup',
    title: 'בדיקת דומיין',
    description: 'בודקים אם דומיין פנוי ב-co.il, com, il ו-org.il, ואם הוא תפוס: רשם, תאריך רישום, תוקף, גיל הדומיין ושרתי שמות.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'search',
  },
  {
    path: '/tools/backlink-checker',
    title: 'בדיקת קישורים נכנסים',
    description: 'מי מקשר לאתר ישראלי: ציון סמכות, אתרים מקשרים, טקסטי קישור והשוואה למתחרה, ממאגר עצמאי של אתרי .il.',
    category: 'marketing',
    reviewed: '2026-11-01',
    icon: 'search',
  },
  {
    path: '/tools/website-speed-test',
    title: 'בדיקת מהירות אתר',
    description: 'בדיקת מהירות טעינה של אתר במובייל ובמחשב: ציון Google, LCP, CLS, INP ונתוני גולשים אמיתיים, עם 5 תיקונים מוסברים בעברית.',
    category: 'marketing',
    reviewed: '2026-10-28',
    icon: 'search',
  },
  {
    path: '/tools/ai-readiness-checker',
    title: 'בדיקת נראות האתר בבינה מלאכותית',
    description: 'בודקים אם ChatGPT, Gemini, Perplexity וגוגל יכולים לקרוא את האתר: robots.txt לכל בוט AI, חסימה ב-Cloudflare, noindex וטקסט בלי JavaScript.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'search',
  },
  {
    path: '/tools/llms-txt-generator',
    title: 'מחולל llms.txt ו-robots.txt לבוטים של AI',
    description: 'קובץ llms.txt לפי המפרט ובלוק robots.txt ל-GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended ועוד, עם הבחנה בין חיפוש לאימון.',
    category: 'ai',
    reviewed: '2026-10-25',
    icon: 'file',
  },
  {
    path: '/tools/social-image-resizer',
    title: 'גודל תמונה לאינסטגרם ולרשתות',
    description: '24 גדלים לאינסטגרם, סטורי, פייסבוק, וואטסאפ, טיקטוק, לינקדאין, יוטיוב וגוגל, עם חיתוך והורדה בגודל המדויק.',
    category: 'marketing',
    reviewed: '2026-10-23',
    icon: 'image',
  },
  {
    path: '/tools/word-counter',
    title: 'ספירת מילים ותווים בעברית',
    description: 'סופרים מילים ותווים בעברית, זמן קריאה ומגבלות התווים של X, SMS, אינסטגרם וגוגל, ומסירים ניקוד בלחיצה.',
    category: 'marketing',
    reviewed: '2026-10-23',
    icon: 'type',
  },
  {
    path: '/tools/prompt-generator',
    title: 'מחולל פרומפטים בעברית',
    description: 'בוחרים משימה לעסק וממלאים פרטים, ומקבלים פרומפט מוכן ל-ChatGPT, ל-Claude ול-Gemini, ועוד 37 פרומפטים מוכנים.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'message',
  },
  {
    path: '/tools/ai-glossary',
    title: 'מילון מונחי בינה מלאכותית',
    description: '90 מונחים בעברית פשוטה: מה זה טוקן, פרומפט, LLM, RAG, MCP, סוכן AI ו-GEO, עם דוגמה מהעסק.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'search',
  },
  {
    path: '/tools/ai-subscription-prices',
    title: 'כמה עולה ChatGPT בשקלים',
    description: 'מחירי ChatGPT, Claude, Gemini, Copilot ו-Perplexity בשקלים: Plus ב-70 ₪ בישראל, חיוב חודשי או שנתי ועלות לצוות.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'receipt',
  },
  {
    path: '/tools/ai-token-calculator',
    title: 'מחשבון טוקנים ועלות API',
    description: 'כמה טוקנים יש בטקסט בעברית וכמה זה עולה ב-GPT, Claude ו-Gemini: מחירים למיליון טוקנים ועלות חודשית בשקלים.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'calculator',
  },
  {
    path: '/tools/freelancer-hourly-rate',
    title: 'מחשבון תעריף שעתי לפרילנסר',
    description: 'כמה לגבות לשעה כעצמאי: תעריף לפי נטו רצוי, הוצאות, שעות לחיוב, מס 2026 ומע״מ לעוסק מורשה או פטור.',
    category: 'work',
    reviewed: '2026-10-23',
    icon: 'clock',
  },
  {
    path: '/tools/profit-margin-calculator',
    title: 'מחשבון רווח גולמי ותמחור מוצר',
    description: 'מחיר מכירה לפי מרווח או תוספת על העלות, לפני ואחרי מע״מ, ונקודת איזון לפי הוצאות קבועות.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'percent',
  },
  {
    path: '/tools/iban-calculator',
    title: 'מחשבון IBAN ישראלי',
    description: 'IBAN לכל בנק בישראל מקוד בנק, סניף וחשבון, לפי נוסחת בנק ישראל, ובדיקה אם IBAN קיים תקין.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'landmark',
  },
  {
    path: '/tools/exempt-dealer-threshold',
    title: 'תקרת עוסק פטור 2026',
    description: 'תקרת עוסק פטור 2026 היא 122,833 ₪: כמה נשאר עד התקרה, באיזה חודש תעברו אותה ומה קורה כשעוברים לעוסק מורשה.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'receipt',
  },
  {
    path: '/tools/rental-income-tax-calculator',
    title: 'מחשבון מס על שכר דירה',
    description: 'מס על שכר דירה 2026: פטור עד 5,654 ₪ בחודש, הפחתה שקל מול שקל, מסלול 10% ומסלול רגיל, השוואה בין שלושת המסלולים.',
    category: 'money',
    reviewed: '2026-10-23',
    icon: 'landmark',
  },
  {
    path: '/tools/ai-tools-hebrew',
    title: 'כלי AI בעברית',
    description: '29 כלי AI לצ׳אט, תרגום, תמונות, וידאו, תמלול, מצגות ואוטומציה, ומה כל יצרן מתעד על עברית, עם תאריך בדיקה.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'search',
  },
  {
    path: '/tools/chatgpt-whatsapp',
    title: 'צ׳אט GPT בוואטסאפ',
    description: 'למה ChatGPT בוואטסאפ הפסיק לעבוד בישראל ב-15 בינואר 2026, מה עדיין עובד, ומה מותר לעסק ולמשתמש פרטי.',
    category: 'ai',
    reviewed: '2026-10-23',
    icon: 'message',
  },
  {
    path: '/tools/color-code-converter',
    title: 'ממיר קודי צבע HEX, RGB, HSL',
    description: 'המרה בין HEX, RGB ו-HSL עם בוחר צבעים, בדיקת ניגודיות מול לבן ושחור לפי WCAG והעתקת CSS.',
    category: 'marketing',
    reviewed: '2026-10-23',
    icon: 'wrench',
  },
  {
    path: '/tools/severance-pay-calculator',
    title: 'מחשבון פיצויי פיטורים',
    description: 'משכורת אחרונה כפול שנות ותק, חלק יחסי לשנה חלקית, השפעת סעיף 14 וכמה מהפיצויים פטור ממס ב-2026.',
    category: 'work',
    icon: 'calculator',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/overtime-pay-calculator',
    title: 'מחשבון שעות נוספות',
    description: 'כמה מגיע על שעות נוספות: 125% לשעתיים הראשונות, 150% אחרי כן, עבודה בשבת ושכר שעתי משכר חודשי לפי 182 שעות.',
    category: 'work',
    icon: 'clock',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/bill-split-tip-calculator',
    title: 'מחשבון טיפ וחלוקת חשבון',
    description: 'חלוקת חשבון במסעדה עם טיפ בין עד 12 סועדים, שווה בשווה או לפי מה שכל אחד הזמין, עם עיגול לשקל.',
    category: 'money',
    icon: 'receipt',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/unit-price-calculator',
    title: 'מחשבון מחיר ליחידה והשוואת מבצעים',
    description: 'השוואת עד 5 מוצרים לפי מחיר ל-100 גרם, לק״ג או לליטר, כולל מבצעים כמו קנה 2 וקבל 1.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/purchase-tax-calculator',
    title: 'מחשבון מס רכישה לדירה 2026',
    description: 'מס רכישה לפי מדרגות 2026 לדירה יחידה, דירה נוספת ועולה חדש, עם פירוט לפי מדרגות ושיעור אפקטיבי.',
    category: 'money',
    icon: 'landmark',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/tax-credit-points-calculator',
    title: 'מחשבון נקודות זיכוי במס הכנסה 2026',
    description: 'סך נקודות הזיכוי לתושב, אישה, ילדים לפי שנת לידה, עולה חדש, חייל משוחרר ותואר, ושוויין לחודש ולשנה.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/currency',
    title: 'המרת מטבע לשקלים',
    description: 'כמה זה בשקלים היום: 24 מטבעות מול השקל, מתעדכנים פעם ביום: דולר, יורו, זלוטי, וון, באט, גריבנה, דירהם ועוד.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-28',
  },
  {
    path: '/tools/bank-branch-lookup',
    title: 'חיפוש סניף בנק',
    description: 'מחפשים סניף בנק לפי בנק ומספר סניף או לפי עיר ורחוב, ורואים כתובת, טלפון, קוד בנק, נגישות ויום סגור, ממאגר בנק ישראל.',
    category: 'money',
    icon: 'landmark',
    reviewed: '2026-10-24',
  },
  {
    path: '/tools/micro-business-calculator',
    title: 'מחשבון עוסק זעיר 2026',
    description: 'מחשבון עוסק זעיר 2026: מכניסים מחזור והוצאות ורואים מה משתלם יותר, ניכוי 30% במסלול עסק זעיר או דיווח רגיל.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/employer-cost-calculator',
    title: 'מחשבון עלות מעסיק 2026',
    description: 'מחשבון עלות מעסיק 2026: מכניסים שכר ברוטו ומקבלים עלות חודשית ושנתית עם ביטוח לאומי, פנסיה, פיצויים וקרן השתלמות.',
    category: 'work',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/capital-gains-tax-calculator',
    title: 'מחשבון מס רווח הון על מניות',
    description: 'מחשבון מס רווח הון: מכניסים קנייה, מכירה ועליית מדד ומקבלים רווח ריאלי ומס משוער על מכירת מניות.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/authorized-dealer-check',
    title: 'בדיקת עוסק מורשה לפי מספר',
    description: 'בדיקת עוסק מורשה: בודקים אם המספר תקין לפי ספרת הביקורת, ועוברים לאתר רשות המסים לאימות העוסק.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/email-domain-check',
    title: 'בדיקת SPF, DKIM ו-DMARC לדומיין',
    description: 'בדיקת SPF, DKIM ו-DMARC בחינם: מכניסים דומיין ורואים אם מיילים ממנו מוגנים מהתחזות ואם הם עלולים ליפול לספאם.',
    category: 'marketing',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/domain-prices-israel',
    title: 'כמה עולה דומיין בישראל',
    description: 'טבלת מחירים מפורסמים לדומיין co.il אצל רשמים ישראליים, עם ההבדל בין רישום, חידוש ומבצע.',
    category: 'marketing',
    icon: 'search',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/business/business-payback',
    title: 'מחשבון החזר השקעה בעסק',
    description: 'מכניסים השקעה, הכנסות והוצאות חודשיות ורואים תוך כמה חודשים העסק מחזיר את ההשקעה ומה ה-ROI השנתי.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/business/break-even',
    title: 'מחשבון נקודת איזון',
    description: 'מכניסים הוצאות קבועות, מחיר ועלות ליחידה ורואים כמה יחידות ואיזה מחזור צריך כדי לכסות את ההוצאות.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/business/business-viability',
    title: 'מחשבון כדאיות עסק',
    description: 'מכניסים לקוחות, מחיר, עלויות ושכר רצוי ובודקים אם העסק משאיר מספיק כסף ביד.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/business/ad-roas',
    title: 'מחשבון ROAS ורווח מפרסום',
    description: 'מכניסים תקציב, מכירות ורווחיות ובודקים ROAS, ROAS מינימלי ורווח אמיתי מהקמפיין.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/business/customer-ltv-cac',
    title: 'מחשבון LTV ו-CAC',
    description: 'מחשבים ערך לקוח לאורך זמן, עלות גיוס ויחס LTV ל-CAC כדי לדעת אם השיווק משתלם.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/business/cash-runway',
    title: 'מחשבון Runway',
    description: 'מכניסים יתרה, הכנסות והוצאות ורואים לכמה חודשים יספיק המזומן בקצב הנוכחי.',
    category: 'money',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/final-settlement-calculator',
    title: 'מחשבון גמר חשבון',
    description: 'פיצויים, פדיון חופשה, דמי הבראה והודעה מוקדמת בסיום עבודה, בתוצאה אחת.',
    category: 'work',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/end-of-employment-rights',
    title: 'מה מגיע לי בסיום עבודה',
    description: 'האם מגיע לי פיצויים או אבטלה אם התפטרתי? עונים על שלוש שאלות ורואים מה כנראה מגיע לכם בסיום עבודה.',
    category: 'work',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/resignation-letter-generator',
    title: 'מחולל מכתב התפטרות',
    description: 'מחולל מכתב התפטרות חינם: ממלאים שם, מעסיק ותאריך, רואים כמה הודעה מוקדמת נדרשת ומעתיקים מכתב מוכן.',
    category: 'work',
    icon: 'calculator',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/image-upscaler',
    title: 'שיפור איכות תמונה',
    description: 'שיפור איכות תמונה בחינם: מגדילים תמונה פי 4 עם בינה מלאכותית שרצה בדפדפן שלכם, בלי הרשמה ובלי להעלות את התמונה לשרת.',
    category: 'marketing',
    icon: 'image',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/background-remover',
    title: 'הסרת רקע מתמונה',
    description: 'הסרת רקע מתמונה בחינם ואונליין: בוחרים תמונה ומקבלים PNG שקוף. הבינה המלאכותית רצה בדפדפן, בלי הרשמה ובלי להעלות את התמונה.',
    category: 'marketing',
    icon: 'image',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/face-blur',
    title: 'טשטוש פנים בתמונה',
    description: 'טשטוש פנים בתמונה בחינם: הכלי מזהה פנים ומטשטש אותן בדפדפן שלכם, ואפשר להוסיף או להסיר טשטוש בלחיצה. התמונה לא נשלחת לשרת.',
    category: 'marketing',
    icon: 'image',
    reviewed: '2026-10-30',
  },
  {
    path: '/tools/photo-to-sketch',
    title: 'הפיכת תמונה לציור',
    description: 'הפיכת תמונה לציור בעיפרון או לדף צביעה להדפסה: בוחרים תמונה ומורידים את התוצאה. בחינם, בלי הרשמה, והתמונה נשארת במכשיר שלכם.',
    category: 'marketing',
    icon: 'image',
    reviewed: '2026-10-30',
  },
]

const CLOSEST_TOOLS: Record<string, string[]> = {
  '/tools/inventory-count-sheet': ['/tools/barcode-generator', '/tools/product-pricing-calculator', '/tools/profit-margin-calculator'],
  '/tools/price-labels': ['/tools/barcode-generator', '/tools/unit-price-calculator', '/tools/product-pricing-calculator'],
  '/tools/days-between-dates': ['/tools/work-days-calculator', '/tools/hebrew-date-converter'],
  '/tools/work-days-calculator': ['/tools/days-between-dates', '/tools/vacation-days-calculator', '/tools/monthly-timesheet'],
  '/tools/hebrew-date-converter': ['/tools/days-between-dates'],
  '/tools/israeli-phone-format': ['/tools/whatsapp-link-generator'],
  '/tools/percentage-calculator': ['/tools/vat-calculator', '/tools/profit-margin-calculator'],
  '/tools/vat-calculator': ['/tools/percentage-calculator', '/tools/amount-in-words', '/tools/price-quote-generator'],
  '/tools/amount-in-words': ['/tools/vat-calculator', '/tools/price-quote-generator'],
  '/tools/id-number-check': ['/tools/iban-calculator', '/tools/company-lookup'],
}

export const otherTools = (path: string) => {
  const current = tools.find((tool) => tool.path === path)
  const rest = tools.filter((tool) => tool.path !== path)
  if (!current) return rest
  const closest = (CLOSEST_TOOLS[path] ?? []).flatMap((closePath) =>
    rest.filter((tool) => tool.path === closePath),
  )
  const others = rest.filter((tool) => !closest.includes(tool))
  return [
    ...closest,
    ...others.filter((tool) => tool.category === current.category),
    ...others.filter((tool) => tool.category !== current.category),
  ]
}

const REVIEWED_WITHOUT_TOOL_ENTRY: Record<string, string> = {
  '/tools/app-development-cost-calculator': '2026-10-25',
  '/tools/currency/': '2026-10-28',
  '/tools/landing-page-cost-calculator': '2026-10-25',
  '/tools/website-cost-calculator': '2026-10-25',
}

const reviewedWithoutToolEntry = (path: string) =>
  Object.entries(REVIEWED_WITHOUT_TOOL_ENTRY).find(([prefix]) => path.startsWith(prefix))?.[1]

export const toolReviewed = (path: string) =>
  tools.find((tool) => tool.path === path)?.reviewed ?? reviewedWithoutToolEntry(path) ?? TOOLS_REVIEWED

export type ToolStamp = 'sources' | 'updated' | 'live'

const TOOLS_WITHOUT_SOURCES = [
  '/tools/app-development-cost-calculator',
  '/tools/background-remover',
  '/tools/backlink-checker',
  '/tools/business-name-generator',
  '/tools/business/business-payback',
  '/tools/business/business-viability',
  '/tools/business/cash-runway',
  '/tools/creative-brief-template',
  '/tools/face-blur',
  '/tools/fancy-text-generator',
  '/tools/hebrew-date-converter',
  '/tools/image-upscaler',
  '/tools/landing-page-cost-calculator',
  '/tools/percentage-calculator',
  '/tools/photo-to-sketch',
  '/tools/website-cost-calculator',
  '/tools/website-spec-template',
]

const LIVE_RATE_TOOLS = '/tools/currency'

export const toolStamp = (path: string): ToolStamp => {
  if (path === LIVE_RATE_TOOLS || path.startsWith(`${LIVE_RATE_TOOLS}/`)) return 'live'
  return TOOLS_WITHOUT_SOURCES.includes(path) ? 'updated' : 'sources'
}

const NO_LAWYER_DOCUMENT_NOTICE = 'הנוסח מבוסס על לשון החוק והמקורות שבעמוד, ולא נבדק בידי עורך דין.'
const NO_LAWYER_INFO_NOTICE = 'המידע בעמוד מבוסס על לשון החוק והמקורות שבעמוד, ולא נבדק בידי עורך דין.'

const LEGAL_TOOLS_THAT_ARE_NOT_DOCUMENTS = ['/tools/end-of-employment-rights', '/tools/final-settlement-calculator']

const LEGAL_TOOLS = [
  '/tools/employment-confirmation-letter',
  '/tools/end-of-employment-rights',
  '/tools/final-settlement-calculator',
  '/tools/resignation-letter-generator',
]

export const toolReviewNotice = (path: string) => {
  if (!LEGAL_TOOLS.includes(path)) return null
  return LEGAL_TOOLS_THAT_ARE_NOT_DOCUMENTS.includes(path) ? NO_LAWYER_INFO_NOTICE : NO_LAWYER_DOCUMENT_NOTICE
}

export const topicPath = (category: ToolCategory) => `${TOOLS_HUB_PATH}/topic/${category}`

export const categoryOfTool = (path: string) => {
  const category = tools.find((tool) => tool.path === path)?.category
  return toolCategories.find((info) => info.id === category)
}

export const toolsIn = (category: ToolCategory) => tools.filter((tool) => tool.category === category)

export type EmbeddableTool = { slug: string; height: number }

export const EMBEDDABLE_TOOLS: EmbeddableTool[] = [
  { slug: 'vat-calculator', height: 1300 },
  { slug: 'percentage-calculator', height: 960 },
  { slug: 'loan-calculator', height: 2120 },
  { slug: 'minimum-wage-2026', height: 1550 },
  { slug: 'hebrew-date-converter', height: 1450 },
  { slug: 'days-between-dates', height: 1210 },
  { slug: 'work-days-calculator', height: 1550 },
  { slug: 'cpi-indexation-calculator', height: 1170 },
  { slug: 'amount-in-words', height: 1080 },
  { slug: 'word-counter', height: 2320 },
]

export const embeddableTool = (path: string) =>
  EMBEDDABLE_TOOLS.find((tool) => `${TOOLS_HUB_PATH}/${tool.slug}` === path)
