/**
 * Modern Boiler Card for Home Assistant
 * Repository: https://github.com/sharonoren1/modern-boiler-card
 * Author: Oren Sharon (sharonoren1)
 * License: MIT
 */

const CARD_VERSION = '1.0.1';

const DEFAULT_TIMER_PRESETS = [
  { label: '15m', minutes: 15 },
  { label: '30m', minutes: 30 },
  { label: '45m', minutes: 45 },
  { label: '60m', minutes: 60 },
];

const RTL_LANGS = new Set(['he', 'ar', 'fa', 'ur']);

const TRANSLATIONS = {
  en: {
    heating: 'Heating',
    standby: 'On (At Temp)',
    on: 'On',
    off: 'Off',
    unavailable: 'Unavailable',
    solar: 'Solar',
    turnOn: 'Turn On',
    turnOff: 'Turn Off',
    showers: 'showers',
    shower: 'shower',
    noHotWater: 'Cold',
    currentPower: 'Load',
    timer: 'Timer',
    edGeneral: 'General Settings',
    edName: 'Boiler Name',
    edOptionalName: 'Optional display name',
    edLanguage: 'Language',
    edAuto: 'Auto (Home Assistant)',
    edEntities: 'Entities',
    edBoilerEntity: 'Boiler Switch / Water Heater',
    edTempEntity: 'Temperature Sensor (optional)',
    edPowerEntity: 'Current / Power Sensor (optional)',
    edTimerEntity: 'Timer / Remaining Time (optional)',
    edNone: '-- None --',
    edTankVolume: 'Tank Volume (Liters)',
    edMinTemp: 'Cold Temp (°C)',
    edMaxTemp: 'Hot Temp (°C)',
    edCompact: 'Compact Mode (Tile Size)',
    edShowShowers: 'Show Estimated Showers',
    edShowPresets: 'Show Quick Timer Buttons',
    edShowSolar: 'Show Solar Indicator (Daytime)',
    edAnimate: 'Animate Water & Bubbles',
    edHaptic: 'Haptic Feedback',
    edTimerPresets: 'Quick Timer Presets',
    edPresetLabel: 'Label',
    edPresetMin: 'Minutes',
    edAddPreset: '+ Add Timer',
    edDragReorder: 'Drag to reorder',
    edRemove: 'Remove',
  },
  he: {
    heating: 'מחמם',
    standby: 'דולק (תרמוסטט)',
    on: 'דולק',
    off: 'כבוי',
    unavailable: 'לא זמין',
    solar: 'דוד שמש',
    turnOn: 'הדלק דוד',
    turnOff: 'כבה דוד',
    showers: 'מקלחות',
    shower: 'מקלחת',
    noHotWater: 'מים קרים',
    currentPower: 'צריכה',
    timer: 'טיימר',
    edGeneral: 'הגדרות כלליות',
    edName: 'שם הדוד',
    edOptionalName: 'שם תצוגה אופציונלי',
    edLanguage: 'שפה',
    edAuto: 'אוטומטי (Home Assistant)',
    edEntities: 'ישויות',
    edBoilerEntity: 'מתג דוד / Water Heater',
    edTempEntity: 'חיישן טמפרטורה (אופציונלי)',
    edPowerEntity: 'חיישן זרם / הספק (אופציונלי)',
    edTimerEntity: 'ישות טיימר / זמן נותר (אופציונלי)',
    edNone: '-- ללא --',
    edTankVolume: 'נפח הדוד (ליטר)',
    edMinTemp: 'טמפ׳ מים קרים (°C)',
    edMaxTemp: 'טמפ׳ מים חמים (°C)',
    edCompact: 'מצב קומפקטי (גודל אריח)',
    edShowShowers: 'הצג הערכת מקלחות',
    edShowPresets: 'הצג כפתורי טיימר מהירים',
    edShowSolar: 'הצג חיווי שמש ביום',
    edAnimate: 'הנפשת מים ובועות',
    edHaptic: 'רטט במגע (Haptic)',
    edTimerPresets: 'כפתורי טיימר מהירים',
    edPresetLabel: 'תווית',
    edPresetMin: 'דקות',
    edAddPreset: '+ הוסף טיימר',
    edDragReorder: 'גרור לשינוי סדר',
    edRemove: 'הסר',
  },
  ar: {
    heating: 'جاري التسخين',
    standby: 'قيد التشغيل (ثرموستات)',
    on: 'يعمل',
    off: 'متوقف',
    unavailable: 'غير متاح',
    solar: 'شمسي',
    turnOn: 'تشغيل',
    turnOff: 'إيقاف',
    showers: 'حمامات',
    shower: 'حمام',
    noHotWater: 'بارد',
    currentPower: 'الحمل',
    timer: 'المؤقت',
    edGeneral: 'الإعدادات العامة',
    edName: 'اسم السخان',
    edOptionalName: 'اسم اختياري',
    edLanguage: 'اللغة',
    edAuto: 'تلقائي (Home Assistant)',
    edEntities: 'الكيانات',
    edBoilerEntity: 'مفتاح السخان / Water Heater',
    edTempEntity: 'حساس الحرارة (اختياري)',
    edPowerEntity: 'حساس التيار / الطاقة (اختياري)',
    edTimerEntity: 'المؤقت / الوقت المتبقي (اختياري)',
    edNone: '-- بدون --',
    edTankVolume: 'سعة الخزان (لتر)',
    edMinTemp: 'حرارة الماء البارد (°C)',
    edMaxTemp: 'حرارة الماء الساخن (°C)',
    edCompact: 'الوضع المدمج',
    edShowShowers: 'إظهار تقدير الحمامات',
    edShowPresets: 'إظهار أزرار المؤقت السريع',
    edShowSolar: 'إظهار مؤشر الطاقة الشمسية',
    edAnimate: 'تحريك الماء والفقاعات',
    edHaptic: 'اهتزاز اللمس',
    edTimerPresets: 'أزرار المؤقت السريع',
    edPresetLabel: 'التسمية',
    edPresetMin: 'دقائق',
    edAddPreset: '+ إضافة مؤقت',
    edDragReorder: 'اسحب لإعادة الترتيب',
    edRemove: 'حذف',
  },
  ru: {
    heating: 'Нагрев',
    standby: 'Вкл (Термостат)',
    on: 'Вкл',
    off: 'Выкл',
    unavailable: 'Недоступно',
    solar: 'Солнце',
    turnOn: 'Включить',
    turnOff: 'Выключить',
    showers: 'душа',
    shower: 'душ',
    noHotWater: 'Холодная',
    currentPower: 'Нагрузка',
    timer: 'Таймер',
    edGeneral: 'Общие настройки',
    edName: 'Название бойлера',
    edOptionalName: 'Отображаемое имя',
    edLanguage: 'Язык',
    edAuto: 'Авто (Home Assistant)',
    edEntities: 'Объекты',
    edBoilerEntity: 'Переключатель / Water Heater',
    edTempEntity: 'Датчик температуры (опц.)',
    edPowerEntity: 'Датчик тока / мощности (опц.)',
    edTimerEntity: 'Таймер / остаток времени (опц.)',
    edNone: '-- Нет --',
    edTankVolume: 'Объём бака (л)',
    edMinTemp: 'Мин. темп. (°C)',
    edMaxTemp: 'Макс. темп. (°C)',
    edCompact: 'Компактный режим',
    edShowShowers: 'Показать кол-во душей',
    edShowPresets: 'Показать кнопки таймера',
    edShowSolar: 'Индикатор солнца днём',
    edAnimate: 'Анимация воды и пузырьков',
    edHaptic: 'Виброотклик',
    edTimerPresets: 'Кнопки таймера',
    edPresetLabel: 'Подпись',
    edPresetMin: 'Минуты',
    edAddPreset: '+ Добавить',
    edDragReorder: 'Перетащите для сортировки',
    edRemove: 'Удалить',
  },
  fr: {
    heating: 'Chauffage',
    standby: 'Actif (Thermostat)',
    on: 'Allumé',
    off: 'Éteint',
    unavailable: 'Indisponible',
    solar: 'Solaire',
    turnOn: 'Allumer',
    turnOff: 'Éteindre',
    showers: 'douches',
    shower: 'douche',
    noHotWater: 'Froid',
    currentPower: 'Charge',
    timer: 'Minuteur',
    edGeneral: 'Paramètres généraux',
    edName: 'Nom du chauffe-eau',
    edOptionalName: 'Nom optionnel',
    edLanguage: 'Langue',
    edAuto: 'Auto (Home Assistant)',
    edEntities: 'Entités',
    edBoilerEntity: 'Interrupteur / Water Heater',
    edTempEntity: 'Capteur de température (opt.)',
    edPowerEntity: 'Capteur courant / puissance (opt.)',
    edTimerEntity: 'Minuteur / temps restant (opt.)',
    edNone: '-- Aucun --',
    edTankVolume: 'Volume du ballon (L)',
    edMinTemp: 'Temp. froide (°C)',
    edMaxTemp: 'Temp. chaude (°C)',
    edCompact: 'Mode compact',
    edShowShowers: 'Afficher les douches estimées',
    edShowPresets: 'Afficher les minuteurs rapides',
    edShowSolar: 'Indicateur solaire (jour)',
    edAnimate: 'Animer l’eau et les bulles',
    edHaptic: 'Retour haptique',
    edTimerPresets: 'Minuteurs rapides',
    edPresetLabel: 'Libellé',
    edPresetMin: 'Minutes',
    edAddPreset: '+ Ajouter',
    edDragReorder: 'Glisser pour réorganiser',
    edRemove: 'Supprimer',
  },
  de: {
    heating: 'Heizt',
    standby: 'Ein (Thermostat)',
    on: 'Ein',
    off: 'Aus',
    unavailable: 'Nicht verfügbar',
    solar: 'Solar',
    turnOn: 'Einschalten',
    turnOff: 'Ausschalten',
    showers: 'Duschen',
    shower: 'Dusche',
    noHotWater: 'Kalt',
    currentPower: 'Last',
    timer: 'Timer',
    edGeneral: 'Allgemeine Einstellungen',
    edName: 'Boiler-Name',
    edOptionalName: 'Optionaler Name',
    edLanguage: 'Sprache',
    edAuto: 'Auto (Home Assistant)',
    edEntities: 'Entitäten',
    edBoilerEntity: 'Boiler-Schalter / Water Heater',
    edTempEntity: 'Temperatursensor (opt.)',
    edPowerEntity: 'Strom- / Leistungssensor (opt.)',
    edTimerEntity: 'Timer / Restzeit (opt.)',
    edNone: '-- Keiner --',
    edTankVolume: 'Speichervolumen (L)',
    edMinTemp: 'Kalt-Temp. (°C)',
    edMaxTemp: 'Heiß-Temp. (°C)',
    edCompact: 'Kompaktmodus (Kachel)',
    edShowShowers: 'Geschätzte Duschen anzeigen',
    edShowPresets: 'Schnell-Timer anzeigen',
    edShowSolar: 'Solar-Anzeige (tagsüber)',
    edAnimate: 'Wasser & Blasen animieren',
    edHaptic: 'Haptisches Feedback',
    edTimerPresets: 'Schnell-Timer',
    edPresetLabel: 'Beschriftung',
    edPresetMin: 'Minuten',
    edAddPreset: '+ Hinzufügen',
    edDragReorder: 'Zum Sortieren ziehen',
    edRemove: 'Entfernen',
  },
  es: {
    heating: 'Calentando',
    standby: 'Encendido (Termostato)',
    on: 'Encendido',
    off: 'Apagado',
    unavailable: 'No disponible',
    solar: 'Solar',
    turnOn: 'Encender',
    turnOff: 'Apagar',
    showers: 'duchas',
    shower: 'ducha',
    noHotWater: 'Frío',
    currentPower: 'Carga',
    timer: 'Temporizador',
    edGeneral: 'Ajustes generales',
    edName: 'Nombre del termo',
    edOptionalName: 'Nombre opcional',
    edLanguage: 'Idioma',
    edAuto: 'Auto (Home Assistant)',
    edEntities: 'Entidades',
    edBoilerEntity: 'Interruptor / Water Heater',
    edTempEntity: 'Sensor de temperatura (opc.)',
    edPowerEntity: 'Sensor de corriente / potencia (opc.)',
    edTimerEntity: 'Temporizador / tiempo restante (opc.)',
    edNone: '-- Ninguno --',
    edTankVolume: 'Capacidad (Litros)',
    edMinTemp: 'Temp. fría (°C)',
    edMaxTemp: 'Temp. caliente (°C)',
    edCompact: 'Modo compacto',
    edShowShowers: 'Mostrar duchas estimadas',
    edShowPresets: 'Mostrar temporizadores rápidos',
    edShowSolar: 'Indicador solar (día)',
    edAnimate: 'Animar agua y burbujas',
    edHaptic: 'Respuesta háptica',
    edTimerPresets: 'Temporizadores rápidos',
    edPresetLabel: 'Etiqueta',
    edPresetMin: 'Minutos',
    edAddPreset: '+ Añadir',
    edDragReorder: 'Arrastrar para reordenar',
    edRemove: 'Eliminar',
  },
  it: {
    heating: 'Riscaldamento',
    standby: 'Acceso (Termostato)',
    on: 'Acceso',
    off: 'Spento',
    unavailable: 'Non disponibile',
    solar: 'Solare',
    turnOn: 'Accendi',
    turnOff: 'Spegni',
    showers: 'docce',
    shower: 'doccia',
    noHotWater: 'Freddo',
    currentPower: 'Carico',
    timer: 'Timer',
    edGeneral: 'Impostazioni generali',
    edName: 'Nome scaldabagno',
    edOptionalName: 'Nome opzionale',
    edLanguage: 'Lingua',
    edAuto: 'Auto (Home Assistant)',
    edEntities: 'Entità',
    edBoilerEntity: 'Interruttore / Water Heater',
    edTempEntity: 'Sensore temperatura (opz.)',
    edPowerEntity: 'Sensore corrente / potenza (opz.)',
    edTimerEntity: 'Timer / tempo rimanente (opz.)',
    edNone: '-- Nessuno --',
    edTankVolume: 'Capacità (Litri)',
    edMinTemp: 'Temp. fredda (°C)',
    edMaxTemp: 'Temp. calda (°C)',
    edCompact: 'Modalità compatta',
    edShowShowers: 'Mostra docce stimate',
    edShowPresets: 'Mostra timer rapidi',
    edShowSolar: 'Indicatore solare (giorno)',
    edAnimate: 'Anima acqua e bolle',
    edHaptic: 'Feedback aptico',
    edTimerPresets: 'Timer rapidi',
    edPresetLabel: 'Etichetta',
    edPresetMin: 'Minuti',
    edAddPreset: '+ Aggiungi',
    edDragReorder: 'Trascina per riordinare',
    edRemove: 'Rimuovi',
  },
  nl: {
    heating: 'Verwarmen',
    standby: 'Aan (Thermostaat)',
    on: 'Aan',
    off: 'Uit',
    unavailable: 'Niet beschikbaar',
    solar: 'Zon',
    turnOn: 'Aanzetten',
    turnOff: 'Uitzetten',
    showers: 'douches',
    shower: 'douche',
    noHotWater: 'Koud',
    currentPower: 'Belasting',
    timer: 'Timer',
    edGeneral: 'Algemene instellingen',
    edName: 'Boiler naam',
    edOptionalName: 'Optionele naam',
    edLanguage: 'Taal',
    edAuto: 'Auto (Home Assistant)',
    edEntities: 'Entiteiten',
    edBoilerEntity: 'Schakelaar / Water Heater',
    edTempEntity: 'Temperatuursensor (opt.)',
    edPowerEntity: 'Stroom- / vermogenssensor (opt.)',
    edTimerEntity: 'Timer / resterende tijd (opt.)',
    edNone: '-- Geen --',
    edTankVolume: 'Tankinhoud (Liter)',
    edMinTemp: 'Koud temp. (°C)',
    edMaxTemp: 'Warm temp. (°C)',
    edCompact: 'Compacte weergave',
    edShowShowers: 'Geschatte douches tonen',
    edShowPresets: 'Snelle timers tonen',
    edShowSolar: 'Zon-indicator (overdag)',
    edAnimate: 'Water & bellen animeren',
    edHaptic: 'Haptische feedback',
    edTimerPresets: 'Snelle timers',
    edPresetLabel: 'Label',
    edPresetMin: 'Minuten',
    edAddPreset: '+ Toevoegen',
    edDragReorder: 'Slepen om te ordenen',
    edRemove: 'Verwijderen',
  },
};

