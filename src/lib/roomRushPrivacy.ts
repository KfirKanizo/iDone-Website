import type { Locale } from '@/i18n';

/**
 * Privacy policy of the game Room Rush (Android), published at /<locale>/room-rush/privacy/.
 * Google Play links to this page from the game's listing and from inside the game, so the address
 * must stay stable. The text describes what the game does; change it before the game changes.
 */
export type PolicyBlock = { h: string } | { p: string } | { ul: string[] };

export interface AppPolicy {
  title: string;
  h1: string;
  description: string;
  updatedLabel: string;
  /** ISO date for <time>, and the same date as readers see it. */
  updatedIso: string;
  updatedText: string;
  blocks: PolicyBlock[];
}

const UPDATED_ISO = '2026-12-01';
const DEVELOPER = 'Kfir Kanizo';
const CONTACT = 'support@idone.co.il';
const GOOGLE_PARTNERS = 'https://policies.google.com/technologies/partner-sites';

const link = (href: string) => `<a href="${href}" dir="ltr">${href}</a>`;
const mail = `<a href="mailto:${CONTACT}" dir="ltr">${CONTACT}</a>`;

const en: AppPolicy = {
  title: 'Room Rush · Privacy policy',
  h1: 'Room Rush: Privacy Policy',
  description: 'What the game Room Rush uses, what leaves your phone, and what does not.',
  updatedLabel: 'Last updated',
  updatedIso: UPDATED_ISO,
  updatedText: '1 December 2026',
  blocks: [
    { p: `Room Rush ("the game") is made by ${DEVELOPER} ("we"). This page says what information the game uses, what leaves your phone, and what does not.` },

    { h: 'In short' },
    { ul: [
      'The camera picture is used on your phone only, to see how you move. It is never saved and never sent anywhere.',
      'The game has no accounts. Your progress stays on your phone.',
      "The game shows ads from Google. Google's ad software collects some information from your phone to show and measure ads.",
      "The game sends anonymous usage statistics, such as that a workout was played and how it went, to help us improve it. You can switch this off in the game's settings.",
      'Purchases are made through Google Play. We never see your payment details.',
    ] },

    { h: 'The camera' },
    { p: 'The game uses the front camera to follow the position of your body while you play, so that your runner moves as you do. Each picture is processed on your phone, in real time, to find the position of your body, and is then discarded. No picture or video is saved on your phone, and none is sent to us or to anyone else. The positions of your body are kept only in the phone\'s memory while you play.' },
    { p: 'You can refuse the camera permission. The game can then be played by touch.' },

    { h: 'What is kept on your phone' },
    { ul: [
      'Your settings: language, level, the chosen workout, and the delay you set for screen mirroring.',
      'Your progress: coins, the runners and worlds you opened, and whether you removed the ads.',
      'Your weight, only if you choose to enter it. It is used only to estimate the calories of a workout.',
      'Numbers that fit the game to you, measured when you stand in front of the camera, such as your height in the picture. They are numbers, not pictures.',
      'A few counts the game needs, such as how many videos you watched today.',
    ] },
    { p: "All of this stays on your phone. We do not receive it. Removing the game, or clearing its data in your phone's settings, deletes it." },

    { h: 'Ads' },
    { p: "The game shows ads through Google AdMob. To show ads, measure them and prevent fraud, Google's software in the game collects and shares with Google:" },
    { ul: [
      "Your phone's advertising ID and similar device identifiers.",
      'Your IP address, from which a general location, such as a city or a country, can be estimated.',
      'How you use the game and the ads: for example when the game is opened, and which ads are shown, watched or pressed.',
      'Diagnostic information: for example crash reports, how long the game takes to start, and the model and Android version of the phone.',
    ] },
    { p: `Google sends this information encrypted. How Google uses it is described here: ${link(GOOGLE_PARTNERS)}` },
    { p: "In countries where the law asks for it, such as those of the European Economic Area and the United Kingdom, the game asks for your choice about personalised ads before any ad is shown, and you can change that choice later in the game's settings." },
    { p: "On any phone you can reset or delete your advertising ID, and switch off personalised ads, in the phone's settings under Google, Ads." },

    { h: 'Usage statistics' },
    { p: "To learn how the game is played and where it fails, the game sends anonymous events to PostHog, an analytics service that works for us. An event says, for example, that the game was opened, that a workout started or ended, which program, level and world were played, how many obstacles of each kind were passed or missed, how smoothly the game ran, or that a setting was changed. With each event go the model of the phone, its Android version, the game's version, and a random number made on your phone, which tells one installation from another and does not say who you are. If the game's code fails, a report of the error is sent in the same way. PostHog also sees the IP address the events come from, from which a country and a city can be estimated." },
    { p: 'These events never hold the camera picture, the positions of your body, your weight, your name or your advertising ID.' },
    { p: 'You can switch the statistics off at any time: Settings, Privacy, "Anonymous usage data". Nothing is sent while it is off.' },

    { h: 'Purchases' },
    { p: 'Coin packs and removing the ads are bought through Google Play. Google handles the payment. We do not receive your name, your card or any other payment detail; the game only learns from Google Play that a purchase was made, so it can give you what you bought.' },

    { h: 'Children' },
    { p: 'Room Rush is for players aged 13 and over. It is not directed at children under 13, and we do not knowingly collect information from children under 13.' },

    { h: 'Who receives information' },
    { p: 'We do not sell information. Two parties receive information because of the game: Google, as described under "Ads" and "Purchases", and PostHog, which keeps the anonymous usage statistics for us, as described under "Usage statistics".' },

    { h: 'Your choices' },
    { ul: [
      "Refuse or withdraw the camera permission in your phone's settings.",
      "Do not enter your weight, or change it at any time in the game's settings.",
      "Reset or delete your advertising ID in your phone's settings.",
      "Switch the anonymous usage statistics off in the game's settings, under Privacy.",
      'Delete everything the game keeps by clearing its data or removing it.',
    ] },

    { h: 'Changes to this policy' },
    { p: 'If the game changes in a way that affects your privacy, we will update this page and its date before the change reaches you.' },

    { h: 'Contact' },
    { p: `Questions about this policy: ${mail}` },
  ],
};

