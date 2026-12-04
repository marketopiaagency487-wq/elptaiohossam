// ============================================================
//  مشروعات لافيستا — كل مشروع = صفحة مستقلة
//  "/" = الباتيو فيدا | "/el-patio-riva" | "/lavista-ras-el-hekma"
// ============================================================

export type IconName =
  | "Building2" | "Store" | "Baby" | "Dumbbell" | "Footprints" | "Car" | "Trees" | "ShieldCheck"
  | "Waves" | "Sun" | "Umbrella" | "Droplets" | "Bike" | "Coffee";

export type Unit = {
  id: string; name: string; latin: string; image: string; area: string; extra?: string;
  priceFrom: string; priceTo?: string; sold?: boolean; onRequest?: boolean;
};

export type Project = {
  slug: string; path: string;
  name: string; nameAr: string; latin: string; tagline: string;
  location: string; city: string;
  theme: Record<string, string>;
  img: string; // images folder
  provisional?: boolean; // أسعار من السوق لحد ما توصل المادة الرسمية
  seo: { title: string; description: string; keywords: string[] };
  waMsg: string;
  hero: { h1: string; h1b: string; lead: string; stats: [string, string][] };
  about: { title: string; titleB: string; body: string; tiles: [string, string][]; badge: string };
  facts: { label: string; value: string }[];
  units: Unit[];
  chips: string[];
  payment: {
    headline: string; headlineB: string; intro: string;
    steps: { pct: string; title: string; sub: string }[];
    note?: string;
    calc: { min: number; max: number; upfront: number[]; upfrontLabel: string; baseYears: number; years: number[]; extraRate: number };
  };
  lifestyle: { image: string; title: string; latin: string }[];
  lifestyleIntro: string;
  amenities: { icon: IconName; label: string }[];
  cta: { eyebrow: string; h: string; hb: string; sub: string };
  loc: { title: string; body: string; tiles: { title: string; sub: string }[]; near: string[]; map: string };
  faqs: { q: string; a: string }[];
};

const lavista = {
  vida: { deep: "#2c3823", ink: "#1b2216", accent: "#9c7c4c", gold: "#e6d3a8", tint: "#e5e9d6", cta: "#4a5c32", "cta-2": "#3a4a26", cream: "#f5f1e6", sand: "#e9e0cc" },
  riva: { deep: "#1f3a3d", ink: "#132527", accent: "#a8754a", gold: "#ecd3ab", tint: "#e0ebe8", cta: "#2f6b66", "cta-2": "#24524e", cream: "#f5f1ea", sand: "#e8dfd0" },
  rh: { deep: "#0d3550", ink: "#0a2233", accent: "#b48c55", gold: "#f0d9a8", tint: "#dcebf3", cta: "#1d6f99", "cta-2": "#165676", cream: "#f6f2ea", sand: "#ebe2d2" },
};

