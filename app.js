// Update this with the WhatsApp destination: country code 20, no "+" or leading 0.
const MY_WHATSAPP = "201062568365";

const TEXT = {
  en: {
    brand: "Apply Guide", navLabel: "Main navigation", navHome: "Home", navHelp: "Help", navEnglish: "English level", navApply: "Apply",
    switchToArabic: "Switch to Arabic", switchToEnglish: "Switch to English", footer: "Made by Eng Khaled. Not affiliated with or endorsed by Concentrix.",
    pageHome: "Concentrix Apply Guide", pageHelp: "Help", pageApply: "Apply", pageInterview: "Customer service interview questions", pageAssessment: "Assessment format and tips", pageEnglish: "How to improve and check your English level",
    homeEyebrow: "Concentrix application guide", homeTitleStart: "Your next move starts", homeTitleEnd: "with confidence.", homeIntro: "A practical, friendly guide to help you prepare for your Concentrix application, one step at a time.",
    homeStart: "Start your application", homeExplore: "Explore the guide", homeNote: "Simple steps. Clear guidance. Your application, at your pace.", homePhotoAlt: "Eng Khaled wearing a black suit", homePhotoTag: "YOUR GUIDE", homePhotoSmall: "Here to help you get ready", homeStickerAria: "Start here", homeStickerTop: "GET READY", homeStickerBottom: "Start here", homeStepsAria: "Explore the guide",
    homeEnglishTitle: "Check your English", homeEnglishDesc: "Find the level that fits you", homeInterviewTitle: "Prepare for interviews", homeInterviewDesc: "Practice common questions", homeAssessmentTitle: "Know what to expect", homeAssessmentDesc: "Get ready for the assessment", homeDisclaimer: "An independent guide created by Eng Khaled. Not affiliated with or endorsed by Concentrix.",
    helpTitle: "I need some help", helpLead: "Choose what you want to prepare for.", helpInterviewTitle: "Interview questions", helpInterviewDesc: "Common questions and how to answer them.", helpAssessmentTitle: "Assessment tips", helpAssessmentDesc: "How to get ready for the assessment.", helpApply: "Ready? Apply now",
    applyTitle: "Let’s get you started", applyLead: "Tell me a bit about you. WhatsApp will open with your details ready for you to review and send.", fieldName: "Full name", placeholderName: "Ahmed Mohamed", fieldAge: "Age", placeholderAge: "22", fieldPhone: "Phone number", placeholderPhone: "01xxxxxxxxx", fieldEnglish: "English level", chooseLevel: "Choose your level", levelA2: "A2, basic", levelB1: "B1, intermediate", levelB2: "B2, upper-intermediate", levelC1: "C1, advanced", levelUnknown: "I don’t know", notSure: "Not sure?", detectLevel: "Detect your level first", nationality: "Nationality", egyptian: "Egyptian", foreign: "Other nationality", appliedBefore: "Have you applied to Concentrix before?", yes: "Yes", no: "No", agreeShare: "I agree to share these details so Eng Khaled can contact me.", sendWhatsApp: "Continue to WhatsApp",
    interviewTitle: "Customer service interview questions", interviewLead: "Tap a question to see a sample answer. Make each example your own, and use your real experience.", exampleAnswer: "Example answer:", q1: "1. Tell me about yourself.", a1: "My name is [name]. I’m [age] years old, and I’m studying / recently completed [subject] at [school or university]. Through [a previous job, project, or volunteer experience], I developed communication, patience, and teamwork. I’m interested in customer service because I enjoy helping people and finding practical solutions.", hint1: "Mention your age if the interviewer asks. If you haven’t worked before, talk about a school project, volunteer role, or another experience where you helped or worked with people.",
    q2: "2. If you could visit any country, which would you choose and why?", a2: "I’d like to visit Japan because I’m interested in its culture and the mix of historic places and modern cities. I’d love to see Kyoto, try local food, and learn more about everyday life there.", hint2: "This question may be used to check how comfortably you speak. Choose a country you can talk about naturally and give one or two clear reasons.",
    q3: "3. Why do you want to move into customer service?", a3: "I want to work in customer service because I enjoy communicating with people and helping them solve problems. My experience in [your study, job, or another activity] has helped me build [a relevant skill], and I’d like to keep improving those skills in a customer-focused role.",
    q4: "4. What would you do if a customer was angry?", a4: "I’d stay calm and let the customer explain the issue without interrupting. I’d acknowledge their frustration, ask questions to understand what happened, and explain the options I can offer. I’d follow company policy, involve a supervisor if needed, and make sure the customer knows what will happen next.",
    q5: "5. What is your favorite movie? Tell me the story.", a5: "One movie I enjoy is The Pursuit of Happyness. It follows a father who faces financial difficulties while trying to create a better future for himself and his young son. Despite several setbacks, he keeps working toward his goal. I like the story because it shows persistence and responsibility.", hint5: "Use a movie you actually know and enjoy. Summarize the main story in a few sentences, then say what you liked about it.", backHelp: "Back to help", applyNow: "Apply now",
    assessmentTitle: "Assessment format", assessmentLead: "Here are the sections to prepare for. The order and exact tasks may vary.", assessmentTable: "Assessment sections", colNumber: "#", colSection: "Section", colTask: "What you do",
    exam1: "Listening & repeat", task1: "Listen to a sentence or short audio, then repeat it as accurately as you can.", exam2: "Multiple choice", task2: "Choose the best answer from the options provided.", exam3: "Speaking — 45 seconds", task3: "Speak about a given topic for about 45 seconds. Keep your answer clear and on topic.", exam4: "Typing speed", task4: "Type the text accurately while keeping a steady pace.", exam5: "IQ / logic test", task5: "Answer questions that assess reasoning and problem-solving.", videoSectionTitle: "Watch the exam walkthroughs", videoSectionLead: "These videos show examples of what you may encounter.", examVideo1: "This is how the exam looks", examVideo2: "Another possible exam task", examVideo1Link: "Open the exam walkthrough on YouTube", examVideo2Link: "This type may appear midway through the test or in the text section.", video01: "VIDEO 01", video02: "VIDEO 02",
    improveTitle: "How to improve your English level", improveLead: "Watch these short videos for English practice.", tikTokVideo1: "English practice video 1 on TikTok", tikTokVideo2: "English practice video 2 on TikTok", openTikTok: "Open on TikTok", detectTitle: "How to detect your English level", testLead: "Take the British Council level test.", britishTest: "Take the free online test", comeBackResult: "Come back with your result.", testAccountNote: "The British Council may ask you to sign in or register to access the test.", applyWithLevel: "Now you know your level? Apply",
    phoneError: "Enter a valid Egyptian mobile number, like 01012345678", waHeader: "New Concentrix application", waName: "Name", waAge: "Age", waPhone: "Phone", waEnglish: "English level", waNationality: "Nationality", waApplied: "Applied before", valueEgyptian: "Egyptian", valueForeign: "Other nationality", valueYes: "Yes", valueNo: "No"
  },
  ar: {
    brand: "دليل التقديم", navLabel: "التنقل الرئيسي", navHome: "الرئيسية", navHelp: "المساعدة", navEnglish: "مستوى الإنجليزية", navApply: "التقديم",
    switchToArabic: "التبديل إلى العربية", switchToEnglish: "التبديل إلى الإنجليزية", footer: "إعداد Eng Khaled. دليل مستقل وغير تابع لشركة Concentrix أو معتمد منها.",
    pageHome: "دليل التقديم لدى Concentrix", pageHelp: "المساعدة", pageApply: "التقديم", pageInterview: "أسئلة مقابلات خدمة العملاء", pageAssessment: "شكل التقييم ونصائح الاستعداد", pageEnglish: "كيفية تحسين مستوى الإنجليزية ومعرفته",
    homeEyebrow: "دليل التقديم لدى Concentrix", homeTitleStart: "خطوتك القادمة تبدأ", homeTitleEnd: "بثقة.", homeIntro: "دليل عملي ومبسّط يساعدك على الاستعداد للتقديم لدى Concentrix، خطوةً بخطوة.",
    homeStart: "ابدأ التقديم", homeExplore: "استكشف الدليل", homeNote: "خطوات بسيطة وإرشادات واضحة، لتتقدم على راحتك.", homePhotoAlt: "المهندس خالد يرتدي بدلة سوداء", homePhotoTag: "دليلك", homePhotoSmall: "لأساعدك على الاستعداد", homeStickerAria: "ابدأ من هنا", homeStickerTop: "استعدّ", homeStickerBottom: "البداية من هنا", homeStepsAria: "استكشف الدليل",
    homeEnglishTitle: "طوّر لغتك الإنجليزية", homeEnglishDesc: "تعرّف على المستوى المناسب لك", homeInterviewTitle: "استعد للمقابلة", homeInterviewDesc: "تدرّب على الأسئلة الشائعة", homeAssessmentTitle: "تعرّف على التقييم", homeAssessmentDesc: "استعد للاختبار", homeDisclaimer: "دليل مستقل أعدّه Eng Khaled. لا يتبع شركة Concentrix ولا يمثلها.",
    helpTitle: "أحتاج إلى مساعدة", helpLead: "اختر الموضوع الذي تريد الاستعداد له.", helpInterviewTitle: "أسئلة المقابلة", helpInterviewDesc: "أسئلة شائعة ونماذج للإجابة عنها.", helpAssessmentTitle: "نصائح التقييم", helpAssessmentDesc: "كيف تستعد للتقييم.", helpApply: "جاهز؟ ابدأ التقديم",
    applyTitle: "لنبدأ", applyLead: "أخبرنا ببعض المعلومات عنك. سيفتح واتساب برسالة جاهزة لتراجع تفاصيلها وترسلها.", fieldName: "الاسم بالكامل", placeholderName: "مثال: أحمد محمد", fieldAge: "العمر", placeholderAge: "22", fieldPhone: "رقم الهاتف", placeholderPhone: "01xxxxxxxxx", fieldEnglish: "مستوى الإنجليزية", chooseLevel: "اختر مستواك", levelA2: "A2، أساسي", levelB1: "B1، متوسط", levelB2: "B2، فوق المتوسط", levelC1: "C1، متقدم", levelUnknown: "لا أعرف", notSure: "هل تحتاج إلى مساعدة؟", detectLevel: "تعرّف على مستواك أولًا", nationality: "الجنسية", egyptian: "مصري", foreign: "جنسية أخرى", appliedBefore: "هل سبق أن تقدّمت للعمل في Concentrix؟", yes: "نعم", no: "لا", agreeShare: "أوافق على مشاركة هذه البيانات حتى يتمكن Eng Khaled من التواصل معي.", sendWhatsApp: "المتابعة إلى واتساب",
    interviewTitle: "أسئلة مقابلات خدمة العملاء", interviewLead: "اضغط على السؤال لعرض نموذج إجابة. عدّل الإجابات لتناسبك واستخدم خبرتك الحقيقية.", exampleAnswer: "نموذج إجابة:", q1: "١. حدّثني عن نفسك.", a1: "اسمي [الاسم]، وعمري [العمر] عامًا. أدرس [التخصص] في [اسم المدرسة أو الجامعة]، أو تخرجت في [التخصص] من [اسم الجامعة]. اكتسبت من خلال [وظيفة سابقة أو مشروع أو تطوع] مهارات التواصل والصبر والعمل ضمن فريق. أرغب في العمل بخدمة العملاء لأنني أحب مساعدة الناس وإيجاد حلول عملية.", hint1: "اذكر عمرك إذا سألك المحاور. وإذا لم يسبق لك العمل، فتحدث عن مشروع دراسي أو تطوع أو تجربة ساعدت فيها الآخرين أو عملت معهم.",
    q2: "٢. إذا أتيحت لك فرصة زيارة أي دولة، فأي دولة تختار ولماذا؟", a2: "أود زيارة اليابان للتعرّف على ثقافتها وما تجمعه بين الأماكن التاريخية والمدن الحديثة. أود زيارة كيوتو وتجربة الطعام المحلي والتعرف أكثر على الحياة اليومية هناك.", hint2: "قد يُطرح هذا السؤال للتعرف على مدى ارتياحك في التحدث بالإنجليزية. اختر دولة تستطيع الحديث عنها بطلاقة وطبيعية، واذكر سببًا أو سببين واضحين.",
    q3: "٣. لماذا تريد الانتقال إلى مجال خدمة العملاء؟", a3: "أرغب في العمل بخدمة العملاء لأنني أستمتع بالتواصل مع الناس ومساعدتهم على حل المشكلات. ساعدتني خبرتي في [الدراسة أو العمل أو نشاط آخر] على تطوير [مهارة مناسبة]، وأرغب في تنمية هذه المهارات في وظيفة تركز على خدمة العملاء.",
    q4: "٤. كيف تتعامل مع عميل غاضب؟", a4: "سأحافظ على هدوئي وأترك العميل يشرح المشكلة دون مقاطعة. سأُظهر تفهمي لانزعاجه، وأطرح أسئلة لفهم ما حدث، ثم أوضح الحلول المتاحة. سألتزم بسياسة الشركة، وأطلب مساعدة المشرف عند الحاجة، وأتأكد من أن العميل يعرف الخطوة التالية.",
    q5: "٥. ما فيلمك المفضل؟ أخبرني عن قصته.", a5: "من الأفلام التي أحبها فيلم The Pursuit of Happyness. تدور قصته حول أب يواجه صعوبات مالية ويسعى إلى بناء مستقبل أفضل له ولابنه الصغير. ورغم العقبات، يواصل العمل لتحقيق هدفه. أحب الفيلم لأنه يبرز الإصرار والمسؤولية.", hint5: "اختر فيلمًا تعرفه وتستمتع به فعلًا. لخّص قصته في بضع جمل، ثم اذكر ما أعجبك فيه.", backHelp: "العودة إلى المساعدة", applyNow: "قدّم الآن",
    assessmentTitle: "شكل التقييم", assessmentLead: "هذه هي الأقسام التي يمكنك الاستعداد لها. قد يختلف ترتيبها أو محتواها الدقيق.", assessmentTable: "أقسام التقييم", colNumber: "#", colSection: "القسم", colTask: "ما المطلوب؟",
    exam1: "الاستماع والتكرار", task1: "استمع إلى جملة أو مقطع صوتي قصير، ثم كرره بأكبر قدر من الدقة.", exam2: "اختيار من متعدد", task2: "اختر أفضل إجابة من الخيارات المتاحة.", exam3: "التحدث — ٤٥ ثانية", task3: "تحدث عن موضوع محدد لمدة تقارب ٤٥ ثانية، وحافظ على وضوح إجابتك والتزم بالموضوع.", exam4: "سرعة الكتابة", task4: "اكتب النص بدقة مع الحفاظ على سرعة ثابتة.", exam5: "اختبار ذكاء ومنطق", task5: "أجب عن أسئلة تقيس الاستدلال والقدرة على حل المشكلات.", videoSectionTitle: "شاهد شرحًا للتقييم", videoSectionLead: "توضح هذه الفيديوهات أمثلة على ما قد تواجهه.", examVideo1: "هكذا يبدو الاختبار", examVideo2: "مثال آخر لمهمة محتملة", examVideo1Link: "شاهد شرح الاختبار على YouTube", examVideo2Link: "قد يظهر هذا النوع في منتصف الاختبار أو ضمن جزء الكتابة.", video01: "الفيديو ١", video02: "الفيديو ٢",
    improveTitle: "كيف تطوّر مستواك في الإنجليزية", improveLead: "شاهد هذه الفيديوهات القصيرة للتدرب على الإنجليزية.", tikTokVideo1: "فيديو تدريب الإنجليزية الأول على TikTok", tikTokVideo2: "فيديو تدريب الإنجليزية الثاني على TikTok", openTikTok: "افتح على TikTok", detectTitle: "كيف تتعرّف على مستواك في الإنجليزية", testLead: "يمكنك معرفة مستواك عبر اختبار المجلس الثقافي البريطاني.", britishTest: "الاختبار المجاني عبر الإنترنت", comeBackResult: "بعد الاختبار، عُد إلى هذه الصفحة ومعك نتيجتك.", testAccountNote: "قد يطلب منك المجلس الثقافي البريطاني تسجيل الدخول أو إنشاء حساب للوصول إلى الاختبار.", applyWithLevel: "عرفت مستواك؟ ابدأ التقديم",
    phoneError: "أدخل رقم هاتف محمول مصريًا صحيحًا، مثل 01012345678", waHeader: "طلب تقديم جديد لدى Concentrix", waName: "الاسم", waAge: "العمر", waPhone: "رقم الهاتف", waEnglish: "مستوى الإنجليزية", waNationality: "الجنسية", waApplied: "سبق التقديم", valueEgyptian: "مصري", valueForeign: "جنسية أخرى", valueYes: "نعم", valueNo: "لا"
  }
};

