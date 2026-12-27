import type { Service, Promotion, ContactInfo, SiteConfig, SocialLinks, FAQItem } from '@/types';

export const SITE_CONFIG: SiteConfig = {
  name: "Clínica Hispana Corazón y Vida",
  shortName: "Clínica Hispana",
  tagline: "Tu salud es nuestra pasión",
  description: "Clínica médica hispana en Pasadena, TX. Atención profesional 100% en español, sin cita previa, aceptamos pacientes sin seguro. Medicina familiar, laboratorio, exámenes y más.",
  baseUrl: "https://www.clinicahispanacorazonyvida.com",
  locale: "es-MX",
  logoUrl: "/images/logo.webp",
};

export const CONTACT_INFO: ContactInfo = {
  address: "918 W Southmore Ave Suite 180",
  city: "Pasadena",
  state: "TX",
  zip: "77502",
  phone: "+18329305551",
  phoneFormatted: "+1 (832) 930-5551",
  // WhatsApp: número distinto al teléfono de la clínica (el del Perfil de Negocio), en E.164 sin "+" (formato wa.me).
  // No mostrarlo como texto visible en los botones: CallRail swap.js reescribe
  // los números visibles y aquí solo debe intercambiar los enlaces tel:.
  whatsapp: "13466462974",
  whatsappFormatted: "+1 (346) 646-2974",
  email: "chcorazonyvida@gmail.com",
  hours: "Lunes a Domingo: 9:00 AM - 9:00 PM",
  hoursWeekday: "Lunes a Domingo: 9:00 AM - 9:00 PM",
  hoursWeekend: "Abierto los 7 días",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Clinica+Hispana+Corazon+y+Vida&query_place_id=ChIJQz95O_OjQIYRFSccibEMRQ8",
  // Embed SIN API key (output=embed): no depende de Maps Embed API ni de
  // restricción de referrer, así que no devuelve 403 en local ni en producción.
  googleMapsEmbed: "https://www.google.com/maps?q=Clinica+Hispana+Corazon+y+Vida,+918+W+Southmore+Ave+Suite+180,+Pasadena,+TX+77502&output=embed",
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJQz95O_OjQIYRFSccibEMRQ8",
  placeId: "ChIJQz95O_OjQIYRFSccibEMRQ8",
  coordinates: {
    lat: 29.6911598,
    lng: -95.2210575,
  },
};

export const SOCIAL_LINKS: SocialLinks = {
  facebook: "https://www.facebook.com/clinicahispanacorazonyvida",
  instagram: "https://www.instagram.com/clinicahispanacorazonyvida/",
  youtube: "https://www.youtube.com/@clinicahispanacorazonyvida",
  x: "https://x.com/CHCorazonyVida",
  tiktok: "https://www.tiktok.com/@clinicacorazonyvida",
  yelp: "https://www.yelp.com/biz/clinica-hispana-corazon-y-vida-pasadena",
  pinterest: "https://www.pinterest.com/clinicahispanacorazonyvida/",
  nextdoor: "https://nextdoor.com/page/clinica-hispana-corazon-y-vida-pasadena-tx/",
  linkedin: "https://www.linkedin.com/company/clinica-hispana-corazon-y-vida/",
  // PENDIENTE google: URL de reseñas de Google cuando exista
};

// Google Reviews fallback (datos reales del listado de Google, vía Places API).
// Se usa si la API en vivo no responde. Actualizado: 518 reseñas / 4.9★.
export const GOOGLE_REVIEWS_DATA = {
  totalReviews: 538,
  averageRating: 4.9,
  placeId: "ChIJQz95O_OjQIYRFSccibEMRQ8",
};

// Dedicated CallRail tracking number for the Conquesting landing only.
// Used in /landing/comparacion-clinicas-pasadena via a route-specific layout.
// PENDIENTE: número CallRail dedicado a la landing. Por ahora usa el principal.
export const CONQUESTING_PHONE = {
  phone: "+18329305551",
  phoneFormatted: "+1 (832) 930-5551",
} as const;

// Fecha del último cambio de contenido de los 29 servicios (git: alineación de
// encabezados y FAQ, 2026-08-02). Un servicio puede llevar su propio dateModified.
export const SERVICES_LAST_MODIFIED = "2026-08-02";

