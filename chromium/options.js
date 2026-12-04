const browserAPI = typeof chrome !== "undefined" && chrome.runtime ? chrome : (typeof browser !== "undefined" ? browser : null);
const $ = (id) => document.getElementById(id);

const I18N = {
  en: {
    pageTitle: "Captcha Solver – Settings & Accessibility",
    badge: "New",
    openPreferencesTitle: "Interface Settings",
    accessibilityTitle: "Accessibility & Automation",
    autoSolveTitle: "Auto-Solve CAPTCHA on Detection",
    autoSolveDesc: "Automatically clicks \"I'm not a robot\", switches to audio challenge, and transcribes locally with AI completely hands-free.",
    humanCadenceTitle: "Simulate Human Typing Cadence",
    humanCadenceDesc: "Enters digits with natural hesitation and keyboard events to prevent Google bot-detection blocks.",
    showStatusBadgeTitle: "Show Floating Status Badge",
    showStatusBadgeDesc: "Displays floating status capsules (e.g. \"Transcribing locally...\") during challenge solving.",
    hardwareTitle: "Hardware Acceleration",
    deviceAuto: "Auto – Recommended",
    deviceWebgpu: "WebGPU (Hardware GPU accelerated, sub-second)",
    deviceWasm: "WebAssembly CPU (Universal compatibility)",
    hardwareDesc: "WebGPU runs sub-second transcriptions on modern GPUs, with seamless WebAssembly CPU fallback.",
    privacyTitle: "Privacy & Offline Guarantee:",
    privacyDesc: "Everything runs inside your web browser using the pre-installed Whisper Tiny English model 100% offline with zero downloads, no API keys, no accounts, no advertisements, and zero tracking.",
    saveBtn: "Save Settings",
    savedBtn: "Settings saved successfully",
    modalTitle: "Interface Settings",
    languageLabel: "Language",
    themeLabel: "Appearance",
    themeLight: "Light",
    themeDark: "Dark",
  },
  ar: {
    pageTitle: "Captcha Solver – الإعدادات وإمكانية الوصول",
    badge: "جديد",
    openPreferencesTitle: "إعدادات الواجهة",
    accessibilityTitle: "إمكانية الوصول والأتمتة",
    autoSolveTitle: "حل الكابتشا تلقائياً عند الاكتشاف",
    autoSolveDesc: "ينقر تلقائياً على \"أنا لست برنامج روبوت\"، وينتقل إلى التحدي الصوتي، ويفرّغ الصوت محلياً بالذكاء الاصطناعي دون تدخل يدوي.",
    humanCadenceTitle: "محاكاة إيقاع الكتابة البشري",
    humanCadenceDesc: "يدخل الأرقام بتوقيت طبيعي وأحداث لوحة مفاتيح لتقليل حظر كشف الروبوتات.",
    showStatusBadgeTitle: "إظهار شارة الحالة العائمة",
    showStatusBadgeDesc: "يعرض كبسولات حالة عائمة (مثل \"جاري التفريغ محلياً...\") أثناء حل التحدي.",
    hardwareTitle: "تسريع العتاد",
    deviceAuto: "تلقائي – موصى به",
    deviceWebgpu: "WebGPU (تسريع بطاقة الرسوميات، أقل من ثانية)",
    deviceWasm: "WebAssembly CPU (توافق شامل)",
    hardwareDesc: "يعمل WebGPU على البطاقات الحديثة بسرعة فائقة مع تراجع سلس إلى WebAssembly CPU.",
    privacyTitle: "ضمان الخصوصية والعمل دون إنترنت:",
    privacyDesc: "يعمل كل شيء داخل متصفحك باستخدام نموذج Whisper Tiny English المثبّت مسبقاً—دون إنترنت بنسبة 100% ودون أي تنزيلات أو مفاتيح API أو حسابات أو إعلانات أو تتبع.",
    saveBtn: "حفظ الإعدادات",
    savedBtn: "تم حفظ الإعدادات بنجاح",
    modalTitle: "إعدادات الواجهة",
    languageLabel: "اللغة",
    themeLabel: "المظهر",
    themeLight: "فاتح",
    themeDark: "داكن",
  },
  fr: {
    pageTitle: "Captcha Solver – Paramètres et accessibilité",
    badge: "Nouveau",
    openPreferencesTitle: "Paramètres de l'interface",
    accessibilityTitle: "Accessibilité et automatisation",
    autoSolveTitle: "Résolution automatique du CAPTCHA",
    autoSolveDesc: "Clique automatiquement sur « Je ne suis pas un robot », passe au défi audio et transcrit localement par IA sans intervention.",
    humanCadenceTitle: "Simuler la cadence de frappe humaine",
    humanCadenceDesc: "Saisit les caractères avec une hésitation naturelle pour éviter les blocages anti-bot.",
    showStatusBadgeTitle: "Afficher le badge d'état flottant",
    showStatusBadgeDesc: "Affiche des capsules d'état flottantes (ex. « Transcription locale... ») pendant la résolution.",
    hardwareTitle: "Accélération matérielle",
    deviceAuto: "Auto – Recommandé",
    deviceWebgpu: "WebGPU (Accélération GPU, moins d'une seconde)",
    deviceWasm: "WebAssembly CPU (Compatibilité universelle)",
    hardwareDesc: "WebGPU exécute des transcriptions ultra-rapides sur les GPU modernes, avec repli fluide vers WebAssembly CPU.",
    privacyTitle: "Garantie de confidentialité et hors ligne :",
    privacyDesc: "Tout s'exécute dans votre navigateur avec le modèle Whisper Tiny English préinstallé—100 % hors ligne, sans téléchargement, sans clé API, sans compte, sans publicité et sans suivi.",
    saveBtn: "Enregistrer les paramètres",
    savedBtn: "Paramètres enregistrés",
    modalTitle: "Paramètres de l'interface",
    languageLabel: "Langue",
    themeLabel: "Apparence",
    themeLight: "Clair",
    themeDark: "Sombre",
  },
};