const NAV = [["index.html","navHome"],["help.html","navHelp"],["english-level.html","navEnglish"],["apply.html","navApply"]];
const here = document.body.dataset.nav || location.pathname.split("/").pop() || "index.html";
let language = "en";
try {
  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  language = requestedLanguage === "ar" || requestedLanguage === "en"
    ? requestedLanguage
    : (localStorage.getItem("apply-guide-language") === "ar" ? "ar" : "en");
} catch (_) {}
const t = key => TEXT[language][key] || TEXT.en[key] || key;
let validatePhone = () => {};

document.body.insertAdjacentHTML("afterbegin",
  `<header><div class="wrap"><a class="brand" href="index.html"><span class="logo">K</span><span data-i18n="brand">Apply Guide</span></a>
  <div class="header-tools"><nav aria-label="Main navigation" data-i18n-aria-label="navLabel">${NAV.map(([href,key]) => `<a href="${href}"${href===here?' aria-current="page"':""} data-i18n="${key}">${TEXT.en[key]}</a>`).join("")}</nav>
  <button class="lang-toggle" type="button"><span>AR</span></button></div></div></header>`);
document.body.insertAdjacentHTML("beforeend",
  `<footer><div class="wrap"><span data-i18n="footer">${TEXT.en.footer}</span></div></footer>`);

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel)); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  const languageButton = document.querySelector(".lang-toggle");
  if (languageButton) {
    languageButton.querySelector("span").textContent = language === "en" ? "AR" : "EN";
    languageButton.setAttribute("aria-label", t(language === "en" ? "switchToArabic" : "switchToEnglish"));
    languageButton.title = t(language === "en" ? "switchToArabic" : "switchToEnglish");
    languageButton.setAttribute("aria-pressed", language === "ar" ? "true" : "false");
  }
  syncInternalLinks();
  validatePhone();
}