export const SERVICES: Service[] = [
  {
    "id": "condiciones-cronicas",
    "slug": "condiciones-cronicas",
    "dateModified": "2026-09-15",
    "title": "Control de Diabetes, Hipertensión y Colesterol",
    "titleEn": "Diabetes, Hypertension & Cholesterol Care",
    "shortTitle": "Crónicas",
    "description": "Control de diabetes, presión alta y colesterol en Pasadena, TX: laboratorio en la clínica, metas claras, ajuste de medicamentos y seguimiento en español.",
    "descriptionEn": "Diabetes, high blood pressure and cholesterol care in Pasadena, TX: in-clinic lab, clear targets, medication adjustment and follow-up in Spanish.",
    "longDescription": "La diabetes, la presión alta y el colesterol elevado no duelen, pero dañan el corazón, los riñones, los ojos y los nervios cuando nadie los vigila. En Clínica Hispana Corazón y Vida, en Pasadena, llevamos ese seguimiento en español, con el laboratorio en el mismo lugar y sin cita.\n\n## ¿Qué incluye el control de condiciones crónicas?\n\n- Evaluación inicial con historial, presión, peso y análisis de sangre y orina.\n- Metas personalizadas de glucosa, A1c, presión arterial y colesterol.\n- Inicio o ajuste de medicamentos según los resultados.\n- Plan de alimentación y actividad física realista para su rutina.\n- Revisión de pies, riñón y presión en cada visita, y recordatorio del examen de retina anual.\n- Consultas de seguimiento cada tres a seis meses.\n\n## ¿Qué metas se usan?\n\n- **A1c:** por debajo del 7 % en la mayoría de los adultos con diabetes.\n- **Glucosa en ayunas:** entre 80 y 130 mg/dL.\n- **Presión arterial:** por debajo de 130/80 en la mayoría de los pacientes con diabetes o riesgo cardiovascular.\n- **Colesterol LDL:** por debajo de 100 mg/dL, y más bajo si ya hubo un problema del corazón.\n\nEl médico ajusta estas metas según su edad, otras enfermedades y su tolerancia a los medicamentos.\n\n## ¿Cada cuánto debo venir?\n\nCuando se inicia o cambia un tratamiento, en cuatro a ocho semanas para revisar el efecto. Con la condición estable, cada tres meses si es diabetes con A1c en ajuste y cada seis meses cuando las metas se mantienen. Una vez al año se revisan riñón, colesterol y pies de forma completa.\n\n## ¿Cómo es la visita?\n\n1. Signos vitales y revisión de su registro de glucosa o presión en casa.\n2. Análisis en la clínica: glucosa, A1c, perfil de lípidos, creatinina, orina.\n3. Consulta para interpretar los resultados y ajustar el tratamiento.\n4. Receta, indicaciones por escrito y fecha del siguiente control.\n\nTraiga la lista de medicamentos, su glucómetro o tensiómetro y los resultados de análisis anteriores.\n\n## ¿Cuándo no debo esperar a la siguiente cita?\n\nPresión de 180/120 o más con dolor de cabeza, dolor en el pecho o visión borrosa; glucosa por encima de 300 mg/dL con sed intensa, vómito o respiración agitada; o glucosa por debajo de 70 mg/dL que no sube al comer. En esos casos acuda a emergencias.\n\n## ¿Cuánto cuesta?\n\nLa consulta y cada análisis tienen precio directo, sin seguro, en efectivo o con tarjeta. Pregunte por WhatsApp al (346) 646-2974 antes de venir. Si no tiene seguro, vea cómo [atenderse sin seguro médico en Houston](/blog/atencion-medica-sin-seguro-houston).\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Lea también nuestra [guía para controlar la diabetes](/blog/control-diabetes-houston-guia-pacientes).",
    "longDescriptionEn": "Diabetes, high blood pressure and high cholesterol do not hurt, but they damage the heart, kidneys, eyes and nerves when nobody keeps watch. At Clínica Hispana Corazón y Vida in Pasadena we provide that follow-up in Spanish, with the lab in the same place and no appointment.\n\n## What does chronic condition management include?\n\n- Initial evaluation with history, blood pressure, weight, and blood and urine tests.\n- Personalized targets for glucose, A1c, blood pressure and cholesterol.\n- Starting or adjusting medications based on results.\n- A realistic eating and physical activity plan for your routine.\n- Foot, kidney and blood pressure checks at every visit, plus a reminder for the yearly retina exam.\n- Follow-up visits every three to six months.\n\n## Which targets are used?\n\n- **A1c:** below 7% for most adults with diabetes.\n- **Fasting glucose:** between 80 and 130 mg/dL.\n- **Blood pressure:** below 130/80 for most patients with diabetes or cardiovascular risk.\n- **LDL cholesterol:** below 100 mg/dL, and lower if there has already been a heart problem.\n\nThe provider adjusts these targets according to your age, other conditions and how you tolerate medications.\n\n## How often should I come?\n\nWhen a treatment is started or changed, in four to eight weeks to check the effect. With a stable condition, every three months if diabetes is still being adjusted and every six months once targets hold. Once a year, kidneys, cholesterol and feet are reviewed in full.\n\n## What is the visit like?\n\n1. Vital signs and review of your home glucose or blood pressure log.\n2. In-clinic tests: glucose, A1c, lipid profile, creatinine, urine.\n3. Consultation to interpret results and adjust treatment.\n4. Prescription, written instructions and the date of the next check.\n\nBring your medication list, your glucose meter or blood pressure cuff, and previous lab results.\n\n## When should I not wait for the next visit?\n\nBlood pressure of 180/120 or higher with headache, chest pain or blurred vision; glucose above 300 mg/dL with intense thirst, vomiting or rapid breathing; or glucose below 70 mg/dL that does not rise after eating. In those cases go to the emergency room.\n\n## How much does it cost?\n\nThe visit and each test have a direct price, no insurance, in cash or by card. Ask on WhatsApp at (346) 646-2974 before you come. If you have no insurance, see how to [get medical care without insurance in Houston](/blog/atencion-medica-sin-seguro-houston).\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. Also read our [guide to managing diabetes](/blog/control-diabetes-houston-guia-pacientes).",
    "icon": "Activity",
    "image": "/images/services/condiciones-cronicas.webp",
    "category": "medicina-general",
    "keywords": [
      "control de diabetes pasadena",
      "doctor diabetes español pasadena",
      "control de presion alta pasadena",
      "colesterol alto tratamiento pasadena"
    ],
    "keywordsEn": [
      "diabetes management pasadena",
      "high blood pressure doctor pasadena",
      "cholesterol management pasadena",
      "chronic disease clinic pasadena"
    ],
    "features": [
      "Plan de alimentación y hábitos",
      "Ajuste de medicamentos",
      "Control de glucosa, presión y colesterol",
      "Diagnóstico y monitoreo de laboratorio"
    ],
    "featuresEn": [
      "Nutrition and lifestyle plan",
      "Medication adjustment",
      "Glucose, blood pressure and cholesterol control",
      "Diagnosis and lab monitoring"
    ],
    "highlighted": true,
    "order": 1
  },
  {
    "id": "tiroides",
    "slug": "tiroides",
    "dateModified": "2026-09-15",
    "title": "Exámenes y Tratamiento de la Tiroides",
    "titleEn": "Thyroid Testing & Treatment",
    "shortTitle": "Tiroides",
    "description": "Pruebas de tiroides (TSH y T4) y tratamiento en Pasadena, TX: diagnóstico de hipo e hipertiroidismo, inicio de medicamento y controles en español.",
    "descriptionEn": "Thyroid tests (TSH and T4) and treatment in Pasadena, TX: diagnosis of hypothyroidism and hyperthyroidism, medication start and follow-up in Spanish.",
    "longDescription": "La tiroides es una glándula pequeña en el cuello que marca el ritmo de todo el cuerpo. Cuando trabaja de menos aparecen cansancio, aumento de peso y frío; cuando trabaja de más, nerviosismo, palpitaciones y pérdida de peso. En Clínica Hispana Corazón y Vida, en Pasadena, la revisamos con un análisis de sangre y tratamos lo que encontremos, en español y sin cita.\n\n## ¿Qué incluye la atención de tiroides?\n\n- Evaluación de síntomas, historial familiar y medicamentos.\n- Análisis de TSH y T4 libre en la clínica; T3 y anticuerpos cuando el equipo médico lo indica.\n- Diagnóstico de hipotiroidismo o hipertiroidismo.\n- Inicio y ajuste del tratamiento con levotiroxina en el hipotiroidismo.\n- Referencia al especialista cuando el resultado lo requiere (hipertiroidismo, nódulos o embarazo).\n- Controles periódicos para mantener la dosis correcta.\n\n## ¿Qué síntomas hacen sospechar un problema de tiroides?\n\n- **Tiroides lenta (hipotiroidismo):** cansancio, aumento de peso sin causa, intolerancia al frío, piel seca, caída de cabello, estreñimiento, ánimo bajo, reglas abundantes.\n- **Tiroides acelerada (hipertiroidismo):** pérdida de peso, palpitaciones, temblor, sudoración, ansiedad, insomnio, diarrea.\n- Bulto o crecimiento en el cuello, con o sin dificultad para tragar.\n\n## ¿Cómo se interpreta el análisis?\n\nLa TSH es la primera prueba: la mayoría de los laboratorios usa un rango aproximado de 0.4 a 4.0 mUI/L. Una TSH alta con T4 baja indica hipotiroidismo; una TSH muy baja con T4 alta, hipertiroidismo. Un resultado limítrofe se repite en semanas antes de tratar. No hace falta ayuno.\n\n## ¿Cómo es el tratamiento?\n\nEn el hipotiroidismo se toma levotiroxina en ayunas, todos los días, y se repite la TSH seis a ocho semanas después de cada cambio de dosis. Una vez estable, el control es cada seis a doce meses. En el hipertiroidismo el manejo depende de la causa, con referencia al especialista cuando el resultado lo requiere.\n\n## ¿Cómo es la visita?\n\n1. Consulta y exploración del cuello.\n2. Toma de sangre en la clínica.\n3. Resultado explicado con usted y, si corresponde, receta e indicaciones.\n4. Fecha del control para ajustar la dosis.\n\nTraiga análisis anteriores y, si ya toma medicamento para la tiroides, el nombre y la dosis.\n\n## ¿Qué pasa si no se trata?\n\nUn hipotiroidismo sin tratar sube el colesterol, empeora la depresión y, en el embarazo, afecta el desarrollo del bebé. Un hipertiroidismo sin control daña el corazón y los huesos. Con el análisis y el ajuste de dosis a tiempo, la mayoría de los pacientes recupera su energía y su peso habitual.\n\n## ¿Cuánto cuesta?\n\nLa consulta y las pruebas tienen precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM.",
    "longDescriptionEn": "The thyroid is a small gland in the neck that sets the pace for the whole body. When it works too little, fatigue, weight gain and feeling cold appear; when it works too much, nervousness, palpitations and weight loss. At Clínica Hispana Corazón y Vida in Pasadena we check it with a blood test and treat what we find, in Spanish and without an appointment.\n\n## What does thyroid care include?\n\n- Evaluation of symptoms, family history and medications.\n- TSH and free T4 tests at the clinic; T3 and antibodies when the provider indicates them.\n- Diagnosis of hypothyroidism or hyperthyroidism.\n- Starting and adjusting levothyroxine for hypothyroidism.\n- Specialist referral when results call for it (hyperthyroidism, nodules or pregnancy).\n- Periodic checks to keep the right dose.\n\n## Which symptoms suggest a thyroid problem?\n\n- **Slow thyroid (hypothyroidism):** fatigue, unexplained weight gain, cold intolerance, dry skin, hair loss, constipation, low mood, heavy periods.\n- **Overactive thyroid (hyperthyroidism):** weight loss, palpitations, tremor, sweating, anxiety, insomnia, diarrhea.\n- A lump or swelling in the neck, with or without trouble swallowing.\n\n## How is the test interpreted?\n\nTSH is the first test: most laboratories use an approximate range of 0.4 to 4.0 mIU/L. A high TSH with low T4 indicates hypothyroidism; a very low TSH with high T4, hyperthyroidism. A borderline result is repeated in a few weeks before treating. No fasting is needed.\n\n## What is the treatment like?\n\nFor hypothyroidism, levothyroxine is taken on an empty stomach every day, and TSH is repeated six to eight weeks after each dose change. Once stable, the check is every six to twelve months. For hyperthyroidism, management depends on the cause, with a specialist referral when results call for it.\n\n## What is the visit like?\n\n1. Consultation and neck exam.\n2. Blood draw at the clinic.\n3. Result explained with you and, when appropriate, prescription and instructions.\n4. Date of the follow-up to adjust the dose.\n\nBring previous lab results and, if you already take thyroid medication, its name and dose.\n\n## What if it goes untreated?\n\nUntreated hypothyroidism raises cholesterol, worsens depression and, in pregnancy, affects the baby's development. Uncontrolled hyperthyroidism damages the heart and bones. With timely testing and dose adjustment, most patients regain their energy and usual weight.\n\n## How much does it cost?\n\nThe visit and tests have a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM.",
    "icon": "Activity",
    "image": "/images/services/tiroides.webp",
    "category": "medicina-general",
    "keywords": [
      "tiroides pasadena",
      "examen de tiroides pasadena",
      "hipotiroidismo tratamiento pasadena",
      "doctor tiroides español pasadena"
    ],
    "keywordsEn": [
      "thyroid testing pasadena",
      "thyroid doctor pasadena",
      "hypothyroidism treatment pasadena",
      "thyroid clinic pasadena"
    ],
    "features": [
      "Seguimiento en español",
      "Tratamiento y ajuste de medicamentos",
      "Diagnóstico de hipo e hipertiroidismo",
      "Pruebas de función tiroidea (TSH, T3, T4)"
    ],
    "featuresEn": [
      "Follow-up in Spanish",
      "Treatment and medication adjustment",
      "Diagnosis of hypo- and hyperthyroidism",
      "Thyroid function tests (TSH, T3, T4)"
    ],
    "highlighted": false,
    "order": 2
  },
  {
    "id": "alergias",
    "slug": "alergias",
    "dateModified": "2026-09-15",
    "title": "Exámenes y Tratamiento de Alergias",
    "titleEn": "Allergy Testing & Treatment",
    "shortTitle": "Alergias",
    "description": "Atención de alergias en Pasadena, TX: rinitis, congestión, ronchas y comezón. Identificamos desencadenantes, tratamos síntomas y orientamos sobre pruebas.",
    "descriptionEn": "Allergy care in Pasadena, TX: rhinitis, congestion, hives and itching. We identify triggers, treat symptoms and guide you on testing. Walk in.",
    "longDescription": "En el sureste de Houston el polen, la humedad y el moho mantienen las alergias activas casi todo el año. Estornudos, congestión, ojos llorosos o ronchas que van y vienen tienen tratamiento. En Clínica Hispana Corazón y Vida, en Pasadena, evaluamos qué las provoca y las controlamos, en español y sin cita.\n\n## ¿Qué incluye la atención de alergias?\n\n- Evaluación de síntomas, cuándo aparecen y qué los empeora.\n- Exploración de nariz, garganta, oídos, pulmones y piel.\n- Tratamiento de rinitis alérgica: antihistamínicos, aerosoles nasales y lavados con solución salina.\n- Atención de ronchas (urticaria) y dermatitis con comezón.\n- Manejo de alergias que desencadenan tos o silbido en el pecho, con revisión de si hay asma.\n- Orientación sobre pruebas de alergia y referencia al especialista cuando el resultado lo requiere.\n- Plan para reducir la exposición en casa y en el trabajo.\n\n## ¿Cuáles son los desencadenantes más comunes en Pasadena?\n\n- Polen de árboles en primavera, de pastos en verano y de ambrosía en otoño.\n- Ácaros del polvo y moho, favorecidos por la humedad.\n- Caspa de mascotas y cucarachas.\n- Alimentos, medicamentos o picaduras en las alergias con ronchas.\n\nUn diario sencillo de síntomas y lugares ayuda a identificarlos en la consulta.\n\n## ¿Cómo es el tratamiento?\n\nSe combina evitar el desencadenante con medicamentos según el síntoma: antihistamínicos que no dan sueño para estornudos y comezón, aerosol nasal con corticoide para la congestión persistente, gotas para los ojos y, en la piel, cremas y antihistamínicos. Cuando los síntomas duran todo el año o no responden, se valora la referencia para pruebas cutáneas o inmunoterapia.\n\n## ¿Cuándo es una emergencia?\n\nHinchazón de labios o lengua, dificultad para respirar, mareo o ronchas que se extienden rápido tras un alimento, un medicamento o una picadura pueden ser anafilaxia. Llame al 911 o acuda a emergencias de inmediato; si tiene autoinyector de epinefrina, úselo.\n\n## ¿Cómo es la visita?\n\n1. Consulta sobre síntomas, temporadas y exposiciones.\n2. Exploración física.\n3. Tratamiento inicial e indicaciones por escrito.\n4. Control en dos a cuatro semanas para ajustar.\n\n## ¿Qué puedo hacer en casa?\n\nMantenga cerradas las ventanas en días de mucho polen, use el aire acondicionado con filtro limpio, lave la ropa de cama con agua caliente cada semana, controle la humedad para frenar el moho y dúchese al llegar de la calle en temporada. Estos cambios reducen la dosis de medicamento que necesita.\n\n## ¿Cuánto cuesta?\n\nLa consulta tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM.",
    "longDescriptionEn": "In southeast Houston, pollen, humidity and mold keep allergies active almost all year. Sneezing, congestion, watery eyes or hives that come and go can be treated. At Clínica Hispana Corazón y Vida in Pasadena we evaluate what triggers them and get them under control, in Spanish and without an appointment.\n\n## What does allergy care include?\n\n- Evaluation of symptoms, when they appear and what makes them worse.\n- Examination of nose, throat, ears, lungs and skin.\n- Treatment of allergic rhinitis: antihistamines, nasal sprays and saline rinses.\n- Care for hives (urticaria) and itchy dermatitis.\n- Management of allergies that trigger cough or wheezing, with a check for asthma.\n- Guidance on allergy testing and specialist referral when results call for it.\n- A plan to reduce exposure at home and at work.\n\n## Which triggers are most common in Pasadena?\n\n- Tree pollen in spring, grass pollen in summer and ragweed in fall.\n- Dust mites and mold, favored by humidity.\n- Pet dander and cockroaches.\n- Foods, medications or stings in allergies with hives.\n\nA simple diary of symptoms and places helps identify them at the visit.\n\n## What is the treatment like?\n\nAvoiding the trigger is combined with medication according to the symptom: non-drowsy antihistamines for sneezing and itching, a steroid nasal spray for persistent congestion, eye drops and, for the skin, creams and antihistamines. When symptoms last all year or do not respond, referral for skin testing or immunotherapy is considered.\n\n## When is it an emergency?\n\nSwelling of the lips or tongue, trouble breathing, dizziness or hives spreading fast after a food, medication or sting may be anaphylaxis. Call 911 or go to the emergency room right away; if you have an epinephrine auto-injector, use it.\n\n## What is the visit like?\n\n1. Consultation about symptoms, seasons and exposures.\n2. Physical exam.\n3. Initial treatment and written instructions.\n4. Follow-up in two to four weeks to adjust.\n\n## What can I do at home?\n\nKeep windows closed on high-pollen days, run the air conditioning with a clean filter, wash bedding in hot water every week, control humidity to curb mold, and shower after coming in from outside during the season. These changes reduce the amount of medication you need.\n\n## How much does it cost?\n\nThe visit has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM.",
    "icon": "Wind",
    "image": "/images/services/alergias.webp",
    "category": "medicina-general",
    "keywords": [
      "alergias pasadena",
      "tratamiento de alergias pasadena",
      "doctor de alergias español pasadena",
      "examen de alergias pasadena"
    ],
    "keywordsEn": [
      "allergy treatment pasadena",
      "allergy testing pasadena",
      "allergy doctor pasadena",
      "allergy clinic pasadena"
    ],
    "features": [
      "Atención en español",
      "Manejo de rinitis y congestión",
      "Tratamiento de alergias respiratorias y de piel",
      "Evaluación de síntomas y desencadenantes"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Management of rhinitis and congestion",
      "Treatment of respiratory and skin allergies",
      "Evaluation of symptoms and triggers"
    ],
    "highlighted": false,
    "order": 3
  },
  {
    "id": "enfermedades-respiratorias",
    "slug": "enfermedades-respiratorias",
    "dateModified": "2026-09-15",
    "title": "Pruebas de Flu y COVID y Enfermedades Respiratorias",
    "titleEn": "Flu & COVID Testing and Respiratory Illness Care",
    "shortTitle": "Respiratorias",
    "description": "Pruebas rápidas de flu y COVID y atención de gripe, tos, bronquitis y garganta en Pasadena, TX, con diagnóstico y tratamiento. Sin cita.",
    "descriptionEn": "Rapid flu and COVID tests and care for colds, cough, bronchitis and sore throat in Pasadena, TX, with diagnosis and treatment. Walk in.",
    "longDescription": "Fiebre, tos, dolor de garganta y cuerpo cortado pueden ser gripe común, influenza, COVID-19, bronquitis o una infección bacteriana, y cada una se maneja distinto. En Clínica Hispana Corazón y Vida, en Pasadena, hacemos las pruebas rápidas y le decimos qué tiene y qué tomar, en español y sin cita.\n\n## ¿Qué incluye la atención respiratoria?\n\n- Prueba rápida de influenza A y B.\n- Prueba rápida de COVID-19.\n- Prueba de estreptococo cuando el dolor de garganta lo sugiere.\n- Evaluación de síntomas, auscultación de pulmones y medición de oxígeno.\n- Tratamiento de gripe, tos, bronquitis, sinusitis, faringitis y crisis de asma leve.\n- Antivirales cuando están indicados y antibióticos solo cuando la causa es bacteriana.\n- Nota médica para el trabajo o la escuela si la necesita.\n\n## ¿Cuándo sirve la prueba rápida?\n\nLa influenza se detecta mejor en los primeros tres o cuatro días de síntomas, y los antivirales funcionan sobre todo si empiezan dentro de las primeras 48 horas. El COVID-19 se detecta desde el inicio de los síntomas; en personas con riesgo, el tratamiento antiviral se inicia dentro de los primeros cinco días. Por eso conviene venir pronto y no esperar a \"ver si pasa\".\n\n## ¿Necesito antibiótico?\n\nLa mayoría de los cuadros respiratorios son virales y no mejoran con antibiótico. Sí se indica cuando hay estreptococo confirmado, sinusitis bacteriana, neumonía o una bronquitis que se complica. Tomar antibiótico sin necesidad no acorta la gripe y genera resistencia.\n\n## ¿Cuándo debo acudir a emergencias?\n\nDificultad para respirar, dolor en el pecho, labios azulados, confusión, fiebre que no baja con medicamento durante más de tres días, o en bebés menores de tres meses con fiebre. En esos casos no espere a la clínica.\n\n## ¿Cómo es la visita?\n\n1. Toma de temperatura, oxígeno y signos vitales.\n2. Prueba rápida de flu, COVID o estreptococo según los síntomas.\n3. Exploración de garganta, oídos y pulmones.\n4. Diagnóstico, receta e indicaciones de cuidado y aislamiento cuando aplica.\n\nSi viene con fiebre o tos, avise en recepción para que le entreguen una mascarilla.\n\n## ¿Cómo me cuido en casa?\n\nRepose, beba líquidos, use paracetamol o ibuprofeno para la fiebre según indicación, y evite el humo de cigarro. Con influenza o COVID, quédese en casa hasta que la fiebre desaparezca sin medicamento durante 24 horas y los síntomas mejoren, y use mascarilla cerca de personas vulnerables durante los días siguientes.\n\n## ¿Cuánto cuesta?\n\nLa consulta y cada prueba tienen precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. También aplicamos la [vacuna contra la influenza](/services/vacunas) en temporada.",
    "longDescriptionEn": "Fever, cough, sore throat and body aches may be a common cold, influenza, COVID-19, bronchitis or a bacterial infection, and each is managed differently. At Clínica Hispana Corazón y Vida in Pasadena we run the rapid tests and tell you what you have and what to take, in Spanish and without an appointment.\n\n## What does respiratory care include?\n\n- Rapid influenza A and B test.\n- Rapid COVID-19 test.\n- Strep test when the sore throat suggests it.\n- Symptom evaluation, lung auscultation and oxygen measurement.\n- Treatment of colds, cough, bronchitis, sinusitis, pharyngitis and mild asthma flare-ups.\n- Antivirals when indicated and antibiotics only when the cause is bacterial.\n- A medical note for work or school if you need it.\n\n## When is the rapid test useful?\n\nInfluenza is best detected in the first three or four days of symptoms, and antivirals work mainly if started within the first 48 hours. COVID-19 is detected from the onset of symptoms; in people at risk, antiviral treatment starts within the first five days. That is why it pays to come early rather than wait and see.\n\n## Do I need an antibiotic?\n\nMost respiratory illnesses are viral and do not improve with antibiotics. They are indicated for confirmed strep, bacterial sinusitis, pneumonia or bronchitis that becomes complicated. Taking antibiotics unnecessarily does not shorten a cold and creates resistance.\n\n## When should I go to the emergency room?\n\nTrouble breathing, chest pain, bluish lips, confusion, fever that does not come down with medication for more than three days, or fever in babies under three months. In those cases do not wait for the clinic.\n\n## What is the visit like?\n\n1. Temperature, oxygen and vital signs.\n2. Rapid flu, COVID or strep test according to symptoms.\n3. Examination of throat, ears and lungs.\n4. Diagnosis, prescription and care and isolation instructions when they apply.\n\nIf you come with fever or cough, tell the front desk so you are given a mask.\n\n## How do I care for myself at home?\n\nRest, drink fluids, use acetaminophen or ibuprofen for fever as directed, and avoid cigarette smoke. With influenza or COVID, stay home until the fever is gone without medication for 24 hours and symptoms improve, and wear a mask around vulnerable people in the following days.\n\n## How much does it cost?\n\nThe visit and each test have a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. We also give the [flu vaccine](/services/vacunas) in season.",
    "icon": "Wind",
    "image": "/images/services/enfermedades-respiratorias.webp",
    "category": "medicina-general",
    "keywords": [
      "prueba de covid pasadena",
      "prueba de flu pasadena",
      "tratamiento gripe pasadena",
      "enfermedades respiratorias pasadena"
    ],
    "keywordsEn": [
      "covid test pasadena",
      "flu test pasadena",
      "flu treatment pasadena",
      "respiratory illness pasadena"
    ],
    "features": [
      "Atención sin cita en español",
      "Tratamiento de gripe, tos y bronquitis",
      "Diagnóstico con prueba rápida",
      "Prueba rápida de flu y COVID"
    ],
    "featuresEn": [
      "Walk-in care in Spanish",
      "Treatment of flu, cough and bronchitis",
      "Rapid-test diagnosis",
      "Rapid flu and COVID testing"
    ],
    "highlighted": false,
    "order": 4
  },
  {
    "id": "examen-fisico-escolar",
    "slug": "examen-fisico-escolar",
    "dateModified": "2026-09-15",
    "title": "Chequeos Físicos Escolares y Deportivos",
    "titleEn": "School & Sports Physical Exams",
    "shortTitle": "Examen Físico",
    "description": "Físicos escolares y deportivos en Pasadena, TX: examen completo, visión, audición y formularios de la escuela o del UIL llenados en la consulta. Sin cita.",
    "descriptionEn": "School and sports physicals in Pasadena, TX: full exam, vision, hearing and school or UIL forms completed at the visit. Walk in, Spanish spoken.",
    "longDescription": "Cada inicio de curso y cada temporada deportiva, las escuelas de Pasadena y el área piden un examen físico firmado por un profesional de salud. En Clínica Hispana Corazón y Vida lo hacemos sin cita, en español, y llenamos el formulario para que su hijo no pierda el plazo de inscripción.\n\n## ¿Qué incluye el examen físico escolar o deportivo?\n\n- Historial de salud del niño o joven, con preguntas al padre o tutor.\n- Peso, talla, presión arterial y pulso.\n- Revisión de visión y audición.\n- Exploración de corazón, pulmones, abdomen, columna, articulaciones y hernias.\n- Evaluación de antecedentes que importan en el deporte: desmayos, dolor en el pecho, asma, lesiones previas.\n- Llenado y firma del formulario de la escuela, la liga o el UIL.\n- Recomendaciones y, si falta alguna vacuna, la aplicamos aquí mismo.\n\n## ¿Qué formulario debo traer?\n\nPara deportes escolares en Texas, el formulario de evaluación física de preparticipación del UIL; la escuela o el entrenador lo entregan y la primera parte la llena el padre o tutor antes de la visita. Para inscripción escolar o guardería, el formulario propio de la institución. Si no lo trae, entregamos un certificado general, pero muchos programas exigen su formato.\n\n## ¿Qué más debo traer?\n\n- Cartilla de vacunas del niño.\n- Lentes, si los usa.\n- Lista de medicamentos y alergias.\n- Identificación del padre o tutor, que debe acompañar a los menores.\n\n## ¿Cómo es la visita?\n\n1. El padre o tutor completa el historial en recepción.\n2. Signos vitales, visión y audición.\n3. Examen físico con el equipo médico.\n4. Formulario firmado, salvo que se detecte algo que requiera estudios antes de autorizar el deporte.\n\nLa visita suele tomar entre 20 y 30 minutos.\n\n## ¿Qué pasa si se detecta un problema?\n\nUn soplo cardíaco, una presión alta o una lesión sin resolver no siempre impiden el deporte, pero pueden requerir un electrocardiograma, análisis o una revisión adicional antes de firmar. Se lo explicamos y coordinamos lo necesario.\n\n## ¿Cada cuánto se repite?\n\nLa mayoría de las escuelas y ligas de Texas piden el físico deportivo cada año, y el escolar al inscribirse en un nuevo centro o al cambiar de etapa. Si su hijo tuvo una lesión o un diagnóstico nuevo durante el año, conviene una revisión antes de volver a competir aunque el formulario siga vigente.\n\n## ¿Cuánto cuesta?\n\nEl examen tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Las semanas previas al inicio de clases y de temporada son las de mayor demanda.",
    "longDescriptionEn": "Every school year and every sports season, schools in Pasadena and the area require a physical exam signed by a health professional. At Clínica Hispana Corazón y Vida we do it without an appointment, in Spanish, and complete the form so your child does not miss the enrollment deadline.\n\n## What does the school or sports physical include?\n\n- The child's or teen's health history, with questions for the parent or guardian.\n- Weight, height, blood pressure and pulse.\n- Vision and hearing check.\n- Examination of heart, lungs, abdomen, spine, joints and hernias.\n- Evaluation of history that matters in sports: fainting, chest pain, asthma, previous injuries.\n- Completion and signature of the school, league or UIL form.\n- Recommendations and, if a vaccine is missing, we give it right here.\n\n## Which form should I bring?\n\nFor school sports in Texas, the UIL pre-participation physical evaluation form; the school or coach provides it and the parent or guardian fills out the first part before the visit. For school or daycare enrollment, the institution's own form. If you do not bring it, we provide a general certificate, but many programs require their format.\n\n## What else should I bring?\n\n- The child's vaccination record.\n- Glasses, if used.\n- A list of medications and allergies.\n- The parent's or guardian's ID; minors must be accompanied.\n\n## What is the visit like?\n\n1. The parent or guardian completes the history at the front desk.\n2. Vital signs, vision and hearing.\n3. Physical exam with the provider.\n4. Form signed, unless something is found that requires studies before clearing the sport.\n\nThe visit usually takes 20 to 30 minutes.\n\n## What if a problem is found?\n\nA heart murmur, high blood pressure or an unresolved injury does not always rule out sports, but it may require an EKG, lab work or an additional review before signing. We explain it and coordinate what is needed.\n\n## How often is it repeated?\n\nMost Texas schools and leagues require the sports physical every year, and the school physical when enrolling in a new campus or moving to a new stage. If your child had an injury or a new diagnosis during the year, a review before returning to competition is advisable even if the form is still valid.\n\n## How much does it cost?\n\nThe exam has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. The weeks before classes and the season start are the busiest.",
    "icon": "Clipboard",
    "image": "/images/services/examen-fisico-escolar.webp",
    "category": "examenes",
    "keywords": [
      "examen fisico escolar pasadena",
      "physical para la escuela pasadena",
      "examen deportivo pasadena",
      "chequeo escolar pasadena"
    ],
    "keywordsEn": [
      "school physical pasadena",
      "sports physical pasadena",
      "school physical exam pasadena",
      "kids physical pasadena"
    ],
    "features": [
      "Atención en español",
      "Formularios escolares y deportivos llenados",
      "Revisión de signos vitales",
      "Examen físico completo"
    ],
    "featuresEn": [
      "Care in Spanish",
      "School and sports forms completed",
      "Vital-signs check",
      "Complete physical exam"
    ],
    "highlighted": false,
    "order": 5
  },
  {
    "id": "ginecologia",
    "slug": "ginecologia",
    "dateModified": "2026-12-11",
    "title": "Ginecología y Clínica para la Mujer: Papanicolaou y Cultivos",
    "titleEn": "Gynecology and Women's Clinic: Pap Smear & Cultures",
    "shortTitle": "Ginecología",
    "description": "Ginecología y salud de la mujer en Pasadena, TX: Papanicolaou, examen de mama, cultivos, planificación familiar y embarazo. Sin cita, con o sin seguro.",
    "descriptionEn": "Gynecology and women's health in Pasadena, TX: Pap test, breast exam, cultures, family planning and pregnancy. Walk in, with or without insurance.",
    "longDescription": "La consulta ginecológica resuelve molestias que muchas mujeres soportan durante meses y detecta a tiempo lo que no da síntomas, como las lesiones del cuello uterino. En Clínica Hispana Corazón y Vida, en Pasadena, la atención es en español, con privacidad, sin cita y con la posibilidad de pedir que la atienda una mujer.\n\n## ¿Qué incluye la consulta ginecológica?\n\n- Historial, presión arterial y peso.\n- Examen pélvico y de mamas.\n- Papanicolaou y, cuando corresponde, prueba de VPH.\n- Cultivos vaginales para identificar hongos, bacterias o tricomonas.\n- Tratamiento de infecciones vaginales e infecciones de transmisión sexual.\n- Orientación sobre anticoncepción, menstruación, fertilidad y menopausia.\n- [Ultrasonido](/services/ultrasonido) cuando hay que ver útero y ovarios.\n\n## Clínica para la mujer: planificación familiar y embarazo\n\nLa salud de la mujer no se acaba en el Papanicolaou. En la misma clínica, y en español, damos planificación familiar con [pastillas o inyección anticonceptiva](/services/anticonceptivos), atendemos a mujeres embarazadas con la [prueba de embarazo](/services/prueba-embarazo) y la orientación prenatal, y hacemos [ultrasonido](/services/ultrasonido) pélvico o de embarazo. Doctoras hispanas que hablan su idioma; si lo prefiere, pida que la atienda una mujer.\n\n## ¿Cada cuánto debo hacerme el Papanicolaou?\n\nEntre los 21 y 29 años, cada tres años. Entre los 30 y 65, cada tres años con Papanicolaou o cada cinco con prueba de VPH. Si tuvo un resultado alterado, el equipo médico acorta el intervalo. Evite relaciones, duchas vaginales y óvulos 48 horas antes de la prueba.\n\n## ¿Qué síntomas debo consultar?\n\n- Flujo con mal olor, ardor o comezón que no mejora.\n- Sangrado entre reglas, después de las relaciones o después de la menopausia.\n- Dolor pélvico persistente o dolor con las relaciones.\n- Reglas muy abundantes o ausentes.\n- Bulto, hundimiento o secreción en un seno.\n\nNinguno es normal \"por la edad\"; casi todos tienen tratamiento cuando se revisan a tiempo.\n\n## ¿Cómo es la visita?\n\n1. Conversación privada sobre el motivo y el historial.\n2. Examen físico según el motivo; usted decide el ritmo y puede pedir acompañante.\n3. Toma de muestras en el momento: Papanicolaou, cultivo o pruebas de ITS.\n4. Tratamiento inicial cuando el diagnóstico es claro, y fecha para revisar resultados.\n\n## ¿Qué pasa si tengo una infección vaginal?\n\nLas tres causas más frecuentes son la candidiasis (hongos), la vaginosis bacteriana y la tricomoniasis. Se parecen en los síntomas pero se tratan con medicamentos distintos, por eso el cultivo importa. Con el resultado, el tratamiento suele ser en óvulos, crema o pastillas durante pocos días; en la tricomoniasis también debe tratarse la pareja para que no vuelva.\n\n## ¿Cuánto cuesta?\n\nPuede venir con o sin seguro médico: la consulta y cada prueba tienen precio directo, en efectivo o con tarjeta. Confirme el costo por WhatsApp al (346) 646-2974 antes de venir.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Lea también nuestra [guía de salud de la mujer](/blog/salud-mujer-houston-servicios-ginecologia).",
    "longDescriptionEn": "The gynecology visit resolves discomforts many women put up with for months and catches early what causes no symptoms, such as cervical lesions. At Clínica Hispana Corazón y Vida in Pasadena, care is in Spanish, private, without an appointment, and you may ask to be seen by a woman.\n\n## What does the gynecology visit include?\n\n- History, blood pressure and weight.\n- Pelvic and breast exam.\n- Pap test and, when appropriate, HPV test.\n- Vaginal cultures to identify yeast, bacteria or trichomonas.\n- Treatment of vaginal infections and sexually transmitted infections.\n- Guidance on contraception, periods, fertility and menopause.\n- [Ultrasound](/services/ultrasonido) when the uterus and ovaries need to be seen.\n\n## A women's clinic: family planning and pregnancy\n\nWomen's health goes beyond the Pap test. At the same clinic, and in Spanish, we offer family planning with [birth control pills or the shot](/services/anticonceptivos), care for pregnant women with the [pregnancy test](/services/prueba-embarazo) and prenatal guidance, and pelvic or pregnancy [ultrasound](/services/ultrasonido). Hispanic women doctors who speak your language; if you prefer, ask to be seen by a woman.\n\n## How often should I get a Pap test?\n\nBetween ages 21 and 29, every three years. Between 30 and 65, every three years with a Pap test or every five with an HPV test. If you had an abnormal result, the provider shortens the interval. Avoid intercourse, douching and vaginal products for 48 hours before the test.\n\n## Which symptoms should I get checked?\n\n- Discharge with a bad odor, burning or itching that does not improve.\n- Bleeding between periods, after intercourse or after menopause.\n- Persistent pelvic pain or pain with intercourse.\n- Very heavy or absent periods.\n- A lump, dimpling or discharge in a breast.\n\nNone is normal \"because of age\"; almost all have treatment when checked in time.\n\n## What is the visit like?\n\n1. A private conversation about the reason and your history.\n2. A physical exam according to the reason; you set the pace and may ask for a companion.\n3. Samples taken on the spot: Pap test, culture or STI tests.\n4. Initial treatment when the diagnosis is clear, and a date to review results.\n\n## What if I have a vaginal infection?\n\nThe three most common causes are yeast infection (candidiasis), bacterial vaginosis and trichomoniasis. Their symptoms look alike but they are treated with different medications, which is why the culture matters. With the result, treatment is usually suppositories, cream or pills for a few days; with trichomoniasis the partner must also be treated so it does not come back.\n\n## How much does it cost?\n\nYou can come with or without health insurance: the visit and each test have a direct price, in cash or by card. Confirm the cost on WhatsApp at (346) 646-2974 before you come.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. Also read our [women's health guide](/blog/salud-mujer-houston-servicios-ginecologia).",
    "icon": "Heart",
    "image": "/images/services/ginecologia.webp",
    "category": "salud-mujer",
    "keywords": [
      "ginecologia en pasadena",
      "clinica para la mujer pasadena",
      "papanicolaou pasadena",
      "cultivo vaginal pasadena",
      "infeccion vaginal tratamiento pasadena",
      "planificacion familiar pasadena"
    ],
    "keywordsEn": [
      "gynecology pasadena",
      "pap smear pasadena",
      "vaginal culture pasadena",
      "vaginal infection treatment pasadena",
      "family planning pasadena"
    ],
    "features": [
      "Atención privada en español",
      "Tratamiento de infecciones vaginales",
      "Cultivos vaginales",
      "Papanicolaou y chequeo ginecológico"
    ],
    "featuresEn": [
      "Private care in Spanish",
      "Treatment of vaginal infections",
      "Vaginal cultures",
      "Pap smear and gynecological checkup"
    ],
    "highlighted": true,
    "order": 6
  },
  {
    "id": "prueba-embarazo",
    "slug": "prueba-embarazo",
    "dateModified": "2026-09-15",
    "title": "Examen y Diagnóstico de Embarazo",
    "titleEn": "Pregnancy Testing & Confirmation",
    "shortTitle": "Prueba de Embarazo",
    "description": "Prueba de embarazo en orina o sangre en Pasadena, TX, con resultado rápido, confirmación médica, cálculo de semanas y orientación prenatal. Sin cita.",
    "descriptionEn": "Urine or blood pregnancy test in Pasadena, TX, with a fast result, medical confirmation, dating of the pregnancy and prenatal guidance. Walk in.",
    "longDescription": "Una prueba de embarazo de farmacia deja dudas cuando la regla se retrasa poco o el resultado es tenue. En Clínica Hispana Corazón y Vida, en Pasadena, hacemos la prueba en orina o en sangre, confirmamos el resultado con el equipo médico y le decimos qué sigue, en español y sin cita.\n\n## ¿Qué incluye la prueba de embarazo?\n\n- Prueba de orina en la clínica, con resultado rápido.\n- Prueba de sangre cuantitativa (hCG) cuando la de orina es dudosa o el retraso es muy corto.\n- Consulta para confirmar el resultado y calcular las semanas a partir de la última regla.\n- Revisión de presión, peso y medicamentos que convenga suspender o iniciar.\n- Ácido fólico y orientación sobre el control prenatal.\n- [Ultrasonido](/services/ultrasonido) cuando hay que confirmar la ubicación o la edad del embarazo.\n- Si el resultado es negativo, orientación sobre la causa del retraso y sobre anticoncepción si la desea.\n\n## ¿Cuándo es confiable la prueba?\n\nLa prueba de orina detecta el embarazo desde el primer día de retraso de la regla; antes puede dar un falso negativo. La de sangre lo detecta unos días antes y, al ser cuantitativa, permite ver si la hormona sube como se espera. Para la prueba de orina conviene la primera orina de la mañana, más concentrada.\n\n## ¿Qué señales requieren atención urgente?\n\nDolor fuerte en un lado del abdomen, sangrado abundante, mareo intenso o dolor en el hombro con prueba positiva pueden indicar un embarazo fuera del útero. Acuda a emergencias de inmediato.\n\n## ¿Cómo es la visita?\n\n1. Recoge la muestra de orina o se toma la sangre en la clínica.\n2. El equipo médico revisa el resultado con usted en privado.\n3. Si es positivo: cálculo de semanas, revisión general, ácido fólico e indicaciones para el control prenatal.\n4. Si es negativo y la regla no llega: evaluación de la causa y, si hace falta, análisis de tiroides o prolactina.\n\nPuede venir sola o acompañada; la consulta es confidencial.\n\n## ¿Qué pasa con mis medicamentos?\n\nCon un resultado positivo, revise con el equipo médico todo lo que toma: algunos medicamentos para la presión, el acné o el colesterol deben cambiarse, y conviene evitar alcohol, tabaco y remedios sin indicación. Si tiene diabetes o un problema de tiroides, el control se ajusta desde la primera semana para proteger al bebé.\n\n## ¿Cuánto cuesta?\n\nLa prueba tiene precio directo, sin seguro, en efectivo o con tarjeta; la de sangre y el ultrasonido se cobran aparte cuando se necesitan. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Lea también nuestra [guía de salud de la mujer](/blog/salud-mujer-houston-servicios-ginecologia).",
    "longDescriptionEn": "A drugstore pregnancy test leaves doubts when the period is only slightly late or the line is faint. At Clínica Hispana Corazón y Vida in Pasadena we run the test in urine or blood, confirm the result with the provider and tell you what comes next, in Spanish and without an appointment.\n\n## What does the pregnancy test include?\n\n- Urine test at the clinic, with a fast result.\n- Quantitative blood test (hCG) when the urine test is unclear or the delay is very short.\n- Consultation to confirm the result and calculate the weeks from the last period.\n- Review of blood pressure, weight and medications that should be stopped or started.\n- Folic acid and guidance on prenatal care.\n- [Ultrasound](/services/ultrasonido) when the location or age of the pregnancy needs confirming.\n- If the result is negative, guidance on the cause of the delay and on contraception if you want it.\n\n## When is the test reliable?\n\nThe urine test detects pregnancy from the first day of a missed period; earlier it can give a false negative. The blood test detects it a few days sooner and, being quantitative, shows whether the hormone rises as expected. For the urine test, the first morning urine is best because it is more concentrated.\n\n## Which signs need urgent attention?\n\nSevere pain on one side of the abdomen, heavy bleeding, intense dizziness or shoulder pain with a positive test may indicate a pregnancy outside the uterus. Go to the emergency room right away.\n\n## What is the visit like?\n\n1. You provide the urine sample or blood is drawn at the clinic.\n2. The provider reviews the result with you in private.\n3. If positive: dating, general review, folic acid and instructions for prenatal care.\n4. If negative and the period does not come: evaluation of the cause and, if needed, thyroid or prolactin tests.\n\nYou may come alone or with someone; the visit is confidential.\n\n## What about my medications?\n\nWith a positive result, review everything you take with the provider: some medications for blood pressure, acne or cholesterol must be changed, and alcohol, tobacco and remedies without indication should be avoided. If you have diabetes or a thyroid problem, the follow-up is adjusted from the first week to protect the baby.\n\n## How much does it cost?\n\nThe test has a direct price, no insurance, in cash or by card; the blood test and ultrasound are charged separately when needed. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. Also read our [women's health guide](/blog/salud-mujer-houston-servicios-ginecologia).",
    "icon": "Heart",
    "image": "/images/services/prueba-embarazo.webp",
    "category": "salud-mujer",
    "keywords": [
      "prueba de embarazo pasadena",
      "examen de embarazo pasadena",
      "confirmar embarazo pasadena",
      "test de embarazo español pasadena"
    ],
    "keywordsEn": [
      "pregnancy test pasadena",
      "pregnancy confirmation pasadena",
      "confirm pregnancy pasadena",
      "pregnancy testing pasadena"
    ],
    "features": [
      "Atención en español",
      "Orientación sobre próximos pasos",
      "Confirmación médica",
      "Prueba de embarazo confiable"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Guidance on next steps",
      "Medical confirmation",
      "Reliable pregnancy test"
    ],
    "highlighted": false,
    "order": 7
  },
  {
    "id": "anticonceptivos",
    "slug": "anticonceptivos",
    "dateModified": "2026-09-15",
    "title": "Tratamientos Anticonceptivos",
    "titleEn": "Contraceptive Methods",
    "shortTitle": "Anticonceptivos",
    "description": "Consulta anticonceptiva en Pasadena, TX: orientación sin juicios, inicio de pastillas o inyección en la clínica y seguimiento de efectos secundarios.",
    "descriptionEn": "Contraception visit in Pasadena, TX: judgment-free guidance, start of pills or the injection at the clinic, follow-up and side effects. Walk in.",
    "longDescription": "Elegir un método anticonceptivo es una decisión personal que merece información clara y sin juicios. En Clínica Hispana Corazón y Vida, en Pasadena, revisamos su salud y sus planes, le explicamos las opciones y podemos iniciar en la clínica la pastilla o la inyección, con seguimiento en español y sin cita.\n\n## ¿Qué incluye la consulta anticonceptiva?\n\n- Historial de salud, presión arterial y peso, para descartar métodos que no convienen.\n- Explicación de las opciones: pastillas, inyección, parche, anillo, implante, dispositivo intrauterino, preservativo y métodos naturales.\n- Inicio en la clínica de las pastillas anticonceptivas o de la inyección trimestral.\n- Orientación sobre los métodos de larga duración.\n- Anticoncepción de emergencia con orientación sobre su uso.\n- Control de seguimiento para revisar efectos secundarios y ajustar el método.\n\n## ¿Qué método me conviene?\n\nDepende de su salud, de si fuma, de su edad, de si tiene hijos o planea tenerlos pronto y de cuánto quiere ocuparse del método cada día. En la consulta comparamos eficacia, frecuencia de uso, efectos sobre la regla y reversibilidad, y la decisión es suya.\n\n## ¿Cuándo empieza a proteger?\n\nLas pastillas iniciadas en los primeros cinco días de la regla protegen desde el primer día; si se empiezan en otro momento, use preservativo durante siete días. La inyección protege desde el primer día si se aplica en los primeros siete días del ciclo. Le explicamos el caso concreto de su método.\n\n## ¿Qué efectos secundarios son normales?\n\nSangrado irregular en los primeros meses, sensibilidad en los senos o cambios de ánimo suelen mejorar con el tiempo. Dolor fuerte en el pecho o en una pierna, dolor de cabeza intenso con visión alterada o dificultad para respirar no son normales: acuda a emergencias.\n\n## ¿Cómo es la visita?\n\n1. Conversación privada sobre sus planes y su historial.\n2. Signos vitales y, si hace falta, prueba de embarazo.\n3. Elección del método e inicio en la clínica cuando es pastilla o inyección.\n4. Fecha de la siguiente inyección o del control.\n\n## ¿Y la anticoncepción de emergencia?\n\nLa pastilla de emergencia funciona mejor cuanto antes se toma, idealmente en las primeras 24 horas y hasta 72 o 120 horas según el tipo. No sustituye a un método regular ni protege de infecciones; si la necesita más de una vez, conviene elegir un método fijo en la consulta.\n\n## ¿Cuánto cuesta?\n\nLa consulta y el método tienen precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. También hacemos la [extracción de implantes subdérmicos](/services/extraccion-implantes).",
    "longDescriptionEn": "Choosing a contraceptive method is a personal decision that deserves clear, judgment-free information. At Clínica Hispana Corazón y Vida in Pasadena we review your health and your plans, explain the options and can start the pill or the injection at the clinic, with follow-up in Spanish and no appointment.\n\n## What does the contraception visit include?\n\n- Health history, blood pressure and weight, to rule out methods that are not advisable.\n- Explanation of the options: pills, injection, patch, ring, implant, intrauterine device, condoms and natural methods.\n- Start of birth control pills or the quarterly injection at the clinic.\n- Guidance on long-acting methods.\n- Emergency contraception with guidance on its use.\n- Follow-up visit to review side effects and adjust the method.\n\n## Which method is right for me?\n\nIt depends on your health, whether you smoke, your age, whether you have children or plan to soon, and how much you want to deal with the method every day. At the visit we compare effectiveness, frequency of use, effects on your period and reversibility, and the decision is yours.\n\n## When does it start protecting?\n\nPills started within the first five days of the period protect from day one; if started at another time, use condoms for seven days. The injection protects from day one if given within the first seven days of the cycle. We explain the specifics for your method.\n\n## Which side effects are normal?\n\nIrregular bleeding in the first months, breast tenderness or mood changes usually improve over time. Severe chest or leg pain, an intense headache with vision changes or trouble breathing are not normal: go to the emergency room.\n\n## What is the visit like?\n\n1. A private conversation about your plans and history.\n2. Vital signs and, if needed, a pregnancy test.\n3. Choice of method and start at the clinic when it is the pill or the injection.\n4. Date of the next injection or follow-up.\n\n## What about emergency contraception?\n\nThe emergency pill works better the sooner it is taken, ideally within the first 24 hours and up to 72 or 120 hours depending on the type. It does not replace a regular method or protect against infections; if you need it more than once, it is better to choose a regular method at the visit.\n\n## How much does it cost?\n\nThe visit and the method have a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. We also perform [subdermal implant removal](/services/extraccion-implantes).",
    "icon": "Syringe",
    "image": "/images/services/anticonceptivos.webp",
    "category": "salud-mujer",
    "keywords": [
      "anticonceptivos pasadena",
      "metodos anticonceptivos pasadena",
      "inyeccion anticonceptiva pasadena",
      "pastillas anticonceptivas pasadena"
    ],
    "keywordsEn": [
      "birth control pasadena",
      "contraception clinic pasadena",
      "birth control shot pasadena",
      "birth control pills pasadena"
    ],
    "features": [
      "Atención en español",
      "Inicio y seguimiento del método",
      "Pastillas e inyección anticonceptiva",
      "Orientación personalizada"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Method start and follow-up",
      "Birth control pills and injection",
      "Personalized guidance"
    ],
    "highlighted": false,
    "order": 8
  },
  {
    "id": "extraccion-implantes",
    "slug": "extraccion-implantes",
    "dateModified": "2026-09-15",
    "title": "Extracción de Implantes Subdérmicos",
    "titleEn": "Subdermal Implant Removal",
    "shortTitle": "Implantes",
    "description": "Extracción de implante anticonceptivo en Pasadena, TX: localización, anestesia local, retiro ambulatorio en minutos y cuidados explicados. Sin cita.",
    "descriptionEn": "Contraceptive implant removal in Pasadena, TX: location, local anesthesia, outpatient removal in minutes and aftercare explained. Walk in.",
    "longDescription": "El implante anticonceptivo del brazo dura tres años; después hay que retirarlo, y muchas mujeres lo quieren quitar antes por sangrado irregular, cambios de ánimo o porque desean embarazarse. En Clínica Hispana Corazón y Vida, en Pasadena, lo retiramos con anestesia local en una visita corta, en español y sin cita.\n\n## ¿Qué incluye la extracción del implante?\n\n- Revisión del historial y de la fecha de colocación.\n- Localización del implante por palpación bajo la piel del brazo.\n- Anestesia local en la zona.\n- Incisión pequeña y retiro del implante con instrumental estéril.\n- Vendaje compresivo y cuidados por escrito.\n- Orientación sobre el siguiente método anticonceptivo, si lo desea.\n\n## ¿Cuándo debo retirarlo?\n\n- Al cumplir los tres años desde la colocación.\n- Si desea un embarazo: la fertilidad vuelve en pocas semanas.\n- Si los efectos secundarios no mejoran después de los primeros meses.\n- Si el equipo médico lo indica por una condición nueva de salud.\n\nPuede colocarse otro método el mismo día para no quedar sin protección.\n\n## ¿Cómo es el procedimiento?\n\n1. Se palpa el implante y se marca el sitio.\n2. Se limpia la piel y se aplica anestesia local; siente un pinchazo breve.\n3. Se hace una incisión de pocos milímetros y se extrae el implante.\n4. Se cubre con un vendaje. Todo el procedimiento suele tomar entre 10 y 20 minutos.\n\nSi el implante no se palpa, se indica un ultrasonido para localizarlo antes de intentar retirarlo.\n\n## ¿Qué cuidados necesito después?\n\nMantenga el vendaje compresivo 24 horas y la herida limpia y seca durante unos días. Es normal un moretón o sensibilidad en la zona durante una o dos semanas. Consulte si hay sangrado que no para, pus, fiebre o dolor que aumenta.\n\n## ¿Qué método puedo usar después?\n\nSi quiere seguir con un método de larga duración, le indicamos dónde colocar un implante o dispositivo nuevo. Si prefiere algo que se inicie aquí mismo, la pastilla o la inyección se pueden empezar el día de la extracción, y así no queda ningún día sin protección.\n\n## ¿Puedo retirarlo antes de los tres años?\n\nSí. El implante se puede retirar en cualquier momento por decisión propia, sin necesidad de justificar el motivo. La mayoría de las mujeres que lo retiran antes lo hacen por sangrado irregular persistente o porque cambian sus planes de familia.\n\n## ¿Cuánto cuesta?\n\nLa extracción tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974 antes de venir.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también nuestra consulta de [métodos anticonceptivos](/services/anticonceptivos).",
    "longDescriptionEn": "The contraceptive implant in the arm lasts three years; then it must be removed, and many women want it out sooner because of irregular bleeding, mood changes or a wish to become pregnant. At Clínica Hispana Corazón y Vida in Pasadena we remove it under local anesthesia in a short visit, in Spanish and without an appointment.\n\n## What does implant removal include?\n\n- Review of your history and the placement date.\n- Locating the implant by palpation under the skin of the arm.\n- Local anesthesia in the area.\n- A small incision and removal of the implant with sterile instruments.\n- A pressure dressing and written aftercare.\n- Guidance on your next contraceptive method, if you want one.\n\n## When should I have it removed?\n\n- When three years have passed since placement.\n- If you want to become pregnant: fertility returns within a few weeks.\n- If side effects do not improve after the first months.\n- If the provider indicates it because of a new health condition.\n\nYou can start another method the same day so you are not left unprotected.\n\n## What is the procedure like?\n\n1. The implant is palpated and the site is marked.\n2. The skin is cleaned and local anesthesia is applied; you feel a brief pinch.\n3. An incision of a few millimeters is made and the implant is removed.\n4. A dressing is applied. The whole procedure usually takes 10 to 20 minutes.\n\nIf the implant cannot be felt, an ultrasound is ordered to locate it before attempting removal.\n\n## What aftercare do I need?\n\nKeep the pressure dressing on for 24 hours and the wound clean and dry for a few days. A bruise or tenderness in the area for one or two weeks is normal. Come in if there is bleeding that does not stop, pus, fever or increasing pain.\n\n## Which method can I use afterwards?\n\nIf you want to continue with a long-acting method, we tell you where to have a new implant or device placed. If you prefer something that starts right here, the pill or the injection can begin on the day of removal, so no day is left unprotected.\n\n## How much does it cost?\n\nThe removal has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974 before you come.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also our [contraception visit](/services/anticonceptivos).",
    "icon": "FirstAid",
    "image": "/images/services/extraccion-implantes.webp",
    "category": "salud-mujer",
    "keywords": [
      "extraccion de implante subdermico pasadena",
      "quitar implante del brazo pasadena",
      "retiro de implante anticonceptivo pasadena",
      "remover implante pasadena"
    ],
    "keywordsEn": [
      "subdermal implant removal pasadena",
      "arm implant removal pasadena",
      "contraceptive implant removal pasadena",
      "birth control implant removal pasadena"
    ],
    "features": [
      "Cuidado posterior explicado",
      "Personal capacitado",
      "Anestesia local",
      "Procedimiento ambulatorio"
    ],
    "featuresEn": [
      "After-care explained",
      "Trained staff",
      "Local anesthesia",
      "Outpatient procedure"
    ],
    "highlighted": false,
    "order": 9
  },
  {
    "id": "salud-hombre",
    "slug": "salud-hombre",
    "dateModified": "2026-12-11",
    "title": "Urología y Salud del Hombre: Próstata, PSA y Orina",
    "titleEn": "Urology and Men's Health: Prostate, PSA and Urine",
    "shortTitle": "Salud del Hombre",
    "description": "Urología y salud del hombre en Pasadena, TX: próstata y PSA, ardor al orinar, infección urinaria, vejiga y riñones. Sin cita y con o sin seguro.",
    "descriptionEn": "Urology and men's health in Pasadena, TX: prostate and PSA, burning urination, urinary infections, bladder and kidneys. Walk in, with or without insurance.",
    "longDescription": "Muchos hombres de Pasadena pasan años sin una consulta porque \"no sienten nada\". La presión alta, la diabetes, el colesterol y los problemas de próstata avanzan en silencio y se detectan con un chequeo sencillo. En Clínica Hispana Corazón y Vida lo hacemos sin cita y en español, con el laboratorio en el mismo lugar.\n\n## ¿Qué incluye el chequeo del hombre?\n\n- Historial, presión arterial, peso, cintura y pulso.\n- Análisis de sangre: glucosa, A1c, perfil de lípidos, riñón e hígado.\n- Examen de antígeno prostático (PSA) según edad y riesgo.\n- Evaluación de síntomas urinarios: chorro débil, levantarse de noche, urgencia.\n- Perfil hormonal cuando hay cansancio, baja de deseo o cambios de ánimo que lo justifican.\n- Pruebas de infecciones de transmisión sexual si corresponde.\n- Revisión de sueño, estado de ánimo, alcohol y tabaco.\n- Electrocardiograma cuando hay factores de riesgo cardíaco.\n\n## ¿Le arde al orinar? Infección urinaria, vejiga y riñones\n\nArdor o dolor al orinar, ir al baño a cada rato, orina turbia o con sangre, escapes o urgencia que no deja dormir, o un dolor en la espalda baja hacia un lado: son motivos para venir sin cita, y le atendemos el mismo día. Hacemos el examen de orina en la clínica y, si hay infección urinaria, el equipo médico le indica el tratamiento y envía la receta electrónica a la farmacia que usted elija. La vejiga se valora en la misma consulta y la función de los riñones se mide con un análisis de sangre. Más detalle en [examen de orina e infecciones urinarias](/services/infecciones-urinarias).\n\n## ¿A qué edad conviene empezar?\n\n- **Desde los 20:** presión arterial cada uno o dos años y colesterol cada cuatro a seis años, antes si hay sobrepeso o antecedentes familiares.\n- **Desde los 35 a 40:** glucosa y perfil de lípidos con más frecuencia.\n- **Entre los 55 y 69:** decidir con el equipo médico si conviene el PSA; desde los 40 a 45 si hay antecedentes familiares de cáncer de próstata.\n- **A cualquier edad:** cuando hay síntomas urinarios, dolor testicular, sangre en la orina o cambios de peso sin explicación.\n\n## ¿Qué significa el resultado del PSA?\n\nEl PSA es una proteína de la próstata que sube con el crecimiento benigno, la infección y también con el cáncer. Un valor elevado no confirma cáncer: se repite, se relaciona con la edad y el tamaño de la próstata. Evite relaciones sexuales y ejercicio intenso en las 48 horas previas al análisis.\n\n## ¿Cómo es la visita?\n\n1. Consulta privada sobre síntomas, hábitos y antecedentes.\n2. Signos vitales y toma de sangre en la clínica.\n3. Resultados explicados con usted, con tratamiento si hace falta.\n4. Fecha del siguiente control según los hallazgos.\n\nVenga en ayunas de 8 a 12 horas si quiere incluir glucosa y lípidos en la misma visita.\n\n## ¿Cuánto cuesta?\n\nPuede venir con o sin seguro médico: la consulta y cada prueba tienen precio directo, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Lea también nuestra [guía de chequeos preventivos para hombres](/blog/salud-hombre-pasadena-chequeos-preventivos).",
    "longDescriptionEn": "Many men in Pasadena go years without a visit because they \"don't feel anything.\" High blood pressure, diabetes, cholesterol and prostate problems advance silently and are found with a simple checkup. At Clínica Hispana Corazón y Vida we do it without an appointment and in Spanish, with the lab in the same place.\n\n## What does the men's checkup include?\n\n- History, blood pressure, weight, waist and pulse.\n- Blood tests: glucose, A1c, lipid profile, kidney and liver.\n- Prostate-specific antigen (PSA) test according to age and risk.\n- Evaluation of urinary symptoms: weak stream, getting up at night, urgency.\n- Hormone profile when fatigue, low desire or mood changes justify it.\n- Sexually transmitted infection tests when appropriate.\n- Review of sleep, mood, alcohol and tobacco.\n- EKG when there are cardiac risk factors.\n\n## Does it burn when you urinate? Urinary infection, bladder and kidneys\n\nBurning or pain when urinating, going to the bathroom all the time, cloudy or bloody urine, leaks or an urgency that keeps you up at night, or low back pain toward one side: all are reasons to walk in, and we see you the same day. We run the urine test at the clinic and, if there is a urinary infection, the provider prescribes the treatment and sends the e-prescription to the pharmacy you choose. The bladder is assessed in the same visit and kidney function is measured with a blood test. More detail on [urine test and urinary infections](/services/infecciones-urinarias).\n\n## At what age should I start?\n\n- **From 20:** blood pressure every one to two years and cholesterol every four to six years, sooner with excess weight or family history.\n- **From 35 to 40:** glucose and lipid profile more often.\n- **Between 55 and 69:** decide with the provider whether PSA is right for you; from 40 to 45 with a family history of prostate cancer.\n- **At any age:** with urinary symptoms, testicular pain, blood in the urine or unexplained weight changes.\n\n## What does the PSA result mean?\n\nPSA is a prostate protein that rises with benign growth, infection and also with cancer. An elevated value does not confirm cancer: it is repeated, related to age and prostate size. Avoid sex and intense exercise in the 48 hours before the test.\n\n## What is the visit like?\n\n1. A private consultation about symptoms, habits and history.\n2. Vital signs and blood draw at the clinic.\n3. Results explained with you, with treatment if needed.\n4. Date of the next check based on the findings.\n\nCome fasting 8 to 12 hours if you want glucose and lipids included in the same visit.\n\n## Which habits weigh the most?\n\nSmoking, alcohol beyond two drinks a day, a waist over 40 inches, less than 150 minutes of physical activity per week and sleeping under six hours raise the risk of heart disease and diabetes more than any single number. At the visit we review them without judgment and set one or two realistic changes.\n\n## How much does it cost?\n\nYou can come with or without health insurance: the visit and each test have a direct price, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. Also read our [preventive checkup guide for men](/blog/salud-hombre-pasadena-chequeos-preventivos).",
    "icon": "Activity",
    "image": "/images/services/salud-hombre.webp",
    "category": "medicina-general",
    "keywords": [
      "urologia y salud del hombre pasadena",
      "examen del hombre pasadena",
      "prueba psa pasadena",
      "examen de prostata pasadena",
      "chequeo de salud del hombre pasadena"
    ],
    "keywordsEn": [
      "urology and mens health pasadena",
      "mens health pasadena",
      "psa test pasadena",
      "prostate exam pasadena",
      "mens health checkup pasadena"
    ],
    "features": [
      "Resultados explicados en español",
      "Chequeo general del hombre",
      "Nivel de testosterona",
      "Antígeno prostático (PSA)"
    ],
    "featuresEn": [
      "Results explained in Spanish",
      "General men's checkup",
      "Testosterone level",
      "Prostate antigen (PSA)"
    ],
    "highlighted": true,
    "order": 10
  },
  {
    "id": "examenes-sangre",
    "slug": "examenes-sangre",
    "dateModified": "2026-09-15",
    "title": "Análisis y Exámenes de Sangre | Laboratorio",
    "titleEn": "Blood Tests | Lab",
    "shortTitle": "Análisis de Sangre",
    "description": "Laboratorio en Pasadena, TX: biometría, glucosa, colesterol, tiroides, riñón, hígado y orina, con la muestra sin cita y el resultado explicado en español.",
    "descriptionEn": "Lab in Pasadena, TX: blood count, glucose, cholesterol, thyroid, kidney, liver and urine tests, drawn without an appointment and explained in Spanish.",
    "longDescription": "Un análisis de sangre muestra lo que los síntomas tardan meses en revelar: azúcar alta, colesterol, tiroides lenta, anemia o una infección. En Clínica Hispana Corazón y Vida, en Pasadena, tomamos la muestra sin cita y le explicamos el resultado en español, con el precio conocido antes de la extracción.\n\n## ¿Qué análisis hacemos?\n\n- Biometría hemática completa: anemia, infecciones y plaquetas.\n- Química sanguínea: glucosa, creatinina y función del riñón, enzimas del hígado, electrolitos.\n- Perfil de lípidos: colesterol total, LDL, HDL y triglicéridos.\n- Hemoglobina A1c para el control de la diabetes.\n- Tiroides (TSH y T4), vitamina B12 y vitamina D.\n- PSA para la próstata.\n- Examen general de orina y urocultivo.\n- Pruebas de embarazo, de infecciones de transmisión sexual y de tuberculosis (IGRA).\n- Paneles para exámenes de trabajo, escuela y DOT.\n\nSi necesita una prueba que no está en la lista, pregunte: muchas se envían a un laboratorio de referencia desde la clínica.\n\n## ¿Tengo que venir en ayunas?\n\nPara glucosa en ayunas, sí: de 8 a 12 horas, solo agua. Para el perfil de lípidos es preferible el ayuno, aunque el equipo médico puede pedirlo sin él. A1c, tiroides, biometría, PSA e infecciones no lo requieren. Tome sus medicamentos como siempre y díganos cuáles usa.\n\n## ¿Cuándo conviene hacerse análisis?\n\n- Chequeo anual, aunque se sienta bien.\n- Cada tres a seis meses si tiene diabetes, presión alta o colesterol.\n- Cansancio persistente, sed, cambios de peso sin causa, fiebre que no cede o infecciones repetidas.\n- Antes de iniciar un tratamiento hormonal, un suero vitaminado o un plan de peso.\n- Cuando lo exige un trámite laboral, escolar o migratorio.\n\n## ¿Cómo es la visita?\n\n1. En recepción indica qué pruebas necesita o el motivo; si no está seguro, el equipo médico las elige con usted.\n2. Se toma la muestra de sangre u orina en la clínica.\n3. Le decimos el plazo de cada prueba: muchas básicas se procesan aquí y están listas rápido; las que van a laboratorio externo tardan algo más.\n4. Revisamos el resultado con usted y, si algo sale fuera de rango, se define el tratamiento o el seguimiento.\n\n## ¿Cómo leo mi resultado?\n\nEl reporte trae su valor junto al rango de referencia. Un valor fuera de rango no es un diagnóstico por sí solo: se interpreta con sus síntomas y su historial, y se repite cuando hace falta. Lea nuestra [guía de análisis de laboratorio](/blog/laboratorio-clinico-houston-analisis-sangre) para los valores más consultados.\n\n## ¿Cuánto cuesta?\n\nCada prueba tiene un precio directo, sin seguro, en efectivo o con tarjeta. Pregunte por WhatsApp al (346) 646-2974 el costo de la prueba o del panel que necesita. Atendemos también a quien [no tiene seguro médico](/blog/atencion-medica-sin-seguro-houston).\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Atendemos a Pasadena, South Houston, Deer Park, Galena Park, Genoa y Red Bluff.",
    "longDescriptionEn": "A blood test shows what symptoms take months to reveal: high sugar, cholesterol, a slow thyroid, anemia or an infection. At Clínica Hispana Corazón y Vida in Pasadena we draw the sample without an appointment and explain the result in Spanish, with the price known before the draw.\n\n## Which tests do we run?\n\n- Complete blood count: anemia, infections and platelets.\n- Blood chemistry: glucose, creatinine and kidney function, liver enzymes, electrolytes.\n- Lipid profile: total cholesterol, LDL, HDL and triglycerides.\n- Hemoglobin A1c for diabetes control.\n- Thyroid (TSH and T4), vitamin B12 and vitamin D.\n- PSA for the prostate.\n- Urinalysis and urine culture.\n- Pregnancy, sexually transmitted infection and tuberculosis (IGRA) tests.\n- Panels for work, school and DOT exams.\n\nIf you need a test not on the list, ask: many are sent to a reference laboratory from the clinic.\n\n## Do I have to come fasting?\n\nFor fasting glucose, yes: 8 to 12 hours, water only. For the lipid profile fasting is preferred, although your provider may order it without it. A1c, thyroid, blood count, PSA and infection tests do not require it. Take your medications as usual and tell us which ones you use.\n\n## When should I get tested?\n\n- Yearly checkup, even if you feel well.\n- Every three to six months if you have diabetes, high blood pressure or cholesterol.\n- Persistent fatigue, thirst, unexplained weight changes, fever that does not go away or repeated infections.\n- Before starting hormone treatment, an IV vitamin drip or a weight plan.\n- When a work or school process requires it.\n\n## What is the visit like?\n\n1. At the front desk you tell us which tests you need or the reason; if you are not sure, the provider chooses them with you.\n2. The blood or urine sample is taken at the clinic.\n3. We tell you the turnaround for each test: many basic ones are processed here and are ready quickly; those sent to an outside lab take a bit longer.\n4. We review the result with you and, if something is out of range, treatment or follow-up is defined.\n\n## How do I read my result?\n\nThe report shows your value next to the reference range. An out-of-range value is not a diagnosis by itself: it is interpreted with your symptoms and history, and repeated when needed. Read our [lab testing guide](/blog/laboratorio-clinico-houston-analisis-sangre) for the most consulted values.\n\n## How much does it cost?\n\nEach test has a direct price, no insurance, in cash or by card. Ask on WhatsApp at (346) 646-2974 for the cost of the test or panel you need. We also serve patients [without medical insurance](/blog/atencion-medica-sin-seguro-houston).\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. We serve Pasadena, South Houston, Deer Park, Galena Park, Genoa and Red Bluff.",
    "icon": "Flask",
    "image": "/images/services/examenes-sangre.webp",
    "category": "laboratorio",
    "keywords": [
      "examenes de sangre pasadena",
      "analisis de sangre pasadena",
      "laboratorio pasadena",
      "laboratorio cerca de mi pasadena"
    ],
    "keywordsEn": [
      "blood test pasadena",
      "blood work pasadena",
      "lab near me pasadena",
      "clinical lab pasadena"
    ],
    "features": [
      "Resultados explicados en español",
      "Pruebas de tiroides, hígado y riñón",
      "Glucosa, colesterol y triglicéridos",
      "Biometría y química sanguínea"
    ],
    "featuresEn": [
      "Results explained in Spanish",
      "Thyroid, liver and kidney tests",
      "Glucose, cholesterol and triglycerides",
      "CBC and blood chemistry"
    ],
    "highlighted": true,
    "order": 11
  },
  {
    "id": "infecciones-urinarias",
    "slug": "infecciones-urinarias",
    "dateModified": "2026-10-15",
    "title": "Examen de Orina y Tratamiento de Infecciones Urinarias",
    "titleEn": "Urinalysis & Urinary Infection Treatment",
    "shortTitle": "Infecciones Urinarias",
    "description": "Examen de orina y tratamiento de infección urinaria en Pasadena, TX: urianálisis en la clínica, urocultivo si hace falta y antibiótico.",
    "descriptionEn": "Urine test and urinary infection treatment in Pasadena, TX: in-clinic urinalysis, urine culture if needed and antibiotics. Walk in.",
    "longDescription": "Ardor al orinar, ganas constantes de ir al baño y orina turbia son las señales clásicas de una infección urinaria. En Clínica Hispana Corazón y Vida, en Pasadena, hacemos el examen de orina en la clínica y, si hay infección, el equipo médico indica su tratamiento y envía la receta a la farmacia que usted elija, sin cita y en español.\n\n## ¿Qué incluye la consulta?\n\n- Evaluación de síntomas e historial, incluidas infecciones previas.\n- Examen general de orina (urianálisis) en la clínica.\n- Urocultivo cuando la infección se repite, no mejora o hay factores de riesgo, para saber qué bacteria es y qué antibiótico funciona.\n- Antibiótico indicado por el equipo médico y medidas para aliviar el ardor.\n- Prueba de embarazo si corresponde, porque cambia el tratamiento.\n- Indicaciones para evitar que vuelva.\n\n## ¿Cuáles son los síntomas?\n\n- Ardor o dolor al orinar.\n- Ganas frecuentes y urgentes de orinar, con poca cantidad.\n- Orina turbia, con mal olor o con sangre.\n- Dolor o presión en la parte baja del abdomen.\n\nSi además hay fiebre, escalofríos, náusea o dolor en la espalda baja o el costado, la infección puede haber llegado al riñón: acuda el mismo día o, si es de noche y está muy mal, a emergencias.\n\n## ¿Cómo es la visita?\n\n1. Recoge una muestra de orina en la clínica; conviene que sea de la mitad del chorro.\n2. El urianálisis se procesa en la clínica.\n3. El equipo médico revisa el resultado con sus síntomas y decide el tratamiento.\n4. Si se envía urocultivo, se ajusta el antibiótico cuando llega el resultado.\n\n## ¿Cómo evito que regrese?\n\nBeba agua durante el día, no aguante las ganas de orinar, orine después de las relaciones, límpiese de adelante hacia atrás y termine el antibiótico completo aunque se sienta mejor. Si tiene tres o más infecciones al año, conviene estudiar la causa.\n\n## ¿Por qué las mujeres tienen más infecciones urinarias?\n\nLa uretra femenina es corta y está cerca de la vagina y el recto, así que las bacterias llegan con facilidad a la vejiga. El embarazo, la menopausia, la diabetes y algunos anticonceptivos aumentan el riesgo. En los hombres son menos comunes, y cuando aparecen conviene revisar la próstata; en niños y adultos mayores los síntomas pueden ser solo fiebre o confusión.\n\n## ¿Cuánto cuesta?\n\nLa consulta y el examen de orina tienen precio directo, sin seguro, en efectivo o con tarjeta; el urocultivo se cobra aparte cuando hace falta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Atendemos a Pasadena, South Houston, Deer Park, Galena Park, Genoa y Red Bluff.",
    "longDescriptionEn": "Burning when urinating, a constant urge to go and cloudy urine are the classic signs of a urinary tract infection. At Clínica Hispana Corazón y Vida in Pasadena we run the urine test at the clinic and, if there is an infection, the provider prescribes your treatment and sends it to the pharmacy you choose, without an appointment and in Spanish.\n\n## What does the visit include?\n\n- Evaluation of symptoms and history, including previous infections.\n- Urinalysis at the clinic.\n- Urine culture when the infection recurs, does not improve or there are risk factors, to identify the bacteria and the antibiotic that works.\n- Antibiotic prescribed by the provider and measures to relieve the burning.\n- Pregnancy test when appropriate, because it changes the treatment.\n- Guidance to keep it from coming back.\n\n## What are the symptoms?\n\n- Burning or pain when urinating.\n- Frequent, urgent need to urinate, with small amounts.\n- Cloudy, foul-smelling or bloody urine.\n- Pain or pressure in the lower abdomen.\n\nIf there is also fever, chills, nausea or pain in the lower back or side, the infection may have reached the kidney: come in the same day or, if it is night and you feel very ill, go to the emergency room.\n\n## What is the visit like?\n\n1. You collect a urine sample at the clinic; a midstream sample is best.\n2. The urinalysis is processed at the clinic.\n3. The provider reviews the result with your symptoms and decides the treatment.\n4. If a culture is sent, the antibiotic is adjusted when the result arrives.\n\n## How do I keep it from coming back?\n\nDrink water during the day, do not hold your urine, urinate after intercourse, wipe front to back and finish the full course of antibiotics even if you feel better. If you have three or more infections a year, the cause should be studied.\n\n## Why do women get more urinary infections?\n\nThe female urethra is short and close to the vagina and rectum, so bacteria reach the bladder easily. Pregnancy, menopause, diabetes and some contraceptives raise the risk. In men they are less common, and when they occur the prostate should be checked; in children and older adults the only symptoms may be fever or confusion.\n\n## How much does it cost?\n\nThe visit and the urine test have a direct price, no insurance, in cash or by card; the urine culture is charged separately when needed. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. We serve Pasadena, South Houston, Deer Park, Galena Park, Genoa and Red Bluff.",
    "icon": "Drop",
    "image": "/images/services/infecciones-urinarias.webp",
    "category": "tratamientos",
    "keywords": [
      "examen de orina pasadena",
      "infeccion urinaria pasadena",
      "tratamiento infeccion urinaria pasadena",
      "doctor infeccion de orina pasadena"
    ],
    "keywordsEn": [
      "urinalysis pasadena",
      "urinary tract infection pasadena",
      "uti treatment pasadena",
      "uti doctor pasadena"
    ],
    "features": [
      "Atención sin cita en español",
      "Tratamiento y receta a su farmacia",
      "Diagnóstico de infección urinaria",
      "Examen de orina en la clínica"
    ],
    "featuresEn": [
      "Walk-in care in Spanish",
      "Treatment and prescription to your pharmacy",
      "Diagnosis of urinary infection",
      "In-clinic urinalysis"
    ],
    "highlighted": false,
    "order": 12
  },
  {
    "id": "examen-heces",
    "slug": "examen-heces",
    "dateModified": "2026-10-04",
    "title": "Exámenes de Heces Fecales",
    "titleEn": "Stool Tests",
    "shortTitle": "Examen de Heces",
    "description": "Examen de heces en Pasadena, TX: parásitos, infecciones intestinales, sangre oculta y análisis general para diarrea o dolor abdominal. Sin cita.",
    "descriptionEn": "Stool test in Pasadena, TX: parasites, intestinal infections, occult blood and general analysis for diarrhea or abdominal pain. Walk in, Spanish spoken.",
    "longDescription": "Diarrea que dura más de unos días, dolor abdominal con gases, pérdida de peso o un niño que no crece bien pueden tener una causa que solo se ve en un examen de heces. En Clínica Hispana Corazón y Vida, en Pasadena, indicamos la prueba adecuada, procesamos la muestra y le explicamos el resultado en español, sin cita.\n\n## ¿Qué exámenes de heces hacemos?\n\n- **Coproparasitoscópico:** busca parásitos y sus huevos; se recomiendan tres muestras en días distintos para aumentar la detección.\n- **Coprocultivo:** identifica bacterias como salmonela o shigela en diarreas con fiebre o sangre.\n- **Sangre oculta en heces:** detecta sangrado que no se ve, en anemia o como tamizaje de colon.\n- **Análisis general:** consistencia, grasa, moco y leucocitos, que orientan sobre mala absorción o inflamación.\n- Pruebas específicas, como antígeno de giardia o toxina de *Clostridioides difficile*, cuando el equipo médico las indica.\n\n## ¿Cuándo conviene hacerlo?\n\n- Diarrea de más de tres días, o con fiebre, sangre o moco.\n- Dolor abdominal, gases y distensión que se repiten.\n- Pérdida de peso, anemia o cansancio sin explicación.\n- Niños con poco apetito, comezón anal o crecimiento lento.\n- Después de un viaje o de contacto con agua o alimentos contaminados.\n- Cuando lo pide un trámite de trabajo en alimentos o de escuela.\n\n## ¿Cómo recojo la muestra?\n\n1. Recoja las heces en un recipiente limpio y seco, sin que se mezclen con orina ni agua del inodoro.\n2. Pase una porción del tamaño de una nuez al frasco que le entregamos, con la tapa bien cerrada y su nombre.\n3. Entréguela el mismo día; si no puede, guárdela en el refrigerador un máximo de 12 a 24 horas.\n4. Para parásitos, repita el proceso en tres días distintos.\n\nEvite laxantes, antiácidos y antibióticos en los días previos salvo indicación médica; díganos si los toma.\n\n## ¿Qué pasa con el resultado?\n\nEl médico lo revisa con usted y, si hay parásitos o una infección bacteriana, indica el tratamiento; en muchos casos conviene tratar también a los convivientes. Si hay sangre oculta, se estudia la causa. Le decimos el plazo de cada prueba al recibir la muestra.\n\n## ¿Cuánto cuesta?\n\nCada prueba tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también nuestros [análisis de sangre](/services/examenes-sangre).",
    "longDescriptionEn": "Diarrhea that lasts more than a few days, abdominal pain with gas, weight loss or a child who is not growing well may have a cause that only a stool test reveals. At Clínica Hispana Corazón y Vida in Pasadena we order the right test, process the sample and explain the result in Spanish, without an appointment.\n\n## Which stool tests do we do?\n\n- **Ova and parasite exam:** looks for parasites and their eggs; three samples on different days are recommended to increase detection.\n- **Stool culture:** identifies bacteria such as salmonella or shigella in diarrhea with fever or blood.\n- **Fecal occult blood:** detects bleeding that cannot be seen, in anemia or as colon screening.\n- **General analysis:** consistency, fat, mucus and white cells, which point to malabsorption or inflammation.\n- Specific tests, such as giardia antigen or *Clostridioides difficile* toxin, when the provider orders them.\n\n## When is it advisable?\n\n- Diarrhea for more than three days, or with fever, blood or mucus.\n- Recurring abdominal pain, gas and bloating.\n- Unexplained weight loss, anemia or fatigue.\n- Children with poor appetite, anal itching or slow growth.\n- After travel or contact with contaminated water or food.\n- When a food-handling job or school process requires it.\n\n## How do I collect the sample?\n\n1. Collect the stool in a clean, dry container, without mixing with urine or toilet water.\n2. Transfer a walnut-sized portion to the jar we give you, with the lid tightly closed and your name on it.\n3. Bring it in the same day; if you cannot, keep it in the refrigerator for a maximum of 12 to 24 hours.\n4. For parasites, repeat the process on three different days.\n\nAvoid laxatives, antacids and antibiotics in the days before unless directed; tell us if you take them.\n\n## What happens with the result?\n\nThe provider reviews it with you and, if there are parasites or a bacterial infection, prescribes treatment; in many cases household members should be treated as well. If there is occult blood, the cause is studied. We tell you the turnaround for each test when we receive the sample.\n\n## How much does it cost?\n\nEach test has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also our [blood tests](/services/examenes-sangre).",
    "icon": "TestTube",
    "image": "/images/services/examen-heces.webp",
    "category": "laboratorio",
    "keywords": [
      "examen de heces pasadena",
      "analisis de heces fecales pasadena",
      "examen de parasitos pasadena",
      "laboratorio heces pasadena"
    ],
    "keywordsEn": [
      "stool test pasadena",
      "stool analysis pasadena",
      "parasite test pasadena",
      "stool lab pasadena"
    ],
    "features": [
      "Resultados explicados en español",
      "Evaluación de síntomas digestivos",
      "Detección de parásitos e infecciones",
      "Análisis de heces fecales"
    ],
    "featuresEn": [
      "Results explained in Spanish",
      "Digestive symptom evaluation",
      "Detection of parasites and infections",
      "Stool analysis"
    ],
    "highlighted": false,
    "order": 13
  },
  {
    "id": "prueba-strep",
    "slug": "prueba-strep",
    "dateModified": "2026-10-15",
    "title": "Prueba de Estreptococo (Strep Test)",
    "titleEn": "Strep Test",
    "shortTitle": "Prueba de Strep",
    "description": "Prueba rápida de estreptococo en Pasadena, TX con resultado rápido y antibiótico si es positiva. Niños y adultos, sin cita, en español.",
    "descriptionEn": "Rapid strep test in Pasadena, TX with a fast result and antibiotics if positive. Children and adults, walk in, Spanish spoken.",
    "longDescription": "Un dolor de garganta con fiebre y sin tos puede ser faringitis por estreptococo, que necesita antibiótico para evitar complicaciones; la mayoría de los otros dolores de garganta son virales y se curan solos. En Clínica Hispana Corazón y Vida, en Pasadena, la prueba rápida lo aclara rápido, sin cita y en español.\n\n## ¿Qué incluye la consulta?\n\n- Evaluación de síntomas y exploración de garganta, oídos, ganglios y pulmones.\n- Prueba rápida de estreptococo con hisopado de garganta.\n- Cultivo de garganta cuando la prueba rápida es negativa en niños con síntomas claros.\n- Antibiótico si es positiva, e indicaciones para el alivio del dolor.\n- Prueba de flu o COVID si los síntomas lo sugieren.\n- Nota para la escuela o el trabajo con la fecha de regreso.\n\n## ¿Cómo distingo el estreptococo de una gripe?\n\nEl estreptococo suele dar dolor de garganta intenso de inicio brusco, fiebre, ganglios inflamados en el cuello, puntos blancos en las amígdalas y, a veces, dolor de cabeza o de estómago, sin tos ni mocos. La gripe común trae tos, congestión y ronquera. Solo la prueba confirma la causa.\n\n## ¿Cómo es la prueba?\n\n1. Se pasa un hisopo por el fondo de la garganta durante unos segundos; puede dar arcadas breves.\n2. La prueba rápida se procesa en la clínica y el resultado está listo en unos minutos.\n3. Si es positiva, la receta se envía a la farmacia que usted elija; si es negativa y hay dudas, se envía cultivo.\n\n## ¿Cuándo puedo volver a la escuela o al trabajo?\n\nCon estreptococo, después de 12 a 24 horas de antibiótico y sin fiebre. Tome el tratamiento completo, normalmente diez días, aunque se sienta bien a los dos: así se evitan la fiebre reumática y las recaídas. Cambie el cepillo de dientes a los dos o tres días de iniciar el antibiótico.\n\n## ¿Cuándo acudir a emergencias?\n\nDificultad para tragar saliva o respirar, hinchazón de un lado del cuello, fiebre muy alta que no cede o rigidez de cuello. No espere a la clínica en esos casos.\n\n## ¿Cómo alivio el dolor mientras hace efecto el tratamiento?\n\nLíquidos tibios o fríos según prefiera, paletas de hielo en los niños, gárgaras con agua tibia y sal en mayores de seis años, y paracetamol o ibuprofeno según la edad y el peso. Evite alimentos ácidos o muy calientes y descanse la voz un par de días.\n\n## ¿Cuánto cuesta?\n\nLa consulta y la prueba tienen precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también la atención de [gripe, tos y enfermedades respiratorias](/services/enfermedades-respiratorias).",
    "longDescriptionEn": "A sore throat with fever and no cough may be strep pharyngitis, which needs antibiotics to prevent complications; most other sore throats are viral and go away on their own. At Clínica Hispana Corazón y Vida in Pasadena, the rapid test clears it up quickly, without an appointment and in Spanish.\n\n## What does the visit include?\n\n- Symptom evaluation and examination of throat, ears, lymph nodes and lungs.\n- Rapid strep test with a throat swab.\n- Throat culture when the rapid test is negative in children with clear symptoms.\n- Antibiotics if positive, and guidance for pain relief.\n- Flu or COVID test if symptoms suggest it.\n- A note for school or work with the return date.\n\n## How do I tell strep from a cold?\n\nStrep usually causes intense sore throat with sudden onset, fever, swollen neck glands, white spots on the tonsils and sometimes headache or stomachache, without cough or runny nose. A common cold brings cough, congestion and hoarseness. Only the test confirms the cause.\n\n## What is the test like?\n\n1. A swab is passed over the back of the throat for a few seconds; it may cause brief gagging.\n2. The rapid test is processed at the clinic and the result is ready in a few minutes.\n3. If positive, the prescription is sent to the pharmacy you choose; if negative and there is doubt, a culture is sent.\n\n## When can I go back to school or work?\n\nWith strep, after 12 to 24 hours of antibiotics and once fever-free. Take the full course, usually ten days, even if you feel well after two: that prevents rheumatic fever and relapses. Replace your toothbrush two or three days after starting the antibiotic.\n\n## When should I go to the emergency room?\n\nDifficulty swallowing saliva or breathing, swelling on one side of the neck, very high fever that does not come down or a stiff neck. Do not wait for the clinic in those cases.\n\n## How do I relieve the pain while the treatment takes effect?\n\nWarm or cold fluids as you prefer, ice pops for children, warm salt-water gargles for those over six, and acetaminophen or ibuprofen according to age and weight. Avoid acidic or very hot foods and rest your voice for a couple of days.\n\n## How much does it cost?\n\nThe visit and the test have a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also care for [colds, cough and respiratory illness](/services/enfermedades-respiratorias).",
    "icon": "TestTube",
    "image": "/images/services/prueba-strep.webp",
    "category": "laboratorio",
    "keywords": [
      "prueba de estreptococo pasadena",
      "strep test pasadena",
      "prueba de garganta pasadena",
      "dolor de garganta doctor pasadena"
    ],
    "keywordsEn": [
      "strep test pasadena",
      "rapid strep test pasadena",
      "sore throat test pasadena",
      "strep throat doctor pasadena"
    ],
    "features": [
      "Atención sin cita en español",
      "Tratamiento si es positivo",
      "Prueba rápida en la clínica",
      "Prueba rápida de estreptococo"
    ],
    "featuresEn": [
      "Walk-in care in Spanish",
      "Treatment if positive",
      "Rapid test at the clinic",
      "Rapid strep test"
    ],
    "highlighted": false,
    "order": 14
  },
  {
    "id": "prueba-tuberculosis",
    "slug": "prueba-tuberculosis",
    "dateModified": "2026-09-15",
    "title": "Examen de Tuberculosis (TB)",
    "titleEn": "Tuberculosis (TB) Test",
    "shortTitle": "Tuberculosis",
    "description": "Prueba de tuberculosis en Pasadena, TX: cutánea PPD con lectura a las 48-72 horas para trabajo y escuela, o de sangre IGRA en una sola visita.",
    "descriptionEn": "Tuberculosis test in Pasadena, TX: PPD skin test read at 48-72 hours for work and school, or IGRA blood test in one visit, with documentation. Walk in.",
    "longDescription": "Trabajos en salud, guarderías, escuelas y otros trámites piden una prueba de tuberculosis vigente. En Clínica Hispana Corazón y Vida, en Pasadena, aplicamos la prueba cutánea PPD y la prueba de sangre IGRA, leemos e interpretamos el resultado y le entregamos la documentación, en español y sin cita.\n\n## ¿Qué prueba necesito?\n\n- **Prueba cutánea (PPD o Mantoux):** se inyecta una pequeña cantidad bajo la piel del antebrazo y hay que volver a las 48 a 72 horas para la lectura. Es la habitual para empleo y escuela.\n- **Prueba de sangre (IGRA):** una sola visita, sin lectura posterior; es la indicada si se vacunó con BCG, porque la vacuna puede dar falsos positivos en la prueba cutánea.\n\nSi no está seguro, traiga el formulario de su empleador o escuela y le decimos cuál acepta.\n\n## ¿Cómo es la prueba cutánea?\n\n1. Revisión breve: pruebas previas, vacuna BCG, síntomas y embarazo.\n2. Aplicación en el antebrazo; siente un pinchazo leve.\n3. No se cubra con curita ni se rasque; puede bañarse con normalidad.\n4. Vuelva entre 48 y 72 horas después para la lectura; si pasan más de 72 horas, hay que repetirla.\n5. Se mide la induración en milímetros y se entrega el resultado por escrito.\n\n## ¿Qué significa un resultado positivo?\n\nIndica que ha tenido contacto con la bacteria, no necesariamente que tenga la enfermedad activa. El siguiente paso es una radiografía de tórax y una evaluación de síntomas; la mayoría de los positivos corresponden a infección latente, que se trata con medicamento para que no se active. Le orientamos y coordinamos la referencia si hace falta.\n\n## ¿Cuándo repetir la prueba?\n\nMuchos empleadores la piden cada año o al ingresar. Si ya tuvo una prueba positiva documentada, no debe repetirse la cutánea: en ese caso se presenta la radiografía y la evaluación médica.\n\n## ¿Qué síntomas debo vigilar?\n\nTos que dura más de tres semanas, fiebre baja por las tardes, sudores nocturnos, pérdida de peso o de apetito y cansancio. Con esos síntomas no basta la prueba: se indica una radiografía y una evaluación el mismo día, y conviene usar mascarilla al venir.\n\n## ¿Cuánto cuesta?\n\nCada prueba tiene precio directo, sin seguro, en efectivo o con tarjeta; la lectura de la PPD está incluida. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Planee la aplicación para que la lectura caiga en un día en que pueda volver.",
    "longDescriptionEn": "Health care jobs, daycares, schools and other processes require a current tuberculosis test. At Clínica Hispana Corazón y Vida in Pasadena we give the PPD skin test and the IGRA blood test, read and interpret the result and hand you the documentation, in Spanish and without an appointment.\n\n## Which test do I need?\n\n- **Skin test (PPD or Mantoux):** a small amount is injected under the skin of the forearm and you must return in 48 to 72 hours for the reading. It is the usual one for employment and school.\n- **Blood test (IGRA):** a single visit, no later reading; it is the right choice if you had the BCG vaccine, because the vaccine can cause false positives on the skin test.\n\nIf you are not sure, bring your employer's or school's form and we tell you which one they accept.\n\n## What is the skin test like?\n\n1. A brief review: previous tests, BCG vaccine, symptoms and pregnancy.\n2. Injection in the forearm; you feel a slight pinch.\n3. Do not cover it with a bandage or scratch it; you can bathe normally.\n4. Return 48 to 72 hours later for the reading; if more than 72 hours pass, it must be repeated.\n5. The induration is measured in millimeters and the result is given in writing.\n\n## What does a positive result mean?\n\nIt indicates contact with the bacteria, not necessarily active disease. The next step is a chest X-ray and a symptom evaluation; most positives correspond to latent infection, which is treated with medication so it does not activate. We guide you and coordinate the referral if needed.\n\n## When should the test be repeated?\n\nMany employers require it yearly or at hiring. If you already had a documented positive test, the skin test should not be repeated: in that case you submit the X-ray and the medical evaluation.\n\n## Which symptoms should I watch for?\n\nA cough lasting more than three weeks, low-grade fever in the afternoons, night sweats, weight or appetite loss and fatigue. With those symptoms the test alone is not enough: an X-ray and an evaluation are ordered the same day, and it is best to wear a mask when you come.\n\n## How much does it cost?\n\nEach test has a direct price, no insurance, in cash or by card; the PPD reading is included. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. Plan the application so the reading falls on a day you can return.",
    "icon": "ShieldCheck",
    "image": "/images/services/prueba-tuberculosis.webp",
    "category": "laboratorio",
    "keywords": [
      "examen de tuberculosis pasadena",
      "prueba ppd pasadena",
      "prueba de tb pasadena",
      "tb test español pasadena"
    ],
    "keywordsEn": [
      "tuberculosis test pasadena",
      "ppd test pasadena",
      "tb test pasadena",
      "tb skin test pasadena"
    ],
    "features": [
      "Atención en español",
      "Útil para trabajo y escuela",
      "Lectura del resultado",
      "Prueba cutánea de tuberculosis (PPD)"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Useful for work and school",
      "Result reading",
      "Tuberculosis skin test (PPD)"
    ],
    "highlighted": false,
    "order": 15
  },
  {
    "id": "enfermedades-transmision-sexual",
    "slug": "enfermedades-transmision-sexual",
    "dateModified": "2026-09-15",
    "title": "Pruebas de Enfermedades de Transmisión Sexual (STD)",
    "titleEn": "Sexually Transmitted Disease (STD) Testing",
    "shortTitle": "STD",
    "description": "Pruebas de infecciones de transmisión sexual en Pasadena, TX: VIH, sífilis, gonorrea, clamidia, hepatitis y herpes, confidenciales y con tratamiento.",
    "descriptionEn": "Sexually transmitted infection testing in Pasadena, TX: HIV, syphilis, gonorrhea, chlamydia, hepatitis and herpes, confidential, with treatment. Walk in.",
    "longDescription": "La mayoría de las infecciones de transmisión sexual no dan síntomas al principio y se contagian sin saberlo. Una prueba a tiempo protege su salud y la de su pareja. En Clínica Hispana Corazón y Vida, en Pasadena, las pruebas son confidenciales, sin cita y en español, y el tratamiento empieza en la misma clínica.\n\n## ¿Qué pruebas hacemos?\n\n- VIH (prueba de sangre).\n- Sífilis (prueba de sangre).\n- Gonorrea y clamidia (muestra de orina o hisopado).\n- Tricomonas y vaginosis (cultivo o hisopado).\n- Hepatitis B y C (prueba de sangre).\n- Herpes cuando hay lesiones activas.\n- Panel completo para chequeo de rutina o nueva pareja.\n\n## ¿Cuándo debo hacerme la prueba?\n\n- Después de una relación sin protección o con una pareja nueva.\n- Si tiene flujo, ardor al orinar, llagas, verrugas o dolor pélvico.\n- Si su pareja tiene una infección diagnosticada.\n- Una vez al año si tiene parejas distintas, y en cada embarazo.\n- Antes de dejar de usar preservativo con una pareja estable.\n\nTenga en cuenta el periodo de ventana: el VIH puede tardar de dos a seis semanas en detectarse según la prueba, y la sífilis unas tres a seis semanas. Si la exposición fue reciente, se repite la prueba más adelante.\n\n## ¿Cómo es la visita?\n\n1. Conversación privada sobre síntomas, exposición y parejas; sin juicios.\n2. Toma de sangre, orina o hisopado según las pruebas indicadas.\n3. Exploración física si hay lesiones.\n4. Tratamiento inmediato cuando los síntomas son claros, y resultados de laboratorio en el plazo que le indicamos al tomar la muestra.\n\n## ¿Qué pasa si sale positivo?\n\nGonorrea, clamidia, sífilis y tricomonas se curan con antibióticos; su pareja debe tratarse al mismo tiempo para que no se reinfecten. El herpes y el VIH se controlan con medicamentos; en el caso del VIH lo referimos a un programa de atención especializada en el área de Houston. Le explicamos cómo hablarlo con su pareja y cuándo repetir la prueba.\n\n## ¿Es confidencial?\n\nSí. Sus resultados se manejan bajo las normas de privacidad HIPAA y no se comparten con nadie sin su autorización. Puede pagar en efectivo y venir sin acompañante.\n\n## ¿Cuánto cuesta?\n\nCada prueba y el panel completo tienen precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM.",
    "longDescriptionEn": "Most sexually transmitted infections cause no symptoms at first and spread without anyone knowing. A timely test protects your health and your partner's. At Clínica Hispana Corazón y Vida in Pasadena, tests are confidential, walk-in and in Spanish, and treatment starts at the same clinic.\n\n## Which tests do we run?\n\n- HIV (blood test).\n- Syphilis (blood test).\n- Gonorrhea and chlamydia (urine sample or swab).\n- Trichomonas and vaginosis (culture or swab).\n- Hepatitis B and C (blood test).\n- Herpes when there are active lesions.\n- Full panel for a routine check or a new partner.\n\n## When should I get tested?\n\n- After unprotected sex or with a new partner.\n- If you have discharge, burning when urinating, sores, warts or pelvic pain.\n- If your partner has a diagnosed infection.\n- Once a year if you have different partners, and in every pregnancy.\n- Before stopping condom use with a steady partner.\n\nKeep the window period in mind: HIV can take two to six weeks to be detectable depending on the test, and syphilis about three to six weeks. If the exposure was recent, the test is repeated later.\n\n## What is the visit like?\n\n1. A private conversation about symptoms, exposure and partners; no judgment.\n2. Blood, urine or swab samples according to the tests indicated.\n3. A physical exam if there are lesions.\n4. Immediate treatment when symptoms are clear, and lab results within the turnaround we tell you when the sample is taken.\n\n## What if it is positive?\n\nGonorrhea, chlamydia, syphilis and trichomonas are cured with antibiotics; your partner must be treated at the same time so you do not reinfect each other. Herpes and HIV are controlled with medication; for HIV we refer you to a specialized care program in the Houston area. We explain how to talk about it with your partner and when to repeat the test.\n\n## Is it confidential?\n\nYes. Your results are handled under HIPAA privacy rules and are not shared with anyone without your authorization. You can pay in cash and come without a companion.\n\n## How do I prevent reinfection?\n\nUse condoms with every new partner until both of you have been tested, complete the full treatment before having sex again, and have your partner treated at the same time. The vaccines for hepatitis B and HPV also prevent two of the most common infections; ask about them at the visit.\n\n## How much does it cost?\n\nEach test and the full panel have a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM.",
    "icon": "ShieldCheck",
    "image": "/images/services/enfermedades-transmision-sexual.webp",
    "category": "laboratorio",
    "keywords": [
      "prueba std pasadena",
      "examen de transmision sexual pasadena",
      "prueba ets confidencial pasadena",
      "clinica std español pasadena"
    ],
    "keywordsEn": [
      "std testing pasadena",
      "std test near me pasadena",
      "confidential std clinic pasadena",
      "sti testing pasadena"
    ],
    "features": [
      "Atención en español",
      "Tratamiento disponible",
      "Evaluación de síntomas y riesgo",
      "Pruebas confidenciales y sin juicios"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Treatment available",
      "Symptom and risk assessment",
      "Confidential, judgment-free testing"
    ],
    "highlighted": false,
    "order": 16
  },
  {
    "id": "examen-alcohol-drogas",
    "slug": "examen-alcohol-drogas",
    "dateModified": "2026-09-15",
    "title": "Exámenes de Alcohol y Drogas",
    "titleEn": "Alcohol & Drug Testing",
    "shortTitle": "Alcohol y Drogas",
    "description": "Prueba de alcohol y drogas para empleo en Pasadena, TX: muestra de orina o aliento, cadena de custodia y documentación del resultado. Sin cita.",
    "descriptionEn": "Alcohol and drug testing for employment in Pasadena, TX: urine or breath sample, chain of custody and result documentation for the employer. Walk in.",
    "longDescription": "Antes de contratar, después de un accidente o de forma aleatoria, muchos empleadores de Pasadena piden una prueba de drogas o de alcohol. En Clínica Hispana Corazón y Vida la hacemos sin cita, con el proceso de recolección que exige el empleador y la documentación lista para entregar, todo en español.\n\n## ¿Qué pruebas hacemos?\n\n- Prueba de drogas en orina con paneles de 5, 10 o más sustancias, según lo que pida el empleador.\n- Prueba de alcohol.\n- Recolección con cadena de custodia cuando el formulario del empleador lo requiere.\n- Documentación del resultado para el empleador, la escuela o el trámite.\n\nSi su empleador exige un laboratorio o un formato específico, traiga las instrucciones para seguirlas tal cual.\n\n## ¿Qué debo traer?\n\n- Identificación oficial con foto.\n- El formulario o la orden del empleador, si lo tiene.\n- Lista de medicamentos con receta que toma: algunos dan positivo en el panel y el médico revisor lo tiene en cuenta.\n\nNo conviene beber grandes cantidades de agua antes de la prueba; una orina muy diluida obliga a repetirla.\n\n## ¿Cómo es la visita?\n\n1. Registro con identificación y verificación del formulario.\n2. Recolección de la muestra de orina en un baño preparado, o prueba de aliento para alcohol.\n3. Sellado y etiquetado de la muestra frente a usted cuando hay cadena de custodia.\n4. Entrega de la documentación; si la prueba se procesa en laboratorio externo, le decimos el plazo y a quién se envía el resultado.\n\nLa visita suele tomar entre 15 y 30 minutos.\n\n## ¿Qué pasa si sale positivo?\n\nCon paneles de laboratorio, un resultado positivo se confirma con una segunda prueba más específica antes de informarse. Si toma un medicamento recetado que explica el resultado, tráigalo documentado. En pruebas para el DOT, el proceso lo define el programa del empleador y su médico revisor.\n\n## ¿Es lo mismo que el examen DOT?\n\nNo. El [examen físico DOT](/services/examen-dot) evalúa su salud para manejar; la prueba de drogas es aparte y la ordena la empresa. Muchos conductores hacen los dos en la misma visita.\n\n## ¿Qué sustancias detecta el panel?\n\nEl panel básico de cinco sustancias detecta marihuana, cocaína, anfetaminas, opiáceos y fenciclidina. Los paneles ampliados añaden benzodiacepinas, barbitúricos, metadona, oxicodona y otras. El tiempo en que cada sustancia sigue siendo detectable en orina varía de uno o dos días a varias semanas.\n\n## ¿Cuánto cuesta?\n\nCada prueba tiene precio directo, sin seguro, en efectivo o con tarjeta; el panel y la cadena de custodia cambian el precio. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM.",
    "longDescriptionEn": "Before hiring, after an accident or at random, many employers in Pasadena require a drug or alcohol test. At Clínica Hispana Corazón y Vida we do it without an appointment, with the collection process the employer requires and the documentation ready to hand in, all in Spanish.\n\n## Which tests do we do?\n\n- Urine drug test with 5-, 10- or more-substance panels, according to what the employer requests.\n- Alcohol test.\n- Collection with chain of custody when the employer's form requires it.\n- Result documentation for the employer, school or paperwork.\n\nIf your employer requires a specific laboratory or format, bring the instructions so we follow them exactly.\n\n## What should I bring?\n\n- Official photo ID.\n- The employer's form or order, if you have it.\n- A list of prescription medications you take: some show up on the panel and the reviewing physician takes that into account.\n\nAvoid drinking large amounts of water before the test; very diluted urine means the test has to be repeated.\n\n## What is the visit like?\n\n1. Check-in with ID and verification of the form.\n2. Urine sample collection in a prepared restroom, or a breath test for alcohol.\n3. Sealing and labeling of the sample in front of you when there is chain of custody.\n4. Delivery of the documentation; if the test is processed at an outside laboratory, we tell you the turnaround and who receives the result.\n\nThe visit usually takes 15 to 30 minutes.\n\n## What if it is positive?\n\nWith laboratory panels, a positive result is confirmed with a second, more specific test before it is reported. If you take a prescribed medication that explains the result, bring it documented. For DOT tests, the process is defined by the employer's program and its medical review officer.\n\n## Is it the same as the DOT physical?\n\nNo. The [DOT physical](/services/examen-dot) evaluates your health to drive; the drug test is separate and ordered by the company. Many drivers do both in the same visit.\n\n## Which substances does the panel detect?\n\nThe basic five-substance panel detects marijuana, cocaine, amphetamines, opiates and phencyclidine. Expanded panels add benzodiazepines, barbiturates, methadone, oxycodone and others. How long each substance remains detectable in urine ranges from one or two days to several weeks.\n\n## How much does it cost?\n\nEach test has a direct price, no insurance, in cash or by card; the panel and chain of custody change the price. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM.",
    "icon": "Flask",
    "image": "/images/services/examen-alcohol-drogas.webp",
    "category": "examenes",
    "keywords": [
      "examen de drogas pasadena",
      "prueba de alcohol y drogas pasadena",
      "drug test pasadena español",
      "examen de drogas para trabajo pasadena"
    ],
    "keywordsEn": [
      "drug test pasadena",
      "alcohol and drug test pasadena",
      "employment drug test pasadena",
      "drug screening pasadena"
    ],
    "features": [
      "Documentación del resultado",
      "Proceso rápido",
      "Prueba de alcohol",
      "Prueba de drogas para empleo"
    ],
    "featuresEn": [
      "Result documentation",
      "Fast process",
      "Alcohol test",
      "Drug test for employment"
    ],
    "highlighted": false,
    "order": 17
  },
  {
    "id": "electrocardiograma",
    "slug": "electrocardiograma",
    "dateModified": "2026-09-15",
    "title": "Electrocardiograma (EKG)",
    "titleEn": "Electrocardiogram (EKG)",
    "shortTitle": "Electrocardiograma",
    "description": "Electrocardiograma (EKG) en Pasadena, TX, rápido y sin dolor, interpretado por el equipo médico: ritmo, frecuencia y señales de riesgo. Chequeos y trámites.",
    "descriptionEn": "Electrocardiogram (EKG) in Pasadena, TX, quick and painless, interpreted by the provider: rhythm, rate and warning signs. For checkups and exams.",
    "longDescription": "El electrocardiograma registra la actividad eléctrica del corazón en unos minutos, sin dolor y sin preparación. En Clínica Hispana Corazón y Vida, en Pasadena, lo hacemos en la misma visita, el equipo médico lo interpreta y le explica el resultado en español, sin cita.\n\n## ¿Para qué sirve el electrocardiograma?\n\n- Detectar arritmias: latidos irregulares, muy rápidos o muy lentos.\n- Buscar señales de un infarto previo o de falta de riego al corazón.\n- Ver crecimiento del corazón por presión alta de años.\n- Completar exámenes de trabajo, deporte o previos a una cirugía.\n- Evaluar palpitaciones, mareos, desmayos o dolor en el pecho que ya pasó.\n- Controlar el efecto de algunos medicamentos.\n\n## ¿Cómo es el estudio?\n\n1. Se recuesta y se colocan diez electrodos adhesivos en pecho, brazos y piernas.\n2. El aparato registra durante unos segundos; debe permanecer quieto y respirar normal.\n3. Se retiran los electrodos. Todo toma menos de diez minutos.\n4. El equipo médico interpreta el trazo, lo compara con estudios previos si los trae y le explica el resultado.\n\nNo necesita ayuno. Evite cremas en el pecho ese día y traiga la lista de medicamentos.\n\n## ¿Qué no detecta un EKG?\n\nRegistra el corazón solo durante los segundos del estudio, así que una arritmia que va y viene puede no aparecer, y un EKG normal no descarta un problema de las arterias en reposo. Cuando hay dudas, el equipo médico indica un monitor de 24 horas, una prueba de esfuerzo o un ecocardiograma, con referencia al especialista cuando el resultado lo requiere.\n\n## ¿Cuándo es una emergencia?\n\nDolor opresivo en el pecho que dura más de unos minutos, que se extiende al brazo o la mandíbula, con sudor frío, falta de aire o desmayo: llame al 911. No venga manejando a la clínica en esa situación.\n\n## ¿Qué significa un resultado alterado?\n\nUn trazo con cambios no siempre indica enfermedad: la posición de los electrodos, el nerviosismo o algunos medicamentos lo modifican. El equipo médico lo interpreta junto con sus síntomas, su presión y sus análisis, y decide si repetirlo o iniciar tratamiento, con referencia al especialista cuando el resultado lo requiere.\n\n## ¿Cuánto cuesta?\n\nEl electrocardiograma tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Suele combinarse con el [chequeo de salud del hombre](/services/salud-hombre) y el control de [presión y colesterol](/services/condiciones-cronicas).",
    "longDescriptionEn": "The electrocardiogram records the heart's electrical activity in a few minutes, painlessly and with no preparation. At Clínica Hispana Corazón y Vida in Pasadena we do it in the same visit, the provider interprets it and explains the result in Spanish, without an appointment.\n\n## What is the electrocardiogram for?\n\n- Detecting arrhythmias: irregular, very fast or very slow beats.\n- Looking for signs of a previous heart attack or poor blood flow to the heart.\n- Seeing heart enlargement from years of high blood pressure.\n- Completing work, sports or pre-surgery exams.\n- Evaluating palpitations, dizziness, fainting or chest pain that has already passed.\n- Monitoring the effect of some medications.\n\n## What is the study like?\n\n1. You lie down and ten adhesive electrodes are placed on the chest, arms and legs.\n2. The machine records for a few seconds; you must stay still and breathe normally.\n3. The electrodes are removed. The whole thing takes under ten minutes.\n4. The provider interprets the tracing, compares it with previous studies if you bring them and explains the result.\n\nNo fasting is needed. Avoid lotions on the chest that day and bring your medication list.\n\n## What does an EKG not detect?\n\nIt records the heart only during the seconds of the study, so an arrhythmia that comes and goes may not show, and a normal EKG does not rule out an artery problem at rest. When in doubt, the provider orders a 24-hour monitor, a stress test or an echocardiogram, with a specialist referral when results call for it.\n\n## When is it an emergency?\n\nPressing chest pain lasting more than a few minutes, spreading to the arm or jaw, with cold sweat, shortness of breath or fainting: call 911. Do not drive yourself to the clinic in that situation.\n\n## What does an abnormal result mean?\n\nA tracing with changes does not always indicate disease: electrode position, nervousness or some medications alter it. The provider interprets it together with your symptoms, blood pressure and lab work, and decides whether to repeat it or start treatment, with a specialist referral when results call for it.\n\n## How much does it cost?\n\nThe electrocardiogram has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. It is often combined with the [men's health checkup](/services/salud-hombre) and [blood pressure and cholesterol](/services/condiciones-cronicas) follow-up.",
    "icon": "Heartbeat",
    "image": "/images/services/electrocardiograma.webp",
    "category": "laboratorio",
    "keywords": [
      "electrocardiograma pasadena",
      "ekg pasadena español",
      "examen del corazon pasadena",
      "ecg pasadena"
    ],
    "keywordsEn": [
      "electrocardiogram pasadena",
      "ekg pasadena",
      "heart test pasadena",
      "ecg pasadena spanish"
    ],
    "features": [
      "Resultados en español",
      "Útil para exámenes médicos",
      "Evaluación del ritmo cardiaco",
      "Estudio rápido y sin dolor"
    ],
    "featuresEn": [
      "Results in Spanish",
      "Useful for medical exams",
      "Heart-rhythm evaluation",
      "Fast and painless test"
    ],
    "highlighted": false,
    "order": 18
  },
  {
    "id": "ultrasonido",
    "slug": "ultrasonido",
    "dateModified": "2026-09-15",
    "title": "Ultrasonido y Ecografía",
    "titleEn": "Ultrasound & Sonography",
    "shortTitle": "Ultrasonido",
    "description": "Ultrasonido en Pasadena, TX: abdominal, pélvico, de embarazo, tiroides y tejidos blandos, sin dolor ni radiación, con resultado explicado en español.",
    "descriptionEn": "Ultrasound in Pasadena, TX: abdominal, pelvic, pregnancy, thyroid and soft tissue, painless and radiation-free, with the result explained in Spanish.",
    "longDescription": "El ultrasonido muestra en tiempo real órganos, vasos y tejidos usando ondas de sonido, sin radiación ni dolor. En Clínica Hispana Corazón y Vida, en Pasadena, lo realizamos en la misma visita en que el equipo médico lo indica, y le explicamos lo que se ve en español, sin cita.\n\n## ¿Qué ultrasonidos hacemos?\n\n- **Abdominal:** hígado, vesícula y cálculos, páncreas, bazo, riñones y aorta.\n- **Pélvico:** útero, ovarios y vejiga, por vía abdominal o transvaginal según el caso.\n- **De embarazo:** confirmación, edad gestacional, latido y seguimiento del crecimiento.\n- **Tiroides y cuello:** nódulos y tamaño de la glándula.\n- **Tejidos blandos:** bultos en piel, abscesos, hernias y ganglios.\n- **Renal y de vías urinarias:** cálculos, obstrucción, infecciones repetidas.\n\nSi su caso requiere un estudio especializado, como ecocardiograma o Doppler vascular, se lo indicamos y lo referimos.\n\n## ¿Cómo me preparo?\n\n- **Abdominal:** ayuno de seis a ocho horas para ver bien la vesícula; solo agua.\n- **Pélvico por vía abdominal y de embarazo temprano:** vejiga llena; beba unos cuatro vasos de agua una hora antes y no orine.\n- **Transvaginal:** vejiga vacía.\n- **Tiroides, tejidos blandos y renal:** sin preparación.\n\nTraiga los estudios previos y la orden si viene de otro médico.\n\n## ¿Cómo es el estudio?\n\n1. Se aplica gel sobre la zona y se desliza el transductor; puede sentir presión leve.\n2. El estudio dura entre 15 y 30 minutos según la región.\n3. El equipo médico revisa las imágenes con usted y le entrega el informe.\n4. Si algo requiere seguimiento, se define el siguiente paso.\n\n## ¿Cuándo conviene un ultrasonido?\n\nDolor abdominal o pélvico persistente, sangrado irregular, sospecha de cálculos en vesícula o riñón, confirmación de embarazo, bulto en el cuello o en la piel, o control de una condición ya conocida.\n\n## ¿Es seguro durante el embarazo?\n\nSí. El ultrasonido no usa radiación y es el estudio de elección durante el embarazo, tanto para confirmarlo como para seguir el crecimiento del bebé. Se realiza cuando aporta información médica; los ultrasonidos solo de recuerdo, sin indicación, no se recomiendan.\n\n## ¿Quién realiza e interpreta el estudio?\n\nEl ultrasonido lo realiza personal capacitado de la clínica y el equipo médico interpreta las imágenes, relacionándolas con sus síntomas y análisis. Le entregamos las imágenes y el informe para llevarlos, con referencia al especialista cuando el resultado lo requiere.\n\n## ¿Cuánto cuesta?\n\nCada tipo de ultrasonido tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974 el estudio que necesita.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM.",
    "longDescriptionEn": "Ultrasound shows organs, vessels and tissues in real time using sound waves, with no radiation or pain. At Clínica Hispana Corazón y Vida in Pasadena we perform it in the same visit the provider orders it, and explain what is seen in Spanish, without an appointment.\n\n## Which ultrasounds do we perform?\n\n- **Abdominal:** liver, gallbladder and stones, pancreas, spleen, kidneys and aorta.\n- **Pelvic:** uterus, ovaries and bladder, through the abdomen or transvaginal depending on the case.\n- **Pregnancy:** confirmation, gestational age, heartbeat and growth follow-up.\n- **Thyroid and neck:** nodules and gland size.\n- **Soft tissue:** skin lumps, abscesses, hernias and lymph nodes.\n- **Kidney and urinary tract:** stones, obstruction, repeated infections.\n\nIf your case requires a specialized study, such as an echocardiogram or vascular Doppler, we tell you and refer you.\n\n## How do I prepare?\n\n- **Abdominal:** fast six to eight hours to see the gallbladder well; water only.\n- **Pelvic through the abdomen and early pregnancy:** full bladder; drink about four glasses of water an hour before and do not urinate.\n- **Transvaginal:** empty bladder.\n- **Thyroid, soft tissue and kidney:** no preparation.\n\nBring previous studies and the order if you come from another provider.\n\n## What is the study like?\n\n1. Gel is applied to the area and the probe is moved over it; you may feel light pressure.\n2. The study takes 15 to 30 minutes depending on the region.\n3. The provider reviews the images with you and hands you the report.\n4. If something needs follow-up, the next step is defined.\n\n## When is an ultrasound advisable?\n\nPersistent abdominal or pelvic pain, irregular bleeding, suspected gallbladder or kidney stones, pregnancy confirmation, a lump in the neck or skin, or monitoring of a known condition.\n\n## Is it safe during pregnancy?\n\nYes. Ultrasound uses no radiation and is the study of choice during pregnancy, both to confirm it and to follow the baby's growth. It is performed when it provides medical information; keepsake-only ultrasounds without indication are not recommended.\n\n## Who performs and interprets the study?\n\nThe ultrasound is performed by trained clinic staff and the provider interprets the images, relating them to your symptoms and lab work. We hand you the images and the report to take along, with a specialist referral when results call for it.\n\n## How much does it cost?\n\nEach type of ultrasound has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974 for the study you need.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM.",
    "icon": "Monitor",
    "image": "/images/services/ultrasonido.webp",
    "category": "laboratorio",
    "keywords": [
      "ultrasonido pasadena",
      "ecografia pasadena español",
      "ultrasonido de embarazo pasadena",
      "sonograma pasadena"
    ],
    "keywordsEn": [
      "ultrasound pasadena",
      "sonogram pasadena",
      "pregnancy ultrasound pasadena",
      "abdominal ultrasound pasadena"
    ],
    "features": [
      "Atención en español",
      "Equipo moderno",
      "Ultrasonido de embarazo",
      "Ultrasonido abdominal y pélvico"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Modern equipment",
      "Pregnancy ultrasound",
      "Abdominal and pelvic ultrasound"
    ],
    "highlighted": false,
    "order": 19
  },
  {
    "id": "examen-dot",
    "slug": "examen-dot",
    "dateModified": "2026-09-15",
    "title": "Examen Físico DOT - Licencia CDL",
    "titleEn": "DOT Physical Exam - CDL License",
    "shortTitle": "Examen DOT",
    "description": "Examen físico DOT para licencia CDL en Pasadena, TX, con revisión completa y certificado médico impreso si aprueba. Sin cita, en español.",
    "descriptionEn": "DOT physical for the CDL in Pasadena, TX, with a complete exam and a printed medical certificate if you pass. Walk in, Spanish spoken.",
    "longDescription": "El examen físico DOT es la revisión médica que la FMCSA exige a los conductores de vehículos comerciales para obtener o renovar la licencia CDL. En Clínica Hispana Corazón y Vida lo hacemos en Pasadena, sin cita, en español, y si aprueba sale con el certificado médico impreso.\n\n## ¿Qué revisa el examen DOT?\n\n- Historial de salud: enfermedades, cirugías, medicamentos y hábitos.\n- Visión: al menos 20/40 en cada ojo, con o sin lentes, campo visual y distinción de colores.\n- Audición: susurro fuerte a cinco pies o audiometría.\n- Presión arterial y pulso.\n- Análisis de orina para proteína, sangre y azúcar (no es prueba de drogas).\n- Examen físico general: corazón, pulmones, abdomen, columna, extremidades y hernias.\n\n## ¿Cuánto dura el certificado?\n\nCon presión menor de 140/90 y sin condiciones que vigilar, el certificado habitual es de 24 meses. Con presión entre 140-159/90-99 se emite por 12 meses, y con diabetes tratada con insulina por hasta 12 meses, siempre que traiga el formulario MCSA-5870 llenado por su médico tratante. El examinador explica el plazo antes de firmar.\n\n## ¿Qué debo traer?\n\n- Identificación con foto y licencia de conducir.\n- Lentes o audífonos, si los usa.\n- Lista de medicamentos con dosis.\n- Reporte de uso del CPAP de los últimos 90 días, si tiene apnea del sueño.\n- Carta reciente de su cardiólogo, si tiene una condición del corazón.\n- Formulario MCSA-5870, si usa insulina.\n\n## ¿Cómo es la visita en Pasadena?\n\n1. Llena la parte del conductor del formulario en recepción.\n2. Se toman signos vitales, visión, audición y muestra de orina.\n3. El examinador revisa el historial y hace el examen físico.\n4. Si aprueba, recibe el certificado médico (MCSA-5876) impreso; guarde una copia y entregue otra al DPS de Texas.\n\nLa consulta suele tomar entre 30 y 45 minutos cuando trae los documentos completos.\n\n## ¿Qué pasa si mi presión sale alta ese día?\n\nEl examinador puede repetir la medición tras unos minutos de reposo. Si sigue alta, puede emitir un certificado más corto mientras la controla; la presión alta se trata aquí mismo y puede volver a revisarse sin cita.\n\n## ¿Cuánto cuesta y cómo se paga?\n\nEl examen DOT se paga directo, sin seguro, en efectivo o con tarjeta. Confirme el precio del día llamando al (832) 930-5551 o por WhatsApp al (346) 646-2974 antes de venir. No hay cargo adicional por atenderse sin cita.\n\n## ¿Dónde y cuándo?\n\nAtendemos por orden de llegada en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Recibimos conductores de Pasadena, South Houston, Deer Park, Galena Park, Genoa y Red Bluff. Lea también nuestra [guía completa del examen DOT](/blog/examen-dot-cdl-camioneros-houston).",
    "longDescriptionEn": "The DOT physical is the medical exam the FMCSA requires of commercial drivers to obtain or renew a CDL. At Clínica Hispana Corazón y Vida we do it in Pasadena, without an appointment, in Spanish, and if you pass you leave with the printed medical certificate.\n\n## What does the DOT physical check?\n\n- Health history: illnesses, surgeries, medications and habits.\n- Vision: at least 20/40 in each eye, with or without glasses, field of vision and color recognition.\n- Hearing: forced whisper at five feet or audiometry.\n- Blood pressure and pulse.\n- Urinalysis for protein, blood and sugar (not a drug test).\n- General physical exam: heart, lungs, abdomen, spine, limbs and hernias.\n\n## How long does the certificate last?\n\nWith blood pressure under 140/90 and no conditions to monitor, the usual certificate is 24 months. With pressure between 140-159/90-99 it is issued for 12 months, and with insulin-treated diabetes for up to 12 months, as long as you bring form MCSA-5870 completed by your treating clinician. The examiner explains the length before signing.\n\n## What should I bring?\n\n- Photo ID and driver's license.\n- Glasses or hearing aids, if you use them.\n- A list of medications with doses.\n- CPAP usage report for the last 90 days, if you have sleep apnea.\n- A recent letter from your cardiologist, if you have a heart condition.\n- Form MCSA-5870, if you use insulin.\n\n## What is the visit like in Pasadena?\n\n1. You complete the driver section of the form at the front desk.\n2. Vital signs, vision, hearing and a urine sample are taken.\n3. The examiner reviews your history and performs the physical exam.\n4. If you pass, you receive the printed Medical Examiner's Certificate (MCSA-5876); keep a copy and submit another to Texas DPS.\n\nThe visit usually takes 30 to 45 minutes when you bring complete documents.\n\n## What if my blood pressure is high that day?\n\nThe examiner can repeat the reading after a few minutes of rest. If it stays high, a shorter certificate can be issued while you get it under control; high blood pressure is treated right here and can be rechecked without an appointment.\n\n## How much does it cost and how do I pay?\n\nThe DOT physical is self-pay, no insurance, in cash or by card. Confirm the current price by phone at (832) 930-5551 or on WhatsApp at (346) 646-2974 before you come. There is no extra charge for walking in.\n\n## Where and when?\n\nWe see drivers in order of arrival at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. We serve drivers from Pasadena, South Houston, Deer Park, Galena Park, Genoa and Red Bluff. Read our [complete DOT physical guide](/blog/examen-dot-cdl-camioneros-houston) as well.",
    "icon": "Truck",
    "image": "/images/services/examen-dot.webp",
    "category": "examenes",
    "keywords": [
      "examen dot pasadena",
      "examen fisico dot pasadena español",
      "examen cdl pasadena",
      "dot physical pasadena español"
    ],
    "keywordsEn": [
      "dot physical pasadena",
      "dot exam pasadena",
      "cdl physical pasadena",
      "dot medical exam pasadena"
    ],
    "features": [
      "Atención en español",
      "Proceso rápido",
      "Para licencia CDL",
      "Certificado médico DOT impreso"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Fast process",
      "For CDL license",
      "Printed DOT medical certificate"
    ],
    "highlighted": true,
    "order": 20
  },
  {
    "id": "examenes-inmigracion",
    "slug": "examenes-inmigracion",
    "dateModified": "2026-10-13",
    "title": "Examen Médico de Inmigración I-693",
    "titleEn": "Immigration Medical Exam I-693",
    "shortTitle": "Inmigración",
    "description": "Examen médico de inmigración I-693 en Pasadena, TX. Llama antes de venir para confirmar la disponibilidad de este examen. Atención en español.",
    "descriptionEn": "I-693 immigration medical exam in Pasadena, TX. Please call before coming to confirm this exam is available. Spanish spoken.",
    "longDescription": "**Llama antes de venir para confirmar la disponibilidad de este examen.**\n\nEl examen médico de inmigración es el formulario I-693 que USCIS pide al solicitar la residencia permanente. En Clínica Hispana Corazón y Vida, en Pasadena, lo realiza un médico designado por USCIS, en español, y usted recibe el formulario completo en sobre sellado más una copia para su archivo.\n\n## ¿Qué incluye el examen I-693?\n\n- Revisión del historial médico y de la cartilla de vacunas.\n- Examen físico completo, con preguntas sobre salud mental y consumo de sustancias.\n- Prueba de sangre para tuberculosis (IGRA) a partir de los dos años; radiografía de tórax si sale positiva.\n- Prueba de sífilis entre los 18 y 44 años y de gonorrea entre los 18 y 24.\n- Aplicación de las vacunas que falten según la edad: MMR, Tdap o Td, polio, hepatitis A y B, varicela, influenza en temporada y otras según las instrucciones del CDC.\n- Llenado del formulario I-693 en su edición vigente y entrega en sobre sellado.\n\nLa vacuna contra el COVID-19 ya no es requisito desde enero de 2025.\n\n## ¿Quién puede firmar el I-693?\n\nSolo un médico con la designación de Civil Surgeon de USCIS. Antes de venir puede comprobar la clínica en el buscador oficial de USCIS. Un examen firmado por un médico sin designación no es válido.\n\n## ¿Qué debo traer?\n\n- Pasaporte o identificación con foto.\n- Cartilla de vacunas, en cualquier idioma.\n- Informes médicos de condiciones crónicas y lista de medicamentos.\n- Su nombre exacto como aparece en la solicitud de inmigración.\n\nSin registro escrito, una vacuna se considera no aplicada y se repone.\n\n## ¿Cómo es la visita?\n\n1. Recepción y revisión de documentos.\n2. Examen físico y toma de muestras de laboratorio.\n3. Aplicación de vacunas pendientes.\n4. Entrega del formulario sellado cuando los resultados están listos; si hace falta una segunda visita por la radiografía o una dosis adicional, se le indica la fecha.\n\nLa primera visita suele durar entre una y dos horas.\n\n## ¿Cómo se entrega a USCIS?\n\nDesde el 2 de diciembre de 2024 el I-693 debe presentarse junto con el formulario I-485. Si presenta en papel, el sobre va cerrado; si presenta en línea, USCIS indica abrirlo y subir el formulario. Desde junio de 2025 el formulario vale, en general, solo para la solicitud con la que se presenta. Coordine la fecha del examen con su abogado.\n\n## ¿Cuánto cuesta?\n\nEl examen se paga directo, sin seguro, en efectivo o con tarjeta; las vacunas y pruebas que necesite se cobran según su caso. Confirme el precio por WhatsApp al (346) 646-2974 antes de venir.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Más detalle en nuestra [guía del examen I-693](/blog/guia-examen-medico-inmigracion-i693-houston).",
    "longDescriptionEn": "**Please call before coming to confirm this exam is available.**\n\nThe immigration medical exam is Form I-693, which USCIS requires when applying for permanent residence. At Clínica Hispana Corazón y Vida in Pasadena it is performed by a USCIS-designated physician, in Spanish, and you receive the completed form in a sealed envelope plus a copy for your records.\n\n## What does the I-693 exam include?\n\n- Review of medical history and vaccination record.\n- Complete physical exam, with questions about mental health and substance use.\n- Blood test for tuberculosis (IGRA) from age two; chest X-ray if positive.\n- Syphilis test between ages 18 and 44 and gonorrhea test between 18 and 24.\n- Missing vaccines according to age: MMR, Tdap or Td, polio, hepatitis A and B, varicella, influenza in season and others per CDC instructions.\n- Completion of Form I-693 in its current edition and delivery in a sealed envelope.\n\nThe COVID-19 vaccine is no longer required since January 2025.\n\n## Who can sign the I-693?\n\nOnly a physician with the USCIS Civil Surgeon designation. Before coming, you can verify the clinic in the official USCIS locator. An exam signed by a physician without the designation is not valid.\n\n## What should I bring?\n\n- Passport or photo ID.\n- Vaccination record, in any language.\n- Medical reports for chronic conditions and a list of medications.\n- Your name exactly as it appears on your immigration application.\n\nWithout a written record, a vaccine counts as not given and is replaced.\n\n## What is the visit like?\n\n1. Front desk and document review.\n2. Physical exam and lab samples.\n3. Pending vaccines.\n4. Delivery of the sealed form when results are ready; if a second visit is needed for the X-ray or an additional dose, we give you the date.\n\nThe first visit usually takes one to two hours.\n\n## How is it submitted to USCIS?\n\nSince December 2, 2024 the I-693 must be filed together with Form I-485. If you file on paper, the envelope stays sealed; if you file online, USCIS instructs you to open it and upload the form. Since June 2025 the form is generally valid only for the application it is submitted with. Coordinate the exam date with your attorney.\n\n## How much does it cost?\n\nThe exam is self-pay, no insurance, in cash or by card; any vaccines and tests you need are charged according to your case. Confirm the price on WhatsApp at (346) 646-2974 before you come.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. More detail in our [I-693 exam guide](/blog/guia-examen-medico-inmigracion-i693-houston).",
    "icon": "Clipboard",
    "image": "/images/services/examenes-inmigracion.webp",
    "category": "examenes",
    "keywords": [
      "examen de inmigracion pasadena",
      "examen medico i-693 pasadena",
      "civil surgeon pasadena español",
      "medico autorizado uscis pasadena"
    ],
    "keywordsEn": [
      "immigration medical exam pasadena",
      "i-693 exam pasadena",
      "civil surgeon pasadena",
      "uscis authorized doctor pasadena"
    ],
    "features": [
      "Proceso explicado en español",
      "Vacunas requeridas disponibles",
      "Formulario I-693 sellado",
      "Médico autorizado (civil surgeon)"
    ],
    "featuresEn": [
      "Process explained in Spanish",
      "Required vaccines available",
      "Sealed Form I-693",
      "Authorized civil surgeon"
    ],
    "highlighted": false,
    "order": 21
  },
  {
    "id": "vacunas",
    "slug": "vacunas",
    "dateModified": "2026-09-15",
    "title": "Vacunas contra la Influenza y Toxoide Tetánico",
    "titleEn": "Flu and Tetanus (Tdap) Vaccines",
    "shortTitle": "Vacunas",
    "description": "Vacuna contra la influenza y refuerzo de tétanos (Td o Tdap) en Pasadena, TX, aplicados sin cita por personal médico, con registro para trabajo o escuela.",
    "descriptionEn": "Flu vaccine and tetanus booster (Td or Tdap) in Pasadena, TX, given without an appointment by medical staff, with a record for work or school.",
    "longDescription": "Dos vacunas evitan la mayoría de las visitas por gripe fuerte y por heridas contaminadas: la de influenza cada temporada y el refuerzo de tétanos cada diez años. En Clínica Hispana Corazón y Vida, en Pasadena, las aplicamos sin cita, en español, y le entregamos el registro que necesita para el trabajo, la escuela o un trámite.\n\n## ¿Qué vacunas aplicamos?\n\n- **Influenza (flu):** una dosis cada temporada, desde los seis meses de edad. La temporada en Texas va de octubre a marzo; lo ideal es vacunarse en septiembre u octubre.\n- **Tétanos y difteria (Td) o tétanos, difteria y tos ferina (Tdap):** refuerzo cada diez años, o antes tras una herida sucia si pasaron más de cinco años. La Tdap se recomienda una vez en la adultez y en cada embarazo.\n- Para otras vacunas de adultos, como hepatitis o MMR, pregunte por su disponibilidad.\n\n## ¿Quién debe vacunarse contra la influenza?\n\nTodas las personas desde los seis meses, y con más razón mayores de 65 años, embarazadas, personas con diabetes, asma, enfermedades del corazón o del riñón, y quienes cuidan a bebés o a adultos mayores. Es una vacuna inactivada: no causa gripe.\n\n## ¿Cuándo necesito el refuerzo de tétanos?\n\nSi no recuerda su última dosis, si pasaron diez años, o si tiene una herida con tierra, óxido o mordedura y su último refuerzo fue hace más de cinco años. En la clínica revisamos la herida y aplicamos la dosis en la misma visita.\n\n## ¿Cómo es la visita?\n\n1. Revisión breve: alergias, fiebre actual, embarazo y vacunas previas.\n2. Aplicación en el brazo por personal médico.\n3. Observación de unos minutos y entrega del registro escrito.\n4. Recordatorio de la siguiente dosis.\n\nTraiga su cartilla de vacunas si la tiene; si no, empezamos una nueva.\n\n## ¿Qué efectos son normales?\n\nDolor o enrojecimiento en el brazo, cansancio leve o febrícula durante uno o dos días. Una reacción alérgica intensa es muy rara; por eso permanece unos minutos en la clínica después de la aplicación.\n\n## ¿Puedo ponerme las dos vacunas el mismo día?\n\nSí. La vacuna contra la influenza y el refuerzo de tétanos se aplican en la misma visita, en brazos distintos, sin restar eficacia. Durante el embarazo ambas están indicadas: la de influenza en cualquier trimestre y la Tdap entre las semanas 27 y 36 para proteger al bebé.\n\n## ¿Cuánto cuesta?\n\nCada vacuna tiene precio directo, sin seguro, en efectivo o con tarjeta. Confirme por WhatsApp al (346) 646-2974. Vacunarse [sin seguro médico](/blog/atencion-medica-sin-seguro-houston) también es posible.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM.",
    "longDescriptionEn": "Two vaccines prevent most visits for severe flu and contaminated wounds: the flu shot every season and the tetanus booster every ten years. At Clínica Hispana Corazón y Vida in Pasadena we give them without an appointment, in Spanish, and hand you the record you need for work, school or paperwork.\n\n## Which vaccines do we give?\n\n- **Influenza (flu):** one dose every season, from six months of age. The season in Texas runs from October to March; the ideal time is September or October.\n- **Tetanus and diphtheria (Td) or tetanus, diphtheria and pertussis (Tdap):** a booster every ten years, or sooner after a dirty wound if more than five years have passed. Tdap is recommended once in adulthood and in every pregnancy.\n- For other adult vaccines, such as hepatitis or MMR, ask about availability.\n\n## Who should get the flu vaccine?\n\nEveryone from six months of age, and especially people over 65, pregnant women, people with diabetes, asthma, heart or kidney disease, and those who care for babies or older adults. It is an inactivated vaccine: it does not cause the flu.\n\n## When do I need the tetanus booster?\n\nIf you do not remember your last dose, if ten years have passed, or if you have a wound with dirt, rust or a bite and your last booster was more than five years ago. At the clinic we check the wound and give the dose in the same visit.\n\n## What is the visit like?\n\n1. A brief review: allergies, current fever, pregnancy and previous vaccines.\n2. Injection in the arm by medical staff.\n3. A few minutes of observation and delivery of the written record.\n4. A reminder for the next dose.\n\nBring your vaccination record if you have it; if not, we start a new one.\n\n## Which effects are normal?\n\nPain or redness in the arm, mild tiredness or a low-grade fever for one or two days. A severe allergic reaction is very rare; that is why you stay a few minutes at the clinic after the shot.\n\n## Can I get both vaccines the same day?\n\nYes. The flu vaccine and the tetanus booster are given in the same visit, in different arms, without reducing effectiveness. During pregnancy both are indicated: the flu shot in any trimester and Tdap between weeks 27 and 36 to protect the baby.\n\n## How much does it cost?\n\nEach vaccine has a direct price, no insurance, in cash or by card. Confirm on WhatsApp at (346) 646-2974. Getting vaccinated [without medical insurance](/blog/atencion-medica-sin-seguro-houston) is also possible.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM.",
    "icon": "Syringe",
    "image": "/images/services/vacunas.webp",
    "category": "tratamientos",
    "keywords": [
      "vacuna de la flu pasadena",
      "vacuna contra la influenza pasadena",
      "toxoide tetanico pasadena",
      "vacuna del tetano pasadena"
    ],
    "keywordsEn": [
      "flu shot pasadena",
      "flu vaccine pasadena",
      "tetanus shot pasadena",
      "tdap vaccine pasadena"
    ],
    "features": [
      "Atención en español",
      "Aplicación por personal médico",
      "Toxoide tetánico",
      "Vacuna contra la influenza (flu)"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Administered by medical staff",
      "Tetanus toxoid",
      "Influenza (flu) vaccine"
    ],
    "highlighted": false,
    "order": 22
  },
  {
    "id": "sueros-vitaminados",
    "slug": "sueros-vitaminados",
    "dateModified": "2026-09-15",
    "title": "Suero Vitaminado de B12 (Terapia IV)",
    "titleEn": "Vitamin B12 IV Therapy",
    "shortTitle": "Sueros Vitaminados",
    "description": "Suero vitaminado de B12 por vía intravenosa en Pasadena, TX, aplicado por personal médico tras una evaluación breve. Sin cita y en español.",
    "descriptionEn": "Vitamin B12 IV drip in Pasadena, TX, given by medical staff after a brief evaluation. Walk in, Spanish spoken.",
    "longDescription": "El suero vitaminado de Clínica Hispana Corazón y Vida lleva vitamina B12 directamente a la vena, sin pasar por el estómago. En Pasadena lo aplica personal médico después de una evaluación breve, para que la dosis sea la adecuada para usted.\n\n## ¿Para qué se usa el suero de vitamina B12?\n\nPara reponer la vitamina B12 cuando el análisis muestra deficiencia. No sustituye una alimentación adecuada ni el tratamiento de una enfermedad de fondo. Si el cansancio persiste, primero buscamos la causa con un [análisis de sangre](/services/examenes-sangre).\n\n## ¿Cómo es la visita?\n\n1. Evaluación breve: motivo, historial, medicamentos y alergias; toma de signos vitales.\n2. El equipo médico confirma que el suero es adecuado y fija la dosis según su caso.\n3. Colocación de la vía y aplicación en un sillón cómodo, con supervisión durante toda la infusión.\n4. Retiro de la vía y recomendaciones para las horas siguientes.\n\nLa aplicación suele durar entre 30 y 60 minutos según el volumen indicado.\n\n## ¿Quién no debe recibir un suero?\n\nPersonas con insuficiencia renal o cardíaca, embarazo sin valoración previa, alergia a algún componente o ciertas condiciones que el equipo médico revisa en la evaluación. Por eso no aplicamos sueros sin consulta previa.\n\n## ¿Qué debo hacer antes y después?\n\nComa algo ligero antes de venir y traiga la lista de sus medicamentos. Después, beba agua, evite alcohol ese día y avise si nota dolor o enrojecimiento en el sitio de la vía.\n\n## ¿Qué lleva el suero?\n\nEl suero que aplica la clínica es de vitamina B12. Antes de aplicarlo, el equipo médico le explica la dosis según su evaluación y su análisis.\n\n## ¿Cuánto cuesta?\n\nEl suero se paga directo, sin seguro, en efectivo o con tarjeta. Confirme el precio por WhatsApp al (346) 646-2974 antes de venir.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Lea también cuándo conviene la [vitamina B12 en inyección o suero](/blog/vitamina-b12-beneficios-inyecciones-pasadena).",
    "longDescriptionEn": "The IV vitamin drip at Clínica Hispana Corazón y Vida delivers vitamin B12 directly into the vein, bypassing the stomach. In Pasadena it is given by medical staff after a brief evaluation, so the dose is right for you.\n\n## What is the vitamin B12 drip used for?\n\nTo replace vitamin B12 when a test shows a deficiency. It does not replace a proper diet or the treatment of an underlying illness. If fatigue persists, we first look for the cause with a [blood test](/services/examenes-sangre).\n\n## What is the visit like?\n\n1. Brief evaluation: reason, history, medications and allergies; vital signs.\n2. The provider confirms the drip is right for you and sets the dose for your case.\n3. IV placement and infusion in a comfortable chair, supervised throughout.\n4. IV removal and recommendations for the following hours.\n\nThe infusion usually takes 30 to 60 minutes depending on the volume indicated.\n\n## Who should not receive a drip?\n\nPeople with kidney or heart failure, pregnancy without prior evaluation, allergy to any component, or certain conditions the provider reviews during the evaluation. That is why we do not give drips without a prior consultation.\n\n## What should I do before and after?\n\nEat something light before coming and bring your medication list. Afterwards, drink water, avoid alcohol that day and let us know if you notice pain or redness at the IV site.\n\n## What is in the drip?\n\nThe clinic's IV drip is vitamin B12. Before giving it, the provider explains the dose based on your evaluation and lab work.\n\n## Is it safe to get drips often?\n\nWhen a deficiency is confirmed, the provider sets how many sessions are needed and how far apart. Getting drips without a reason or too frequently offers no extra benefit and adds cost; the plan is reviewed with a follow-up test to decide when to stop.\n\n## How much does it cost?\n\nThe drip is self-pay, no insurance, in cash or by card. Confirm the price on WhatsApp at (346) 646-2974 before you come.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. Also read when [vitamin B12 by injection or drip](/blog/vitamina-b12-beneficios-inyecciones-pasadena) makes sense.",
    "icon": "Drop",
    "image": "/images/services/sueros-vitaminados.webp",
    "category": "tratamientos",
    "keywords": [
      "sueros vitaminados pasadena",
      "terapia iv pasadena",
      "suero de vitamina b12 pasadena",
      "suero vitaminado b12 pasadena"
    ],
    "keywordsEn": [
      "vitamin iv therapy pasadena",
      "iv drip pasadena",
      "vitamin b12 iv drip pasadena",
      "vitamin drip pasadena"
    ],
    "features": [
      "Atención en español",
      "Aplicación por personal médico",
      "Evaluación previa",
      "Suero intravenoso de vitamina B12"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Administered by medical staff",
      "Brief evaluation first",
      "Intravenous vitamin B12 drip"
    ],
    "highlighted": false,
    "order": 23
  },
  {
    "id": "suturas-heridas",
    "slug": "suturas-heridas",
    "dateModified": "2026-09-15",
    "title": "Suturas de Heridas",
    "titleEn": "Wound Suturing",
    "shortTitle": "Suturas",
    "description": "Suturas de cortes y heridas en Pasadena, TX: limpieza, anestesia local, puntos o grapas, refuerzo de tétanos si hace falta y retiro de puntos. Sin cita.",
    "descriptionEn": "Stitches for cuts and wounds in Pasadena, TX: cleaning, local anesthesia, sutures or staples, tetanus booster if needed and suture removal. Walk in.",
    "longDescription": "Un corte profundo en la cocina, en el trabajo o jugando cierra mejor y deja menos cicatriz si se sutura en las primeras horas. En Clínica Hispana Corazón y Vida, en Pasadena, limpiamos y cerramos heridas con anestesia local en la misma consulta, sin cita y en español, y le retiramos los puntos cuando toca.\n\n## ¿Qué heridas suturamos?\n\n- Cortes en manos, brazos, piernas, cara y cuero cabelludo.\n- Heridas por cuchillo, vidrio, lámina o herramientas.\n- Raspones profundos y desgarros de piel.\n- Heridas de más de medio centímetro de profundidad o cuyos bordes se separan.\n\nHeridas con hueso o tendón expuesto, sangrado que no para con presión, mordeduras profundas o cortes muy grandes se atienden en emergencias; si tiene dudas, llámenos y le orientamos.\n\n## ¿Cuánto tiempo tengo para suturar?\n\nLo ideal es dentro de las primeras seis a ocho horas; en la cara puede extenderse hasta 24 horas. Después de ese tiempo, la herida se limpia y se deja cicatrizar por sí sola para reducir el riesgo de infección. Mientras llega, lave con agua limpia, presione con una gasa y no aplique remedios caseros.\n\n## ¿Cómo es el procedimiento?\n\n1. Se revisa la herida y su historial: tétanos, diabetes, anticoagulantes, alergias.\n2. Anestesia local; siente un pinchazo y luego nada.\n3. Limpieza a fondo y retiro de cuerpos extraños.\n4. Cierre con puntos, grapas o adhesivo según el tipo de herida.\n5. Vendaje, refuerzo de tétanos si su última dosis fue hace más de cinco años, e indicaciones por escrito.\n\nLa visita suele tomar entre 30 y 45 minutos.\n\n## ¿Cómo cuido los puntos?\n\nMantenga la herida limpia y seca las primeras 24 a 48 horas, luego lave con agua y jabón suave y seque sin frotar. No sumerja la zona en piscina o tina. Consulte de inmediato si aparece enrojecimiento que se extiende, pus, dolor creciente o fiebre.\n\n## ¿Cuándo se retiran los puntos?\n\n- Cara: 5 a 7 días.\n- Cuero cabelludo, brazos y tronco: 7 a 10 días.\n- Piernas, manos y zonas de movimiento: 10 a 14 días.\n\nEl retiro se hace en la clínica sin cita y toma pocos minutos.\n\n## ¿Cuánto cuesta?\n\nLa sutura tiene precio directo según el tamaño y la zona de la herida, sin seguro, en efectivo o con tarjeta; el retiro de puntos está incluido. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también la [curación de heridas](/services/curacion-heridas).",
    "longDescriptionEn": "A deep cut in the kitchen, at work or while playing closes better and leaves less scarring when it is stitched within the first hours. At Clínica Hispana Corazón y Vida in Pasadena we clean and close wounds under local anesthesia during the same visit, without an appointment and in Spanish, and remove the stitches when the time comes.\n\n## Which wounds do we stitch?\n\n- Cuts on hands, arms, legs, face and scalp.\n- Wounds from knives, glass, sheet metal or tools.\n- Deep scrapes and skin tears.\n- Wounds deeper than half a centimeter or whose edges pull apart.\n\nWounds with exposed bone or tendon, bleeding that does not stop with pressure, deep bites or very large cuts are treated in the emergency room; if in doubt, call us and we will guide you.\n\n## How long do I have to get stitches?\n\nIdeally within the first six to eight hours; on the face it can extend up to 24 hours. After that, the wound is cleaned and left to heal on its own to reduce the risk of infection. In the meantime, wash with clean water, press with gauze and do not apply home remedies.\n\n## What is the procedure like?\n\n1. The wound and your history are reviewed: tetanus, diabetes, blood thinners, allergies.\n2. Local anesthesia; you feel a pinch and then nothing.\n3. Thorough cleaning and removal of foreign bodies.\n4. Closure with sutures, staples or adhesive depending on the wound.\n5. Dressing, tetanus booster if your last dose was more than five years ago, and written instructions.\n\nThe visit usually takes 30 to 45 minutes.\n\n## How do I care for the stitches?\n\nKeep the wound clean and dry for the first 24 to 48 hours, then wash with mild soap and water and pat dry. Do not soak the area in a pool or tub. Come in right away if redness spreads, there is pus, growing pain or fever.\n\n## When are the stitches removed?\n\n- Face: 5 to 7 days.\n- Scalp, arms and trunk: 7 to 10 days.\n- Legs, hands and areas that move: 10 to 14 days.\n\nRemoval is done at the clinic without an appointment and takes a few minutes.\n\n## How much does it cost?\n\nStitches have a direct price according to the size and location of the wound, no insurance, in cash or by card; suture removal is included. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also [wound care](/services/curacion-heridas).",
    "icon": "Scissors",
    "image": "/images/services/suturas-heridas.webp",
    "category": "tratamientos",
    "keywords": [
      "suturas pasadena",
      "puntos para herida pasadena",
      "cerrar herida pasadena",
      "doctor para cortadas pasadena"
    ],
    "keywordsEn": [
      "wound suturing pasadena",
      "stitches pasadena",
      "laceration repair pasadena",
      "cut treatment pasadena"
    ],
    "features": [
      "Indicaciones de cuidado posterior",
      "En la misma consulta, sin cita",
      "Limpieza y desinfección",
      "Cierre de heridas con suturas"
    ],
    "featuresEn": [
      "After-care instructions",
      "Done during the same visit, walk-in",
      "Cleaning and disinfection",
      "Wound closure with sutures"
    ],
    "highlighted": false,
    "order": 24
  },
  {
    "id": "curacion-heridas",
    "slug": "curacion-heridas",
    "dateModified": "2026-09-15",
    "title": "Cura y Curación de Heridas",
    "titleEn": "Wound Care",
    "shortTitle": "Curación de Heridas",
    "description": "Curación de heridas en Pasadena, TX: limpieza, apósitos, cambio de vendajes y vigilancia de infección en heridas, quemaduras leves y pie diabético.",
    "descriptionEn": "Wound care in Pasadena, TX: cleaning, dressings, bandage changes and infection monitoring for wounds, minor burns, ulcers and diabetic foot. Walk in.",
    "longDescription": "Una herida que se cura mal se infecta, tarda semanas más en cerrar y puede terminar en el hospital, sobre todo en personas con diabetes. En Clínica Hispana Corazón y Vida, en Pasadena, limpiamos, curamos y vendamos heridas, y damos seguimiento hasta que cierran, en español y sin cita.\n\n## ¿Qué heridas curamos?\n\n- Cortes, raspones y heridas después de una sutura o cirugía menor.\n- Quemaduras leves de primer y segundo grado de poca extensión.\n- Úlceras en piernas por mala circulación o varices.\n- Heridas del pie en personas con diabetes.\n- Heridas infectadas que necesitan limpieza y antibiótico.\n- Ampollas, laceraciones por trabajo y heridas que no cierran.\n\nQuemaduras extensas o en cara y manos, heridas con hueso expuesto o infecciones con fiebre alta se atienden en emergencias.\n\n## ¿Qué incluye cada curación?\n\n- Revisión de la herida: tamaño, profundidad, tejido y signos de infección.\n- Limpieza con solución estéril y retiro de tejido muerto cuando hace falta.\n- Apósito adecuado al tipo de herida: húmedo, absorbente o con plata según el caso.\n- Vendaje y protección.\n- Antibiótico cuando hay infección y refuerzo de tétanos si corresponde.\n- Fecha del siguiente cambio y plan de cuidado en casa por escrito.\n\n## ¿Cada cuánto debo venir?\n\nDepende de la herida: las limpias se revisan cada dos a tres días; las infectadas o con mucho exudado, a diario los primeros días. En el pie diabético el seguimiento es más estrecho porque las complicaciones aparecen rápido. Le indicamos las fechas y puede venir sin cita.\n\n## ¿Qué señales de infección debo vigilar?\n\nEnrojecimiento que se extiende, calor, hinchazón, pus o mal olor, dolor que aumenta en vez de disminuir, fiebre o líneas rojas que suben por la piel. Con cualquiera de ellas, venga el mismo día.\n\n## ¿Cómo cuido la herida en casa?\n\nLávese las manos antes de tocarla, mantenga el vendaje limpio y seco, no use alcohol ni agua oxigenada sobre el tejido en cicatrización, coma proteína suficiente y, si tiene diabetes, mantenga la glucosa controlada: es lo que más acelera el cierre.\n\n## ¿Qué materiales usamos?\n\nSolución salina estéril para limpiar, apósitos que mantienen la humedad adecuada para que el tejido nuevo crezca, apósitos absorbentes cuando hay mucho exudado y apósitos con plata en heridas infectadas. Los materiales están incluidos en la curación y le indicamos cuáles puede comprar para los cambios en casa.\n\n## ¿Cuánto cuesta?\n\nCada curación tiene precio directo, sin seguro, en efectivo o con tarjeta; los materiales están incluidos. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también las [suturas de heridas](/services/suturas-heridas) y el control de [diabetes](/services/condiciones-cronicas).",
    "longDescriptionEn": "A wound that heals poorly gets infected, takes weeks longer to close and can end in the hospital, especially in people with diabetes. At Clínica Hispana Corazón y Vida in Pasadena we clean, treat and dress wounds and follow them until they close, in Spanish and without an appointment.\n\n## Which wounds do we treat?\n\n- Cuts, scrapes and wounds after stitches or minor surgery.\n- Minor first- and second-degree burns of small extent.\n- Leg ulcers from poor circulation or varicose veins.\n- Foot wounds in people with diabetes.\n- Infected wounds that need cleaning and antibiotics.\n- Blisters, work lacerations and wounds that will not close.\n\nExtensive burns or burns on the face and hands, wounds with exposed bone or infections with high fever are treated in the emergency room.\n\n## What does each wound care visit include?\n\n- Wound review: size, depth, tissue and signs of infection.\n- Cleaning with sterile solution and removal of dead tissue when needed.\n- A dressing suited to the wound type: moist, absorbent or silver-based depending on the case.\n- Bandage and protection.\n- Antibiotics when there is infection and a tetanus booster when appropriate.\n- The date of the next change and a written home-care plan.\n\n## How often should I come?\n\nIt depends on the wound: clean ones are checked every two to three days; infected ones or those with heavy drainage, daily in the first days. For diabetic foot the follow-up is closer because complications appear fast. We give you the dates and you can walk in.\n\n## Which signs of infection should I watch for?\n\nSpreading redness, warmth, swelling, pus or a bad smell, pain that increases instead of decreasing, fever or red streaks moving up the skin. With any of them, come in the same day.\n\n## How do I care for the wound at home?\n\nWash your hands before touching it, keep the dressing clean and dry, do not use alcohol or hydrogen peroxide on healing tissue, eat enough protein and, if you have diabetes, keep your glucose controlled: that is what speeds up closure the most.\n\n## How much does it cost?\n\nEach wound care visit has a direct price, no insurance, in cash or by card; supplies are included. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also [stitches](/services/suturas-heridas) and [diabetes](/services/condiciones-cronicas) management.",
    "icon": "FirstAid",
    "image": "/images/services/curacion-heridas.webp",
    "category": "tratamientos",
    "keywords": [
      "curacion de heridas pasadena",
      "cura de heridas pasadena",
      "cambio de vendaje pasadena",
      "limpieza de herida pasadena"
    ],
    "keywordsEn": [
      "wound care pasadena",
      "wound dressing pasadena",
      "dressing change pasadena",
      "wound cleaning pasadena"
    ],
    "features": [
      "Atención en español",
      "Seguimiento de la cicatrización",
      "Cambio de vendajes",
      "Limpieza y desinfección"
    ],
    "featuresEn": [
      "Care in Spanish",
      "Healing follow-up",
      "Dressing changes",
      "Cleaning and disinfection"
    ],
    "highlighted": false,
    "order": 25
  },
  {
    "id": "cirugias-menores",
    "slug": "cirugias-menores",
    "dateModified": "2026-09-15",
    "title": "Cirugías Menores",
    "titleEn": "Minor Surgery",
    "shortTitle": "Cirugías Menores",
    "description": "Cirugías menores ambulatorias en Pasadena, TX: extracción de lunares, quistes, lipomas y verrugas con anestesia local y cuidados explicados. Sin cita.",
    "descriptionEn": "Outpatient minor surgery in Pasadena, TX: removal of moles, cysts, lipomas and warts under local anesthesia, with aftercare explained. Walk in.",
    "longDescription": "Un lunar que molesta con la ropa, un quiste que crece o una bolita de grasa bajo la piel se resuelven en un procedimiento de menos de una hora, sin hospital. En Clínica Hispana Corazón y Vida, en Pasadena, hacemos cirugías menores con anestesia local, en español y sin cita, y le explicamos cada paso antes de empezar.\n\n## ¿Qué procedimientos hacemos?\n\n- Extracción de lunares y lesiones de piel, con envío a patología cuando el aspecto lo aconseja.\n- Extirpación de quistes sebáceos y quistes de inclusión.\n- Extracción de lipomas pequeños y medianos.\n- Retiro de verrugas y papilomas cutáneos.\n- Biopsias de piel.\n- Retiro de cuerpos extraños superficiales, como astillas o vidrio.\n\nLesiones muy grandes, en zonas delicadas o con sospecha de malignidad reciben referencia al especialista cuando el resultado lo requiere.\n\n## ¿Cómo sé si un lunar debe revisarse?\n\nUse la regla ABCDE: Asimetría, Bordes irregulares, Color con varios tonos, Diámetro mayor de seis milímetros y Evolución, es decir, que cambie de tamaño, forma o color, sangre o pique. Cualquiera de esos signos merece consulta aunque no duela.\n\n## ¿Cómo es el procedimiento?\n\n1. Consulta previa: se examina la lesión y se revisa su historial, medicamentos y alergias.\n2. Limpieza de la piel y anestesia local; siente un pinchazo y presión, no dolor.\n3. Extracción de la lesión y cierre con puntos o adhesivo según el caso.\n4. Vendaje, indicaciones escritas y, si se envió a patología, el plazo del resultado.\n\nLa mayoría de los procedimientos toma entre 20 y 45 minutos y puede irse por su cuenta.\n\n## ¿Qué cuidados necesito después?\n\nMantenga el vendaje limpio y seco 24 a 48 horas, evite esfuerzos con esa zona, no sumerja la herida en agua y vuelva para retirar los puntos en el plazo indicado. Consulte si hay sangrado que no para, pus, fiebre o dolor que aumenta.\n\n## ¿Cuándo no conviene operar en la clínica?\n\nCuando la lesión mide varios centímetros, está en párpados, labios o zonas con nervios superficiales, sangra con facilidad o tiene rasgos que sugieren malignidad. En esos casos hacemos la evaluación y la biopsia si procede, y le entregamos el informe, con referencia al especialista cuando el resultado lo requiere.\n\n## ¿Cuánto cuesta?\n\nCada procedimiento tiene precio directo según el tipo y tamaño de la lesión, sin seguro, en efectivo o con tarjeta; el estudio de patología, cuando se necesita, se cobra aparte. Confirme por WhatsApp al (346) 646-2974 después de la evaluación.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también el [drenaje de abscesos](/services/drenaje-abscesos) y la [extracción de uñas encarnadas](/services/unas-encarnadas).",
    "longDescriptionEn": "A mole that rubs against clothing, a cyst that keeps growing or a fatty lump under the skin can be solved in a procedure of under an hour, without a hospital. At Clínica Hispana Corazón y Vida in Pasadena we perform minor surgery under local anesthesia, in Spanish and without an appointment, and explain every step before starting.\n\n## Which procedures do we perform?\n\n- Removal of moles and skin lesions, sent to pathology when their appearance calls for it.\n- Excision of sebaceous cysts and inclusion cysts.\n- Removal of small and medium lipomas.\n- Removal of warts and skin tags.\n- Skin biopsies.\n- Removal of superficial foreign bodies, such as splinters or glass.\n\nVery large lesions, those in delicate areas or with suspected malignancy receive a specialist referral when results call for it.\n\n## How do I know if a mole should be checked?\n\nUse the ABCDE rule: Asymmetry, irregular Borders, Color with several shades, Diameter over six millimeters and Evolution, meaning it changes in size, shape or color, bleeds or itches. Any of those signs deserves a visit even if it does not hurt.\n\n## What is the procedure like?\n\n1. A prior consultation: the lesion is examined and your history, medications and allergies are reviewed.\n2. Skin cleaning and local anesthesia; you feel a pinch and pressure, not pain.\n3. Removal of the lesion and closure with stitches or adhesive depending on the case.\n4. Dressing, written instructions and, if sent to pathology, the turnaround for the result.\n\nMost procedures take 20 to 45 minutes and you can leave on your own.\n\n## What aftercare do I need?\n\nKeep the dressing clean and dry for 24 to 48 hours, avoid straining that area, do not soak the wound in water and return to have the stitches removed on schedule. Come in if there is bleeding that does not stop, pus, fever or increasing pain.\n\n## When is the clinic not the right place to operate?\n\nWhen the lesion measures several centimeters, sits on the eyelids, lips or areas with superficial nerves, bleeds easily or has features suggesting malignancy. In those cases we do the evaluation and biopsy if appropriate, and hand you the report, with a specialist referral when results call for it.\n\n## How much does it cost?\n\nEach procedure has a direct price according to the type and size of the lesion, no insurance, in cash or by card; the pathology study, when needed, is charged separately. Confirm on WhatsApp at (346) 646-2974 after the evaluation.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also [abscess drainage](/services/drenaje-abscesos) and [ingrown toenail removal](/services/unas-encarnadas).",
    "icon": "Scissors",
    "image": "/images/services/cirugias-menores.webp",
    "category": "tratamientos",
    "keywords": [
      "cirugia menor pasadena",
      "quitar lunar pasadena",
      "extraccion de quiste pasadena",
      "cirugia ambulatoria pasadena"
    ],
    "keywordsEn": [
      "minor surgery pasadena",
      "mole removal pasadena",
      "cyst removal pasadena",
      "lipoma removal pasadena"
    ],
    "features": [
      "Cuidado posterior explicado",
      "Extracción de lunares, quistes y lipomas",
      "Anestesia local",
      "Procedimientos ambulatorios"
    ],
    "featuresEn": [
      "After-care explained",
      "Removal of moles, cysts and lipomas",
      "Local anesthesia",
      "Outpatient procedures"
    ],
    "highlighted": false,
    "order": 26
  },
  {
    "id": "drenaje-abscesos",
    "slug": "drenaje-abscesos",
    "dateModified": "2026-09-15",
    "title": "Drenaje de Abscesos",
    "titleEn": "Abscess Drainage",
    "shortTitle": "Drenaje de Abscesos",
    "description": "Drenaje de abscesos en Pasadena, TX: incisión con anestesia local, limpieza, antibiótico cuando hace falta y cambio de gasa hasta que cierra. Sin cita.",
    "descriptionEn": "Abscess drainage in Pasadena, TX: incision under local anesthesia, cleaning, antibiotics when needed and packing changes until it closes. Walk in.",
    "longDescription": "Un absceso es una bolsa de pus bajo la piel que duele, está caliente y crece cada día. Los antibióticos solos no lo curan: hay que drenarlo. En Clínica Hispana Corazón y Vida, en Pasadena, lo hacemos con anestesia local en la misma consulta, sin cita y en español, y le seguimos hasta que cierra.\n\n## ¿Cómo sé si es un absceso?\n\n- Bulto rojo, caliente y doloroso que se ablanda en el centro.\n- Pus que sale solo o al presionar.\n- Fiebre o malestar en los casos más grandes.\n- Aparece con frecuencia en axilas, ingles, glúteos, espalda, cara y alrededor de un vello o una espinilla.\n\nUn forúnculo pequeño puede resolverse con compresas tibias; cuando mide más de un centímetro, duele mucho o lleva varios días sin abrirse, conviene drenarlo.\n\n## ¿Cómo es el procedimiento?\n\n1. Revisión del absceso y del historial: diabetes, medicamentos, abscesos previos.\n2. Anestesia local alrededor de la zona.\n3. Incisión pequeña, salida del pus y limpieza de la cavidad con solución estéril.\n4. Colocación de una gasa dentro de la cavidad en los abscesos grandes, para que cierre desde el fondo.\n5. Vendaje, antibiótico cuando hay celulitis alrededor o factores de riesgo, e indicaciones escritas.\n\nEl alivio del dolor es inmediato al salir el pus. La visita toma entre 20 y 40 minutos.\n\n## ¿Qué pasa después?\n\nVuelva en uno a tres días para cambiar la gasa y revisar la herida; en abscesos grandes hacen falta varios cambios. Cierra desde adentro hacia afuera en una a dos semanas. Lave la zona con agua y jabón, cubra con gasa limpia y no apriete ni intente drenarlo usted mismo.\n\n## ¿Cuándo es urgente?\n\nEnrojecimiento que se extiende rápido, fiebre alta, absceso en la cara cerca de la nariz o los ojos, en la zona genital o en una persona con diabetes descontrolada o defensas bajas. En esos casos acuda a emergencias si la clínica está cerrada.\n\n## ¿Por qué me salen abscesos repetidos?\n\nAfeitado, roce, sudor, diabetes, tabaco y una bacteria en la piel que se llama estafilococo. Cuando se repiten, revisamos la glucosa y le indicamos medidas de higiene y, a veces, un tratamiento para reducir la bacteria en la piel.\n\n## ¿Cuánto cuesta?\n\nEl drenaje tiene precio directo, sin seguro, en efectivo o con tarjeta; los cambios de gasa se cobran como curaciones. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Vea también las [cirugías menores](/services/cirugias-menores).",
    "longDescriptionEn": "An abscess is a pocket of pus under the skin that hurts, feels hot and grows every day. Antibiotics alone do not cure it: it must be drained. At Clínica Hispana Corazón y Vida in Pasadena we do it under local anesthesia during the same visit, without an appointment and in Spanish, and follow you until it closes.\n\n## How do I know it is an abscess?\n\n- A red, hot, painful lump that softens in the center.\n- Pus that comes out on its own or when pressed.\n- Fever or malaise in larger cases.\n- It often appears in the armpits, groin, buttocks, back, face and around a hair or a pimple.\n\nA small boil may resolve with warm compresses; when it is larger than a centimeter, very painful or has gone several days without opening, it should be drained.\n\n## What is the procedure like?\n\n1. Review of the abscess and your history: diabetes, medications, previous abscesses.\n2. Local anesthesia around the area.\n3. A small incision, release of the pus and cleaning of the cavity with sterile solution.\n4. Placement of packing gauze inside the cavity for large abscesses, so it closes from the bottom.\n5. Dressing, antibiotics when there is surrounding cellulitis or risk factors, and written instructions.\n\nPain relief is immediate once the pus is out. The visit takes 20 to 40 minutes.\n\n## What happens afterwards?\n\nReturn in one to three days for a packing change and wound check; large abscesses need several changes. It closes from the inside out in one to two weeks. Wash the area with soap and water, cover with clean gauze and do not squeeze or try to drain it yourself.\n\n## When is it urgent?\n\nRedness spreading fast, high fever, an abscess on the face near the nose or eyes, in the genital area or in a person with uncontrolled diabetes or a weak immune system. In those cases go to the emergency room if the clinic is closed.\n\n## Why do I keep getting abscesses?\n\nShaving, friction, sweat, diabetes, smoking and a skin bacterium called staphylococcus. When they recur, we check your glucose and recommend hygiene measures and, sometimes, a treatment to reduce the bacteria on the skin.\n\n## How much does it cost?\n\nDrainage has a direct price, no insurance, in cash or by card; packing changes are charged as wound care visits. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. See also [minor surgery](/services/cirugias-menores).",
    "icon": "Drop",
    "image": "/images/services/drenaje-abscesos.webp",
    "category": "tratamientos",
    "keywords": [
      "drenaje de absceso pasadena",
      "drenar absceso pasadena",
      "infeccion de piel pasadena",
      "tratamiento de absceso pasadena"
    ],
    "keywordsEn": [
      "abscess drainage pasadena",
      "drain abscess pasadena",
      "skin infection pasadena",
      "boil treatment pasadena"
    ],
    "features": [
      "Indicaciones de cuidado posterior",
      "Anestesia local",
      "Limpieza y desinfección",
      "Drenaje del absceso"
    ],
    "featuresEn": [
      "After-care instructions",
      "Local anesthesia",
      "Cleaning and disinfection",
      "Abscess drainage"
    ],
    "highlighted": false,
    "order": 27
  },
  {
    "id": "unas-encarnadas",
    "slug": "unas-encarnadas",
    "dateModified": "2026-09-15",
    "title": "Extracción de Uñas Encarnadas",
    "titleEn": "Ingrown Toenail Removal",
    "shortTitle": "Uñas Encarnadas",
    "description": "Tratamiento de uña encarnada en Pasadena, TX: retiro de la porción encarnada con anestesia local, tratamiento de la infección y consejos para evitarla.",
    "descriptionEn": "Ingrown toenail treatment in Pasadena, TX: removal of the ingrown portion under local anesthesia, infection treatment and prevention advice. Walk in.",
    "longDescription": "Una uña encarnada empieza como una molestia al calzarse y termina en un dedo rojo, hinchado y con pus que no deja caminar. En Clínica Hispana Corazón y Vida, en Pasadena, retiramos la porción de uña que se clava con anestesia local, tratamos la infección y le explicamos cómo evitar que vuelva, sin cita y en español.\n\n## ¿Cuándo debo venir?\n\n- Dolor en el borde de la uña que empeora con el zapato.\n- Enrojecimiento, hinchazón o pus en el costado del dedo.\n- Un tejido carnoso que crece sobre el borde de la uña.\n- Uña encarnada que se repite aunque se corte bien.\n- Cualquier uña encarnada si tiene diabetes o mala circulación, porque se infecta con facilidad.\n\nEn las etapas iniciales, sin pus, a veces basta con baños tibios y un algodón bajo el borde; si no mejora en unos días, hay que tratarla.\n\n## ¿Cómo es el procedimiento?\n\n1. Revisión del dedo, la uña y el historial: diabetes, circulación, episodios previos.\n2. Anestesia local en la base del dedo; el pinchazo es lo único que siente.\n3. Retiro de la porción encarnada de la uña y limpieza del tejido inflamado.\n4. Cuando la uña se ha encarnado varias veces, se aplica un tratamiento en la raíz de ese borde para que no vuelva a crecer hacia la piel.\n5. Vendaje, antibiótico si hay infección e indicaciones escritas.\n\nEl procedimiento toma entre 20 y 30 minutos y sale caminando, con calzado abierto.\n\n## ¿Cómo cuido el dedo después?\n\nMantenga el vendaje 24 horas, luego lave con agua y jabón, seque bien y cubra con gasa limpia. Use sandalias o zapato amplio unos días, eleve el pie si duele y tome el analgésico indicado. Consulte si hay sangrado que no para, pus o dolor que aumenta.\n\n## ¿Cómo evito que vuelva?\n\nCorte la uña recta, sin redondear las esquinas ni dejarla demasiado corta. Use calzado con espacio en la punta y calcetines que no aprieten. Mantenga los pies secos y, si suda mucho, cambie de calcetines durante el día.\n\n## ¿Qué pasa si ya hay infección?\n\nSi el dedo tiene pus, se drena durante el mismo procedimiento y se indica antibiótico por vía oral durante unos días. Con diabetes o mala circulación el seguimiento es más estrecho, porque una infección del dedo puede extenderse al hueso si se descuida.\n\n## ¿Cuánto cuesta?\n\nEl procedimiento tiene precio directo, sin seguro, en efectivo o con tarjeta; la revisión posterior está incluida. Confirme por WhatsApp al (346) 646-2974.\n\n## ¿Dónde y cuándo?\n\nSin cita en 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, todos los días de 9 AM a 9 PM. Si tiene diabetes, vea también la [curación de heridas](/services/curacion-heridas) del pie.",
    "longDescriptionEn": "An ingrown toenail starts as discomfort when putting on shoes and ends as a red, swollen toe with pus that makes walking hard. At Clínica Hispana Corazón y Vida in Pasadena we remove the portion of nail digging into the skin under local anesthesia, treat the infection and explain how to keep it from coming back, without an appointment and in Spanish.\n\n## When should I come in?\n\n- Pain at the edge of the nail that worsens with shoes.\n- Redness, swelling or pus on the side of the toe.\n- Fleshy tissue growing over the edge of the nail.\n- An ingrown nail that recurs even with careful trimming.\n- Any ingrown toenail if you have diabetes or poor circulation, because it gets infected easily.\n\nIn early stages, without pus, warm soaks and a bit of cotton under the edge are sometimes enough; if it does not improve in a few days, it needs treatment.\n\n## What is the procedure like?\n\n1. Review of the toe, the nail and your history: diabetes, circulation, previous episodes.\n2. Local anesthesia at the base of the toe; the pinch is all you feel.\n3. Removal of the ingrown portion of the nail and cleaning of the inflamed tissue.\n4. When the nail has become ingrown several times, a treatment is applied to the root of that edge so it does not grow into the skin again.\n5. Dressing, antibiotics if there is infection and written instructions.\n\nThe procedure takes 20 to 30 minutes and you walk out, in open footwear.\n\n## How do I care for the toe afterwards?\n\nKeep the dressing on for 24 hours, then wash with soap and water, dry well and cover with clean gauze. Wear sandals or roomy shoes for a few days, elevate the foot if it hurts and take the pain reliever indicated. Come in if there is bleeding that does not stop, pus or increasing pain.\n\n## How do I keep it from coming back?\n\nTrim the nail straight across, without rounding the corners or cutting it too short. Wear shoes with room at the toes and socks that do not squeeze. Keep your feet dry and, if they sweat a lot, change socks during the day.\n\n## How much does it cost?\n\nThe procedure has a direct price, no insurance, in cash or by card; the follow-up check is included. Confirm on WhatsApp at (346) 646-2974.\n\n## Where and when?\n\nWalk in at 918 W Southmore Ave, Suite 180, Pasadena, TX 77502, every day from 9 AM to 9 PM. If you have diabetes, see also foot [wound care](/services/curacion-heridas).",
    "icon": "Bone",
    "image": "/images/services/unas-encarnadas.webp",
    "category": "tratamientos",
    "keywords": [
      "uña encarnada pasadena",
      "extraccion de uña encarnada pasadena",
      "tratamiento uña encarnada pasadena",
      "doctor para uña encarnada pasadena"
    ],
    "keywordsEn": [
      "ingrown toenail pasadena",
      "ingrown toenail removal pasadena",
      "ingrown nail treatment pasadena",
      "toenail doctor pasadena"
    ],
    "features": [
      "Indicaciones de cuidado posterior",
      "Alivio del dolor",
      "Anestesia local",
      "Tratamiento de la uña encarnada"
    ],
    "featuresEn": [
      "After-care instructions",
      "Pain relief",
      "Local anesthesia",
      "Ingrown toenail treatment"
    ],
    "highlighted": false,
    "order": 28
  },
  {
    "id": "farmacia",
    "slug": "farmacia",
    "dateModified": "2026-10-15",
    "title": "Receta electrónica",
    "titleEn": "E-prescriptions",
    "shortTitle": "Receta electrónica",
    "description": "Receta electrónica en Pasadena, TX: al terminar su consulta enviamos la receta a la farmacia que usted prefiera y la recoge cuando le quede mejor.",
    "descriptionEn": "E-prescriptions in Pasadena, TX: after your visit, we send your prescription electronically to the pharmacy you choose, so you pick it up when it suits you.",
    "longDescription": "Clínica Hispana Corazón y Vida no tiene farmacia propia. Lo que sí hacemos es ahorrarle el papel: al terminar su consulta en Pasadena, el equipo médico envía la receta de forma electrónica a la farmacia que usted prefiera, sea la que está de camino a su casa o la que queda junto a su trabajo, y usted pasa a recogerla a la hora que le resulte más cómoda. Todo se le explica en español.\n\n## ¿Cómo funciona?\n\n1. Durante la consulta, el equipo médico decide el tratamiento y le explica la dosis, el horario y cuántos días tomarlo.\n2. Antes de despedirse, le preguntamos a qué farmacia quiere que llegue la receta y confirmamos la dirección.\n3. La receta se envía de forma electrónica desde la clínica.\n4. Usted pasa por su medicamento a la farmacia elegida cuando le convenga.\n\n## ¿Qué recetas se envían?\n\n- Las que el equipo médico indica en la consulta de ese día: antibióticos, antiinflamatorios y tratamientos para infecciones, alergias y otros problemas comunes.\n- Los tratamientos de presión, azúcar o colesterol que se inician o ajustan en sus controles.\n- Anticonceptivos indicados en la consulta de planificación familiar.\n\nLas vacunas, inyecciones y sueros que se aplican en la clínica se ponen durante la visita y no necesitan receta para la farmacia.\n\n## ¿Qué ventajas tiene?\n\n- Elige la farmacia que mejor le quede, sin desviarse de su ruta.\n- No hay papel que se moje, se arrugue o se pierda en el camino.\n- Puede recoger el medicamento a la hora que le acomode.\n\n## ¿Qué necesito decir en la consulta?\n\nEl nombre de la farmacia y la calle o el cruce donde está. Si no lo tiene a la mano, díganoslo y la buscamos con usted antes de enviar la receta.\n\n## ¿Cuánto cuesta el medicamento?\n\nEl precio lo pone la farmacia que usted elija y cambia según el medicamento y si hay versión genérica. Si el costo le preocupa, coméntelo en la consulta para revisar las opciones.\n\n## ¿Envían recetas de otros médicos?\n\nNo. La clínica envía solo las recetas de sus propias consultas. Si lo atendió otro médico y necesita revisar su tratamiento, puede pasar sin cita a consulta con nosotros.",
    "longDescriptionEn": "Clínica Hispana Corazón y Vida does not have its own pharmacy. What we do is skip the paper: when your visit in Pasadena ends, the provider sends your prescription electronically to the pharmacy you prefer, whether it is the one on your way home or the one next to your job, and you pick it up whenever it is most convenient. Everything is explained in Spanish.\n\n## How does it work?\n\n1. During the visit, the provider decides on the treatment and explains the dose, schedule and how many days to take it.\n2. Before you leave, we ask which pharmacy should receive the prescription and confirm the address.\n3. The prescription is sent electronically from the clinic.\n4. You collect your medication at the pharmacy you chose when it suits you.\n\n## Which prescriptions are sent?\n\n- Those the provider writes at that day's visit: antibiotics, anti-inflammatories and treatments for infections, allergies and other common problems.\n- Blood pressure, sugar or cholesterol treatments started or adjusted at your follow-ups.\n- Birth control prescribed at your family planning visit.\n\nVaccines, injections and IV drips given at the clinic are administered during the visit and don't need a pharmacy prescription.\n\n## What are the advantages?\n\n- You choose the pharmacy that fits your route.\n- There is no paper to get wet, crumpled or lost along the way.\n- You can pick up the medication at a time that works for you.\n\n## What do I need to tell you at the visit?\n\nThe pharmacy's name and the street or intersection where it is. If you don't have it handy, tell us and we will look it up with you before sending the prescription.\n\n## How much will the medication cost?\n\nThe pharmacy you choose sets the price, which depends on the medication and whether a generic exists. If cost is a concern, mention it during the visit so the options can be reviewed.\n\n## Do you send prescriptions from other doctors?\n\nNo. The clinic sends only prescriptions from its own visits. If another doctor saw you and your treatment needs a review, you can walk in for a visit with us.",
    "icon": "Pill",
    "image": "/images/services/farmacia.webp",
    "category": "tratamientos",
    "keywords": [
      "receta electrónica pasadena",
      "receta a mi farmacia pasadena",
      "clínica que envía la receta a la farmacia",
      "receta médica sin seguro pasadena"
    ],
    "keywordsEn": [
      "e-prescription pasadena",
      "electronic prescription pasadena",
      "prescription sent to my pharmacy pasadena",
      "walk-in clinic prescription pasadena"
    ],
    "features": [
      "Sin papeles que se pierdan",
      "Recoge su medicamento cuando le convenga",
      "Indicaciones del tratamiento en español",
      "Receta enviada a la farmacia que usted elija"
    ],
    "featuresEn": [
      "No paper to lose",
      "Pick up your medication when it suits you",
      "Treatment instructions in Spanish",
      "Prescription sent to the pharmacy you choose"
    ],
    "highlighted": false,
    "order": 29
  }
];