const he: AppPolicy = {
  title: 'Room Rush · מדיניות פרטיות',
  h1: 'Room Rush: מדיניות פרטיות',
  description: 'באיזה מידע המשחק Room Rush משתמש, מה יוצא מהטלפון שלכם ומה לא.',
  updatedLabel: 'עדכון אחרון',
  updatedIso: UPDATED_ISO,
  updatedText: '1 בדצמבר 2026',
  blocks: [
    { p: `את המשחק Room Rush ("המשחק") מפתח ${DEVELOPER} ("אנחנו"). הדף הזה מסביר באיזה מידע המשחק משתמש, מה יוצא מהטלפון שלכם ומה לא.` },

    { h: 'בקצרה' },
    { ul: [
      'התמונה מהמצלמה משמשת רק בטלפון שלכם, כדי לראות איך אתם זזים. היא לא נשמרת ולא נשלחת לשום מקום.',
      'אין במשחק חשבונות. ההתקדמות שלכם נשארת בטלפון.',
      'המשחק מציג פרסומות של Google. תוכנת הפרסומות של Google אוספת מידע מסוים מהטלפון כדי להציג ולמדוד פרסומות.',
      'המשחק שולח נתוני שימוש אנונימיים, למשל שאימון שוחק ואיך הוא עבר, כדי שנוכל לשפר אותו. אפשר לכבות את זה בהגדרות המשחק.',
      'רכישות נעשות דרך Google Play. אנחנו לא רואים את פרטי התשלום שלכם.',
    ] },

    { h: 'המצלמה' },
    { p: 'המשחק משתמש במצלמה הקדמית כדי לעקוב אחרי תנוחת הגוף בזמן המשחק, כך שהרץ זז כמוכם. כל תמונה מעובדת בטלפון שלכם, בזמן אמת, כדי למצוא את תנוחת הגוף, ואז נמחקת. שום תמונה או סרטון לא נשמרים בטלפון, ושום דבר לא נשלח אלינו או לגורם אחר. נתוני התנוחה נשמרים רק בזיכרון הטלפון בזמן המשחק.' },
    { p: 'אפשר לסרב להרשאת המצלמה. במקרה כזה אפשר לשחק במגע.' },

    { h: 'מה נשמר בטלפון' },
    { ul: [
      'ההגדרות שלכם: שפה, רמת קושי, האימון שנבחר, וההשהיה שקבעתם לשיקוף מסך.',
      'ההתקדמות שלכם: מטבעות, השחקנים והעולמות שפתחתם, והאם הסרתם את הפרסומות.',
      'המשקל שלכם, רק אם בחרתם להזין אותו. הוא משמש רק להערכת הקלוריות של אימון.',
      'מספרים שמתאימים את המשחק אליכם ונמדדים כשאתם עומדים מול המצלמה, למשל הגובה שלכם בתמונה. אלה מספרים ולא תמונות.',
      'כמה ספירות שהמשחק צריך, למשל בכמה סרטונים צפיתם היום.',
    ] },
    { p: 'כל זה נשאר בטלפון שלכם ואינו מגיע אלינו. הסרת המשחק, או מחיקת הנתונים שלו בהגדרות הטלפון, מוחקת את הכול.' },

    { h: 'פרסומות' },
    { p: 'המשחק מציג פרסומות דרך Google AdMob. כדי להציג פרסומות, למדוד אותן ולמנוע הונאות, התוכנה של Google שבתוך המשחק אוספת ומשתפת עם Google:' },
    { ul: [
      'מזהה הפרסום של הטלפון ומזהי מכשיר דומים.',
      'כתובת ה-IP, שממנה אפשר להעריך מיקום כללי, כמו עיר או מדינה.',
      'איך אתם משתמשים במשחק ובפרסומות: למשל מתי המשחק נפתח, ואילו פרסומות הוצגו, נצפו או נלחצו.',
      'מידע אבחוני: למשל דוחות קריסה, כמה זמן לוקח למשחק לעלות, ודגם הטלפון וגרסת האנדרואיד.',
    ] },
    { p: `המידע נשלח ל-Google בצורה מוצפנת. איך Google משתמשת בו מוסבר כאן: ${link(GOOGLE_PARTNERS)}` },
    { p: 'במדינות שבהן החוק דורש זאת, כמו מדינות האזור הכלכלי האירופי ובריטניה, המשחק מבקש את בחירתכם לגבי פרסומות מותאמות אישית לפני שמוצגת פרסומת כלשהי, ואפשר לשנות את הבחירה אחר כך בהגדרות המשחק.' },
    { p: 'בכל טלפון אפשר לאפס או למחוק את מזהה הפרסום, ולכבות פרסומות מותאמות אישית, בהגדרות הטלפון תחת Google, מודעות.' },

    { h: 'נתוני שימוש' },
    { p: 'כדי להבין איך משחקים במשחק ואיפה הוא נכשל, המשחק שולח אירועים אנונימיים ל-PostHog, שירות אנליטיקה שעובד עבורנו. אירוע אומר, למשל, שהמשחק נפתח, שאימון התחיל או הסתיים, באיזו תוכנית, רמה ועולם שיחקו, כמה מכשולים מכל סוג עברו או התפספסו, כמה חלק המשחק רץ, או שהגדרה שונתה. עם כל אירוע נשלחים דגם הטלפון, גרסת האנדרואיד, גרסת המשחק, ומספר אקראי שנוצר בטלפון שלכם, שמבדיל בין התקנה להתקנה ואינו אומר מי אתם. אם קוד המשחק נכשל, נשלח באותה דרך דיווח על השגיאה. בנוסף, שירות PostHog רואה את כתובת ה-IP שממנה מגיעים האירועים, וממנה אפשר להעריך מדינה ועיר.' },
    { p: 'האירועים האלה אף פעם לא כוללים את התמונה מהמצלמה, את תנוחת הגוף, את המשקל, את השם או את מזהה הפרסום שלכם.' },
    { p: 'אפשר לכבות את נתוני השימוש בכל רגע: הגדרות, פרטיות, "נתוני שימוש אנונימיים". כשזה כבוי, שום דבר לא נשלח.' },

    { h: 'רכישות' },
    { p: 'חבילות מטבעות והסרת הפרסומות נרכשות דרך Google Play, ו-Google מטפלת בתשלום. אנחנו לא מקבלים את שמכם, את פרטי הכרטיס או כל פרט תשלום אחר. המשחק רק מקבל מ-Google Play אישור שרכישה בוצעה, כדי לתת לכם את מה שקניתם.' },

    { h: 'ילדים' },
    { p: 'המשחק Room Rush מיועד לגילאי 13 ומעלה. הוא אינו מכוון לילדים מתחת לגיל 13, ואנחנו לא אוספים ביודעין מידע מילדים מתחת לגיל 13.' },

    { h: 'מי מקבל מידע' },
    { p: 'אנחנו לא מוכרים מידע. שני גורמים מקבלים מידע בגלל המשחק: Google, כמתואר בסעיפים "פרסומות" ו"רכישות", ו-PostHog, ששומר עבורנו את נתוני השימוש האנונימיים, כמתואר בסעיף "נתוני שימוש".' },

    { h: 'הבחירות שלכם' },
    { ul: [
      'לסרב להרשאת המצלמה או לבטל אותה בהגדרות הטלפון.',
      'לא להזין משקל, או לשנות אותו בכל רגע בהגדרות המשחק.',
      'לאפס או למחוק את מזהה הפרסום בהגדרות הטלפון.',
      'לכבות את נתוני השימוש האנונימיים בהגדרות המשחק, תחת פרטיות.',
      'למחוק את כל מה שהמשחק שומר, על ידי מחיקת הנתונים שלו או הסרתו.',
    ] },

    { h: 'שינויים במדיניות' },
    { p: 'אם המשחק ישתנה באופן שמשפיע על הפרטיות שלכם, נעדכן את הדף הזה ואת התאריך שלו לפני שהשינוי יגיע אליכם.' },

    { h: 'יצירת קשר' },
    { p: `שאלות על המדיניות הזאת: ${mail}` },
  ],
};

export const ROOM_RUSH_PRIVACY: Record<Locale, AppPolicy> = { he, en };