const LANGUAGE_OPTIONS = [
  { code: 'auto', label: null },
  { code: 'en', label: 'English' },
  { code: 'he', label: 'עברית (Hebrew)' },
  { code: 'ar', label: 'العربية (Arabic)' },
  { code: 'ru', label: 'Русский (Russian)' },
  { code: 'fr', label: 'Français (French)' },
  { code: 'de', label: 'Deutsch (German)' },
  { code: 'es', label: 'Español (Spanish)' },
  { code: 'it', label: 'Italiano (Italian)' },
  { code: 'nl', label: 'Nederlands (Dutch)' },
];

const ICONS = {
  power: '<svg viewBox="0 0 24 24"><path d="M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.27 1.08-4.28 2.75-5.56L6.33 5.02A8.95 8.95 0 0 0 3 12a9 9 0 1 0 18 0c0-2.74-1.23-5.18-3.17-6.83z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66l4.4-7.93c.2-.36.48-.41.48-.41h1l-1 7h3.5c.49 0 .56.33.47.51l-4.4 8.08c-.21.37-.57.41-.57.41z"/></svg>',
  timer: '<svg viewBox="0 0 24 24"><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61 1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42A8.962 8.962 0 0 0 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9a8.994 8.994 0 0 0 7.03-14.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/></svg>',
  shower: '<svg viewBox="0 0 24 24"><path d="M8 17c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm4 0c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm4 0c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm-6 3c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm4 0c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1zm-1-13.92V4h2V2h-4v4.08C7.61 6.57 5 9.47 5 13h14c0-3.53-2.61-6.43-6-6.92z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7 1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91 1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z"/></svg>',
  grip: '<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
};

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveLang(configLang, hass) {
  if (configLang && configLang !== 'auto') {
    const base = String(configLang).toLowerCase().split(/[-_]/)[0];
    if (TRANSLATIONS[base]) return base;
  }
  const haLang = (hass?.language || hass?.locale?.language || document.documentElement.lang || 'en')
    .toLowerCase()
    .split(/[-_]/)[0];
  return TRANSLATIONS[haLang] ? haLang : 'en';
}