const ALL_PROMOTIONS: Promotion[] = [
  {
    slug: "chequeos-buen-ano",
    title: "Chequeos en Familia: 2 por $179",
    titleEn: "Family Checkups: 2 for $179",
    price: "$179",
    blurb:
      "En Southmore Ave, Pasadena, el año empieza con un regalo para la salud: dos chequeos de adulto en $179, y en cada uno va la consulta con sus pruebas de sangre y orina. También puede hacerse Mujer al Día por $149 u Hombre al Día por $99. Diga «SALUD» por WhatsApp. Vigente hasta el 15 de enero de 2027, para adultos y con cupo limitado.",
    blurbEn:
      "On Southmore Ave in Pasadena, the year opens with a gift for your health: two adult checkups for $179, each with a visit and its blood and urine tests. You can also book Women's Checkup for $149 or Men's Checkup for $99. Say \"SALUD\" on WhatsApp. Valid through January 15, 2027, for adults with limited space.",
    includes: [
      "En familia, 2 adultos por $179: consulta y análisis de sangre y orina para cada uno",
      "Mujer al Día $149: consulta, análisis de sangre y orina; Papanicolaou si está indicado",
      "Hombre al Día $99: consulta y análisis de sangre y orina",
      "Válido hasta el 15 de enero de 2027",
    ],
    includesEn: [
      "Family, 2 adults for $179: consultation plus blood and urine tests for each",
      "Women's Checkup $149: consultation, blood and urine tests; Pap smear when indicated",
      "Men's Checkup $99: consultation plus blood and urine tests",
      "Valid through January 15, 2027",
    ],
    image: "/images/promotions/chequeos-buen-ano.webp",
    alt: "Promoción de año nuevo en Clínica Hispana Corazón y Vida: 2 chequeos en familia por $179, Mujer al Día $149 y Hombre al Día $99, con consulta y análisis de sangre y orina",
    altEn: "New Year promotion at Clínica Hispana Corazón y Vida: 2 family checkups for $179, Women's Checkup $149 and Men's Checkup $99, with consultation plus blood and urine tests",
    highlighted: true,
    order: -1,
    validUntil: "2027-01-15",
    whatsapp: {
      number: "13466462974",
      text: "SALUD",
      label: "Escríbenos «SALUD» por WhatsApp",
      labelEn: "Message us \"SALUD\" on WhatsApp",
    },
  },
  {
    slug: "control-ginecologico",
    serviceSlug: "ginecologia",
    title: "Control Ginecológico",
    titleEn: "Gynecological Care",
    price: null,
    blurb:
      "Acompañamos cada etapa de tu vida con atención ginecológica especializada, cercana y respetuosa, 100% en español.",
    blurbEn:
      "We support every stage of your life with specialized, caring and respectful gynecological care, 100% in Spanish.",
    includes: ["Balance hormonal", "Consulta ginecológica", "Fertilidad y anticoncepción", "Ultrasonido y Papanicolau"],
    includesEn: ["Hormone balance", "Gynecological consultation", "Fertility and contraception", "Ultrasound and Pap smear"],
    image: "/images/promotions/control-ginecologico.webp",
    alt: "Promoción de control ginecológico en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Gynecological Care promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    highlighted: true,
    order: 1,
  },
  {
    slug: "diabetes-hipertension",
    serviceSlug: "condiciones-cronicas",
    title: "Diabetes e Hipertensión",
    titleEn: "Diabetes & Hypertension",
    price: null,
    blurb:
      "El cansancio excesivo no es normal: podría ser tu presión o tu azúcar. Ven por un perfil de laboratorio hoy mismo, sin cita previa.",
    blurbEn:
      "Excessive fatigue isn't normal — it could be your blood pressure or blood sugar. Come in for a lab panel today, no appointment needed.",
    includes: ["Perfil de laboratorio", "Chequeo de presión y azúcar", "Consultas en español", "Precios accesibles"],
    includesEn: ["Lab panel", "Blood pressure and sugar check", "Care in Spanish", "Affordable pricing"],
    image: "/images/promotions/diabetes-hipertension.webp",
    alt: "Promoción de diabetes e hipertensión en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Diabetes & Hypertension promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    highlighted: true,
    order: 2,
  },
  {
    slug: "menopausia-salud-reproductiva",
    serviceSlug: "ginecologia",
    title: "Menopausia y Salud Reproductiva",
    titleEn: "Menopause & Reproductive Health",
    price: null,
    blurb:
      "Entendemos los cambios de tu cuerpo y te ofrecemos un espacio de confianza para hablar de tus síntomas, 100% en español.",
    blurbEn:
      "We understand the changes in your body and offer a trusted space to talk about your symptoms, 100% in Spanish.",
    includes: ["Evaluación de síntomas", "Espacio de confianza y privacidad", "Consultas 100% en español", "Precios accesibles"],
    includesEn: ["Symptom evaluation", "Private, trusted space", "100% Spanish-speaking care", "Affordable pricing"],
    image: "/images/promotions/menopausia-salud-reproductiva.webp",
    alt: "Promoción de menopausia y salud reproductiva en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Menopause & Reproductive Health promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 3,
  },
  {
    slug: "atencion-sin-seguro",
    serviceSlug: "examenes-sangre",
    title: "Atención Médica Sin Seguro",
    titleEn: "Medical Care Without Insurance",
    price: null,
    blurb:
      "¿Crees que sin seguro no puedes ir al médico? Te atendemos con un modelo de pago directo, transparente y sin facturas sorpresa.",
    blurbEn:
      "Think you can't see a doctor without insurance? We care for you with a transparent direct-pay model and no surprise bills.",
    includes: ["Consultas 100% en español", "Pago directo y transparente", "Sin facturas sorpresa", "Precios accesibles"],
    includesEn: ["100% Spanish-speaking care", "Transparent direct pay", "No surprise bills", "Affordable pricing"],
    image: "/images/promotions/atencion-sin-seguro.webp",
    alt: "Promoción de atención médica sin seguro en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Medical Care Without Insurance promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 4,
  },
  {
    slug: "control-ginecologico-prenatal",
    serviceSlug: "ginecologia",
    title: "Control Ginecológico y Prenatal",
    titleEn: "Gynecological & Prenatal Care",
    price: null,
    blurb:
      "¿Cuánto hace que no te haces un chequeo general? Te sentirás como en casa, hablando tu mismo idioma y con precios accesibles.",
    blurbEn:
      "How long since your last checkup? You'll feel at home, in your own language and with affordable prices.",
    includes: ["Consulta ginecológica", "Control prenatal", "Papanicolau", "Planificación familiar"],
    includesEn: ["Gynecological consultation", "Prenatal care", "Pap smear", "Family planning"],
    image: "/images/promotions/control-ginecologico-prenatal.webp",
    alt: "Promoción de control ginecológico y prenatal en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Gynecological & Prenatal Care promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 5,
  },
  {
    slug: "diabetes-hipertension-sintomas",
    serviceSlug: "condiciones-cronicas",
    title: "Diabetes e Hipertensión: Detección a Tiempo",
    titleEn: "Diabetes & Hypertension: Early Detection",
    price: null,
    blurb:
      "Sed excesiva, fatiga, visión borrosa, mareos o dolor de cabeza pueden ser señales de alerta. Ven por un perfil de laboratorio hoy mismo.",
    blurbEn:
      "Excessive thirst, fatigue, blurred vision, dizziness or headaches can be warning signs. Come in for a lab panel today.",
    includes: ["Perfil de laboratorio", "Detección de diabetes e hipertensión", "Consultas en español", "Precios accesibles"],
    includesEn: ["Lab panel", "Diabetes and hypertension screening", "Care in Spanish", "Affordable pricing"],
    image: "/images/promotions/diabetes-hipertension-sintomas.webp",
    alt: "Promoción de diabetes e hipertensión: detección a tiempo en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Diabetes & Hypertension: Early Detection promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 6,
  },
  {
    slug: "prevencion-cancer-prostata",
    serviceSlug: "salud-hombre",
    title: "Prevención del Cáncer de Próstata",
    titleEn: "Prostate Cancer Prevention",
    price: null,
    blurb:
      "La prevención es la mejor defensa. La detección temprana del cáncer de próstata puede salvar tu vida. Hazte el chequeo.",
    blurbEn:
      "Prevention is the best defense. Early detection of prostate cancer can save your life. Get your checkup.",
    includes: ["Chequeo de próstata", "Detección temprana", "Consultas en español", "Precios accesibles"],
    includesEn: ["Prostate checkup", "Early detection", "Care in Spanish", "Affordable pricing"],
    image: "/images/promotions/prevencion-cancer-prostata.webp",
    alt: "Promoción de prevención del cáncer de próstata en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Prostate Cancer Prevention promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 7,
  },
  {
    slug: "menopausia-info",
    serviceSlug: "ginecologia",
    title: "Menopausia: Hablemos del Tema",
    titleEn: "Menopause: Let's Talk",
    price: null,
    blurb:
      "La menopausia no es un tabú: es una etapa natural, normalmente entre los 45 y 55 años. Hablemos abiertamente y cuida tu salud en español.",
    blurbEn:
      "Menopause isn't taboo — it's a natural stage, usually between ages 45 and 55. Let's talk openly and care for your health in Spanish.",
    includes: ["Orientación sobre la menopausia", "Evaluación de síntomas", "Consultas 100% en español", "Precios accesibles"],
    includesEn: ["Menopause guidance", "Symptom evaluation", "100% Spanish-speaking care", "Affordable pricing"],
    image: "/images/promotions/menopausia-info.webp",
    alt: "Promoción de menopausia: hablemos del tema en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Menopause: Let's Talk promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 8,
  },
  {
    slug: "salud-hombre-energia-nutricion",
    serviceSlug: "salud-hombre",
    title: "Salud del Hombre: Energía y Nutrición",
    titleEn: "Men's Health: Energy & Nutrition",
    price: null,
    blurb:
      "El cansancio excesivo no es normal y tu familia te necesita sano. Chequea tu presión y azúcar con un perfil de laboratorio, sin cita previa.",
    blurbEn:
      "Excessive fatigue isn't normal and your family needs you healthy. Check your blood pressure and sugar with a lab panel, no appointment needed.",
    includes: ["No necesitas cita previa", "Perfil de laboratorio", "Chequeo de presión y azúcar", "Consultas en español"],
    includesEn: ["No appointment needed", "Lab panel", "Blood pressure and sugar check", "Care in Spanish"],
    image: "/images/promotions/salud-hombre-energia-nutricion.webp",
    alt: "Promoción de salud del hombre: energía y nutrición en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Men's Health: Energy & Nutrition promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 9,
  },
  {
    slug: "salud-reproductiva-mujer",
    serviceSlug: "anticonceptivos",
    title: "Salud Reproductiva de la Mujer",
    titleEn: "Women's Reproductive Health",
    price: null,
    blurb:
      "Entendemos los cambios de tu cuerpo y ofrecemos un espacio de confianza para hablar de tus metas reproductivas. No postergues tu sueño de ser mamá.",
    blurbEn:
      "We understand the changes in your body and offer a trusted space to talk about your reproductive goals. Don't put off your dream of becoming a mom.",
    includes: ["No necesitas cita previa", "Perfil de laboratorio", "Chequeo de órganos reproductores", "Consultas en español"],
    includesEn: ["No appointment needed", "Lab panel", "Reproductive organ checkup", "Care in Spanish"],
    image: "/images/promotions/salud-reproductiva-mujer.webp",
    alt: "Promoción de salud reproductiva de la mujer en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Women's Reproductive Health promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    order: 10,
  },
  {
    slug: "salud-masculina",
    serviceSlug: "salud-hombre",
    title: "Salud Masculina",
    titleEn: "Men's Health",
    price: null,
    blurb:
      "Un chequeo a tiempo es señal de fortaleza. Después de los 40, un examen anual puede salvarte la vida. Te atendemos rápido y con calidad, en español.",
    blurbEn:
      "A timely checkup is a sign of strength. After 40, an annual exam can save your life. We see you quickly and with quality, in Spanish.",
    includes: ["Examen anual del hombre", "Atención rápida sin seguro", "Consultas 100% en español", "Precios accesibles"],
    includesEn: ["Annual men's exam", "Fast care, no insurance", "100% Spanish-speaking care", "Affordable pricing"],
    image: "/images/promotions/salud-masculina.webp",
    alt: "Promoción de salud masculina en Clínica Hispana Corazón y Vida, Pasadena TX",
    altEn: "Men's Health promotion at Clínica Hispana Corazón y Vida, Pasadena TX",
    highlighted: true,
    order: 11,
  },
];