let currentLang = "en";
let currentTheme = "light";

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : "en";
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  const prefBtn = $("openPreferences");
  if (prefBtn) {
    prefBtn.title = dict.openPreferencesTitle;
    prefBtn.setAttribute("aria-label", dict.openPreferencesTitle);
  }
  $("uiLang").value = currentLang;
}

function applyTheme(theme) {
  currentTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", currentTheme);
  $("themeLight").classList.toggle("active", currentTheme === "light");
  $("themeDark").classList.toggle("active", currentTheme === "dark");
}

// Load stored settings
browserAPI.storage.local.get([
  "devicePref",
  "autoSolve",
  "humanCadence",
  "showStatusBadge",
  "uiLang",
  "uiTheme"
]).then((v) => {
  if (v.devicePref) $("devicePref").value = v.devicePref;
  $("autoSolve").checked = !!v.autoSolve;
  $("humanCadence").checked = !!v.humanCadence;
  $("showStatusBadge").checked = !!v.showStatusBadge;
  applyLanguage(v.uiLang || "en");
  applyTheme(v.uiTheme || "light");
});

// Modern Checkmark SVG
const CHECKMARK_ICON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

const saveBtn = $("save");
let saveTimer = null;

// Save main settings
saveBtn.addEventListener("click", async () => {
  await browserAPI.storage.local.set({
    devicePref: $("devicePref").value,
    autoSolve: $("autoSolve").checked,
    humanCadence: $("humanCadence").checked,
    showStatusBadge: $("showStatusBadge").checked,
  });

  const dict = I18N[currentLang];
  clearTimeout(saveTimer);
  saveBtn.classList.add("saved");
  saveBtn.innerHTML = `${CHECKMARK_ICON}<span>${dict.savedBtn}</span>`;

  saveTimer = setTimeout(() => {
    saveBtn.classList.remove("saved");
    saveBtn.textContent = I18N[currentLang].saveBtn;
  }, 2500);
});

// Preferences Modal
const prefModal = $("prefModal");
const openModal = () => prefModal.classList.add("open");
const closeModal = () => prefModal.classList.remove("open");

$("openPreferences").addEventListener("click", openModal);
$("closePreferences").addEventListener("click", closeModal);
prefModal.addEventListener("click", (e) => {
  if (e.target === prefModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && prefModal.classList.contains("open")) {
    closeModal();
  }
});

// Language & Theme immediate persistence
$("uiLang").addEventListener("change", (e) => {
  applyLanguage(e.target.value);
  browserAPI.storage.local.set({ uiLang: currentLang }).catch(() => {});
});

[$("themeLight"), $("themeDark")].forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.getAttribute("data-theme-value");
    applyTheme(val);
    browserAPI.storage.local.set({ uiTheme: currentTheme }).catch(() => {});
  });
});
