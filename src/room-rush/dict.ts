/* Room Rush landing page (/he/room-rush/, /en/room-rush/): all copy, both languages.
   Facts come from the game's store listing and spec (room-rush repo: docs/store/listing,
   docs/spec.md, docs/marketing/landing-site/STORYBOARD.md). Nothing here is invented proof:
   no ratings, counts or quotes. Calories are an estimate, as the game itself says. */

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=il.co.idone.roomrush';

export const RR_DICT = {
  he: {
    meta: {
      title: 'Room Rush · משחק ריצה שמשחקים עם כל הגוף',
      description:
        'מעמידים את הטלפון מול הסלון, וקופצים, מתכופפים וזזים הצידה לפי המוזיקה. משחק ריצה ואימון קרדיו לאנדרואיד, בלי שלט, בלי חיישן ובלי ציוד.',
    },
    a11y: {
      skip: 'דלגו לתוכן',
      motionOff: 'השבת אנימציות',
      motionOn: 'הפעל אנימציות',
      langSwitch: 'English',
      langAria: 'Switch to English',
      soundOn: 'הפעלת מוזיקה',
      soundOff: 'השתקת מוזיקה',
      roomAlt: 'סלון בערב: ספה, מנורה דולקת, טלוויזיה כבויה, וטלפון על מעמד מתחתיה.',
      playerAlt: 'אותו סלון, ושחקן עומד על השטיח מול הטלפון.',
      afterAlt: 'אותו סלון. הטלוויזיה מראה מסלול ריצה בשקיעה, והשחקן באמצע קפיצה.',
      trackAlt: 'מסך מהמשחק: הרץ על מסלול בעיר בשקיעה.',
      pipLabel: 'חלון המצלמה: שלד התנועה',
      qrAlt: 'קוד QR לדף המשחק ב-Google Play',
    },
    nav: { play: 'ל-Google Play', privacy: 'פרטיות', by: 'פותח ב-iDone' },
    hero: {
      eyebrow: 'משחק ריצה · אימון קרדיו · אנדרואיד',
      title: 'הסלון שלך הוא המסלול.',
      sub: 'מעמידים את הטלפון מולכם, לוקחים צעד אחורה, ומשחקים עם כל הגוף.',
      scroll: 'גללו',
    },
    wake: {
      title: 'בלי שלט. בלי חיישן. רק הטלפון.',
      sub: 'טלוויזיה? רשות. המשחק בנוי כך שיהיה נוח לשחק בטלפון לבד.',
    },
    dive: {
      title: 'עומדים. מתחילים לרוץ במקום.',
      sub: 'המצלמה הקדמית רואה איך אתם זזים, והרץ זז איתכם.',
    },
    lanes: {
      title: 'שלושה מסלולים. אתם בוחרים באיזה.',
      sub: 'צעד הצידה, והרץ מחליף מסלול.',
    },
    remote: {
      label: 'הגוף הוא השלט',
      title: 'קופצים, והרץ קופץ.',
      lines: ['קופצים, והרץ קופץ.', 'יורדים לסקוואט, והרץ מתכופף.', 'זזים הצידה, והרץ מחליף מסלול.'],
      moves: { jump: 'קפיצה', squat: 'סקוואט', step: 'צעד הצידה' },
      note: 'השלד בחלון המצלמה הוא הקלטה אמיתית של שחקן מהמשחק: נקודות בלבד, בלי תמונה.',
    },
    beat: {
      label: 'על הביט',
      title: 'כל מכשול מגיע על הביט.',
      sub: 'קופצים מעל הנמוכים, מתכופפים מתחת לגבוהים, עוקפים את מה שחוסם, ואוספים מטבעות בדרך. הגוף לומד את הקצב.',
      sound: 'נגנו את המוזיקה',
      soundStop: 'עצרו את המוזיקה',
    },
    workout: {
      label: 'אימון אמיתי',
      title: 'מכ-3 דקות ועד כ-12. בסוף, רואים מה עשיתם.',
      programs: [
        { name: 'ספרינט קצר', text: 'שיר אחד' },
        { name: 'אימון יומי', text: '2 שירים' },
        { name: 'קרדיו מלא', text: '4 שירים' },
      ],
      levels: 'שלוש רמות: קל, בינוני וקשה.',
      summaryTitle: 'סיכום אימון',
      summary: ['דקות פעילות', 'קלוריות (הערכה)', 'דיוק', 'קפיצות, סקוואטים ומעברי מסלול'],
      chooseAlt: 'מסך בחירת האימון במשחק.',
      summaryAlt: 'מסך סיכום האימון במשחק.',
    },
    worlds: {
      label: 'עולמות ורצים',
      title: 'עיר בשקיעה. קניון מדברי. שלושה רצים.',
      sub: 'לכל עולם מוזיקה, נוף ומכשולים משלו. פותחים רצים ועולמות במטבעות שאוספים בריצה.',
      city: 'עיר בשקיעה',
      desert: 'קניון מדברי',
      runners: ["ריצ'י", 'הספרינטרית', 'אסטרו'],
      cityAlt: 'ריצה בעיר בשקיעה, מתוך המשחק.',
      desertAlt: 'ריצה בקניון המדברי, מתוך המשחק.',
    },
    privacy: {
      label: 'פרטיות',
      title: 'המצלמה נשארת אצלכם.',
      sub: 'התמונה מהמצלמה מעובדת בטלפון. היא לא נשמרת ולא נשלחת לשום מקום. רק נקודות התנועה מגיעות למשחק.',
      link: 'מדיניות הפרטיות',
    },
    finale: {
      title: 'הסלון כבר מוכן. ואתם?',
      sub: 'Room Rush חינמי, לאנדרואיד.',
      cta: 'הורידו ב-Google Play',
      qr: 'סרקו בטלפון',
    },
    footer: { rights: 'Room Rush. פותח ב-iDone Technologies.', home: 'לאתר iDone' },
  },
  en: {
    meta: {
      title: 'Room Rush · The runner you play with your whole body',
      description:
        'Stand your phone up facing the room, then jump, squat and step aside to the music. A runner game and cardio workout for Android. No remote, no sensor, no equipment.',
    },
    a11y: {
      skip: 'Skip to content',
      motionOff: 'Turn off animations',
      motionOn: 'Turn on animations',
      langSwitch: 'עברית',
      langAria: 'עברו לעברית',
      soundOn: 'Play music',
      soundOff: 'Mute music',
      roomAlt: 'A living room in the evening: a sofa, a lit lamp, a TV that is off, and a phone on a stand below it.',
      playerAlt: 'The same room, with a player standing on the rug facing the phone.',
      afterAlt: 'The same room. The TV shows a running track at sunset, and the player is mid-jump.',
      trackAlt: 'A screen from the game: the runner on a sunset city track.',
      pipLabel: 'Camera window: the movement skeleton',
      qrAlt: 'QR code for the game on Google Play',
    },
    nav: { play: 'Google Play', privacy: 'Privacy', by: 'Made by iDone' },
    hero: {
      eyebrow: 'Runner game · Cardio workout · Android',
      title: 'Your room is the track.',
      sub: 'Stand your phone up, take a step back, and play with your whole body.',
      scroll: 'Scroll',
    },
    wake: {
      title: 'No remote. No sensor. Just your phone.',
      sub: 'A TV? Optional. The game is built to play well on the phone alone.',
    },
    dive: {
      title: 'Stand up. Start running in place.',
      sub: 'The front camera sees how you move, and the runner moves with you.',
    },
    lanes: {
      title: 'Three lanes. You pick which.',
      sub: 'Step aside, and the runner changes lanes.',
    },
    remote: {
      label: 'Your body is the remote',
      title: 'Jump, and your runner jumps.',
      lines: ['Jump, and your runner jumps.', 'Squat, and it ducks.', 'Step aside, and it changes lanes.'],
      moves: { jump: 'Jump', squat: 'Squat', step: 'Side step' },
      note: 'The skeleton in the camera window is a real recording of a player from the game: points only, no image.',
    },
    beat: {
      label: 'On the beat',
      title: 'Every obstacle lands on the beat.',
      sub: 'Jump over the low ones, duck under the high ones, get around the ones in your way, and collect coins as you go. Your body learns the rhythm.',
      sound: 'Play the music',
      soundStop: 'Stop the music',
    },
    workout: {
      label: 'A real workout',
      title: 'About 3 to 12 minutes. Then see what you did.',
      programs: [
        { name: 'Short Sprint', text: '1 song' },
        { name: 'Daily Workout', text: '2 songs' },
        { name: 'Full Cardio', text: '4 songs' },
      ],
      levels: 'Three levels: easy, medium and hard.',
      summaryTitle: 'Workout summary',
      summary: ['Active minutes', 'Calories (estimate)', 'Accuracy', 'Jumps, squats and lane changes'],
      chooseAlt: 'The workout chooser in the game.',
      summaryAlt: 'The workout summary in the game.',
    },
    worlds: {
      label: 'Worlds and runners',
      title: 'A sunset city. A desert canyon. Three runners.',
      sub: 'Each world has its own music, scenery and obstacles. Unlock runners and worlds with the coins you collect.',
      city: 'Sunset City',
      desert: 'Desert Canyon',
      runners: ['Richie', 'The Sprinter', 'Astro'],
      cityAlt: 'A run in the sunset city, from the game.',
      desertAlt: 'A run in the desert canyon, from the game.',
    },
    privacy: {
      label: 'Privacy',
      title: 'The camera stays with you.',
      sub: 'The camera image is processed on your phone. It is never saved and never sent anywhere. Only the movement points reach the game.',
      link: 'Privacy policy',
    },
    finale: {
      title: 'Your room is ready. Are you?',
      sub: 'Room Rush is free, for Android.',
      cta: 'Get it on Google Play',
      qr: 'Scan with your phone',
    },
    footer: { rights: 'Room Rush. Made by iDone Technologies.', home: 'iDone website' },
  },
} as const;

export type RRLocale = keyof typeof RR_DICT;
