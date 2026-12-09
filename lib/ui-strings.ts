import type { Lang } from '@/lib/site';

export interface UiStrings {
  tools: string; blog: string; dashboard: string; openTelegram: string; startOnTelegram: string;
  home: string; allTools: string; relatedTools: string; faq: string; readMore: string; minRead: string;
  latestPosts: string; noPosts: string; notMedical: string; privacyNote: string; footerTag: string;
  privacy: string; terms: string; languages: string;
  byline: string; updatedLabel: string; sourcesTitle: string; sourcesIntro: string; howWeWrite: string; cautionTitle: string;
  about: string; editorial: string; disclaimer: string; contact: string; cookies: string;
  chatShort: string; explore: string; legal: string; skip: string; mainNav: string;
  onThisPage: string; relatedArticles: string; publishedOn: string; updatedOn: string; breadcrumb: string;
  toolsTitle: string; toolsDesc: string; toolsH1: string; toolsIntro: string;
  blogTitle: string; blogDesc: string; blogH1: string; blogIntro: string; homeCta: string;
  lastPeriod: string; cycleLength: string; periodLength: string; days: string; calculate: string; invalidDate: string;
  invalidCycle: string; nextPeriods: string; likelyWindow: string; mostLikely: string; ovulationDay: string; fertileWindow: string;
  testFrom: string; dueDate: string; pregnantNow: string; weeks: string; trimesterStarts: string; secondTri: string; thirdTri: string; lmp: string;
  cookieText: string; accept: string; decline: string;
  disclaimerTitle: string; toolDisclaimer: string; reviewedByLabel: string; reviewedOnLabel: string;
}