function t(lang, key) {
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function fireEvent(node, type, detail = {}, options = {}) {
  const event = new CustomEvent(type, {
    bubbles: options.bubbles !== undefined ? options.bubbles : true,
    cancelable: Boolean(options.cancelable),
    composed: options.composed !== undefined ? options.composed : true,
    detail,
  });
  node.dispatchEvent(event);
  return event;
}

function triggerHaptic(node, enabled, type = 'selection') {
  if (!enabled) return;
  try {
    fireEvent(node, 'haptic', type);
    if (navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(type === 'failure' ? [25, 30, 25] : 10);
    }
  } catch (_) {
    // Ignore haptic errors
  }
}

function formatSeconds(totalSeconds) {
  const secs = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

function parseDurationToSeconds(raw) {
  if (raw === undefined || raw === null || raw === '') return null;
  if (typeof raw === 'number' && !Number.isNaN(raw)) return raw;
  const parts = String(raw).trim().split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0];
}

function getThermalPalette(temp, isOn) {
  if (temp === null || Number.isNaN(temp)) {
    return isOn
      ? { top: '#fb923c', bottom: '#ea580c', glow: 'rgba(234, 88, 12, 0.35)', accent: '#f97316' }
      : { top: '#60a5fa', bottom: '#2563eb', glow: 'rgba(59, 130, 246, 0.25)', accent: '#3b82f6' };
  }
  if (temp < 30) {
    return { top: '#38bdf8', bottom: '#0284c7', glow: 'rgba(2, 132, 199, 0.3)', accent: '#0284c7' };
  }
  if (temp < 40) {
    return { top: '#22d3ee', bottom: '#0891b2', glow: 'rgba(8, 145, 178, 0.3)', accent: '#0891b2' };
  }
  if (temp < 50) {
    return { top: '#fbbf24', bottom: '#d97706', glow: 'rgba(217, 119, 6, 0.32)', accent: '#d97706' };
  }
  if (temp < 65) {
    return { top: '#fb923c', bottom: '#ea580c', glow: 'rgba(234, 88, 12, 0.36)', accent: '#ea580c' };
  }
  return { top: '#f97316', bottom: '#dc2626', glow: 'rgba(220, 38, 38, 0.38)', accent: '#dc2626' };
}

function buildBoilerTankSvg(uid, isMini = false) {
  const clipId = `mbc-clip-${uid}`;
  const waterGradId = `mbc-water-${uid}`;
  const bodyGradId = `mbc-body-${uid}`;
  const coilGlowId = `mbc-coil-${uid}`;

  if (isMini) {
    return `<svg viewBox="0 0 64 64" class="mini-tank-svg" aria-hidden="true">
      <defs>
        <clipPath id="${clipId}">
          <rect x="14" y="8" width="36" height="44" rx="14"/>
        </clipPath>
        <linearGradient id="${waterGradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style="stop-color: var(--mbc-water-top)"/>
          <stop offset="100%" style="stop-color: var(--mbc-water-bottom)"/>
        </linearGradient>
      </defs>
      <path d="M24 52 v6 M40 52 v6" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" opacity="0.45"/>
      <rect x="12" y="6" width="40" height="48" rx="16" fill="var(--mbc-shell-bg)" stroke="var(--mbc-shell-border)" stroke-width="2.5"/>
      <g clip-path="url(#${clipId})">
        <g class="mbc-water-level">
          <rect x="10" y="0" width="44" height="58" fill="url(#${waterGradId})"/>
          <path class="mbc-wave" d="M8 2 Q18 -2 28 2 T48 2 T68 2 L68 10 L8 10 Z" fill="var(--mbc-water-top)" opacity="0.7"/>
        </g>
        <g class="mbc-bubbles">
          <circle class="mbc-bubble" cx="24" cy="48" r="2.2" style="--d:2.1s;--del:-0.2s"/>
          <circle class="mbc-bubble" cx="34" cy="50" r="1.8" style="--d:2.6s;--del:-1.1s"/>
          <circle class="mbc-bubble" cx="41" cy="47" r="2.0" style="--d:1.9s;--del:-0.7s"/>
        </g>
        <path class="mbc-coil" d="M23 45 Q26 40 29 45 T35 45 T41 45" fill="none" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <rect x="17" y="12" width="4" height="24" rx="2" fill="#ffffff" opacity="0.28"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 120 156" class="full-tank-svg" aria-hidden="true">
    <defs>
      <clipPath id="${clipId}">
        <rect x="22" y="14" width="76" height="118" rx="28"/>
      </clipPath>
      <linearGradient id="${waterGradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" style="stop-color: var(--mbc-water-top)"/>
        <stop offset="100%" style="stop-color: var(--mbc-water-bottom)"/>
      </linearGradient>
      <linearGradient id="${bodyGradId}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
        <stop offset="28%" stop-color="rgba(255,255,255,0.04)"/>
        <stop offset="80%" stop-color="rgba(0,0,0,0.04)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0.16)"/>
      </linearGradient>
      <filter id="${coilGlowId}" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.5" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <path d="M44 134 v14" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    <path d="M76 134 v14" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    <rect x="39" y="133" width="10" height="5" rx="2" fill="var(--mbc-shell-border)"/>
    <rect x="71" y="133" width="10" height="5" rx="2" fill="var(--mbc-shell-border)"/>

    <rect x="18" y="10" width="84" height="126" rx="32" fill="var(--mbc-shell-bg)" stroke="var(--mbc-shell-border)" stroke-width="3.5"/>

    <g clip-path="url(#${clipId})">
      <g class="mbc-water-level">
        <rect x="16" y="0" width="88" height="140" fill="url(#${waterGradId})"/>
        <path class="mbc-wave" d="M12 4 Q32 -4 52 4 T92 4 T132 4 L132 18 L12 18 Z" fill="var(--mbc-water-top)" opacity="0.72"/>
      </g>

      <g class="mbc-bubbles">
        <circle class="mbc-bubble" cx="38" cy="124" r="3.4" style="--d:2.4s;--del:-0.3s"/>
        <circle class="mbc-bubble" cx="54" cy="126" r="2.4" style="--d:3.1s;--del:-1.5s"/>
        <circle class="mbc-bubble" cx="68" cy="123" r="3.8" style="--d:2.2s;--del:-0.9s"/>
        <circle class="mbc-bubble" cx="81" cy="125" r="2.6" style="--d:2.8s;--del:-2.1s"/>
        <circle class="mbc-bubble" cx="46" cy="128" r="2.0" style="--d:3.4s;--del:-0.6s"/>
        <circle class="mbc-bubble" cx="62" cy="127" r="2.8" style="--d:2.5s;--del:-1.8s"/>
      </g>

      <path
        class="mbc-coil"
        d="M37 116 Q42 106 47 116 T57 116 T67 116 T77 116 T84 113"
        fill="none"
        stroke-width="4"
        stroke-linecap="round"
        filter="url(#${coilGlowId})"
      />

      <rect x="22" y="14" width="76" height="118" rx="28" fill="url(#${bodyGradId})" pointer-events="none"/>
    </g>

    <rect x="27" y="24" width="6" height="58" rx="3" fill="#ffffff" opacity="0.32" pointer-events="none"/>
  </svg>`;
}

let uidCounter = 0;

class ModernBoilerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._rendered = false;
    this._lastLang = null;
    this._lastRtl = null;
    this._tickInterval = null;
    this._activePresetMinutes = null;
    this._uid = ++uidCounter;
  }

  static getConfigElement() {
    return document.createElement('modern-boiler-card-editor');
  }

  static getStubConfig(hass) {
    let defaultEntity = 'switch.boiler';
    if (hass && hass.states) {
      const firstWh = Object.keys(hass.states).find((id) => id.startsWith('water_heater.'));
      const firstBoiler = Object.keys(hass.states).find(
        (id) => id.startsWith('switch.') && /boiler|heater|water|דוד/i.test(id)
      );
      const firstSwitch = Object.keys(hass.states).find((id) => id.startsWith('switch.'));
      defaultEntity = firstWh || firstBoiler || firstSwitch || defaultEntity;
    }
    return {
      entity: defaultEntity,
      name: '',
      temperature_entity: '',
      power_entity: '',
      timer_entity: '',
      compact: false,
      language: 'auto',
      tank_volume: 120,
      min_temp: 20,
      max_temp: 70,
      show_showers: true,
      show_presets: true,
      show_solar: true,
      animate: true,
      haptic: true,
      rtl: 'auto',
      timer_presets: DEFAULT_TIMER_PRESETS.map((p) => ({ ...p })),
    };
  }

  connectedCallback() {
    this._startTicker();
  }

  disconnectedCallback() {
    this._stopTicker();
  }

  _startTicker() {
    if (this._tickInterval) return;
    this._tickInterval = setInterval(() => {
      if (this._hass && this._config?.timer_entity?.startsWith('timer.')) {
        const timerObj = this._hass.states?.[this._config.timer_entity];
        if (timerObj?.state === 'active') {
          this._updateTimerDisplay();
        }
      }
    }, 1000);
  }

  _stopTicker() {
    if (this._tickInterval) {
      clearInterval(this._tickInterval);
      this._tickInterval = null;
    }
  }

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error('Please define a boiler "entity" (switch or water_heater).');
    }

    this._config = {
      entity: String(config.entity).trim(),
      name: config.name || config.title || '',
      temperature_entity: config.temperature_entity || '',
      power_entity: config.power_entity || '',
      timer_entity: config.timer_entity || '',
      compact: Boolean(config.compact),
      language: config.language || 'auto',
      tank_volume: clamp(Number(config.tank_volume) || 120, 15, 500),
      min_temp: Number.isFinite(Number(config.min_temp)) ? Number(config.min_temp) : 20,
      max_temp: Number.isFinite(Number(config.max_temp)) ? Number(config.max_temp) : 70,
      show_showers: config.show_showers !== false,
      show_presets: config.show_presets !== false,
      show_solar: config.show_solar !== false,
      animate: config.animate !== false,
      haptic: config.haptic !== false,
      rtl: config.rtl !== undefined ? config.rtl : 'auto',
      timer_presets:
        Array.isArray(config.timer_presets) && config.timer_presets.length > 0
          ? config.timer_presets
          : DEFAULT_TIMER_PRESETS,
    };

    this._rendered = false;
    this._renderStructure();
    if (this._hass) {
      this._updateState();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const currentLang = this._getLang();
    const currentRtl = this._isRtl();
    if (!this._rendered || currentLang !== this._lastLang || currentRtl !== this._lastRtl) {
      this._renderStructure();
    }
    this._updateState();
  }

  getCardSize() {
    return this._config?.compact ? 2 : 5;
  }

  getGridOptions() {
    if (this._config?.compact) {
      return {
        columns: 6,
        min_columns: 4,
        rows: 2,
        min_rows: 2,
      };
    }
    return {
      columns: 6,
      min_columns: 6,
      rows: 5,
      min_rows: 4,
    };
  }

  _getLang() {
    return resolveLang(this._config?.language, this._hass);
  }

  _isRtl() {
    if (this._config?.rtl === true) return true;
    if (this._config?.rtl === false) return false;
    const lang = this._getLang();
    if (RTL_LANGS.has(lang)) return true;
    if (this._config?.language && this._config.language !== 'auto') return false;
    const docDir = document.documentElement.dir || document.body.dir || '';
    return docDir === 'rtl';
  }

  _text(key) {
    return t(this._getLang(), key);
  }

  _getBoilerState() {
    const stateObj = this._hass?.states?.[this._config.entity];
    if (!stateObj) {
      return { available: false, isOn: false, stateObj: null };
    }
    const st = String(stateObj.state || '').toLowerCase();
    const available = st !== 'unavailable' && st !== 'unknown';
    const isWaterHeater = this._config.entity.startsWith('water_heater.');
    const isOn = isWaterHeater ? st !== 'off' && available : st === 'on';
    return { available, isOn, stateObj, isWaterHeater };
  }

  _getTemperature(boilerStateObj) {
    let raw = null;
    let unit = '°C';
    if (this._config.temperature_entity) {
      const tObj = this._hass?.states?.[this._config.temperature_entity];
      if (tObj && tObj.state !== 'unavailable' && tObj.state !== 'unknown') {
        raw = Number(tObj.state);
        unit = tObj.attributes?.unit_of_measurement || '°C';
      }
    } else if (boilerStateObj?.attributes?.current_temperature !== undefined) {
      raw = Number(boilerStateObj.attributes.current_temperature);
      unit = this._hass?.config?.unit_system?.temperature || '°C';
    }
    if (raw === null || Number.isNaN(raw)) return { value: null, unit, display: '--' };
    const rounded = Math.round(raw * 10) / 10;
    return { value: rounded, unit, display: `${rounded}°` };
  }

  _getPowerLoad() {
    if (!this._config.power_entity) return { configured: false, value: null, display: '' };
    const pObj = this._hass?.states?.[this._config.power_entity];
    if (!pObj || pObj.state === 'unavailable' || pObj.state === 'unknown') {
      return { configured: true, value: null, display: '--' };
    }
    const num = Number(pObj.state);
    const unit = pObj.attributes?.unit_of_measurement || '';
    const display = Number.isNaN(num) ? String(pObj.state) : `${num}${unit ? ' ' + unit : ''}`;
    return { configured: true, value: Number.isNaN(num) ? null : num, display };
  }

  _getTimerText() {
    if (!this._config.timer_entity) return { configured: false, active: false, display: '', durationMinutes: null };
    const tObj = this._hass?.states?.[this._config.timer_entity];
    if (!tObj || tObj.state === 'unavailable' || tObj.state === 'unknown') {
      return { configured: true, active: false, display: '', durationMinutes: null };
    }

    if (this._config.timer_entity.startsWith('timer.')) {
      const durSec = parseDurationToSeconds(tObj.attributes?.duration);
      const durMin = durSec !== null ? Math.round(durSec / 60) : null;

      if (tObj.state === 'active' && tObj.attributes?.finishes_at) {
        const endMs = new Date(tObj.attributes.finishes_at).getTime();
        const remSec = Math.max(0, Math.round((endMs - Date.now()) / 1000));
        return { configured: true, active: remSec > 0, display: formatSeconds(remSec), durationMinutes: durMin };
      }
      if (tObj.state === 'paused' && tObj.attributes?.remaining) {
        return { configured: true, active: true, display: String(tObj.attributes.remaining), durationMinutes: durMin };
      }
      return { configured: true, active: false, display: '00:00:00', durationMinutes: null };
    }

    const raw = String(tObj.state).trim();
    const isZero = /^0+(:0+)*$/.test(raw) || raw === 'off' || raw === 'idle' || raw === 'none';
    return { configured: true, active: !isZero && raw !== '', display: raw, durationMinutes: null };
  }

  _estimateShowers(tempC) {
    if (tempC === null || Number.isNaN(tempC)) return null;
    const cold = 18;
    const showerTemp = 40;
    const showerLiters = 40;
    if (tempC <= cold + 4) return 0;
    const mixedLiters = this._config.tank_volume * ((tempC - cold) / (showerTemp - cold));
    const count = Math.round((mixedLiters / showerLiters) * 2) / 2;
    return Math.max(0, count);
  }

  _togglePower() {
    const info = this._getBoilerState();
    if (!info.available) return;
    triggerHaptic(this, this._config.haptic, 'light');
    const domain = this._config.entity.split('.')[0];

    if (info.isOn) {
      this._activePresetMinutes = null;
    }

    this._hass.callService(domain, info.isOn ? 'turn_off' : 'turn_on', {
      entity_id: this._config.entity,
    });

    if (info.isOn && this._config.timer_entity?.startsWith('timer.')) {
      this._hass.callService('timer', 'cancel', {
        entity_id: this._config.timer_entity,
      });
    }
  }

  _startTimedHeat(minutes) {
    const info = this._getBoilerState();
    if (!info.available) return;
    const mins = clamp(Math.round(Number(minutes) || 30), 1, 360);
    this._activePresetMinutes = mins;
    triggerHaptic(this, this._config.haptic, 'selection');

    const domain = this._config.entity.split('.')[0];
    this._hass.callService(domain, 'turn_on', {
      entity_id: this._config.entity,
    });

    if (this._config.timer_entity?.startsWith('timer.')) {
      this._hass.callService('timer', 'start', {
        entity_id: this._config.timer_entity,
        duration: mins * 60,
      });
    }

    this._updatePresetHighlights(info.available, true, this._getTimerText());
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    fireEvent(this, 'hass-more-info', { entityId });
  }

  _renderStructure() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();
    this._lastLang = lang;
    this._lastRtl = isRtl;
    const compact = this._config.compact;
    const animate = this._config.animate !== false;

    const contentHtml = compact
      ? `
        <div class="compact-wrap" role="button" tabindex="0">
          <div class="compact-top">
            <div class="mini-tank-wrap">
              ${buildBoilerTankSvg(this._uid, true)}
              <span class="solar-dot" title="${escapeHtml(t(lang, 'solar'))}">${ICONS.sun}</span>
            </div>
            <div class="compact-info">
              <div class="compact-title-row">
                <span class="boiler-name"></span>
                <span class="compact-temp"></span>
              </div>
              <div class="compact-sub-row">
                <span class="status-text"></span>
                <span class="meta-sep meta-power-sep" style="display:none;">•</span>
                <span class="meta-power" style="display:none;"></span>
                <span class="meta-sep meta-timer-sep" style="display:none;">•</span>
                <span class="meta-timer" style="display:none;"></span>
              </div>
            </div>
            <button type="button" class="compact-power-btn" aria-label="${escapeHtml(t(lang, 'turnOn'))}">
              ${ICONS.power}
            </button>
          </div>
        </div>
      `
      : `
        <div class="full-wrap">
          <div class="card-header">
            <button type="button" class="title-btn">
              <span class="boiler-name"></span>
            </button>
            <div class="header-badges">
              <span class="solar-pill" style="display:none;">${ICONS.sun}<span>${escapeHtml(t(lang, 'solar'))}</span></span>
              <span class="status-pill"></span>
            </div>
          </div>

          <div class="main-stage">
            <div class="tank-col">
              <div class="tank-box" role="button" tabindex="0">
                ${buildBoilerTankSvg(this._uid, false)}
                <div class="tank-temp-overlay">
                  <span class="big-temp">--</span>
                </div>
              </div>
            </div>

            <div class="info-col">
              <div class="metrics-list">
                <div class="metric-item metric-showers" style="display:none;">
                  <span class="metric-icon">${ICONS.shower}</span>
                  <span class="metric-val showers-val"></span>
                </div>
                <button type="button" class="metric-item metric-power" style="display:none;">
                  <span class="metric-icon">${ICONS.bolt}</span>
                  <span class="metric-val power-val"></span>
                </button>
                <button type="button" class="metric-item metric-timer" style="display:none;">
                  <span class="metric-icon">${ICONS.timer}</span>
                  <span class="metric-val timer-val"></span>
                </button>
              </div>

              <button type="button" class="main-power-btn">
                ${ICONS.power}
                <span class="power-btn-label"></span>
              </button>
            </div>
          </div>

          ${
            this._config.show_presets
              ? `<div class="presets-row">
                  ${this._config.timer_presets
                    .map((p) => {
                      const mins = clamp(Number(p.minutes) || 30, 1, 360);
                      return `
                    <button
                      type="button"
                      class="preset-btn"
                      data-minutes="${mins}"
                      title="${escapeHtml(p.label)} (${mins}m)"
                    >${escapeHtml(p.label)}</button>`;
                    })
                    .join('')}
                </div>`
              : ''
          }
        </div>
      `;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --mbc-radius: var(--ha-card-border-radius, 14px);
          --mbc-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
          --mbc-text: var(--primary-text-color, #1f2937);
          --mbc-subtext: var(--secondary-text-color, #6b7280);
          --mbc-primary: var(--primary-color, #03a9f4);
          --mbc-divider: var(--divider-color, rgba(128, 128, 128, 0.2));
          --mbc-shell-bg: color-mix(in srgb, var(--mbc-text) 7%, var(--mbc-bg));
          --mbc-shell-border: color-mix(in srgb, var(--mbc-text) 22%, transparent);
          --mbc-water-top: #38bdf8;
          --mbc-water-bottom: #0284c7;
          --mbc-water-glow: rgba(2, 132, 199, 0.25);
          --mbc-accent: #0284c7;
          --mbc-fill-y: 50%;
        }

        ha-card {
          background: var(--mbc-bg);
          border-radius: var(--mbc-radius);
          color: var(--mbc-text);
          box-sizing: border-box;
          overflow: hidden;
          transition: opacity 0.2s ease, box-shadow 0.25s ease;
        }

        ha-card.unavailable { opacity: 0.55; }
        ha-card.is-heating {
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--mbc-accent) 35%, transparent), var(--ha-card-box-shadow, none);
        }

        /* ================= SVG Tank Animations ================= */
        .mbc-water-level {
          transform: translateY(var(--mbc-fill-y, 50%));
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .mbc-wave {
          animation: mbc-wave-shift 3.6s ease-in-out infinite;
        }

        .mbc-bubbles {
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        ha-card.is-heating .mbc-bubbles {
          opacity: 1;
        }

        .mbc-bubble {
          fill: rgba(255, 255, 255, 0.72);
          animation: mbc-bubble-rise var(--d, 2.5s) linear var(--del, 0s) infinite;
        }

        .mbc-coil {
          stroke: rgba(100, 116, 139, 0.38);
          transition: stroke 0.3s ease, opacity 0.3s ease;
        }

        ha-card.is-heating .mbc-coil {
          stroke: #fef08a;
          animation: mbc-coil-pulse 1.6s ease-in-out infinite;
        }

        ha-card.is-standby .mbc-coil {
          stroke: #fb923c;
          opacity: 0.7;
        }

        ha-card.no-anim .mbc-wave,
        ha-card.no-anim .mbc-bubble,
        ha-card.no-anim .mbc-coil {
          animation: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .mbc-wave, .mbc-bubble, .mbc-coil { animation: none !important; }
        }

        @keyframes mbc-wave-shift {
          0%, 100% { transform: translateX(-8px); }
          50% { transform: translateX(8px); }
        }

        @keyframes mbc-bubble-rise {
          0% { transform: translateY(0) scale(0.7); opacity: 0; }
          15% { opacity: 0.85; }
          85% { opacity: 0.65; }
          100% { transform: translateY(-96px) scale(1.15); opacity: 0; }
        }

        @keyframes mbc-coil-pulse {
          0%, 100% { stroke: #fde047; opacity: 0.95; }
          50% { stroke: #f97316; opacity: 0.72; }
        }

        /* ================= Compact Mode ================= */
        .compact-wrap {
          padding: 12px 14px;
          cursor: pointer;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .compact-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .mini-tank-wrap {
          position: relative;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mini-tank-svg {
          width: 48px;
          height: 48px;
          display: block;
        }

        .solar-dot {
          position: absolute;
          top: -2px;
          inset-inline-end: -2px;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          background: #f59e0b;
          color: #ffffff;
          display: none;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
        }

        .solar-dot.visible { display: flex; }
        .solar-dot svg { width: 11px; height: 11px; fill: currentColor; }

        .compact-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .compact-title-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
          font-size: 0.96rem;
          font-weight: 600;
        }

        .compact-title-row .boiler-name {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .compact-temp {
          font-weight: 700;
          color: var(--mbc-accent);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .compact-sub-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 5px;
          font-size: 0.78rem;
          color: var(--mbc-subtext);
          font-variant-numeric: tabular-nums;
        }

        .meta-timer {
          color: var(--mbc-text);
          font-weight: 600;
        }

        .compact-power-btn {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          border: 1px solid var(--mbc-divider);
          background: var(--mbc-bg);
          color: var(--mbc-subtext);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          padding: 0;
          transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.1s ease;
        }

        .compact-power-btn:active { transform: scale(0.92); }
        .compact-power-btn svg { width: 20px; height: 20px; fill: currentColor; }

        ha-card.is-on .compact-power-btn {
          background: var(--mbc-accent);
          border-color: var(--mbc-accent);
          color: #ffffff;
          box-shadow: 0 2px 8px var(--mbc-water-glow);
        }

        /* ================= Full Mode ================= */
        .full-wrap {
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .title-btn {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          font-size: 1.02rem;
          font-weight: 600;
          color: var(--mbc-text);
          cursor: pointer;
          text-align: start;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .title-btn:hover { color: var(--mbc-primary); }

        .header-badges {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .solar-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.72rem;
          font-weight: 600;
          color: #b45309;
          background: rgba(245, 158, 11, 0.16);
          padding: 2px 8px;
          border-radius: 999px;
        }

        .solar-pill svg { width: 13px; height: 13px; fill: currentColor; }

        .status-pill {
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--mbc-subtext);
          background: rgba(127, 127, 127, 0.12);
          padding: 3px 9px;
          border-radius: 999px;
          white-space: nowrap;
        }

        ha-card.is-heating .status-pill {
          color: #ffffff;
          background: var(--mbc-accent);
        }

        ha-card.is-standby .status-pill {
          color: var(--mbc-accent);
          background: color-mix(in srgb, var(--mbc-accent) 16%, transparent);
        }

        .main-stage {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .tank-col { flex-shrink: 0; }

        .tank-box {
          position: relative;
          width: 112px;
          height: 146px;
          cursor: pointer;
          user-select: none;
        }

        .full-tank-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .tank-temp-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-bottom: 12px;
          pointer-events: none;
        }

        .big-temp {
          font-size: 1.38rem;
          font-weight: 800;
          color: #ffffff;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
          font-variant-numeric: tabular-nums;
          letter-spacing: -0.02em;
        }

        .info-col {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          align-self: stretch;
          padding: 4px 0;
        }

        .metrics-list {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .metric-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          border-radius: 9px;
          background: rgba(127, 127, 127, 0.07);
          border: 1px solid var(--mbc-divider);
          color: var(--mbc-text);
          font: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          text-align: start;
          width: 100%;
          box-sizing: border-box;
        }

        button.metric-item {
          cursor: pointer;
          transition: border-color 0.15s ease;
        }

        button.metric-item:hover { border-color: var(--mbc-primary); }

        .metric-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--mbc-accent);
          flex-shrink: 0;
        }

        .metric-icon svg { width: 17px; height: 17px; fill: currentColor; }

        .metric-val {
          font-variant-numeric: tabular-nums;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .main-power-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: 100%;
          padding: 9px 12px;
          border-radius: 10px;
          border: 1px solid var(--mbc-divider);
          background: var(--mbc-bg);
          color: var(--mbc-text);
          font: inherit;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.1s ease;
        }

        .main-power-btn:hover { border-color: var(--mbc-accent); }
        .main-power-btn:active { transform: scale(0.97); }
        .main-power-btn svg { width: 18px; height: 18px; fill: currentColor; }

        ha-card.is-on .main-power-btn {
          background: var(--mbc-accent);
          border-color: var(--mbc-accent);
          color: #ffffff;
          box-shadow: 0 3px 10px var(--mbc-water-glow);
        }

        /* ================= Quick Presets (Matches Modern Shutter Card) ================= */
        .presets-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(46px, 1fr));
          gap: 6px;
        }

        .preset-btn {
          border: 1px solid var(--mbc-divider);
          background: var(--mbc-bg);
          color: var(--mbc-text);
          border-radius: 8px;
          padding: 5px 4px;
          font: inherit;
          font-size: 0.76rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .preset-btn:hover { border-color: var(--mbc-accent); }
        .preset-btn:active { transform: scale(0.95); }

        .preset-btn.active {
          background: var(--mbc-accent);
          border-color: var(--mbc-accent);
          color: #ffffff;
          font-weight: 600;
        }
      </style>

      <ha-card dir="${isRtl ? 'rtl' : 'ltr'}" class="${animate ? '' : 'no-anim'}">
        ${contentHtml}
      </ha-card>
    `;

    this._bindEvents();
    this._rendered = true;
  }

  _bindEvents() {
    if (this._config.compact) {
      const wrap = this.shadowRoot.querySelector('.compact-wrap');
      const pwrBtn = this.shadowRoot.querySelector('.compact-power-btn');
      if (pwrBtn) {
        pwrBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this._togglePower();
        });
      }
      if (wrap) {
        wrap.addEventListener('click', () => this._openMoreInfo(this._config.entity));
        wrap.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this._openMoreInfo(this._config.entity);
          }
        });
      }
    } else {
      this.shadowRoot.querySelector('.title-btn')?.addEventListener('click', () => {
        this._openMoreInfo(this._config.entity);
      });
      this.shadowRoot.querySelector('.tank-box')?.addEventListener('click', () => {
        this._openMoreInfo(this._config.temperature_entity || this._config.entity);
      });
      this.shadowRoot.querySelector('.metric-power')?.addEventListener('click', () => {
        this._openMoreInfo(this._config.power_entity);
      });
      this.shadowRoot.querySelector('.metric-timer')?.addEventListener('click', () => {
        this._openMoreInfo(this._config.timer_entity);
      });
      this.shadowRoot.querySelector('.main-power-btn')?.addEventListener('click', () => {
        this._togglePower();
      });
      this.shadowRoot.querySelectorAll('.preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          this._startTimedHeat(Number(btn.dataset.minutes));
        });
      });
    }
  }

  _updatePresetHighlights(available, isOn, timerInfo) {
    if (this._config.compact) return;
    if (!isOn) {
      this._activePresetMinutes = null;
    }
    const activeMinutes =
      available && isOn
        ? timerInfo.active && timerInfo.durationMinutes !== null
          ? timerInfo.durationMinutes
          : this._activePresetMinutes
        : null;

    this.shadowRoot.querySelectorAll('.preset-btn').forEach((btn) => {
      const mins = Number(btn.dataset.minutes);
      btn.classList.toggle('active', activeMinutes !== null && activeMinutes === mins);
    });
  }

  _updateTimerDisplay() {
    const timerInfo = this._getTimerText();
    if (this._config.compact) {
      const el = this.shadowRoot.querySelector('.meta-timer');
      const sep = this.shadowRoot.querySelector('.meta-timer-sep');
      const show = timerInfo.configured && timerInfo.active;
      if (el) {
        el.style.display = show ? 'inline' : 'none';
        el.textContent = timerInfo.display;
      }
      if (sep) sep.style.display = show ? 'inline' : 'none';
    } else {
      const row = this.shadowRoot.querySelector('.metric-timer');
      const val = this.shadowRoot.querySelector('.timer-val');
      const show = timerInfo.configured && (timerInfo.active || timerInfo.display !== '');
      if (row) row.style.display = show ? 'flex' : 'none';
      if (val) val.textContent = timerInfo.display || '00:00:00';
    }
    return timerInfo;
  }

  _updateState() {
    if (!this._config || !this._hass) return;
    const card = this.shadowRoot.querySelector('ha-card');
    if (!card) return;

    const info = this._getBoilerState();
    const temp = this._getTemperature(info.stateObj);
    const power = this._getPowerLoad();
    const isDrawingPower = !power.configured || power.value === null || power.value > 0.2;
    const isHeating = info.available && info.isOn && isDrawingPower;
    const isStandby = info.available && info.isOn && !isDrawingPower;

    const sunAbove = this._hass?.states?.['sun.sun']?.state === 'above_horizon';
    const isSolar =
      this._config.show_solar &&
      sunAbove &&
      !isHeating &&
      (temp.value === null || temp.value >= 35);

    card.classList.toggle('unavailable', !info.available);
    card.classList.toggle('is-on', info.available && info.isOn);
    card.classList.toggle('is-heating', isHeating);
    card.classList.toggle('is-standby', isStandby);

    const palette = getThermalPalette(temp.value, info.isOn);
    const span = Math.max(1, this._config.max_temp - this._config.min_temp);
    const ratio =
      temp.value !== null
        ? clamp((temp.value - this._config.min_temp) / span, 0.14, 1)
        : info.isOn
          ? 0.78
          : 0.32;
    const translateY = `${Math.round((1 - ratio) * 82)}%`;

    this.style.setProperty('--mbc-water-top', palette.top);
    this.style.setProperty('--mbc-water-bottom', palette.bottom);
    this.style.setProperty('--mbc-water-glow', palette.glow);
    this.style.setProperty('--mbc-accent', palette.accent);
    this.style.setProperty('--mbc-fill-y', translateY);

    const displayName =
      this._config.name ||
      info.stateObj?.attributes?.friendly_name ||
      this._config.entity;

    const statusLabel = !info.available
      ? this._text('unavailable')
      : isHeating
        ? this._text('heating')
        : isStandby
          ? this._text('standby')
          : this._text('off');

    const nameEl = this.shadowRoot.querySelector('.boiler-name');
    if (nameEl) nameEl.textContent = displayName;

    if (this._config.compact) {
      const tempEl = this.shadowRoot.querySelector('.compact-temp');
      if (tempEl) tempEl.textContent = temp.value !== null ? temp.display : '';

      const statusEl = this.shadowRoot.querySelector('.status-text');
      if (statusEl) statusEl.textContent = statusLabel;

      const powerEl = this.shadowRoot.querySelector('.meta-power');
      const powerSep = this.shadowRoot.querySelector('.meta-power-sep');
      if (powerEl) {
        powerEl.style.display = power.configured ? 'inline' : 'none';
        powerEl.textContent = power.display;
      }
      if (powerSep) powerSep.style.display = power.configured ? 'inline' : 'none';

      const solarDot = this.shadowRoot.querySelector('.solar-dot');
      if (solarDot) solarDot.classList.toggle('visible', isSolar);

      const pwrBtn = this.shadowRoot.querySelector('.compact-power-btn');
      if (pwrBtn) {
        const lbl = this._text(info.isOn ? 'turnOff' : 'turnOn');
        pwrBtn.setAttribute('aria-label', lbl);
        pwrBtn.setAttribute('title', lbl);
      }
    } else {
      const bigTemp = this.shadowRoot.querySelector('.big-temp');
      if (bigTemp) bigTemp.textContent = temp.display;

      const statusPill = this.shadowRoot.querySelector('.status-pill');
      if (statusPill) statusPill.textContent = statusLabel;

      const solarPill = this.shadowRoot.querySelector('.solar-pill');
      if (solarPill) solarPill.style.display = isSolar ? 'inline-flex' : 'none';

      const showersRow = this.shadowRoot.querySelector('.metric-showers');
      const showersVal = this.shadowRoot.querySelector('.showers-val');
      const showers = this._estimateShowers(temp.value);
      if (showersRow && showersVal) {
        const showShowers = this._config.show_showers && showers !== null;
        showersRow.style.display = showShowers ? 'flex' : 'none';
        if (showShowers) {
          showersVal.textContent =
            showers === 0
              ? this._text('noHotWater')
              : `${showers} ${this._text(showers === 1 ? 'shower' : 'showers')}`;
        }
      }

      const powerRow = this.shadowRoot.querySelector('.metric-power');
      const powerVal = this.shadowRoot.querySelector('.power-val');
      if (powerRow && powerVal) {
        powerRow.style.display = power.configured ? 'flex' : 'none';
        powerVal.textContent = power.display;
      }

      const pwrLabel = this.shadowRoot.querySelector('.power-btn-label');
      if (pwrLabel) pwrLabel.textContent = this._text(info.isOn ? 'turnOff' : 'turnOn');
    }

    const timerInfo = this._updateTimerDisplay();
    this._updatePresetHighlights(info.available, info.isOn, timerInfo);
  }
}

/* =========================================================================
 * Built-in Multi-Language Visual Editor (with Drag-and-Drop Timer Presets)
 * ========================================================================= */
class ModernBoilerCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this._dragPresetIdx = null;
  }

  setConfig(config) {
    this._config = {
      entity: '',
      name: '',
      temperature_entity: '',
      power_entity: '',
      timer_entity: '',
      compact: false,
      language: 'auto',
      tank_volume: 120,
      min_temp: 20,
      max_temp: 70,
      show_showers: true,
      show_presets: true,
      show_solar: true,
      animate: true,
      haptic: true,
      rtl: 'auto',
      ...config,
    };

    if (!Array.isArray(this._config.timer_presets) || this._config.timer_presets.length === 0) {
      this._config.timer_presets = DEFAULT_TIMER_PRESETS.map((p) => ({ ...p }));
    } else {
      this._config.timer_presets = this._config.timer_presets.map((p) => ({
        label: p.label ?? `${clamp(Number(p.minutes) || 30, 1, 360)}m`,
        minutes: clamp(Number(p.minutes) || 30, 1, 360),
      }));
    }

    const activeEl = this.shadowRoot?.activeElement;
    const isTyping =
      activeEl &&
      activeEl.tagName === 'INPUT' &&
      (activeEl.type === 'text' || activeEl.type === 'number');

    if (!this._rendered || !isTyping) {
      this._render();
    }
  }

  set hass(hass) {
    const firstHass = !this._hass;
    this._hass = hass;
    if (firstHass) this._render();
  }

  _emitConfig() {
    const clean = { ...this._config };
    ['name', 'temperature_entity', 'power_entity', 'timer_entity'].forEach((k) => {
      if (!clean[k]) delete clean[k];
    });
    fireEvent(this, 'config-changed', { config: clean });
  }

  _getEntitiesByDomains(domains) {
    if (!this._hass?.states) return [];
    return Object.keys(this._hass.states)
      .filter((id) => domains.some((d) => id.startsWith(`${d}.`)))
      .sort();
  }

  _renderOptions(ids, selected, includeNoneLabel = null) {
    const opts = [];
    if (includeNoneLabel) {
      opts.push(`<option value="" ${!selected ? 'selected' : ''}>${escapeHtml(includeNoneLabel)}</option>`);
    }
    ids.forEach((id) => {
      const fn = this._hass?.states?.[id]?.attributes?.friendly_name || id;
      opts.push(
        `<option value="${escapeHtml(id)}" ${selected === id ? 'selected' : ''}>${escapeHtml(fn)} (${escapeHtml(id)})</option>`
      );
    });
    if (selected && !ids.includes(selected)) {
      opts.push(`<option value="${escapeHtml(selected)}" selected>${escapeHtml(selected)}</option>`);
    }
    return opts.join('');
  }

  _render() {
    const lang = resolveLang(this._config.language, this._hass);
    const isRtl = RTL_LANGS.has(lang);
    const tr = (key) => t(lang, key);

    const boilerIds = this._getEntitiesByDomains(['water_heater', 'switch', 'input_boolean']);
    const sensorIds = this._getEntitiesByDomains(['sensor']);
    const timerIds = this._getEntitiesByDomains(['timer', 'sensor']);

    const langOptionsHtml = LANGUAGE_OPTIONS.map((opt) => {
      const label = opt.code === 'auto' ? tr('edAuto') : opt.label;
      return `<option value="${opt.code}" ${(this._config.language || 'auto') === opt.code ? 'selected' : ''}>${escapeHtml(label)}</option>`;
    }).join('');

    const presetsEditorHtml =
      !this._config.compact && this._config.show_presets !== false
        ? `
          <div class="section-title">${escapeHtml(tr('edTimerPresets'))}</div>
          <div class="presets-editor">
            <div class="preset-edit-header">
              <span></span>
              <span>${escapeHtml(tr('edPresetLabel'))}</span>
              <span>${escapeHtml(tr('edPresetMin'))}</span>
              <span></span>
            </div>
            ${(this._config.timer_presets || [])
              .map(
                (p, pIdx) => `
              <div class="preset-edit-row" data-pidx="${pIdx}" draggable="true">
                <span class="preset-drag-handle" title="${escapeHtml(tr('edDragReorder'))}">${ICONS.grip}</span>
                <input type="text" class="preset-label" data-pidx="${pIdx}" value="${escapeHtml(p.label)}" placeholder="${escapeHtml(tr('edPresetLabel'))}" />
                <input type="number" class="preset-min" data-pidx="${pIdx}" min="1" max="360" value="${clamp(Number(p.minutes) || 30, 1, 360)}" />
                <button type="button" class="remove-preset-btn" data-remove="${pIdx}" title="${escapeHtml(tr('edRemove'))}">✕</button>
              </div>`
              )
              .join('')}
            <button type="button" class="add-preset-btn" id="add-preset-btn">${escapeHtml(tr('edAddPreset'))}</button>
          </div>
        `
        : '';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: var(--paper-font-body1_-_font-family, inherit); color: var(--primary-text-color); }
        .editor-wrap { display: flex; flex-direction: column; gap: 13px; }
        .section-title { font-size: 0.9rem; font-weight: 600; border-bottom: 1px solid var(--divider-color, rgba(128,128,128,0.2)); padding-bottom: 4px; margin-top: 4px; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
        label { display: flex; flex-direction: column; gap: 4px; font-size: 0.82rem; color: var(--secondary-text-color); }
        input[type="text"], input[type="number"], select {
          padding: 7px 9px; border-radius: 6px; border: 1px solid var(--divider-color, rgba(128,128,128,0.35));
          background: var(--card-background-color, #fff); color: var(--primary-text-color);
          font: inherit; font-size: 0.88rem; box-sizing: border-box; width: 100%;
        }
        .checks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .check-label { flex-direction: row; align-items: center; gap: 6px; color: var(--primary-text-color); cursor: pointer; }
        .presets-editor {
          display: flex; flex-direction: column; gap: 6px; padding: 10px; border-radius: 10px;
          border: 1px solid var(--divider-color, rgba(128,128,128,0.3)); background: rgba(127, 127, 127, 0.04);
        }
        .preset-edit-header, .preset-edit-row { display: grid; grid-template-columns: 24px 1fr 86px 30px; gap: 8px; align-items: center; }
        .preset-edit-header { font-size: 0.78rem; color: var(--secondary-text-color); padding-bottom: 2px; }
        .preset-edit-row { padding: 3px 2px; border-radius: 8px; border: 1px dashed transparent; transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease; }
        .preset-edit-row.dragging { opacity: 0.5; border-color: var(--primary-color, #03a9f4); background: rgba(3, 169, 244, 0.06); }
        .preset-edit-row.drag-over { border-color: var(--primary-color, #03a9f4); background: rgba(3, 169, 244, 0.12); }
        .preset-drag-handle { display: flex; align-items: center; justify-content: center; cursor: grab; color: var(--secondary-text-color); height: 30px; user-select: none; }
        .preset-drag-handle:active { cursor: grabbing; }
        .preset-drag-handle svg { width: 18px; height: 18px; fill: currentColor; }
        .remove-preset-btn { border: none; border-radius: 6px; height: 32px; background: rgba(220, 38, 38, 0.14); color: #dc2626; cursor: pointer; font-weight: 700; padding: 0; }
        .add-preset-btn {
          border: 1px dashed var(--primary-color, #03a9f4); background: transparent; color: var(--primary-color, #03a9f4);
          border-radius: 6px; padding: 5px 10px; cursor: pointer; font: inherit; font-size: 0.8rem; font-weight: 600; align-self: flex-start; margin-top: 2px;
        }
      </style>

      <div class="editor-wrap" dir="${isRtl ? 'rtl' : 'ltr'}">
        <div class="section-title">${escapeHtml(tr('edGeneral'))}</div>
        <div class="grid-2">
          <label>
            ${escapeHtml(tr('edName'))}
            <input type="text" id="cfg-name" value="${escapeHtml(this._config.name || '')}" placeholder="${escapeHtml(tr('edOptionalName'))}" />
          </label>
          <label>
            ${escapeHtml(tr('edLanguage'))}
            <select id="cfg-lang">${langOptionsHtml}</select>
          </label>
        </div>

        <div class="section-title">${escapeHtml(tr('edEntities'))}</div>
        <label>
          ${escapeHtml(tr('edBoilerEntity'))}
          <select id="cfg-entity">${this._renderOptions(boilerIds, this._config.entity)}</select>
        </label>
        <label>
          ${escapeHtml(tr('edTempEntity'))}
          <select id="cfg-temp">${this._renderOptions(sensorIds, this._config.temperature_entity, tr('edNone'))}</select>
        </label>
        <label>
          ${escapeHtml(tr('edPowerEntity'))}
          <select id="cfg-power">${this._renderOptions(sensorIds, this._config.power_entity, tr('edNone'))}</select>
        </label>
        <label>
          ${escapeHtml(tr('edTimerEntity'))}
          <select id="cfg-timer">${this._renderOptions(timerIds, this._config.timer_entity, tr('edNone'))}</select>
        </label>

        <div class="grid-3">
          <label>
            ${escapeHtml(tr('edTankVolume'))}
            <input type="number" id="cfg-volume" min="15" max="500" value="${clamp(Number(this._config.tank_volume) || 120, 15, 500)}" />
          </label>
          <label>
            ${escapeHtml(tr('edMinTemp'))}
            <input type="number" id="cfg-min-temp" min="0" max="60" value="${Number(this._config.min_temp) || 20}" />
          </label>
          <label>
            ${escapeHtml(tr('edMaxTemp'))}
            <input type="number" id="cfg-max-temp" min="40" max="100" value="${Number(this._config.max_temp) || 70}" />
          </label>
        </div>

        <div class="checks-grid">
          <label class="check-label"><input type="checkbox" id="cfg-compact" ${this._config.compact ? 'checked' : ''} />${escapeHtml(tr('edCompact'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-showers" ${this._config.show_showers !== false ? 'checked' : ''} />${escapeHtml(tr('edShowShowers'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-presets" ${this._config.show_presets !== false ? 'checked' : ''} />${escapeHtml(tr('edShowPresets'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-solar" ${this._config.show_solar !== false ? 'checked' : ''} />${escapeHtml(tr('edShowSolar'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-animate" ${this._config.animate !== false ? 'checked' : ''} />${escapeHtml(tr('edAnimate'))}</label>
          <label class="check-label"><input type="checkbox" id="cfg-haptic" ${this._config.haptic !== false ? 'checked' : ''} />${escapeHtml(tr('edHaptic'))}</label>
        </div>

        ${presetsEditorHtml}
      </div>
    `;

    this._bindEvents();
    this._rendered = true;
  }

  _bindEvents() {
    const bind = (id, key, type = 'value', rerender = false) => {
      const el = this.shadowRoot.getElementById(id);
      if (!el) return;
      const evt = type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, (e) => {
        let val = type === 'checkbox' ? e.target.checked : e.target.value;
        if (type === 'number') {
          if (val === '') return;
          val = Number(val);
        }
        this._config = { ...this._config, [key]: val };
        this._emitConfig();
        if (rerender) this._render();
      });
    };

    bind('cfg-name', 'name');
    bind('cfg-lang', 'language', 'value', true);
    bind('cfg-entity', 'entity');
    bind('cfg-temp', 'temperature_entity');
    bind('cfg-power', 'power_entity');
    bind('cfg-timer', 'timer_entity');
    bind('cfg-volume', 'tank_volume', 'number');
    bind('cfg-min-temp', 'min_temp', 'number');
    bind('cfg-max-temp', 'max_temp', 'number');
    bind('cfg-compact', 'compact', 'checkbox', true);
    bind('cfg-showers', 'show_showers', 'checkbox');
    bind('cfg-presets', 'show_presets', 'checkbox', true);
    bind('cfg-solar', 'show_solar', 'checkbox');
    bind('cfg-animate', 'animate', 'checkbox');
    bind('cfg-haptic', 'haptic', 'checkbox');

    this.shadowRoot.querySelectorAll('.preset-label').forEach((el) => {
      el.addEventListener('input', (e) => {
        const pIdx = Number(e.target.dataset.pidx);
        const updated = [...this._config.timer_presets];
        updated[pIdx] = { ...updated[pIdx], label: e.target.value };
        this._config = { ...this._config, timer_presets: updated };
        this._emitConfig();
      });
    });

    this.shadowRoot.querySelectorAll('.preset-min').forEach((el) => {
      el.addEventListener('input', (e) => {
        const pIdx = Number(e.target.dataset.pidx);
        if (e.target.value === '') return;
        const mins = clamp(Math.round(Number(e.target.value) || 15), 1, 360);
        const updated = [...this._config.timer_presets];
        const prev = updated[pIdx];
        const autoLabel = !prev.label || prev.label.trim() === `${prev.minutes}m`;
        const nextLabel = autoLabel ? `${mins}m` : prev.label;
        updated[pIdx] = { ...prev, minutes: mins, label: nextLabel };
        if (autoLabel) {
          const lblInput = this.shadowRoot.querySelector(`.preset-label[data-pidx="${pIdx}"]`);
          if (lblInput) lblInput.value = nextLabel;
        }
        this._config = { ...this._config, timer_presets: updated };
        this._emitConfig();
      });
    });

    this.shadowRoot.querySelectorAll('.preset-edit-row').forEach((row) => {
      row.addEventListener('dragstart', (e) => {
        this._dragPresetIdx = Number(row.dataset.pidx);
        row.classList.add('dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(this._dragPresetIdx));
        }
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        const targetIdx = Number(row.dataset.pidx);
        if (this._dragPresetIdx !== null && targetIdx !== this._dragPresetIdx) {
          row.classList.add('drag-over');
        }
      });
      row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('drag-over');
        const targetIdx = Number(row.dataset.pidx);
        if (this._dragPresetIdx === null || this._dragPresetIdx === targetIdx) return;
        const updated = [...this._config.timer_presets];
        const [moved] = updated.splice(this._dragPresetIdx, 1);
        updated.splice(targetIdx, 0, moved);
        this._dragPresetIdx = null;
        this._config = { ...this._config, timer_presets: updated };
        this._emitConfig();
        this._render();
      });
      row.addEventListener('dragend', () => {
        this._dragPresetIdx = null;
        this.shadowRoot
          .querySelectorAll('.preset-edit-row')
          .forEach((r) => r.classList.remove('dragging', 'drag-over'));
      });
    });

    this.shadowRoot.querySelectorAll('.remove-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.remove);
        const updated = this._config.timer_presets.filter((_, i) => i !== idx);
        this._config = {
          ...this._config,
          timer_presets: updated.length > 0 ? updated : DEFAULT_TIMER_PRESETS.map((p) => ({ ...p })),
        };
        this._emitConfig();
        this._render();
      });
    });

    this.shadowRoot.getElementById('add-preset-btn')?.addEventListener('click', () => {
      this._config = {
        ...this._config,
        timer_presets: [...(this._config.timer_presets || []), { label: '20m', minutes: 20 }],
      };
      this._emitConfig();
      this._render();
    });
  }
}

if (!customElements.get('modern-boiler-card')) {
  customElements.define('modern-boiler-card', ModernBoilerCard);
}

if (!customElements.get('modern-boiler-card-editor')) {
  customElements.define('modern-boiler-card-editor', ModernBoilerCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'modern-boiler-card',
  name: 'Modern Boiler Card',
  description:
    'A modern multi-language animated boiler & solar water heater card with full & compact tile modes, dynamic thermal colors, shower estimation, live current/timer display, drag-and-drop timer presets, and a built-in Visual Editor.',
  preview: true,
  documentationURL: 'https://github.com/sharonoren1/modern-boiler-card',
});

console.info(
  `%c MODERN-BOILER-CARD %c v${CARD_VERSION} `,
  'color: white; background: #ea580c; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;',
  'color: #ea580c; background: #ffedd5; font-weight: 700; border-radius: 0 4px 4px 0; padding: 2px 6px;'
);