const vida: Project = {
  slug: "vida", path: "/",
  name: "El Patio Vida", nameAr: "الباتيو فيدا", latin: "EL PATIO VIDA", tagline: "BY LA VISTA",
  location: "التجمع السادس — القاهرة الجديدة", city: "New Cairo — 6th Settlement",
  theme: lavista.vida, img: "/images/vida",
  seo: {
    title: "الباتيو فيدا لافيستا التجمع السادس | أسعار 2026 ونظام السداد — El Patio Vida",
    description: "كمبوند الباتيو فيدا من لافيستا في التجمع السادس على 51 فدان: شقق 3 غرف تبدأ من 11.68 مليون، أرضي بجاردن وبنتهاوس بروف، 5% مقدم وتقسيط حتى 8 سنين، استلام 3 سنين.",
    keywords: ["الباتيو فيدا", "الباتيو فيدا لافيستا", "كمبوند الباتيو فيدا", "لافيستا التجمع السادس", "El Patio Vida", "El Patio Vida La Vista", "أسعار الباتيو فيدا"],
  },
  waMsg: "مرحباً، أريد معرفة الأسعار والمساحات المتاحة في الباتيو فيدا - لافيستا التجمع السادس",
  hero: {
    h1: "الباتيو فيدا من لافيستا", h1b: "حياة أهدى وسط 51 فدان خضرة",
    lead: "شقق 3 غرف، أرضي بجاردن وبنتهاوس 4 غرف بروف في أحدث مشروعات لافيستا بالتجمع السادس — 5% مقدم وتقسيط حتى 8 سنين.",
    stats: [["11.68 مليون", "تبدأ الأسعار من"], ["5%", "مقدم فقط"], ["8 سنين", "تقسيط"]],
  },
  about: {
    title: "كمبوند الباتيو فيدا — ", titleB: "التجمع السادس",
    body: "أحدث حلقة في سلسلة الباتيو من لافيستا للتطوير العقاري: مجتمع سكني على 51 فدان في قلب التجمع السادس، مباني منخفضة ومتوسطة الارتفاع تفصلها مساحات خضراء واسعة، مع 3 كلوب هاوس ومنطقة تجارية وجراج تحت الأرض. الباتيو فيدا لافيستا مصمم لعائلات بتدور على الهدوء من غير ما تبعد عن محور محمد نجيب والتجمع الخامس.",
    tiles: [["51", "فدان"], ["3", "كلوب هاوس"], ["3", "سنين للاستلام"]],
    badge: "The Patio Series",
  },
  facts: [
    { label: "مساحة المشروع", value: "51 فدان" },
    { label: "التشطيب", value: "نصف تشطيب" },
    { label: "باقة التشطيب", value: "15 ألف / م² (اختياري)" },
    { label: "الاستلام", value: "3 سنين" },
    { label: "الصيانة", value: "8% — تُقسط حتى الاستلام" },
    { label: "جراج تحت الأرض", value: "450 ألف جنيه" },
  ],
  units: [
    { id: "3br-typical", name: "شقة 3 غرف — دور متكرر", latin: "TYPICAL FLOOR", image: "unit-typical.jpg", area: "158 – 214 م²", priceFrom: "11.68", priceTo: "17.65" },
    { id: "3br-ground", name: "شقة 3 غرف أرضي بجاردن", latin: "GROUND FLOOR", image: "unit-ground.jpg", area: "158 – 214 م²", extra: "جاردن 30 م²", priceFrom: "12.51", priceTo: "18.71" },
    { id: "4br-penthouse", name: "بنتهاوس 4 غرف", latin: "PENTHOUSE", image: "unit-penthouse.jpg", area: "158 – 214 م²", extra: "روف 100 م²", priceFrom: "14.76", priceTo: "22.8" },
    { id: "5br-duplex", name: "دوبلكس أرضي 5 غرف", latin: "GROUND DUPLEX", image: "unit-duplex.jpg", area: "336 م²", extra: "جاردن 30 م²", priceFrom: "", sold: true },
  ],
  chips: ["شقة 3 غرف", "أرضي بجاردن", "بنتهاوس 4 غرف", "دوبلكس (قائمة انتظار)"],
  payment: {
    headline: "5% مقدم ", headlineB: "وتقسيط على 8 سنين",
    intro: "نظام سداد الباتيو فيدا مقسم بحيث أول 10% تتدفع على 6 شهور، والباقي أقساط متساوية.",
    steps: [
      { pct: "5%", title: "مقدم التعاقد", sub: "عند التوقيع" },
      { pct: "2.5%", title: "بعد 3 شهور", sub: "الدفعة الثانية" },
      { pct: "2.5%", title: "بعد 6 شهور", sub: "الدفعة الثالثة" },
      { pct: "90%", title: "على 8 سنين", sub: "أقساط متساوية بدون فوائد" },
    ],
    note: "متاح التقسيط حتى 10 سنين مع فائدة 6% عن كل سنة إضافية بعد الـ 8 سنين.",
    calc: { min: 11_680_000, max: 22_800_000, upfront: [0.05, 0.025, 0.025], upfrontLabel: "بعد 3 و 6 شهور", baseYears: 8, years: [8, 9, 10], extraRate: 0.06 },
  },
  lifestyle: [
    { image: "life-clubhouse.jpg", title: "3 كلوب هاوس", latin: "CLUBHOUSES" },
    { image: "life-kids.jpg", title: "مسطحات مائية ونوافير", latin: "WATER FEATURES" },
    { image: "life-gym.jpg", title: "مساحات داخلية واسعة", latin: "INTERIORS" },
    { image: "life-jogging.jpg", title: "ممرات جري وسط الخضرة", latin: "JOGGING TRACKS" },
  ],
  lifestyleIntro: "كل اللي تحتاجه عيلتك جوه الكمبوند — من الكلوب هاوس للمنطقة التجارية وممرات الجري.",
  amenities: [
    { icon: "Building2", label: "3 كلوب هاوس" }, { icon: "Store", label: "منطقة تجارية" },
    { icon: "Baby", label: "مناطق ألعاب أطفال" }, { icon: "Dumbbell", label: "جيم" },
    { icon: "Footprints", label: "ممرات جري" }, { icon: "Car", label: "جراج تحت الأرض" },
    { icon: "Trees", label: "مساحات خضراء واسعة" }, { icon: "ShieldCheck", label: "أمن وبوابات 24/7" },
  ],
  cta: { eyebrow: "LIMITED UNITS", h: "الأسعار بتتحرك مع كل مرحلة", hb: "احجز بسعر الإطلاق الحالي", sub: "الدوبلكس اتباع بالكامل — والمتاح من البنتهاوس والأرضي بجاردن محدود." },
  loc: {
    title: "موقع الباتيو فيدا — قلب التجمع السادس",
    body: "الباتيو فيدا لافيستا في التجمع السادس بالقاهرة الجديدة، على محور محمد نجيب ومحور جمال عبد الناصر، وقريب من التجمع الخامس والجامعة الأمريكية والعاصمة الإدارية.",
    tiles: [
      { title: "محور محمد نجيب", sub: "اتصال مباشر بقلب القاهرة الجديدة" },
      { title: "الجامعة الأمريكية", sub: "على مقربة من AUC" },
      { title: "المربع الذهبي", sub: "بالقرب من التجمع الخامس" },
      { title: "محور جمال عبد الناصر", sub: "وصول سريع للعاصمة الإدارية" },
    ],
    near: ["التجمع الخامس", "شارع التسعين الجنوبي", "هايد بارك", "ميدتاون", "العاصمة الإدارية", "الطريق الدائري الأوسطي"],
    map: "https://www.google.com/maps?q=El+Patio+Vida+La+Vista+New+Cairo&output=embed",
  },
  faqs: [
    { q: "أين يقع كمبوند الباتيو فيدا؟", a: "الباتيو فيدا من لافيستا يقع في التجمع السادس بالقاهرة الجديدة، على محور محمد نجيب وبالقرب من التجمع الخامس والجامعة الأمريكية والمربع الذهبي." },
    { q: "كم تبدأ أسعار الباتيو فيدا؟", a: "تبدأ أسعار الشقق 3 غرف من حوالي 11.68 مليون جنيه للدور المتكرر، والأرضي بجاردن من 12.51 مليون، والبنتهاوس 4 غرف من 14.76 مليون جنيه (أسعار استرشادية قابلة للتغيير)." },
    { q: "ما هو نظام السداد في الباتيو فيدا لافيستا؟", a: "5% مقدم، ثم 2.5% بعد 3 شهور و2.5% بعد 6 شهور، والباقي على 8 سنين. ومتاح حتى 10 سنين مع فائدة 6% عن كل سنة إضافية." },
    { q: "ما هي مساحات الوحدات المتاحة؟", a: "الشقق 3 غرف والبنتهاوس 4 غرف بمساحات من 158 إلى 214 م²، الأرضي بجاردن 30 م²، والبنتهاوس بروف 100 م². الدوبلكس 5 غرف (336 م²) مباع بالكامل حالياً." },
    { q: "ما هو موعد الاستلام ونوع التشطيب؟", a: "الاستلام بعد 3 سنين، والوحدات نصف تشطيب مع باقة تشطيب اختيارية بسعر 15 ألف جنيه للمتر." },
    { q: "ما هي خدمات كمبوند الباتيو فيدا؟", a: "المشروع على 51 فدان ويضم 3 كلوب هاوس، منطقة تجارية، مناطق ألعاب للأطفال، جيم، ممرات جري، وجراج تحت الأرض." },
  ],
};