export const UI: Partial<Record<Lang, UiStrings>> & { en: UiStrings } = {
  en: {
    tools: 'Tools', blog: 'Blog', dashboard: 'Dashboard', openTelegram: 'Open Ava on Telegram', startOnTelegram: 'Chat with Ava on Telegram',
    home: 'Home', allTools: 'All tools', relatedTools: 'More free tools', faq: 'Frequently asked questions', readMore: 'Read more', minRead: 'min read',
    latestPosts: 'Latest articles', noPosts: 'Articles are on the way.', notMedical: 'Ava shares general wellness information, not medical advice. See a clinician for medical concerns.',
    privacyNote: 'Private: calculated in your browser, nothing is saved.', footerTag: 'Your health, explained.', privacy: 'Privacy', terms: 'Terms', languages: 'Languages',
    byline: 'Written by the Verm editorial team', updatedLabel: 'Updated', sourcesTitle: 'Sources and further reading', sourcesIntro: 'This page is based on the public guidance below. Use it to read more or check the details.', howWeWrite: 'How we create health content', cautionTitle: 'Please note',
    about: 'About', editorial: 'Editorial policy', disclaimer: 'Medical disclaimer', contact: 'Contact', cookies: 'Cookie policy',
    chatShort: 'Chat on Telegram', explore: 'Explore', legal: 'Legal', skip: 'Skip to content', mainNav: 'Main navigation',
    onThisPage: 'In this article', relatedArticles: 'Keep reading', publishedOn: 'Published', updatedOn: 'Updated', breadcrumb: 'Breadcrumb',
    toolsTitle: 'Free Health Calculators and Tools',
    toolsDesc: 'Free, private health calculators: predict your period, find your fertile window, estimate your due date and more. No sign-up, nothing saved.',
    toolsH1: 'Free health calculators and tools',
    toolsIntro: 'Practical calculators for your cycle, pregnancy and everyday health, with more added regularly. Every tool runs in your browser, so what you enter is never saved or sent anywhere.',
    blogTitle: 'Health Guides in Plain Language',
    blogDesc: 'Clear, practical health guides on symptoms, checkups, women\'s health, nutrition and everyday wellbeing. General information, not medical advice.',
    blogH1: 'Health guides in plain language',
    blogIntro: 'Practical reading on symptoms, checkups, women\'s health, nutrition and everyday wellbeing. General health information in plain language, not medical advice.',
    homeCta: 'Ready to understand your cycle? Say hello to Ava.',
    lastPeriod: 'First day of your last period', cycleLength: 'Average cycle length', periodLength: 'Period length', days: 'days', calculate: 'Calculate',
    invalidDate: 'Please enter a valid date.', invalidCycle: 'Cycle length should be between 21 and 45 days.', nextPeriods: 'Your next periods', likelyWindow: 'Likely window',
    mostLikely: 'Most likely', ovulationDay: 'Estimated ovulation day', fertileWindow: 'Fertile window', testFrom: 'Pregnancy test reliable from', dueDate: 'Estimated due date',
    pregnantNow: 'You are about', weeks: 'weeks', trimesterStarts: 'Trimesters', secondTri: 'Second trimester starts', thirdTri: 'Third trimester starts', lmp: 'First day of your last period',
    cookieText: 'We use cookies for ads and to measure traffic. You can accept or decline non-essential cookies.', accept: 'Accept', decline: 'Decline',
    disclaimerTitle: 'Medical disclaimer', toolDisclaimer: 'This tool and article give general health information for education only. They are not medical advice, a diagnosis or a treatment plan, and they do not replace a consultation with a doctor, midwife, pharmacist or other qualified clinician. Results are estimates based on typical patterns, and your body may differ. If you have symptoms, are worried, or think you may need urgent care, contact a healthcare professional or your local emergency number straight away.', reviewedByLabel: 'Medically reviewed by', reviewedOnLabel: 'Reviewed',
  },
  es: {
    tools: 'Herramientas', blog: 'Blog', dashboard: 'Panel', openTelegram: 'Abrir Ava en Telegram', startOnTelegram: 'Habla con Ava en Telegram',
    home: 'Inicio', allTools: 'Todas las herramientas', relatedTools: 'Más herramientas gratis', faq: 'Preguntas frecuentes', readMore: 'Leer más', minRead: 'min de lectura',
    latestPosts: 'Últimos artículos', noPosts: 'Pronto habrá artículos.', notMedical: 'Ava ofrece información general de bienestar, no consejo médico. Consulta con un profesional ante cualquier duda médica.',
    privacyNote: 'Privado: se calcula en tu navegador, no se guarda nada.', footerTag: 'Tu salud, explicada.', privacy: 'Privacidad', terms: 'Términos', languages: 'Idiomas',
    byline: 'Escrito por el equipo editorial de Verm', updatedLabel: 'Actualizado', sourcesTitle: 'Fuentes y lecturas recomendadas', sourcesIntro: 'Esta página se basa en las guías públicas que aparecen abajo. Úsalas para leer más o comprobar los detalles.', howWeWrite: 'Cómo creamos contenido de salud', cautionTitle: 'Ten en cuenta',
    about: 'Acerca de', editorial: 'Política editorial', disclaimer: 'Aviso médico', contact: 'Contacto', cookies: 'Política de cookies',
    chatShort: 'Chatea en Telegram', explore: 'Explorar', legal: 'Legal', skip: 'Ir al contenido', mainNav: 'Navegación principal',
    onThisPage: 'En este artículo', relatedArticles: 'Sigue leyendo', publishedOn: 'Publicado', updatedOn: 'Actualizado', breadcrumb: 'Ruta de navegación',
    toolsTitle: 'Calculadoras y Herramientas de Salud Gratis',
    toolsDesc: 'Calculadoras de salud gratuitas y privadas: predice tu regla, tu ventana fértil, tu fecha de parto y más. Sin registro ni datos guardados.',
    toolsH1: 'Calculadoras y herramientas de salud gratis',
    toolsIntro: 'Calculadoras prácticas para tu ciclo, tu embarazo y tu salud diaria, con más herramientas cada poco. Todo funciona en tu navegador, así que lo que escribes no se guarda ni se envía.',
    blogTitle: 'Guías de Salud en Lenguaje Sencillo',
    blogDesc: 'Guías de salud claras y prácticas: síntomas, chequeos, salud de la mujer, nutrición y bienestar diario. Información general, no consejo médico.',
    blogH1: 'Guías de salud en lenguaje sencillo',
    blogIntro: 'Lecturas prácticas sobre síntomas, chequeos, salud de la mujer, nutrición y bienestar diario. Información general de salud en lenguaje sencillo, no consejo médico.',
    homeCta: '¿Lista para entender tu ciclo? Saluda a Ava.',
    lastPeriod: 'Primer día de tu última regla', cycleLength: 'Duración media del ciclo', periodLength: 'Duración de la regla', days: 'días', calculate: 'Calcular',
    invalidDate: 'Introduce una fecha válida.', invalidCycle: 'La duración del ciclo debe estar entre 21 y 45 días.', nextPeriods: 'Tus próximas reglas', likelyWindow: 'Ventana probable',
    mostLikely: 'Fecha más probable', ovulationDay: 'Día estimado de ovulación', fertileWindow: 'Ventana fértil', testFrom: 'Prueba de embarazo fiable desde', dueDate: 'Fecha probable de parto',
    pregnantNow: 'Estás de aproximadamente', weeks: 'semanas', trimesterStarts: 'Trimestres', secondTri: 'El segundo trimestre empieza', thirdTri: 'El tercer trimestre empieza', lmp: 'Primer día de tu última regla',
    cookieText: 'Usamos cookies para anuncios y para medir el tráfico. Puedes aceptar o rechazar las cookies no esenciales.', accept: 'Aceptar', decline: 'Rechazar',
    disclaimerTitle: 'Aviso médico', toolDisclaimer: 'Esta herramienta y este artículo ofrecen información general de salud con fines educativos. No son consejo médico, un diagnóstico ni un plan de tratamiento, y no sustituyen la consulta con un médico, matrona, farmacéutico u otro profesional sanitario cualificado. Los resultados son estimaciones basadas en patrones habituales y tu cuerpo puede ser distinto. Si tienes síntomas, te preocupas o crees que necesitas atención urgente, contacta con un profesional sanitario o con el número de emergencias de tu zona de inmediato.', reviewedByLabel: 'Revisado médicamente por', reviewedOnLabel: 'Revisado',
  },
};

export const ui = (lang: Lang): UiStrings => UI[lang] ?? UI.en;
