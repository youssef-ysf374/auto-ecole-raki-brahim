/* ==========================================================
   AUTO ÉCOLE RAKI BRAHIM — script.js
   JavaScript pur (aucune dépendance).
   Sommaire :
   0. Configuration (coordonnées, prix)   6. Accordéon FAQ
   1. Traductions arabes (FR = texte HTML) 7. Scroll reveal
   2. Langue FR / AR + RTL                 8. Slider d'avis
   3. Liens, textes et prix configurables  9. Formulaire → WhatsApp
   4. Navigation mobile                   10. Initialisation
   5. Défilement doux, lien actif
   ========================================================== */

/* ----------------------------------------------------------
   0. CONFIGURATION — MODIFIEZ UNIQUEMENT CE BLOC
   Ces valeurs sont appliquées à tous les liens WhatsApp,
   téléphone, e-mail, adresse et carte du site.
   ---------------------------------------------------------- */
const CONFIG = {
  schoolName: { fr: "Auto École Raki Brahim", ar: "مدرسة تعليم السياقة راقي ابراهيم" },
  phoneDisplay: "06 15 40 94 06",          // texte affiché
  phoneIntl: "+212615409406",              // lien tel:
  whatsappNumber: "212615409406",          // format international, sans + ni espaces
  email: "autoibrahim23@gmail.com",
  address: {
    fr: "Quartier Gauthier, Rue Taha Hussein, 2ème étage, Appartement 4, Casablanca, Maroc",
    ar: "حي غوتييه، زنقة طه حسين، الطابق الثاني، الشقة 4، الدار البيضاء، المغرب"
  },
  mapsUrl: "https://maps.app.goo.gl/tigphM8bJyAvRasQA",   // lien « Voir sur Google Maps »
  defaultMessage: {
    fr: "Bonjour Auto École Raki Brahim, je souhaite avoir des informations sur vos formations.",
    ar: "مرحباً، أرغب في الحصول على معلومات حول تكويناتكم."
  }
};

/* Prix promotionnels fournis : Permis B 2 800 MAD (au lieu de 3 500 MAD),
   Permis A 2 240 MAD (au lieu de 3 200 MAD).
   La validité de l'offre n'est pas confirmée : passez `promoActive` à true
   UNIQUEMENT si l'offre est encore valable. Sinon le site affiche un message
   neutre « contactez-nous pour les tarifs ». Aucun prix n'est affiché pour A1. */
const PRICING = {
  promoActive: false,
  items: {
    B: { now: "2 800", before: "3 500" },
    A: { now: "2 240", before: "3 200" }
  }
};

