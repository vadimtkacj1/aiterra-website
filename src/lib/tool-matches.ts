import { tools, type ToolEntry } from './tools'

const TOOL_KEYWORDS: Record<string, string[]> = {
  '/tools/barcode-generator': ['ברקוד', 'מלאי', 'קטלוג', 'מוצרים', 'חנות'],
  '/tools/holiday-greetings': ['ברכ', 'אימייל מרקטינג', 'דיוור', 'ניוזלטר', 'שימור לקוחות'],
  '/tools/whatsapp-link-generator': ['וואטסאפ', 'whatsapp', 'לידים'],
  '/tools/whatsapp-auto-reply-messages': ['וואטסאפ', 'whatsapp', 'בוט', 'שירות לקוחות', 'מענה'],
  '/tools/website-spec-template': ['אפיון', 'בניית אתר', 'בניית אתרים', 'בחירת ספק', 'סוכנות דיגיטל', 'פרילנסר', 'רידיזיין'],
  '/tools/email-signature-generator': ['אימייל', 'מייל', 'מיתוג'],
  '/tools/creative-brief-template': ['מיתוג', 'קמפיין', 'קריאייטיב', 'פרסום', 'לוגו', 'וידאו'],
  '/tools/image-compressor': ['ביצועים', 'core web vitals', 'איטי', 'מהירות', 'תמונות', 'webp'],
  '/tools/hebrew-fonts': ['עיצוב', 'מיתוג', 'פונט', 'טיפוגרפ', 'ux', 'ui'],
  '/tools/google-snippet-preview': ['seo', 'קידום', 'מילות מפתח', 'ai overviews', 'geo'],
  '/tools/percentage-calculator': ['roi', 'החזר השקעה', 'המרות', 'תקציב'],
  '/tools/allocation-number': ['חשבונית', 'הנהלת חשבונות', 'icount', 'חשבשבת', 'רואי חשבון'],
  '/tools/vat-calculator': ['מחירים', 'חשבונית', 'הנהלת חשבונות', 'כמה עולה'],
  '/tools/amount-in-words': ['קבלה', 'צ׳ק', "צ'ק", 'הנהלת חשבונות'],
  '/tools/company-lookup': ['ח.פ', 'רשם החברות', 'בחירת ספק', 'ספקים', 'בדיקת חברה'],
  '/tools/id-number-check': ['תעודת זהות', 'טפסים', 'טופס', 'פורטל לקוחות'],
  '/tools/israeli-phone-format': ['טלפון', 'אנשי קשר', 'רשימת לקוחות', 'crm', 'דיוור'],
  '/tools/image-to-text': ['מסמכים', 'סריקה', 'הקלדה ידנית', 'ידני'],
  '/tools/self-employed-tax-calculator': ['עצמאי', 'פרילנסר', 'רואי חשבון', 'יועצי מס'],
  '/tools/self-employed-pension-deposits': ['עצמאי', 'פרילנסר', 'פנסיה', 'קרן השתלמות'],
  '/tools/minimum-wage-2026': ['שכר', 'עובדים', 'משרה', 'תלוש'],
  '/tools/vacation-days-calculator': ['ימי חופשה', 'עובדים', 'משאבי אנוש'],
  '/tools/maternity-leave-calculator': ['חופשת לידה', 'עובדות', 'משאבי אנוש'],
  '/tools/loan-calculator': ['הלוואה', 'מימון'],
  '/tools/price-quote-generator': ['הצעת מחיר', 'מחירון', 'פרילנסר', 'עלויות'],
  '/tools/employment-confirmation-letter': ['עובד', 'גיוס', 'משאבי אנוש', 'מסמכים'],
  '/tools/signature-generator': ['חתימה', 'חתימה אלקטרונית', 'חתימה דיגיטלית', 'מסמך', 'הצעת מחיר'],
  '/tools/google-review-link-generator': ['ביקורות', 'ביקורת בגוגל', 'פרופיל עסק', 'google business', 'seo מקומי', 'local seo', 'קידום מקומי'],
  '/tools/llms-txt-generator': ['llms.txt', 'robots.txt', 'geo', 'ai overviews', 'חיפוש ai', 'chatgpt', 'perplexity', 'נראות בבינה מלאכותית'],
  '/tools/work-days-calculator': ['ימי עבודה', 'כמה זמן', 'לוח זמנים', 'התהליך'],
  '/tools/shift-schedule-maker': ['משמרות', 'סידור עבודה', 'עובדים', 'שיבוץ', 'מסעדה'],
  '/tools/monthly-timesheet': ['שעות עבודה', 'נוכחות', 'עובדים', 'שעות נוספות'],
  '/tools/work-hours-calculator': ['שעות עבודה', 'חיסכון בזמן', 'יעילות', 'משרה'],
  '/tools/sick-days-calculator': ['ימי מחלה', 'דמי מחלה', 'עובדים', 'משאבי אנוש'],
  '/tools/notice-period-calculator': ['הודעה מוקדמת', 'פיטורים', 'התפטרות', 'עובדים'],
  '/tools/recuperation-pay-calculator': ['דמי הבראה', 'עובדים', 'תלוש', 'משאבי אנוש'],
  '/tools/exchange-rate-invoice': ['שער יציג', 'מטבע חוץ', 'דולר', 'חשבונית', 'ייבוא'],
  '/tools/days-between-dates': ['כמה זמן', 'לוח זמנים', 'תאריך', 'דדליין'],
  '/tools/cpi-indexation-calculator': ['מדד', 'הצמדה', 'שכר דירה', 'מחירון'],
  '/tools/whatsapp-api-cost-calculator': ['וואטסאפ', 'whatsapp', 'בוט', 'הודעות'],
  '/tools/ai-readiness-checker': ['geo', 'chatgpt', 'ai overviews', 'בינה מלאכותית', 'נראות'],
  '/tools/social-image-resizer': ['אינסטגרם', 'פייסבוק', 'סטורי', 'רשתות', 'וידאו קצר'],
  '/tools/word-counter': ['תוכן', 'בלוג', 'קופירייטינג', 'מילות מפתח'],
  '/tools/prompt-generator': ['בינה מלאכותית', 'chatgpt', 'סוכן', 'סוכני ai', 'אוטומציות ai'],
  '/tools/ai-glossary': ['בינה מלאכותית', 'סוכני ai', 'geo', 'chatgpt', 'ai overviews'],
  '/tools/ai-subscription-prices': ['chatgpt', 'בינה מלאכותית', 'כמה עולה', 'סוכני ai'],
  '/tools/ai-token-calculator': ['סוכן', 'בוט', 'api', 'סוכני ai'],
  '/tools/freelancer-hourly-rate': ['פרילנסר', 'עצמאי', 'תמחור', 'הצעת מחיר'],
  '/tools/profit-margin-calculator': ['תמחור', 'רווח', 'חנות', 'מוצרים', 'איקומרס'],
  '/tools/iban-calculator': ['iban', 'העברה בנקאית', 'סליקה', 'תשלומים'],
  '/tools/exempt-dealer-threshold': ['עוסק פטור', 'עצמאי', 'פרילנסר', 'מע״מ'],
  '/tools/rental-income-tax-calculator': ['שכר דירה', 'נדל״ן', 'מס הכנסה'],
  '/tools/ai-tools-hebrew': ['בינה מלאכותית', 'כלי ai', 'chatgpt', 'אוטומציות ai'],
  '/tools/chatgpt-whatsapp': ['וואטסאפ', 'whatsapp', 'chatgpt', 'בוט'],
  '/tools/website-security-check': ['אבטחת אתר', 'בדיקת אבטחת אתר', 'בדיקת ssl', 'dmarc', 'spf', 'אבטחת וורדפרס'],
  '/tools/maaser-calculator': ['מעשר', 'מעשרות', 'צדקה', 'תרומות', 'זיכוי ממס על תרומות'],
  '/tools/fancy-text-generator': ['טקסט מודגש', 'אותיות מעוצבות', 'אינסטגרם', 'ביו', 'רשתות חברתיות'],
  '/tools/net-salary-calculator': ['שכר נטו', 'ברוטו נטו', 'עלות מעביד', 'עלות עובד', 'תלוש שכר', 'משכורת', 'שכיר'],
  '/tools/payment-fees-calculator': ['עמלות פייפאל', 'PayPal', 'עמלות סליקה', 'סליקת אשראי', 'Grow', 'ביט לעסקים', 'תשלום באתר'],
  '/tools/product-pricing-calculator': ['תמחור מוצר', 'איך לתמחר', 'עלות נחיתה', 'ROAS', 'דרופשיפינג', 'יבוא מסין'],
  '/tools/inventory-count-sheet': ['ספירת מלאי', 'ניהול מלאי', 'מחסן', 'סוף שנה', 'הנהלת חשבונות'],
  '/tools/price-labels': ['מדבקות מחיר', 'מדבקות', 'תוויות', 'הדפסת מדבקות', 'מחירים', 'מדף'],
  '/tools/keyword-ideas': ['מילות מפתח', 'מחקר מילות מפתח', 'ביטויי מפתח', 'כוונת חיפוש', 'כתיבת תוכן'],
  '/tools/business-name-generator': ['שם לעסק', 'שמות לעסק', 'שם למותג', 'מיתוג', 'פתיחת עסק', 'עסק חדש'],
  '/tools/website-trust-check': ['אתר מזויף', 'אתר אמין', 'חנות מזויפת', 'אבטחת אתר', 'SSL', 'פישינג', 'הונאה'],
  '/tools/suspicious-link-checker': ['קישור חשוד', 'הודעת SMS', 'פישינג', 'דיוג', 'התחזות', 'סייבר', 'אבטחת מידע'],
  '/tools/domain-lookup': ['דומיין', 'שם מתחם', 'רישום דומיין', 'co.il', 'DNS', 'אחסון אתרים', 'מייל עסקי'],
  '/tools/backlink-checker': ['קישורים נכנסים', 'קישורים חיצוניים', 'בניית קישורים', 'בקלינקים', 'backlinks'],
  '/tools/website-speed-test': ['מהירות אתר', 'מהירות טעינה', 'אתר איטי', 'Core Web Vitals', 'PageSpeed', 'LCP', 'וורדפרס איטי'],
  '/tools/color-code-converter': ['עיצוב', 'מיתוג', 'צבע', 'נגישות', 'ux'],
  '/tools/micro-business-calculator': ['עוסק זעיר', 'עסק זעיר', 'עוסק פטור'],
  '/tools/employer-cost-calculator': ['עלות מעסיק', 'עלות עובד', 'גיוס'],
  '/tools/capital-gains-tax-calculator': ['רווח הון', 'מניות'],
  '/tools/authorized-dealer-check': ['עוסק מורשה', 'בחירת ספק'],
  '/tools/email-domain-check': ['spf', 'dmarc', 'dkim', 'ספאם', 'התחזות', 'אימייל מרקטינג'],
  '/tools/domain-prices-israel': ['דומיין', 'אחסון', 'כמה עולה אתר'],
  '/tools/business/business-payback': ['החזר השקעה', 'roi', 'כדאיות'],
  '/tools/business/break-even': ['נקודת איזון', 'תמחור'],
  '/tools/business/ad-roas': ['roas', 'קמפיין', 'פרסום ממומן'],
  '/tools/business/customer-ltv-cac': ['ltv', 'cac', 'עלות לליד'],
  '/tools/final-settlement-calculator': ['גמר חשבון', 'פיטורים', 'התפטרות'],
  '/tools/end-of-employment-rights': ['פיטורים', 'התפטרות', 'אבטלה'],
  '/tools/resignation-letter-generator': ['התפטרות', 'הודעה מוקדמת'],
  '/tools/image-upscaler': ['תמונות', 'איכות תמונה', 'webp'],
  '/tools/background-remover': ['תמונות מוצר', 'קטלוג', 'חנות'],
  '/tools/face-blur': ['פרטיות', 'תיקון 13', 'תמונות'],
  '/tools/severance-pay-calculator': ['פיצויי פיטורים', 'פיטורים', 'סיום העסקה', 'סעיף 14', 'עובדים', 'משאבי אנוש'],
  '/tools/overtime-pay-calculator': ['שעות נוספות', 'שכר שעתי', 'עבודה בשבת', 'נוכחות', 'עובדים', 'שכר'],
  '/tools/bill-split-tip-calculator': ['מסעדה', 'טיפ', 'חלוקת חשבון', 'סועדים', 'חשבון', 'שירות'],
  '/tools/unit-price-calculator': ['מחיר ליחידה', 'מבצע', 'השוואת מחירים', 'סופרמרקט', 'הנחה', 'קניות'],
  '/tools/purchase-tax-calculator': ['מס רכישה', 'דירה יחידה', 'דירה שנייה', 'רכישת דירה', 'נדל"ן', 'משכנתא'],
  '/tools/tax-credit-points-calculator': ['נקודות זיכוי', 'מס הכנסה', 'תלוש שכר', 'החזר מס', 'עולה חדש', 'חייל משוחרר'],
  '/tools/currency': ['שער', 'מטבע', 'דולר', 'יורו', 'חו״ל', 'טיסה', 'בשקלים'],
  '/tools/bank-branch-lookup': ['סניף בנק', 'מספר סניף', 'קוד בנק', 'העברה בנקאית', 'בנק', 'IBAN'],
}

const MAX_TOOLS = 3

function seedOffset(seed: string): number {
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 100000
  }
  return hash
}

export function relatedTools(haystack: string, seed: string): ToolEntry[] {
  const text = haystack.toLowerCase()
  const offset = seedOffset(seed)
  return tools
    .map((tool, index) => ({
      tool,
      score: (TOOL_KEYWORDS[tool.path] ?? []).filter((keyword) => text.includes(keyword)).length,
      order: (index + offset) % tools.length,
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, MAX_TOOLS)
    .map((entry) => entry.tool)
}