// Las promos con fecha de fin dejan de salir al día siguiente (hora de Houston), en el próximo build.
const HOY_HOUSTON = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
export const PROMOTIONS: Promotion[] = ALL_PROMOTIONS.filter((p) => !p.validUntil || p.validUntil >= HOY_HOUSTON);

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "cita-previa",
    question: "faq.q1",
    answer: "faq.a1",
  },
  {
    id: "sin-seguro",
    question: "faq.q2",
    answer: "faq.a2",
  },
  {
    id: "espanol",
    question: "faq.q3",
    answer: "faq.a3",
  },
  {
    id: "horarios",
    question: "faq.q4",
    answer: "faq.a4",
  },
  {
    id: "formas-pago",
    question: "faq.q5",
    answer: "faq.a5",
  },
  {
    id: "planes-pago",
    question: "faq.q6",
    answer: "faq.a6",
  },
  {
    id: "ubicacion-houston",
    question: "faq.q7",
    answer: "faq.a7",
  },
  {
    id: "consulta-gratis",
    question: "faq.q8",
    answer: "faq.a8",
  },
  {
    id: "tiempo-espera",
    question: "faq.q9",
    answer: "faq.a9",
  },
  {
    id: "estacionamiento",
    question: "faq.q10",
    answer: "faq.a10",
  },
  {
    id: "clinica-cerca-de-mi",
    question: "faq.q11",
    answer: "faq.a11",
  },
  {
    id: "medico-primario",
    question: "faq.q12",
    answer: "faq.a12",
  },
];

export const NAV_ITEMS = [
  { label: "nav.home", href: "/" },
  { label: "nav.services", href: "/services" },
  { label: "nav.promotions", href: "/promociones" },
  { label: "nav.blog", href: "/blog" },
  { label: "nav.contact", href: "/#contacto" },
];