(function () {
  "use strict";

  /* ---------- Utilitaires ---------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;

  let lang = "fr"; // langue active

  /* ----------------------------------------------------------
     1. TRADUCTIONS
     Le français est le texte déjà présent dans index.html.
     Ci-dessous : la version arabe, clé par clé (data-i18n).
     ---------------------------------------------------------- */
  const AR = {
    "meta.title": "مدرسة تعليم السياقة راقي ابراهيم — رخص السيارة والدراجة النارية والشاحنة بالدار البيضاء",
    "meta.desc": "مدرسة تعليم السياقة راقي ابراهيم، حي غوتييه بالدار البيضاء: رخصة B (سيارة)، رخصتا A وA1 (دراجة نارية)، رخصة الشاحنة، دروس التجديد والسياقة المرافَقة. تقييم Google 4.9/5.",
    "skip": "انتقل إلى المحتوى",
    "logo.aria": "مدرسة تعليم السياقة راقي ابراهيم — الرئيسية",
    "nav.aria": "التنقل الرئيسي",
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "خدماتنا",
    "nav.courses": "التكوينات",
    "nav.why": "لماذا نحن",
    "nav.faq": "الأسئلة الشائعة",
    "nav.contact": "اتصل بنا",
    "nav.cta": "التسجيل",

    "hero.eyebrow": "الدار البيضاء · حي غوتييه",
    "hero.h1": 'تعلّم السياقة <span class="accent">بكل ثقة.</span>',
    "hero.lead": "تكوين مهني في السياقة بالدار البيضاء، للسيارة والدراجة النارية والشاحنة، مع مؤطرين صبورين وبيداغوجيين ومنصتين.",
    "hero.cta1": "سجّل الآن",
    "hero.cta2": "اكتشف تكويناتنا",
    "hero.t1": "مواكبة مهنية",
    "hero.t2": "رخص السيارة والدراجة النارية والشاحنة",
    "hero.t3": 'تقييم Google <bdi dir="ltr">4.9/5</bdi>',
    "hero.fc.t": 'تقييم Google <bdi dir="ltr">4.9/5</bdi>',
    "hero.fc.s": "أكثر من 200 تقييم",

    "hl.1t": "مؤطرون بيداغوجيون",
    "hl.1d": "صبر وإنصات وشروحات واضحة.",
    "hl.2t": "سيارة ودراجة نارية وشاحنة",
    "hl.2d": "جميع الأصناف في مدرسة واحدة.",
    "hl.3t": "فريق محترف",
    "hl.3d": "استقبال ودود وعمل جاد.",
    "hl.4t": 'تقييم Google <bdi dir="ltr">4.9/5</bdi>',
    "hl.4d": "أكثر من 200 تقييم من المتعلمين.",

    "about.badge": "تقييم Google · أكثر من 200",
    "about.eyebrow": "من نحن",
    "about.h2": "مدرسة سياقة تُنصت إليكم، لتتعلموا بثقة",
    "about.p1": "<strong>مدرسة تعليم السياقة راقي ابراهيم</strong> ترحب بكم في حي غوتييه بالدار البيضاء لتكوينكم في رخصة السيارة (B) ورخصة الدراجة النارية (A وA1).",
    "about.p2": "يعتمد فريقنا على البيداغوجية والصبر والإنصات: يُواكَب كل متعلم ويُحضَّر بعناية للامتحان، في مقر نظيف ومريح.",
    "about.c1": "مؤطرون بيداغوجيون وصبورون ومنصتون",
    "about.c2": "سيارة ودراجة نارية وشاحنة في مدرسة واحدة",
    "about.c3": "تحضير دقيق للامتحان",
    "about.cta": "اتصل بنا",

    "svc.eyebrow": "خدماتنا",
    "svc.h2": "كل ما تحتاجونه لإنجاح تعلمكم",
    "svc.p": "من رخصة السيارة إلى رخصتي الدراجة النارية والشاحنة، عرض واضح لتعلم السياقة.",
    "svc.1t": "رخصة B — سيارة",
    "svc.1d": "تكوين على سياقة السيارات للحصول على رخصة السيارة.",
    "svc.2t": "رخصة A — دراجة نارية",
    "svc.2d": "تكوين لرخصة سياقة الدراجة النارية.",
    "svc.3t": "رخصة A1 — دراجة نارية",
    "svc.3d": "تكوين على الدراجة النارية TVS Raider 125.",
    "svc.4t": "دروس التجديد",
    "svc.4d": "جدّدوا معارفكم وممارستكم في السياقة.",
    "svc.5t": "السياقة المرافَقة",
    "svc.5d": "تعلّم تدريجي مع مواكبة إلى جانبكم.",

    "crs.eyebrow": "تكويناتنا",
    "crs.h2": "طوّروا مهاراتكم في السياقة",
    "crs.tag": "سيارة · دراجة نارية · شاحنة",
    "crs.h3": "رخصة السيارة والدراجة النارية والشاحنة، بمواكبة مناسبة",
    "crs.p": "تُحضّركم مدرسة تعليم السياقة راقي ابراهيم لرخص السيارة (B) والدراجة النارية (A وA1) والشاحنة مع فريق محترف ومرحّب ومنصت.",
    "crs.note": "لمعرفة الأسعار الحالية وشروط التسجيل والمواعيد المتاحة، تواصلوا معنا مباشرة.",
    "crs.cta": "اطلب معلومات",
    "crs.c1h": "رخصة B — سيارة",
    "crs.c1i1": "تكوين على سياقة السيارات",
    "crs.c1i2": "مواكبة من مؤطر بيداغوجي",
    "crs.c2h": "رخصتا A وA1 — دراجة نارية",
    "crs.c2i1": "رخصة A: رخصة سياقة الدراجة النارية",
    "crs.c2i2": "رخصة A1: تكوين على TVS Raider 125",
    "price.neutral": "الأسعار عند الطلب: تواصلوا معنا",

    "why.eyebrow": "لماذا تختارونا",
    "why.h2": "لماذا تختارون مدرسة تعليم السياقة راقي ابراهيم؟",
    "why.p": "ستة أسباب لتثقوا بنا في رخصتكم.",
    "why.1t": "مؤطرون بيداغوجيون وصبورون",
    "why.1d": "شروحات واضحة وإنصات دائم في كل حصة.",
    "why.2t": "فريق مرحّب ومحترف",
    "why.2d": "استقبال ودود وتنظيم جاد.",
    "why.3t": "تحضير دقيق للامتحان",
    "why.3d": "يراجع المؤطرون كل تفصيل ليحضّروكم على أفضل وجه.",
    "why.4t": "رخصة السيارة والدراجة النارية والشاحنة",
    "why.4d": "جميع الأصناف مجتمعة في مدرسة واحدة.",
    "why.5t": "أسعار يراها المتعلمون معقولة",
    "why.5d": "وهذا ما يؤكده عدد من متعلمينا في تقييماتهم.",
    "why.6t": 'تقييم Google <bdi dir="ltr">4.9/5</bdi>',
    "why.6d": "أكثر من 200 تقييم نشرها متعلمونا.",

    "rv.eyebrow": "آراء الزبناء",
    "rv.h2": "ماذا يقول متعلمونا",
    "rv.p": 'تقييم Google: <bdi dir="ltr">4.9/5</bdi> · أكثر من 200 تقييم. هذه مختارات من التقييمات الإيجابية للمتعلمين.',
    "rv.region": "تقييمات المتعلمين",
    "rv.source": "تقييم Google",
    "rv.prev": "التمرير إلى اليسار",
    "rv.next": "التمرير إلى اليمين",
    "rv1.text": "<p>تجربة رائعة مع مدرسة تعليم السياقة راقي ابراهيم! أنصح بها بشدة لجودة التعليم والتوفر، وخاصة لطيبة المؤطر.</p><p>المؤطر بيداغوجي جداً، صبور ومنصت. يأخذ وقته في الشرح بوضوح ويبعث الثقة بسرعة، مما يجعل التعلم أكثر متعة.</p><p>المقر نظيف ومريح جداً، والتنظيم في المستوى.</p><p>شكراً لكل الفريق :)</p>",
    "rv2.text": "<p>أنصح بهذه المدرسة دون تردد. الفريق مرحّب ومحترف جداً ودائماً منصت. التكوين ذو جودة والنصائح قيّمة للتقدم بسرعة وبثقة.</p><p>شكر كبير خاصة لمؤطري، راكي سعيد، على صبره وبيداغوجيته ولطفه طوال فترة تعلمي. بفضل هدوئه وصرامته، تمكنت من مواجهة الطريق بكثير من الطمأنينة وحصلت على رخصتي!</p><p>إذا كنتم تبحثون عن مدرسة سياقة متميزة، فلا تترددوا لحظة!</p>",
    "rv3.text": "<p>مدرسة ممتازة! أنصح بها بشدة لجديتها واحترافيتها وجودة المواكبة. حصلت على الامتحان النظري ورخصة الدراجة النارية من المحاولة الأولى بفضل تحضير جيد ونصائح قيّمة (شكراً زهير). شكر كبير لكل الفريق على دعمه وتأطيره!</p>",
    "rv4.text": "<p>أسعار معقولة.</p><p>تجربة جيدة جداً مع مدرسة راقي، وخاصة مع سعيد في تعلم الدراجة النارية 🏍️. مؤطر صبور، لطيف ومحترف جداً. يشرح جيداً ويبعث الثقة حقاً. شكراً سعيد على المواكبة، أنصح بها بشدة!</p>",
    "rv5.text": "<p>مدرسة ممتازة! كل الفريق محترف، مرحّب ومنصت. شكر كبير وتنويه خاص بسعيد، مؤطر استثنائي، صبور، بيداغوجي ودائماً مشجّع. نصائح وطريقة تدريس لا غبار عليها. يأخذ وقته حقاً في الشرح وتصحيح كل تفصيل ليحضّرنا على أفضل وجه للامتحان. أنصح بهذه المدرسة بنسبة 100%.</p>",
    "rv6.text": "<p>مدرسة رائعة، كل الفريق محترف جداً ومنصت. تنويه خاص بسعيد، وهو مؤطر استثنائي ومنصت ويصحح كل التفاصيل لنكون مستعدين على أفضل وجه للامتحان. أنصح بهذه المدرسة بنسبة 100% لكل من يريد تعلم السياقة في أفضل الظروف!</p>",
    "rv7.text": "<p>أسعار معقولة.</p><p>مدرسة جيدة جداً! عشت تجربة جميلة جداً من البداية إلى النهاية. الفريق مرحّب ومحترف. المؤطرون لطفاء وصبورون، ويأخذون وقتهم في شرح الأمور.</p><p>شكراً جزيلاً.</p>",
    "rv8.text": "<p>مدرسة ممتازة! سعيد محترف جداً، صبور ومنصت. يتكيّف مع حاجيات كل متعلم ويحسن تدبير التوتر ليبعث فينا الثقة. الشروحات واضحة، والأجواء مطمئنة والتقدم سريع. أنصح بشدة كل من يريد تعلم السياقة في أفضل الظروف.</p>",

    "steps.eyebrow": "كيف يتم الأمر",
    "steps.h2": "البدء سهل",
    "steps.1t": "تواصلوا مع مدرسة تعليم السياقة راقي ابراهيم",
    "steps.1d": "اتصلوا بنا أو راسلونا عبر واتساب أو استعملوا الاستمارة.",
    "steps.2t": "اختاروا تكوينكم",
    "steps.2d": "رخصة السيارة أو الدراجة النارية أو الشاحنة، دروس التجديد أو السياقة المرافَقة.",
    "steps.3t": "ابدؤوا بمواكبة حقيقية",
    "steps.3d": "انطلقوا في تعلمكم برفقة مؤطر محترف.",

    "faq.eyebrow": "الأسئلة الشائعة",
    "faq.h2": "أسئلتكم، وأجوبتنا",
    "faq.p": "سؤال آخر؟ راسلونا وسنجيبكم بكل سرور.",
    "faq.cta": "اطرحوا سؤالاً",
    "faq.q1": "كيف أسجّل في مدرسة تعليم السياقة راقي ابراهيم؟",
    "faq.a1": 'تواصلوا معنا عبر الهاتف أو واتساب على الرقم <span data-phone-text></span>، أو عبر البريد الإلكتروني <span data-email-text></span>، أو املؤوا الاستمارة في قسم «اتصل بنا»: ستفتح محادثة واتساب بمعلوماتكم. سنرشدكم بعد ذلك لإتمام تسجيلكم.',
    "faq.q2": "ما هي التكوينات المتاحة؟",
    "faq.a2": "نقدم رخصة B (سيارة)، ورخصة A (دراجة نارية)، ورخصة A1 (تكوين على الدراجة النارية TVS Raider 125)، ورخصة الشاحنة، ودروس التجديد، والسياقة المرافَقة.",
    "faq.q3": "هل تقدمون دروس التجديد والسياقة المرافَقة؟",
    "faq.a3": "نعم، دروس التجديد والسياقة المرافَقة جزء من خدماتنا. تواصلوا معنا للحديث عن حاجياتكم.",
    "faq.q4": "هل يمكن اجتياز رخصة الدراجة النارية؟",
    "faq.a4": "نعم، نقدم رخصة A ورخصة A1 (تكوين على TVS Raider 125). تواصلوا معنا لمعرفة التفاصيل.",
    "faq.q5": "أين توجد مدرستكم؟",
    "faq.a5": "<span data-address-text></span>.",
    "faq.q6": "كيف يمكن التواصل معكم؟",
    "faq.a6": 'عبر الهاتف أو واتساب على الرقم <span data-phone-text></span>، أو عبر البريد الإلكتروني <span data-email-text></span>. للاطلاع على الأسعار والمواعيد وأي تفاصيل أخرى، لا تترددوا في التواصل معنا مباشرة.',

    "contact.eyebrow": "اتصل بنا",
    "contact.h2": "سجّلوا أو اطرحوا أسئلتكم",
    "contact.addr": "العنوان",
    "contact.tel": "الهاتف",
    "contact.mail": "البريد الإلكتروني",
    "contact.wa": "راسلونا على واتساب",
    "contact.map.aria": "عرض الموقع على خرائط Google",
    "contact.map.t": "عرض على خرائط Google",

    "form.h3": "استمارة التسجيل",
    "form.help": "تفتح هذه الاستمارة واتساب مع رسالتكم الجاهزة. لا يتم إرسال أي بيانات إلى خادم.",
    "form.name": "الاسم الكامل",
    "form.name.ph": "الاسم الشخصي والعائلي",
    "form.phone": "رقم الهاتف",
    "form.course": "التكوين المطلوب",
    "form.opt0": "اختاروا تكويناً",
    "form.opt1": "رخصة B — سيارة",
    "form.opt2": "رخصة A — دراجة نارية",
    "form.opt3": "رخصة A1 — دراجة نارية (TVS Raider 125)",
    "form.opt4": "دروس التجديد",
    "form.opt5": "السياقة المرافَقة",
    "form.opt6": "أخرى / لم أقرر بعد",
    "form.msg": 'الرسالة <span class="optional">(اختياري)</span>',
    "form.msg.ph": "سؤال؟ توضيح؟",
    "form.send": "إرسال عبر واتساب",

    "foot.desc": "مدرسة لتعليم السياقة في حي غوتييه بالدار البيضاء. رخص السيارة والدراجة النارية والشاحنة، ودروس التجديد، والسياقة المرافَقة.",
    "foot.nav.aria": "روابط الموقع",
    "foot.nav": "التنقل",
    "foot.svc": "الخدمات",
    "foot.s1": "رخصة B — سيارة",
    "foot.s2": "رخصة A — دراجة نارية",
    "foot.s3": "رخصة A1 — دراجة نارية",
    "foot.s4": "دروس التجديد",
    "foot.s5": "السياقة المرافَقة",
    "foot.contact": "اتصل بنا",
    "foot.copy": '© <span id="year"></span> مدرسة تعليم السياقة راقي ابراهيم. جميع الحقوق محفوظة.',
    "hero.cta3": "موقعنا",
    "crs.all": "تكوين وتدريب لجميع أصناف رخص السياقة.",
    "fie.eyebrow": "سيارة التدريب الخاصة بنا",
    "fie.h2": "تعلّموا السياقة على متن <span class=\"accent-dark\">فورد فييستا</span>",
    "fie.p1": "تُجرى دروس السياقة على متن سيارة فورد فييستا، المعروفة بجودتها الجيدة وراحتها وسهولة التحكم بها.",
    "fie.p2": "سيارة سهلة المناورة، مريحة ومطمئنة، مثالية للتعلّم في ظروف جيدة والاستمتاع بتجربة تعلّم ممتعة، من الدرس الأول إلى الامتحان.",
    "fie.l1": "جودة جيدة",
    "fie.l2": "راحة للمتعلّم",
    "fie.l3": "ملائمة لدروس السياقة",
    "svc.6t": "رخصة الشاحنة — الوزن الثقيل",
    "svc.6d": "تكوين على سياقة الشاحنات مع مرافقة احترافية.",
    "form.optc": "رخصة الشاحنة",
    "foot.s6": "رخصة الشاحنة",
    "lic.moto.t": "رخصة الدراجة النارية",
    "lic.moto.d": "دروس سياقة الدراجة النارية بإشراف مؤطر صبور: التحكم في الدراجة والتوازن والسلامة على الطريق.",
    "lic.auto.t": "رخصة السيارة",
    "lic.auto.d": "دروس سياقة السيارة على متن فورد فييستا للتعلّم بهدوء واكتساب الثقة.",
    "lic.truck.t": "رخصة الشاحنة",
    "lic.truck.d": "تكوين على سياقة الشاحنات الثقيلة مع مرافقة احترافية ملائمة لهذا النوع من المركبات.",
    "wa.float.aria": "تواصلوا مع مدرسة تعليم السياقة راقي ابراهيم عبر واتساب"
  };

  /* Textes utilisés uniquement par le JavaScript */
  const STR = {
    fr: {
      menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu",
      toLang: "عربية", toLangAria: "Passer en arabe", toLangCode: "ar",
      errName: "Veuillez indiquer votre nom complet.",
      errPhone: "Veuillez saisir un numéro de téléphone valide.",
      errCourse: "Veuillez choisir une formation.",
      waHello: "Bonjour", waIntro: "Je souhaite m'inscrire / obtenir des informations.",
      waName: "Nom", waPhone: "Téléphone", waCourse: "Formation souhaitée", waMsg: "Message",
      promoTag: "Offre promotionnelle", promoWas: "au lieu de", currency: "MAD",
      priceLabel: { B: "Permis B", A: "Permis A" }
    },
    ar: {
      menuOpen: "فتح القائمة", menuClose: "إغلاق القائمة",
      toLang: "Français", toLangAria: "التحويل إلى الفرنسية", toLangCode: "fr",
      errName: "يرجى إدخال اسمكم الكامل.",
      errPhone: "يرجى إدخال رقم هاتف صحيح.",
      errCourse: "يرجى اختيار تكوين.",
      waHello: "مرحباً", waIntro: "أرغب في التسجيل / الحصول على معلومات.",
      waName: "الاسم", waPhone: "الهاتف", waCourse: "التكوين المطلوب", waMsg: "الرسالة",
      promoTag: "عرض ترويجي", promoWas: "بدلاً من", currency: "درهم",
      priceLabel: { B: "رخصة B", A: "رخصة A" }
    }
  };

  /** Raccourci : texte JS dans la langue active. */
  const t = (key) => STR[lang][key];

  /** Construit un lien WhatsApp avec un message pré-rempli. */
  function whatsappLink(text) {
    return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" +
      encodeURIComponent(text || CONFIG.defaultMessage[lang]);
  }

  /* ----------------------------------------------------------
     2. COMPOSANT DE PRIX
     Message neutre par défaut ; prix promo seulement si
     PRICING.promoActive === true (voir bloc de configuration).
     ---------------------------------------------------------- */
  function promoHtml(code, l) {
    const s = STR[l], p = PRICING.items[code];
    return '<span class="price-tag">' + s.promoTag + "</span>" +
      '<span class="price-line"><strong class="price-now"><bdi dir="ltr">' + p.now + " " + s.currency + "</bdi></strong> " +
      '<span class="price-was">' + s.promoWas + ' <s><bdi dir="ltr">' + p.before + " " + s.currency + "</bdi></s></span></span>";
  }

  /** À appeler avant la capture des textes français. */
  function applyPricing() {
    if (!PRICING.promoActive) return;
    $$("[data-price]").forEach((el) => {
      const code = el.dataset.price;
      if (!PRICING.items[code]) return;
      const key = "price.promo." + code;
      AR[key] = promoHtml(code, "ar");
      el.dataset.i18n = key;
      el.innerHTML = promoHtml(code, "fr");
      el.classList.add("is-promo");
    });
  }

  /* ----------------------------------------------------------
     3. LIENS ET TEXTES CONFIGURABLES
     ---------------------------------------------------------- */
  function applyConfig() {
    $$("[data-wa]").forEach((el) => {
      const text = lang === "ar" ? el.dataset.waTextAr : el.dataset.waText;
      el.href = whatsappLink(text);
    });
    $$("[data-tel]").forEach((el) => { el.href = "tel:" + CONFIG.phoneIntl; });
    $$("[data-mail]").forEach((el) => { el.href = "mailto:" + CONFIG.email; });
    $$("[data-phone-text]").forEach((el) => { el.textContent = CONFIG.phoneDisplay; el.setAttribute("dir", "ltr"); });
    $$("[data-email-text]").forEach((el) => { el.textContent = CONFIG.email; el.setAttribute("dir", "ltr"); });
    $$("[data-address-text]").forEach((el) => { el.textContent = CONFIG.address[lang]; });
    $$("[data-maps]").forEach((el) => { el.href = CONFIG.mapsUrl; });
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------
     4. LANGUE FR / AR (avec direction RTL)
     ---------------------------------------------------------- */
  const langBtn = $("#lang-switch");

  /** Mémorise le contenu français d'origine (celui du HTML). */
  function captureFrench() {
    $$("[data-i18n]").forEach((el) => { el.dataset.fr = el.innerHTML; });
    $$("[data-i18n-aria]").forEach((el) => { el.dataset.frAria = el.getAttribute("aria-label") || ""; });
    $$("[data-i18n-ph]").forEach((el) => { el.dataset.frPh = el.getAttribute("placeholder") || ""; });
    const desc = $("#meta-desc");
    root.dataset.frTitle = document.title;
    if (desc) root.dataset.frDesc = desc.getAttribute("content") || "";
  }

  function updateMenuLabel() {
    const toggle = $(".menu-toggle");
    if (!toggle) return;
    toggle.setAttribute("aria-label", toggle.getAttribute("aria-expanded") === "true" ? t("menuClose") : t("menuOpen"));
  }

  /* Vérifie que logo + menu + langue tiennent sur une ligne en affichage desktop ;
     sinon on garde le menu hamburger (classe html.nav-compact). */
  function fitNav() {
    const bar = $(".nav-bar");
    const nav = $("#main-nav");
    const toggle = $(".menu-toggle");
    if (!bar || !nav || !toggle) return;
    root.classList.remove("nav-compact");
    if (!window.matchMedia("(min-width: 1240px)").matches) return;

    const cs = getComputedStyle(bar);
    const inner = bar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const kids = Array.from(bar.children).filter((el) => getComputedStyle(el).display !== "none" && el !== toggle);
    const gap = parseFloat(cs.columnGap) || 0;
    const need = kids.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) + gap * (kids.length - 1);

    if (need + 24 > inner) {
      root.classList.add("nav-compact");
    } else if (nav.classList.contains("is-open")) {
      // le menu horizontal reprend la main : on referme le panneau mobile
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      updateMenuLabel();
    }
  }

  function applyLanguage(next) {
    lang = next === "ar" ? "ar" : "fr";
    const isAr = lang === "ar";

    root.lang = lang;
    root.dir = isAr ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = isAr && AR[key] !== undefined ? AR[key] : el.dataset.fr;
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      el.setAttribute("aria-label", isAr && AR[key] !== undefined ? AR[key] : el.dataset.frAria);
    });
    $$("[data-i18n-ph]").forEach((el) => {
      const key = el.dataset.i18nPh;
      el.setAttribute("placeholder", isAr && AR[key] !== undefined ? AR[key] : el.dataset.frPh);
    });

    // Titre de page et description (SEO)
    document.title = isAr ? AR["meta.title"] : root.dataset.frTitle;
    const desc = $("#meta-desc");
    if (desc) desc.setAttribute("content", isAr ? AR["meta.desc"] : root.dataset.frDesc);

    // Bouton de langue : affiche la langue vers laquelle on bascule
    if (langBtn) {
      langBtn.textContent = t("toLang");
      langBtn.setAttribute("aria-label", t("toLangAria"));
      langBtn.setAttribute("lang", t("toLangCode"));
    }

    // Les erreurs de formulaire affichées seraient dans l'ancienne langue
    $$(".field.has-error").forEach((f) => f.classList.remove("has-error"));
    $$(".field-error").forEach((o) => { o.textContent = ""; });

    updateMenuLabel();
    applyConfig(); // réinjecte téléphone, e-mail, adresse, année, liens WhatsApp
    fitNav();      // les textes arabes et français n'ont pas la même largeur

    try { localStorage.setItem("site-lang", lang); } catch (e) { /* stockage indisponible */ }
  }

  function initLanguage() {
    captureFrench();
    let saved = "fr";
    try { saved = localStorage.getItem("site-lang") || "fr"; } catch (e) { /* ignoré */ }
    if (saved === "ar") applyLanguage("ar");
    if (langBtn) {
      langBtn.addEventListener("click", () => applyLanguage(lang === "fr" ? "ar" : "fr"));
    }
  }

  /* ----------------------------------------------------------
     5. NAVIGATION MOBILE (hamburger)
     ---------------------------------------------------------- */
  function initMobileNav() {
    const toggle = $(".menu-toggle");
    const nav = $("#main-nav");
    if (!toggle || !nav) return;

    const desktopQuery = window.matchMedia("(min-width: 1240px)");  // la classe nav-compact est gérée par fitNav()

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      updateMenuLabel();
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Fermeture demandée par le gestionnaire de navigation (clic sur un lien interne)
    document.addEventListener("nav:close", () => setOpen(false));

    // Ferme avec la touche Échap
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Réinitialise si on passe en affichage desktop
    desktopQuery.addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  }

  /* ----------------------------------------------------------
     EN-TÊTE : ombre au défilement
     ---------------------------------------------------------- */
  function initHeaderShadow() {
    const header = $(".site-header");
    if (!header) return;
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ----------------------------------------------------------
     DÉFILEMENT DOUX
     Le CSS (scroll-behavior) gère le défilement ; ici on met
     simplement à jour l'URL et le focus pour l'accessibilité.
     ---------------------------------------------------------- */
  let scrollRaf = 0;
  function headerOffset() {
    const h = $(".site-header");
    return h ? h.getBoundingClientRect().height : 0;
  }
  // Défilement fiable : la destination est recalculée à chaque image,
  // donc un décalage de mise en page (images, animations) ne fait jamais dévier.
  function scrollToTarget(target, opts) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTop = target.id === "accueil";
    const gap = (opts && opts.gap) != null ? opts.gap : 12;
    const dest = () => isTop ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset() - gap);
    cancelAnimationFrame(scrollRaf);
    if (reduce) { window.scrollTo(0, dest()); return; }
    const from = window.scrollY, dur = 650, t0 = performance.now();
    const stop = () => { cancelAnimationFrame(scrollRaf); cleanup(); };
    const cleanup = () => ["wheel", "touchstart", "keydown", "mousedown"].forEach((ev) => window.removeEventListener(ev, stop));
    ["wheel", "touchstart", "keydown", "mousedown"].forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const to = dest();
      window.scrollTo(0, from + (to - from) * e);
      if (k < 1) scrollRaf = requestAnimationFrame(step);
      else { window.scrollTo(0, dest()); cleanup(); }
    };
    scrollRaf = requestAnimationFrame(step);
  }

  function initSmoothScroll() {
    // Un seul écouteur délégué pour tous les liens/boutons internes.
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = e.target.closest && e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id.length < 2) return;
      let target = null;
      try { target = document.getElementById(decodeURIComponent(id.slice(1))); } catch (err) {}
      if (!target) return;
      e.preventDefault();
      document.dispatchEvent(new Event("nav:close"));   // ferme le menu mobile et rend le défilement
      scrollToTarget(target, { gap: target.hasAttribute("data-scroll-gap") ? Number(target.getAttribute("data-scroll-gap")) : 12 });
      history.replaceState(null, "", id);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  /* ----------------------------------------------------------
     LIEN DE NAVIGATION ACTIF
     ---------------------------------------------------------- */
  function initActiveNav() {
    const links = $$(".nav-link");
    const map = new Map();
    links.forEach((l) => {
      const section = $(l.getAttribute("href"));
      if (section) map.set(section, l);
    });
    if (!("IntersectionObserver" in window) || !map.size) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.removeAttribute("aria-current"));
        const active = map.get(entry.target);
        if (active) active.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    map.forEach((_, section) => observer.observe(section));
  }

  /* ----------------------------------------------------------
     6. ACCORDÉON FAQ
     ---------------------------------------------------------- */
  function initAccordion() {
    const items = $$(".acc-item");
    items.forEach((item) => {
      const trigger = $(".acc-trigger", item);
      trigger.addEventListener("click", () => {
        const willOpen = trigger.getAttribute("aria-expanded") !== "true";
        // Un seul élément ouvert à la fois
        items.forEach((other) => {
          other.classList.remove("is-open");
          $(".acc-trigger", other).setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ----------------------------------------------------------
     7. ANIMATIONS AU DÉFILEMENT (scroll reveal)
     ---------------------------------------------------------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------
     ANIMATIONS : cascade, parallaxe léger, effet de clic
     ---------------------------------------------------------- */
  function initEffects() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cascade : délai progressif pour les groupes de cartes
    ["service-card", "why-card", "hl-card", "step", "fiesta-points"].forEach((cls) => {
      const groups = new Map();
      $$("." + cls).forEach((el) => {
        const list = groups.get(el.parentNode) || [];
        list.push(el); groups.set(el.parentNode, list);
      });
      groups.forEach((list) => { if (list.length > 1) list.forEach((el, i) => el.style.setProperty("--d", i * 90 + "ms")); });
    });
    $$(".fiesta-points li").forEach((li, i) => li.style.setProperty("--d", i * 90 + "ms"));
    $$(".main-nav .nav-list > li").forEach((li, i) => li.style.setProperty("--i", i));

    // Effet de clic (ondulation) sur les boutons
    if (!reduce) {
      document.addEventListener("click", (e) => {
        const btn = e.target.closest && e.target.closest(".btn");
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height);
        const dot = document.createElement("span");
        dot.className = "ripple";
        dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
        btn.appendChild(dot);
        setTimeout(() => dot.remove(), 650);
      });
    }

    // Parallaxe léger (éléments .parallax + visuel du hero)
    if (reduce) return;
    const items = $$(".parallax");
    const hero = $(".hero-visual");
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.5) return;
      items.forEach((el) => { el.style.transform = `translate3d(0, ${(y * Number(el.dataset.speed || 0.1)).toFixed(1)}px, 0)`; });
      if (hero && window.innerWidth >= 900) hero.style.translate = `0 ${(-y * 0.05).toFixed(1)}px`;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* ----------------------------------------------------------
     8. SLIDER D'AVIS
     Défilement horizontal avec accroche (scroll-snap) + boutons.
     Les boutons sont physiques (gauche / droite) dans les deux langues.
     ---------------------------------------------------------- */
  function initReviews() {
    const track = $(".rv-track");
    const prev = $("#rv-prev");
    const next = $("#rv-next");
    if (!track || !prev || !next) return;

    function step() {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return (card ? card.getBoundingClientRect().width : track.clientWidth) + gap;
    }
    function scrollByDir(dir) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
    }
    prev.addEventListener("click", () => scrollByDir(-1));
    next.addEventListener("click", () => scrollByDir(1));
  }

  /* ----------------------------------------------------------
     9. FORMULAIRE → MESSAGE WHATSAPP
     Aucune donnée n'est envoyée à un serveur : le formulaire
     ouvre simplement WhatsApp avec un message pré-rempli.
     ---------------------------------------------------------- */
  function initForm() {
    const form = $("#registration-form");
    if (!form) return;

    const fields = {
      name:   { el: $("#f-name"),   msg: "errName" },
      phone:  { el: $("#f-phone"),  msg: "errPhone" },
      course: { el: $("#f-course"), msg: "errCourse" }
    };

    function setError(key, message) {
      const { el } = fields[key];
      const wrap = el.closest(".field");
      const out = $('[data-error-for="' + el.id + '"]', wrap);
      wrap.classList.toggle("has-error", Boolean(message));
      el.setAttribute("aria-invalid", message ? "true" : "false");
      if (out) out.textContent = message || "";
    }

    function validate() {
      let firstInvalid = null;
      const name = fields.name.el.value.trim();
      const digits = fields.phone.el.value.replace(/\D/g, "");
      const course = fields.course.el.value;

      const results = {
        name: name.length >= 2,
        phone: digits.length >= 8 && digits.length <= 15,
        course: course !== ""
      };
      Object.keys(results).forEach((key) => {
        setError(key, results[key] ? "" : t(fields[key].msg));
        if (!results[key] && !firstInvalid) firstInvalid = fields[key].el;
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    }

    // Efface l'erreur dès que l'utilisateur corrige
    Object.keys(fields).forEach((key) => {
      const ev = fields[key].el.tagName === "SELECT" ? "change" : "input";
      fields[key].el.addEventListener(ev, () => setError(key, ""));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;

      const data = new FormData(form);
      const message = (data.get("message") || "").toString().trim();
      const lines = [
        t("waHello") + " " + CONFIG.schoolName[lang] + ",",
        "",
        t("waIntro"),
        "",
        "• " + t("waName") + " : " + data.get("name").toString().trim(),
        "• " + t("waPhone") + " : " + data.get("phone").toString().trim(),
        "• " + t("waCourse") + " : " + data.get("course")
      ];
      if (message) lines.push("• " + t("waMsg") + " : " + message);

      window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    });
  }

  /* ----------------------------------------------------------
     10. INITIALISATION
     ---------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    applyPricing();   // avant la capture du français
    applyConfig();
    initLanguage();   // capture le français, applique l'arabe si mémorisé
    initMobileNav();
    fitNav();
    const logoImg = $(".logo-img");
    if (logoImg) logoImg.addEventListener("load", fitNav);
    window.addEventListener("load", fitNav);
    window.addEventListener("resize", () => { requestAnimationFrame(fitNav); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
    initHeaderShadow();
    initSmoothScroll();
    initActiveNav();
    initAccordion();
    initEffects();
    initReveal();
    initReviews();
    initForm();
  });
})();