const riva: Project = {
  slug: "riva", path: "/el-patio-riva",
  name: "El Patio Riva", nameAr: "الباتيو ريفا", latin: "EL PATIO RIVA", tagline: "BY LA VISTA",
  location: "التجمع السادس — الدائري الأوسطي", city: "New Cairo — 6th Settlement",
  theme: lavista.riva, img: "/images/riva",
  seo: {
    title: "الباتيو ريفا لافيستا التجمع السادس | أسعار 2026 ونظام السداد — El Patio Riva",
    description: "كمبوند الباتيو ريفا من لافيستا في التجمع السادس: شقق من 85 م² تبدأ من 5.955 مليون، شقق 2 و3 غرف وبنتهاوس، 10% على 6 شهور والباقي على 8 سنين، استلام 2030.",
    keywords: ["الباتيو ريفا", "الباتيو ريفا لافيستا", "كمبوند الباتيو ريفا", "El Patio Riva", "لافيستا التجمع السادس", "أسعار الباتيو ريفا", "شقق الباتيو ريفا"],
  },
  waMsg: "مرحباً، أريد معرفة الأسعار والمساحات المتاحة في الباتيو ريفا - لافيستا التجمع السادس",
  hero: {
    h1: "الباتيو ريفا من لافيستا", h1b: "75 فدان ونسبة بناء 16% بس",
    lead: "شقق من غرفة لـ 3 غرف وبنتهاوس في التجمع السادس على الدائري الأوسطي — 5% مقدم وتقسيط على 8 سنين، استلام 2030.",
    stats: [["5.955 مليون", "تبدأ الأسعار من"], ["5%", "مقدم فقط"], ["8 سنين", "تقسيط"]],
  },
  about: {
    title: "كمبوند الباتيو ريفا — ", titleB: "حياة على الخضرة",
    body: "الباتيو ريفا هو مشروع لافيستا الجديد في التجمع السادس على مساحة 75 فدان، بنسبة بناء 16% فقط والباقي لاندسكيب وحمامات سباحة وممرات مزروعة بأشجار الجاكاراندا. شقق نصف تشطيب من 85 م² لـ 158 م²، وأرضي بجاردن خاص، وبنتهاوس — أقل سعر دخول في سلسلة الباتيو.",
    tiles: [["75", "فدان"], ["16%", "نسبة البناء"], ["2030", "الاستلام"]],
    badge: "The Patio Series",
  },
  facts: [
    { label: "مساحة المشروع", value: "75 فدان" },
    { label: "نسبة البناء", value: "16%" },
    { label: "التشطيب", value: "نصف تشطيب" },
    { label: "المساحات", value: "85 – 158 م²" },
    { label: "الاستلام", value: "2030" },
    { label: "ريسيل", value: "متاح بتسليم 2029" },
  ],
  units: [
    { id: "1br", name: "شقة غرفة نوم", latin: "1 BEDROOM", image: "unit-typical.jpg", area: "85 م²", extra: "2 حمام", priceFrom: "5.955", priceTo: "6.38" },
    { id: "2br", name: "شقة غرفتين", latin: "2 BEDROOMS", image: "unit-ground.jpg", area: "125 – 128 م²", extra: "2 حمام", priceFrom: "8.8", priceTo: "10.19" },
    { id: "3br", name: "شقة 3 غرف", latin: "3 BEDROOMS", image: "unit-penthouse.jpg", area: "156 – 158 م²", extra: "2 – 3 حمام", priceFrom: "11.3", priceTo: "11.9" },
    { id: "penthouse", name: "بنتهاوس 3 و 4 غرف", latin: "PENTHOUSE", image: "unit-duplex.jpg", area: "125 – 156 م²", extra: "روف خاص", priceFrom: "10.5", priceTo: "13.5" },
  ],
  chips: ["شقة غرفة", "شقة غرفتين", "شقة 3 غرف", "بنتهاوس"],
  payment: {
    headline: "5% مقدم ", headlineB: "وتقسيط على 8 سنين",
    intro: "أول 10% بتتدفع على 6 شهور، والـ 90% الباقية أقساط ربع سنوية متساوية على 8 سنين — مثال: شقة غرفتين 8.8 مليون = قسط 247,500 كل 3 شهور.",
    steps: [
      { pct: "5%", title: "مقدم التعاقد", sub: "عند التوقيع" },
      { pct: "2.5%", title: "بعد 3 شهور", sub: "مع القسط الأول" },
      { pct: "2.5%", title: "بعد 6 شهور", sub: "مع القسط التاني" },
      { pct: "90%", title: "على 8 سنين", sub: "أقساط ربع سنوية متساوية" },
    ],
    note: "متاح وحدات ريسيل بتسليم أقرب (2029) وأنظمة سداد مختلفة — اسأل المستشار عن المتاح.",
    calc: { min: 5_955_000, max: 13_500_000, upfront: [0.05, 0.025, 0.025], upfrontLabel: "بعد 3 و 6 شهور", baseYears: 8, years: [8], extraRate: 0 },
  },
  lifestyle: [
    { image: "life-clubhouse.jpg", title: "لاونج وبرجولات", latin: "OUTDOOR LOUNGES" },
    { image: "life-kids.jpg", title: "ممرات الجاكاراندا والنوافير", latin: "JACARANDA WALK" },
    { image: "life-gym.jpg", title: "أرضي بجاردن خاص", latin: "PRIVATE GARDENS" },
    { image: "life-jogging.jpg", title: "حمامات سباحة", latin: "POOLS" },
  ],
  lifestyleIntro: "84% من أرض المشروع لاندسكيب وحمامات سباحة ومساحات مفتوحة — مساحة تتنفس فيها عيلتك.",
  amenities: [
    { icon: "Trees", label: "84% مساحات خضراء" }, { icon: "Droplets", label: "حمامات سباحة ونوافير" },
    { icon: "Building2", label: "كلوب هاوس" }, { icon: "Coffee", label: "مطاعم وكافيهات" },
    { icon: "Store", label: "منطقة تجارية" }, { icon: "Baby", label: "مناطق أطفال" },
    { icon: "Footprints", label: "ممرات جري ودراجات" }, { icon: "ShieldCheck", label: "أمن 24/7" },
  ],
  cta: { eyebrow: "NEW LAUNCH", h: "أقل سعر دخول في سلسلة الباتيو", hb: "شقتك من 5.955 مليون", sub: "5% مقدم وقسط ربع سنوي من 247,500 — والمتاح بيتحرك بسرعة." },
  loc: {
    title: "موقع الباتيو ريفا — التجمع السادس",
    body: "الباتيو ريفا في الحي الرابع بالتجمع السادس على الطريق الدائري الأوسطي بجوار كمبوند كريسنت ووك، مع وصول سريع للتجمع الخامس والعاصمة الإدارية.",
    tiles: [
      { title: "الدائري الأوسطي", sub: "على الطريق مباشرة" },
      { title: "الحي الرابع", sub: "التجمع السادس" },
      { title: "التجمع الخامس", sub: "دقائق من المشروع" },
      { title: "العاصمة الإدارية", sub: "وصول سريع" },
    ],
    near: ["كريسنت ووك", "التجمع الخامس", "محور محمد نجيب", "العاصمة الإدارية", "مدينتي"],
    map: "https://www.google.com/maps?q=El+Patio+Riva+La+Vista+New+Cairo&output=embed",
  },
  faqs: [
    { q: "أين يقع كمبوند الباتيو ريفا؟", a: "الباتيو ريفا من لافيستا في الحي الرابع بالتجمع السادس على الطريق الدائري الأوسطي بجوار كمبوند كريسنت ووك." },
    { q: "كم تبدأ أسعار الباتيو ريفا؟", a: "الشقة غرفة نوم 85 م² من 5.955 مليون، الغرفتين 125 م² من 8.8 مليون، الـ 3 غرف 156 م² من 11.3 مليون، والبنتهاوس من 10.5 مليون (أسعار استرشادية قابلة للتغيير)." },
    { q: "ما هو نظام السداد في الباتيو ريفا؟", a: "5% مقدم، و2.5% بعد 3 شهور، و2.5% بعد 6 شهور، والباقي أقساط ربع سنوية متساوية على 8 سنين." },
    { q: "ما هي مساحات الوحدات؟", a: "من 85 م² للغرفة، 125 – 128 م² للغرفتين، 156 – 158 م² للـ 3 غرف، والبنتهاوس من 125 لـ 156 م²." },
    { q: "إمتى الاستلام ونوع التشطيب؟", a: "الاستلام 2030 من المطور، والوحدات نصف تشطيب. ومتاح وحدات ريسيل بتسليم 2029." },
  ],
};

