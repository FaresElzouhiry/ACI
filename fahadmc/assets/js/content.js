/* =====================================================================
   FAHAD MC — محتوى الموقع
   كل الأرقام والأعمال والجهات والحسابات تتعدّل من هنا فقط.
   ---------------------------------------------------------------------
   • الأعمال (works): الترتيب هنا = الترتيب في الموقع (الأهم أولًا).
       video: { type: "youtube", id: "xxxx" }
              { type: "tiktok",  id: "7312345678901234567" }
              { type: "mp4",     src: "assets/video/file.mp4" }
       poster: "assets/img/works/xxx.webp"   (صورة الغلاف، اختياري)
   • الجهات (clients): logo: "assets/img/clients/xxx.svg" — لو فاضي يظهر الاسم.
   • الحسابات (accounts): أي حساب الرابط بتاعه فاضي ما بيظهرش.
   ===================================================================== */

window.SITE = {
  contact: {
    whatsapp: "",            // بالصيغة الدولية بدون + أو مسافات، مثال: 9665XXXXXXXX
    email: ""                // مثال: hello@fahadmc.com
  },

  hero: {
    photo: ""                // صورة فهد الاحترافية، مثال: assets/img/fahad.webp
  },

  stats: [
    { value: 240000, suffix: "+", ar: "متابع على تيك توك",            en: "TikTok followers" },
    { value: 75000,  suffix: "+", ar: "متابع على إنستغرام",           en: "Instagram followers" },
    { value: 53000,  suffix: "+", ar: "اشتراك في المجتمعات الرقمية",   en: "Digital community members" },
    { value: 70,     suffix: "+", ar: "فعالية ومشاركة",               en: "Events & appearances" },
    { value: 400,    suffix: "+", ar: "متدرب ومتدربة",                en: "Trainees" },
    { value: 6,      suffix: "+", ar: "سنوات من الخبرة",              en: "Years of experience" }
  ],

  works: [
    { ar: "الحفل السنوي",                       en: "Annual Ceremony",                     org_ar: "المركز الوطني للفعاليات", org_en: "National Events Center", video: null, poster: "" },
    { ar: "الحفل السنوي",                       en: "Annual Ceremony",                     org_ar: "مُزن للذكاء الاصطناعي",   org_en: "Mozn AI",                video: null, poster: "" },
    { ar: "الحفل السنوي",                       en: "Annual Ceremony",                     org_ar: "تري للتأمين",            org_en: "Tree Insurance",         video: null, poster: "" },
    { ar: "الحفل السنوي",                       en: "Annual Ceremony",                     org_ar: "ذيب لتأجير السيارات",     org_en: "Theeb Rent a Car",       video: null, poster: "" },
    { ar: "فعالية الموظفين",                    en: "Staff Event",                         org_ar: "المجال العربي",          org_en: "Al Majal Al Arabi",      video: null, poster: "" },
    { ar: "تعليق صوتي",                         en: "Voice-over",                          org_ar: "موسم الدرعية",           org_en: "Diriyah Season",         video: null, poster: "" },
    { ar: "برنامج المسابقات Family Feud",       en: "Family Feud Competition Show",        org_ar: "",                      org_en: "",                       video: null, poster: "" },
    { ar: "فعالية الأمن السيبراني",             en: "Cybersecurity Event",                 org_ar: "",                      org_en: "",                       video: null, poster: "" },
    { ar: "حفل جوائز باللغة الإنجليزية",        en: "English-language Awards Ceremony",    org_ar: "",                      org_en: "",                       video: null, poster: "" },
    { ar: "حوار مع خبير الذكاء الاصطناعي د. سعود المحيذيب", en: "In conversation with AI expert Dr. Saud Al-Muhaidib", org_ar: "", org_en: "", video: null, poster: "" },
    { ar: "جلسة أسئلة وأجوبة مع تنفيذيي تري",   en: "Q&A with Tree executives",            org_ar: "تري للتأمين",            org_en: "Tree Insurance",         video: null, poster: "" },
    { ar: "حصة في مهارات الإلقاء",              en: "Public Speaking Class",               org_ar: "",                      org_en: "",                       video: null, poster: "" }
  ],
  worksVisible: 6,           // عدد الأعمال اللي بتظهر قبل "عرض المزيد"

  clients: [
    { ar: "المركز الوطني للفعاليات", en: "National Events Center", logo: "" },
    { ar: "مُزن",                    en: "Mozn",                   logo: "" },
    { ar: "تري",                     en: "Tree",                   logo: "" },
    { ar: "ذيب",                     en: "Theeb",                  logo: "" },
    { ar: "المجال العربي",            en: "Al Majal Al Arabi",      logo: "" }
  ],

  accounts: [
    { id: "tiktok",    name: "TikTok",    handle: "@FAHADMC1",         url: "https://www.tiktok.com/@fahadmc1" },
    { id: "instagram", name: "Instagram", handle: "",                  url: "" },
    { id: "linkedin",  name: "LinkedIn",  handle: "fahadaalqahtani",   url: "https://www.linkedin.com/in/fahadaalqahtani" },
    { id: "snapchat",  name: "Snapchat",  handle: "fahadmc1",          url: "https://www.snapchat.com/add/fahadmc1" },
    { id: "youtube",   name: "YouTube",   handle: "",                  url: "" },
    { id: "telegram",  name: "Telegram",  handle: "",                  url: "" },
    { id: "whatsapp",  name: "WhatsApp",  handle: "",                  url: "" }
  ]
};