function syncInternalLinks() {
  const currentDirectory = location.pathname.slice(0, location.pathname.lastIndexOf("/") + 1);
  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    try {
      const target = new URL(href, location.href);
      const sameFileDirectory = target.protocol === "file:" && location.protocol === "file:" && target.pathname.startsWith(currentDirectory);
      const sameWebOrigin = (target.protocol === "http:" || target.protocol === "https:") && target.origin === location.origin;
      if (!sameWebOrigin && !sameFileDirectory) return;
      if (language === "ar") target.searchParams.set("lang", "ar");
      else target.searchParams.delete("lang");
      const targetName = target.pathname.slice(target.pathname.lastIndexOf("/") + 1);
      link.setAttribute("href", `${targetName}${target.search}${target.hash}`);
    } catch (_) {}
  });
}

document.querySelector(".lang-toggle").addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  try { localStorage.setItem("apply-guide-language", language); } catch (_) {}
  try {
    const current = new URL(location.href);
    if (language === "ar") current.searchParams.set("lang", "ar");
    else current.searchParams.delete("lang");
    history.replaceState(null, "", current.href);
  } catch (_) {}
  applyLanguage();
});
applyLanguage();

const form = document.getElementById("form");
if (form) {
  const egyptian = /^(\+?20|0)?1[0125]\d{8}$/;
  validatePhone = () => form.elements.phone.setCustomValidity(
    form.elements.nationality.value === "Egyptian" && !egyptian.test(form.elements.phone.value.replace(/[\s-]/g, ""))
      ? t("phoneError") : "");
  form.addEventListener("input", validatePhone);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const levelLabels = { a2: t("levelA2"), b1: t("levelB1"), b2: t("levelB2"), c1: t("levelC1"), unknown: t("levelUnknown") };
    const text = [t("waHeader"), `${t("waName")}: ${d.name}`, `${t("waAge")}: ${d.age}`, `${t("waPhone")}: ${d.phone}`,
      `${t("waEnglish")}: ${levelLabels[d.english] || d.english}`, `${t("waNationality")}: ${d.nationality === "Egyptian" ? t("valueEgyptian") : t("valueForeign")}`,
      `${t("waApplied")}: ${d.applied === "Yes" ? t("valueYes") : t("valueNo")}`].join("\n");
    location.href = `https://wa.me/${MY_WHATSAPP}?text=${encodeURIComponent(text)}`;
  });
}