const rh: Project = {
  slug: "ras-el-hekma", path: "/lavista-ras-el-hekma",
  name: "La Vista Ras El Hekma", nameAr: "لافيستا رأس الحكمة", latin: "LA VISTA RAS EL HEKMA", tagline: "NORTH COAST",
  location: "رأس الحكمة — الساحل الشمالي", city: "Ras El Hekma — North Coast",
  theme: lavista.rh, img: "/images/ras-el-hekma",
  seo: {
    title: "لافيستا رأس الحكمة الساحل الشمالي | أسعار الشاليهات والتوين هاوس 2026 — La Vista Ras El Hekma",
    description: "لافيستا رأس الحكمة: شاليهات لاجونا وسيفيا من 14.98 مليون بتقسيط 7 سنين، وشاليهات وتوين هاوس جاهزة للاستلام من 13 مليون — على شاطئ 800 متر في خليج رأس الحكمة.",
    keywords: ["لافيستا رأس الحكمة", "قرية لافيستا رأس الحكمة", "لاجونا لافيستا رأس الحكمة", "سيفيا لافيستا", "La Vista Ras El Hekma", "شاليهات رأس الحكمة", "أسعار لافيستا رأس الحكمة"],
  },
  waMsg: "مرحباً، أريد معرفة الأسعار والمتاح في لافيستا رأس الحكمة - الساحل الشمالي",
  hero: {
    h1: "لافيستا رأس الحكمة", h1b: "استلم دلوقتي أو قسّط 7 سنين",
    lead: "شاليهات وتوين هاوس على شاطئ رملي في خليج رأس الحكمة — وحدات جاهزة للاستلام في المرحلة المسكونة، ولاجونا وسيفيا بتقسيط حتى 7 سنين.",
    stats: [["13 مليون", "جاهز للاستلام من"], ["10%", "مقدم"], ["7 سنين", "تقسيط"]],
  },
  about: {
    title: "قرية لافيستا رأس الحكمة — ", titleB: "الساحل الشمالي",
    body: "لافيستا رأس الحكمة قرية متكاملة في خليج رأس الحكمة، امتداد لقرية لافيستا باي بواجهة شاطئ حوالي 800 متر. المرحلة الأولى اتسلمت ومسكونة فعلاً، والمراحل الجديدة لاجونا وسيفيا بتقدم شاليهات بتشطيب كامل وتسليم 2028 – 2029 — في أسرع مناطق الساحل نمواً بعد مشروع مدينة رأس الحكمة.",
    tiles: [["800 م", "واجهة شاطئ"], ["جاهز", "مرحلة مسلّمة"], ["7", "سنين تقسيط"]],
    badge: "Mediterranean Living",
  },
  facts: [
    { label: "الموقع", value: "خليج رأس الحكمة" },
    { label: "الواجهة البحرية", value: "حوالي 800 متر" },
    { label: "أنواع الوحدات", value: "شاليه / توين هاوس" },
    { label: "الاستلام", value: "فوري / 2028 / 2029" },
    { label: "المقدم", value: "10%" },
    { label: "التقسيط", value: "7 سنين ربع سنوي" },
  ],
  units: [
    { id: "laguna", name: "شاليه لاجونا — غرفتين", latin: "LAGUNA · 2029", image: "unit-typical.jpg", area: "120 – 135 م²", extra: "تقسيط 7 سنين", priceFrom: "14.98", priceTo: "17.58" },
    { id: "seavia", name: "شاليه سيفيا — غرفتين", latin: "SEAVIA · 2028", image: "unit-penthouse.jpg", area: "145 م²", extra: "تقسيط 7 سنين", priceFrom: "16.8" },
    { id: "ready-chalet", name: "شاليه جاهز للاستلام", latin: "READY TO MOVE", image: "unit-ground.jpg", area: "110 م² · غرفتين", extra: "كاش", priceFrom: "13", priceTo: "16.5" },
    { id: "ready-twin", name: "توين هاوس جاهز للاستلام", latin: "TWIN HOUSE", image: "unit-duplex.jpg", area: "140 م² · 3 غرف", extra: "كاش", priceFrom: "14", priceTo: "16.5" },
  ],
  chips: ["شاليه لاجونا", "شاليه سيفيا", "شاليه جاهز", "توين هاوس جاهز"],
  payment: {
    headline: "10% مقدم ", headlineB: "والباقي على 7 سنين",
    intro: "شاليهات لاجونا وسيفيا من المطور: 10% مقدم و90% أقساط ربع سنوية متساوية على 7 سنين — مثال: شاليه 14.98 مليون = قسط 481,500 كل 3 شهور.",
    steps: [
      { pct: "10%", title: "مقدم التعاقد", sub: "شاليهات المطور" },
      { pct: "90%", title: "على 7 سنين", sub: "28 قسط ربع سنوي" },
      { pct: "2028", title: "تسليم سيفيا", sub: "شاليه 145 م²" },
      { pct: "2029", title: "تسليم لاجونا", sub: "شاليهات 120 – 135 م²" },
    ],
    note: "عايز تستلم فوراً؟ متاح شاليهات 110 م² وتوين هاوس 140 م² جاهزة في المرحلة المسلّمة بنظام كاش من 13 مليون.",
    calc: { min: 14_980_000, max: 17_580_000, upfront: [0.10], upfrontLabel: "عدد الأقساط", baseYears: 7, years: [7], extraRate: 0 },
  },
  lifestyle: [
    { image: "life-clubhouse.jpg", title: "شاطئ رملي 800 متر", latin: "BEACHFRONT" },
    { image: "life-kids.jpg", title: "توين هاوس بحمام سباحة خاص", latin: "PRIVATE POOLS" },
    { image: "life-gym.jpg", title: "تشطيب كامل بمستوى فندقي", latin: "FULLY FINISHED" },
    { image: "life-jogging.jpg", title: "مرحلة مسلّمة ومسكونة", latin: "DELIVERED" },
  ],
  lifestyleIntro: "صيف كامل جوه القرية — بحر، حمامات سباحة، كلوب هاوس ومطاعم، ومرحلة مسكونة فعلاً.",
  amenities: [
    { icon: "Waves", label: "شاطئ رملي خاص" }, { icon: "Droplets", label: "لاجونات وحمامات سباحة" },
    { icon: "Building2", label: "كلوب هاوس" }, { icon: "Coffee", label: "مطاعم وكافيهات" },
    { icon: "Store", label: "منطقة تجارية" }, { icon: "Baby", label: "مناطق أطفال" },
    { icon: "Bike", label: "ممشى ودراجات" }, { icon: "ShieldCheck", label: "أمن 24/7" },
  ],
  cta: { eyebrow: "READY TO MOVE", h: "صيف 2027 في شاليهك", hb: "وحدات جاهزة للاستلام من 13 مليون", sub: "الوحدات الجاهزة عددها محدود — واللاجونا والسيفيا بتقسيط 7 سنين." },
  loc: {
    title: "موقع لافيستا رأس الحكمة",
    body: "القرية في خليج رأس الحكمة بالساحل الشمالي على طريق الإسكندرية – مطروح، كامتداد لقرية لافيستا باي، وقريبة من مشروع مدينة رأس الحكمة الجديدة.",
    tiles: [
      { title: "خليج رأس الحكمة", sub: "أهدى مياه في الساحل" },
      { title: "طريق إسكندرية – مطروح", sub: "على الطريق الساحلي" },
      { title: "لافيستا باي", sub: "امتداد مباشر للقرية" },
      { title: "مدينة رأس الحكمة", sub: "بجوار المشروع القومي" },
    ],
    near: ["لافيستا باي", "العلمين الجديدة", "مرسى مطروح", "مطار العلمين", "مدينة رأس الحكمة"],
    map: "https://www.google.com/maps?q=La+Vista+Ras+El+Hekma+North+Coast&output=embed",
  },
  faqs: [
    { q: "أين تقع قرية لافيستا رأس الحكمة؟", a: "في خليج رأس الحكمة بالساحل الشمالي على طريق الإسكندرية – مطروح، كامتداد لقرية لافيستا باي بواجهة شاطئ حوالي 800 متر." },
    { q: "كم أسعار شاليهات لافيستا رأس الحكمة؟", a: "شاليهات لاجونا غرفتين 120 – 135 م² من 14.98 لـ 17.58 مليون، وسيفيا 145 م² بـ 16.8 مليون بالتقسيط. والشاليهات الجاهزة 110 م² من 13 لـ 16.5 مليون كاش (أسعار استرشادية)." },
    { q: "ما هو نظام السداد؟", a: "10% مقدم والباقي أقساط ربع سنوية على 7 سنين لشاليهات المطور، والوحدات الجاهزة بنظام كاش." },
    { q: "هل في وحدات جاهزة للاستلام؟", a: "أيوه، المرحلة الأولى مسلّمة ومسكونة، ومتاح شاليهات 110 م² وتوين هاوس 140 م² 3 غرف جاهزة للاستلام الفوري." },
    { q: "إمتى تسليم لاجونا وسيفيا؟", a: "سيفيا تسليم 2028، ولاجونا تسليم 2029." },
  ],
};

export const projects = { vida, riva, rh };
export const projectList: Project[] = [vida, riva, rh];
