// Service landing copy. Research and claim mapping: copy/service-landing-research.html.
const sources = {
  fiance: 'https://travel.state.gov/content/travel/en/us-visas/immigrate/family-immigration/nonimmigrant-visa-for-a-fiance-k-1.html',
  spouse: 'https://travel.state.gov/content/travel/en/us-visas/immigrate/family-immigration/immigrant-visa-for-spouse.html',
  eligibility: 'https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-245/section-245.1',
  filing: 'https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-245/section-245.2',
  work: 'https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-274a/subpart-B/section-274a.12',
  medical: 'https://content.govdelivery.com/accounts/USDHSCIS/bulletins/3c50050',
  visitor: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html',
  refusal214b: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-denials.html',
  gcInterview: 'https://www.uscis.gov/green-card/green-card-processes-and-procedures/green-card-interview',
  naturalization: 'https://www.uscis.gov/citizenship/learn-about-citizenship/citizenship-and-naturalization/general-naturalization-requirements',
  processingTimes: 'https://egov.uscis.gov/processing-times/',
  mandamusStatute: 'https://www.law.cornell.edu/uscode/text/28/1361',
  apa: 'https://www.law.cornell.edu/uscode/text/5/706'
};
export const servicePages = [
  {
    slug: 'fiance-visas',
    en: {
      title: 'K-1 Fiancé & Partner Visa Lawyers | Vanderwall Immigration',
      description: 'Planning a life together in the U.S.? Get help with K-1 fiancé visas, spouse visa options and the next green card steps. Book a free intake appointment.',
      eyebrow: 'K-1 fiancé visas · Immigration help for couples',
      heading: 'Your future together deserves a clear immigration plan.',
      lead: 'Ready to bring your fiancé to the United States? Already married and comparing your options? Vanderwall Immigration helps you understand the path ahead, prepare your case and take the next step together.',
      checks: ['A plan for your relationship, your timeline and your next chapter.', 'Help organizing relationship evidence and visa paperwork.', 'English and Spanish support from offices in Beaverton and Salem.'],
      formTitle: 'Let’s talk about your future together',
      questions: [
        ['Which best describes your relationship?', ['Engaged / planning to marry — interested in a K-1', 'Already married — interested in a spouse visa', 'Entered with a K-1 and now need a green card', 'Not sure which path fits us']],
        ['Where is the partner who needs immigration help?', ['Outside the United States', 'Inside the United States', 'Not sure how to describe our situation']]
      ],
      servicesTitle: 'From “which visa?” to a plan you understand',
      servicesLead: 'You should know what comes next before making life-changing plans.',
      services: [
        ['Choose the right starting point', 'Review your relationship, citizenship and immigration history before committing to a filing strategy.'],
        ['Build a well-supported case', 'Get help bringing your documents and relationship story together into a consistent application.'],
        ['Prepare for the next stage', 'Understand the consular process and plan ahead for the green card application after marriage.']
      ],
      stanceTitle: 'Fiancé visa or spouse visa? Start with your situation.',
      stanceLead: 'Searching for a “partner visa” can lead to very different answers. Your marital status and your partner’s location help determine which process to discuss.',
      cards: [
        ['Engaged, with a partner abroad', 'A K-1 is for the foreign fiancé of a U.S. citizen. Both must be free to marry and intend to marry within 90 days of K-1 entry.'],
        ['Already married', 'Discuss a spouse immigrant visa, such as CR-1 or IR-1 for a U.S. citizen’s spouse. Living together alone does not establish a qualifying marriage.'],
        ['Your partner is already in the U.S.', 'Ask whether adjustment of status is available before deciding to travel or start a different application.']
      ],
      stanceCta: 'Talk through our options',
      faqs: [
        ['Do we have to have met in person?', 'Generally, you must have met in person during the two years before filing the K-1 petition. Limited waivers exist. Discuss your circumstances before assuming an exception applies.', sources.fiance],
        ['Does a K-1 automatically include a green card?', 'No. After marrying the U.S. citizen petitioner within 90 days of entry, the foreign spouse must separately apply for adjustment of status and meet its requirements.', sources.eligibility],
        ['What if my partner is a permanent resident?', 'K-1 sponsorship requires U.S. citizenship. If your partner has a green card, discuss marriage-based immigration options and visa availability with an attorney.', sources.fiance],
        ['Can I work as soon as I arrive?', 'Do not assume arrival or a pending application authorizes employment. Ask about the employment authorization you need and how to plan for the period before you can work.', sources.work],
        ['How long will it take?', 'Timing varies by case and government processing. Ask us to discuss the stages and planning considerations for your situation; we cannot promise an approval date.'],
        ['What should we prepare for an attorney consultation?', 'Bring identification, relationship records, prior marriage documents if applicable, and any immigration notices. You do not need to upload documents to book an intake appointment.']
      ],
      finalTitle: 'Start planning your life together.',
      finalLead: 'You do not need to know which form to file before contacting us. Start with a free intake appointment and learn the next steps.',
      related: ['Already in the U.S.? Explore adjustment of status', '/adjustment-of-status/']
    },
    es: {
      title: 'Abogados de Visas K-1 para Prometidos y Parejas | Vanderwall Immigration',
      description: '¿Planean una vida juntos en EE. UU.? Ayuda con visas K-1, opciones para cónyuges y los próximos pasos hacia la residencia. Reserve una cita gratuita de admisión.',
      eyebrow: 'Visas K-1 para prometidos · Inmigración para parejas',
      heading: 'Su futuro juntos merece un plan migratorio claro.',
      lead: '¿Quiere traer a su prometido(a) a Estados Unidos? ¿Ya están casados y están comparando opciones? Vanderwall Immigration le ayuda a entender el camino, preparar su caso y dar el siguiente paso en pareja.',
      checks: ['Un plan que tenga en cuenta su relación, sus tiempos y su futuro.', 'Ayuda para organizar las pruebas de su relación y los documentos.', 'Atención en español e inglés, con oficinas en Beaverton y Salem.'],
      formTitle: 'Hablemos de su futuro juntos',
      questions: [
        ['¿Cuál opción describe mejor su relación?', ['Estamos comprometidos o planeamos casarnos — visa K-1', 'Ya estamos casados — visa para cónyuge', 'Entré con una K-1 y ahora necesito la residencia', 'No sabemos qué opción nos corresponde']],
        ['¿Dónde está la persona que necesita ayuda migratoria?', ['Fuera de Estados Unidos', 'Dentro de Estados Unidos', 'No sé cómo describir nuestra situación']]
      ],
      servicesTitle: 'De las dudas sobre visas a un plan claro',
      servicesLead: 'Conozca los próximos pasos antes de tomar decisiones que cambiarán su vida.',
      services: [
        ['Elegir por dónde empezar', 'Revisar su relación, ciudadanía e historial migratorio antes de elegir una estrategia.'],
        ['Preparar un caso bien documentado', 'Recibir ayuda para reunir sus documentos y presentar la historia de su relación de manera coherente.'],
        ['Prepararse para la siguiente etapa', 'Entender el proceso consular y planear la solicitud de residencia después del matrimonio.']
      ],
      stanceTitle: '¿Visa de prometido o de cónyuge? Depende de su situación.',
      stanceLead: 'Buscar una “visa para pareja” puede llevar a respuestas muy distintas. Su estado civil y la ubicación de su pareja ayudan a determinar qué proceso considerar.',
      cards: [
        ['Comprometidos y con una persona en el extranjero', 'La K-1 es para el prometido extranjero de un ciudadano estadounidense. Ambos deben poder casarse legalmente y tener intención de hacerlo dentro de los 90 días de la entrada con K-1.'],
        ['Ya están casados', 'Pregunte por una visa de inmigrante para cónyuge, como CR-1 o IR-1 para el cónyuge de un ciudadano. Vivir juntos, por sí solo, no establece un matrimonio válido para este trámite.'],
        ['Su pareja ya está en Estados Unidos', 'Consulte si puede solicitar un ajuste de estatus antes de decidir viajar o iniciar otro trámite.']
      ],
      stanceCta: 'Hablar de nuestras opciones',
      faqs: [
        ['¿Tenemos que habernos conocido en persona?', 'Generalmente deben haberse visto en persona durante los dos años anteriores a la petición K-1. Existen excepciones limitadas que requieren una exención. Consulte antes de suponer que califica.', sources.fiance],
        ['¿La K-1 incluye automáticamente la residencia?', 'No. Después de casarse con el ciudadano peticionario dentro de los 90 días de su entrada, el cónyuge extranjero debe solicitar el ajuste de estatus por separado y cumplir sus requisitos.', sources.eligibility],
        ['¿Y si mi pareja es residente permanente?', 'Para patrocinar una K-1 se requiere ciudadanía estadounidense. Si su pareja tiene residencia permanente, consulte las opciones por matrimonio y la disponibilidad de visas.', sources.fiance],
        ['¿Puedo trabajar al llegar?', 'No suponga que su llegada o una solicitud pendiente le autorizan a trabajar. Pregunte qué autorización de empleo necesita y cómo planear el tiempo antes de poder trabajar.', sources.work],
        ['¿Cuánto tarda el proceso?', 'Depende del caso y de los tiempos del gobierno. Podemos hablar de las etapas y de lo que debe considerar al planear; no podemos prometer una fecha de aprobación.'],
        ['¿Qué debemos preparar para la consulta con un abogado?', 'Identificación, pruebas de la relación, documentos de matrimonios anteriores si corresponde y avisos migratorios. No necesita subir documentos para reservar la cita de admisión.']
      ],
      finalTitle: 'Empiecen a planear su vida juntos.',
      finalLead: 'No necesita saber qué formulario presentar para contactarnos. Empiece con una cita gratuita de admisión y conozca los próximos pasos.',
      related: ['¿Ya está en EE. UU.? Conozca el ajuste de estatus', '/es/adjustment-of-status/']
    }
  },
  {
    slug: 'adjustment-of-status',
    en: {
      title: 'I-485 Adjustment of Status Lawyers | Vanderwall Immigration',
      description: 'Already in the U.S. and considering a green card? Get help reviewing eligibility, preparing Form I-485 and planning your next steps. Free intake appointment.',
      eyebrow: 'Form I-485 · Adjustment of status attorneys',
      heading: 'Build your future here. Understand your green card options.',
      lead: 'If you are already in the United States, adjustment of status may let you apply for permanent residence here. Vanderwall Immigration helps you understand eligibility and prepare for the steps ahead.',
      checks: ['An eligibility review before you commit to filing.', 'Help with the I-485 application and supporting evidence.', 'Clear guidance in English or Spanish, from preparation to interview.'],
      formTitle: 'Let’s talk about your green card',
      questions: [
        ['What do you need help with?', ['Green card through marriage or family', 'Adjustment after entering with a K-1 fiancé visa', 'An I-485 already filed / a USCIS notice', 'Another basis for adjustment of status', 'Not sure whether I qualify']],
        ['Where is the person applying for a green card?', ['Inside the United States', 'Outside the United States', 'Not sure which process applies']]
      ],
      servicesTitle: 'More than a form. A plan for your case.',
      servicesLead: 'Get help connecting your immigration history, supporting documents and next steps.',
      services: [
        ['Understand eligibility first', 'Review your entry history, immigration category and potential obstacles before filing.'],
        ['Prepare the application', 'Get help assembling the I-485 and supporting evidence, with attention to consistency and completeness.'],
        ['Know what comes next', 'Prepare for an interview if required and understand what a USCIS request means for your case.']
      ],
      stanceTitle: 'Before you file, get answers to the questions that matter.',
      stanceLead: 'Your family, work and travel plans depend on more than a receipt notice. Make room for those questions at the start.',
      cards: [
        ['Can I apply from inside the U.S.?', 'Eligibility depends on your category, entry history, visa availability and other requirements. Marriage alone does not make everyone eligible.'],
        ['What documents belong in my packet?', 'Ask about the petition, financial sponsorship and medical documentation that apply to your case. Missing required items can hold up a filing.'],
        ['What happens while I wait?', 'Discuss employment authorization and travel before making commitments. Filing an I-485 does not itself give permission to work or travel.']
      ],
      stanceCta: 'Discuss my next step',
      faqs: [
        ['What is Form I-485?', 'It is the application to adjust to permanent resident status while in the United States. It is different from a family petition, such as Form I-130, which establishes the qualifying relationship.', sources.filing],
        ['Can I file the I-130 and I-485 together?', 'In eligible cases, yes. An attorney can review whether your category and visa availability permit concurrent filing.', sources.filing],
        ['What if I overstayed or entered without inspection?', 'The rules and exceptions depend on your history and category. An overstay and entry without inspection are different issues. Have an attorney review your circumstances before filing.', sources.eligibility],
        ['Can I work while my I-485 is pending?', 'You need valid employment authorization. Eligible adjustment applicants can request a work permit, but a pending I-485 alone does not authorize employment.', sources.work],
        ['Can I travel outside the United States?', 'Departure without advance parole generally abandons a pending adjustment application, with limited exceptions. Have an attorney review your status and travel plans before leaving.', sources.filing],
        ['Do I need a medical exam with my application?', 'If USCIS requires Form I-693 or a partial I-693 for your filing, it must accompany the I-485. Ask about the requirements for your category before submitting the packet.', sources.medical],
        ['How long will my case take?', 'There is no single timeline for every I-485. Case details and government processing affect the wait. We can discuss preparation and next steps without promising a decision date.']
      ],
      finalTitle: 'Take the next step toward your future here.',
      finalLead: 'Whether you are getting started or already have a USCIS notice, book a free intake appointment to discuss the next steps.',
      related: ['Planning to bring a fiancé to the U.S.? Explore K-1 visas', '/fiance-visas/']
    },
    es: {
      title: 'Abogados de Ajuste de Estatus I-485 | Vanderwall Immigration',
      description: '¿Está en EE. UU. y quiere solicitar la residencia? Ayuda para revisar su elegibilidad, preparar el I-485 y planear los próximos pasos. Cita gratuita de admisión.',
      eyebrow: 'Formulario I-485 · Abogados de ajuste de estatus',
      heading: 'Construya su futuro aquí. Conozca sus opciones de residencia.',
      lead: 'Si ya está en Estados Unidos, el ajuste de estatus podría permitirle solicitar la residencia permanente aquí. Vanderwall Immigration le ayuda a entender si cumple los requisitos y a preparar los siguientes pasos.',
      checks: ['Revisión de su elegibilidad antes de decidir presentar la solicitud.', 'Ayuda con el formulario I-485 y las pruebas de respaldo.', 'Orientación clara en español o inglés, desde la preparación hasta la entrevista.'],
      formTitle: 'Hablemos de su residencia',
      questions: [
        ['¿En qué necesita ayuda?', ['Residencia por matrimonio o petición familiar', 'Ajuste después de entrar con visa K-1', 'Un I-485 ya presentado o un aviso de USCIS', 'Otro motivo para solicitar el ajuste de estatus', 'No sé si cumplo los requisitos']],
        ['¿Dónde está la persona que solicita la residencia?', ['Dentro de Estados Unidos', 'Fuera de Estados Unidos', 'No sé qué proceso corresponde']]
      ],
      servicesTitle: 'Más que un formulario. Un plan para su caso.',
      servicesLead: 'Reciba ayuda para organizar su historial migratorio, sus documentos y los próximos pasos.',
      services: [
        ['Entender primero su elegibilidad', 'Revisar su entrada al país, categoría migratoria y posibles obstáculos antes de presentar la solicitud.'],
        ['Preparar la solicitud', 'Recibir ayuda con el I-485 y las pruebas de respaldo, prestando atención a que sean completas y coherentes.'],
        ['Conocer lo que sigue', 'Prepararse para una entrevista si se requiere y entender qué significa una solicitud de USCIS para su caso.']
      ],
      stanceTitle: 'Antes de presentar, aclare las preguntas importantes.',
      stanceLead: 'Sus planes de familia, trabajo y viajes dependen de más que un aviso de recibo. Hable de esas dudas desde el principio.',
      cards: [
        ['¿Puedo solicitar desde Estados Unidos?', 'Depende de su categoría, historial de entrada, disponibilidad de visas y otros requisitos. Casarse no significa que toda persona pueda ajustar su estatus.'],
        ['¿Qué documentos debo incluir?', 'Pregunte qué petición, patrocinio económico y documentos médicos corresponden a su caso. La falta de documentos requeridos puede retrasar el trámite.'],
        ['¿Qué pasa mientras espero?', 'Consulte sobre permisos de trabajo y viajes antes de hacer planes. Presentar el I-485 no otorga por sí solo autorización para trabajar o viajar.']
      ],
      stanceCta: 'Hablar de mi próximo paso',
      faqs: [
        ['¿Qué es el formulario I-485?', 'Es la solicitud para ajustar su estatus al de residente permanente dentro de Estados Unidos. Es distinto de una petición familiar, como el I-130, que establece el vínculo familiar correspondiente.', sources.filing],
        ['¿Puedo presentar el I-130 y el I-485 juntos?', 'Sí, en casos elegibles. Un abogado puede revisar si su categoría y la disponibilidad de visas permiten presentarlos al mismo tiempo.', sources.filing],
        ['¿Qué pasa si excedí mi estadía o entré sin inspección?', 'Las reglas y excepciones dependen de su historial y categoría. Exceder una estadía y entrar sin inspección son situaciones distintas. Consulte su caso con un abogado antes de presentar.', sources.eligibility],
        ['¿Puedo trabajar mientras mi I-485 está pendiente?', 'Necesita una autorización de empleo válida. Los solicitantes elegibles pueden pedir un permiso de trabajo, pero tener un I-485 pendiente no autoriza por sí solo a trabajar.', sources.work],
        ['¿Puedo viajar fuera de Estados Unidos?', 'Salir sin permiso adelantado de viaje generalmente implica abandonar la solicitud pendiente, con excepciones limitadas. Consulte su estatus y sus planes con un abogado antes de salir.', sources.filing],
        ['¿Debo incluir el examen médico con la solicitud?', 'Si USCIS exige el I-693 completo o parcial para su trámite, debe incluirlo con el I-485. Consulte los requisitos de su categoría antes de enviar los documentos.', sources.medical],
        ['¿Cuánto tardará mi caso?', 'No hay un plazo único para todos los I-485. Influyen los detalles del caso y los tiempos del gobierno. Podemos hablar de la preparación y los próximos pasos sin prometer una fecha de decisión.']
      ],
      finalTitle: 'Dé el próximo paso hacia su futuro aquí.',
      finalLead: 'Ya sea que esté empezando o tenga un aviso de USCIS, reserve una cita gratuita de admisión para hablar de los próximos pasos.',
      related: ['¿Quiere traer a su prometido(a)? Conozca la visa K-1', '/es/fiance-visas/']
    }
  },
  {
    slug: 'tourist-visa',
    // Placeholder form IDs point to the existing Google General Ad intake forms until
    // Samuel sends service-specific Lawmatics form IDs per the New Cases briefing.
    book: {
      en: { formId: '8c824c55-e3b4-433b-ba13-23c1598e96a5', title: 'Book a free appointment about your tourist visa case' },
      es: { formId: 'e5de6d79-14ee-4b31-98c9-0f3defac6c7b', title: 'Reserve una cita gratuita para su caso de visa de turista' }
    },
    en: {
      title: 'B-1/B-2 Tourist Visa Lawyers | Vanderwall Immigration',
      description: 'Bringing a parent or relative to visit? Get help preparing the DS-160 and the consular interview, including cases with a prior refusal. Free intake appointment.',
      eyebrow: 'B-1/B-2 visitor visas · Interview preparation',
      heading: 'Bring your family here for the moments that matter.',
      lead: 'A wedding, a birth, a graduation, the holidays. If you are helping a parent or relative apply for a U.S. visitor visa, Vanderwall Immigration prepares the DS-160 and the interview so your loved one walks in ready. We give you an honest assessment before you apply.',
      disclaimer: 'Vanderwall Immigration is a private immigration law firm and is not affiliated with USCIS, the U.S. Department of State, or any U.S. government agency.',
      checks: ['DS-160 prepared with your relative, not just reviewed.', 'Interview coaching in English or Spanish before the appointment.', 'Experience with prior refusals, past overstays and complex histories.'],
      formTitle: 'Tell us who you want to bring',
      questions: [
        ['Who is coming to visit the United States?', ['A parent', 'A spouse or partner', 'A child (minor)', 'An adult son or daughter', 'A sibling', 'Another relative or close friend', 'I am the applicant myself']],
        ['Has this person applied for a U.S. visitor visa before?', ['Never applied', 'Applied and was approved before', 'Was refused (214(b) or another reason)', 'Not sure']]
      ],
      servicesTitle: 'A visitor visa, prepared the right way',
      servicesLead: 'What you file, what you say and what you bring all matter. We help with each.',
      services: [
        ['Standard preparation', 'DS-160 completed together, document checklist for your relative, and a focused interview prep session.'],
        ['Complex histories', 'Prior refusals, past overstays, deportation history or other issues that need honest work before the next application.'],
        ['Re-application after a refusal', 'Review what happened at the last interview and plan what has to change before trying again.']
      ],
      stanceTitle: 'A tourist visa is decided in minutes. The preparation decides the outcome.',
      stanceLead: 'A consular officer reads the DS-160, hears a short interview and decides. We help the family member who is paying ask the right questions before paying government fees.',
      cards: [
        ['You are the one paying', 'In most cases a U.S.-based relative hires us. The applicant is abroad, but the person organizing the case is here. The intake conversation is with you.'],
        ['214(b) is not a rejection of the person', 'A 214(b) refusal means the applicant did not overcome the presumption that they intend to immigrate. It is not permanent, but reapplying without changing anything rarely works.'],
        ['One interview, several applicants', 'Adults often attend separate interviews. A child can be interviewed with a parent. We plan for the family group, not just one applicant.']
      ],
      stanceCta: 'Talk to intake about my relative',
      faqs: [
        ['Can you guarantee the visa will be approved?', 'No attorney can promise a tourist visa approval. The consular officer decides. We prepare the DS-160, the documents and the interview so your relative gives their strongest, truthful answer.', sources.visitor],
        ['What does a 214(b) refusal mean?', 'The officer was not convinced the applicant will return home after visiting. It is the most common tourist visa refusal and is not a lifetime ban. Discuss what changed since the last interview before reapplying.', sources.refusal214b],
        ['Does a past overstay or immigration history matter?', 'Yes. Past overstays, prior removals, pending immigration petitions and certain criminal history affect how an officer reads the application. Have an attorney review the full history before paying fees.', sources.visitor],
        ['Can an attorney attend the consular interview?', 'No. Consular interviews are conducted by the officer with the applicant. Our help is in the preparation and the honesty of the application.', sources.visitor],
        ['How long is a visitor visa valid?', 'Visitor visa validity and admission periods are set by the consulate and CBP. Do not assume an approved visa means a long stay. Ask about expected length of stay before planning travel.', sources.visitor],
        ['What should we prepare for the intake appointment?', 'The applicant’s basic information, any prior U.S. visa history, a short description of the visit and travel plans, and any paperwork from prior refusals. You do not need the DS-160 completed to book an intake appointment.']
      ],
      finalTitle: 'Give your family the best chance before you file.',
      finalLead: 'Book a free intake appointment to talk through the applicant, the trip and any prior history, in English or Spanish.',
      related: ['Does your relative already have an interview scheduled? Interview preparation', '/interview-prep/']
    },
    es: {
      title: 'Abogados de Visa de Turista B-1/B-2 | Vanderwall Immigration',
      description: '¿Quiere traer a un familiar de visita? Ayuda para preparar el DS-160 y la entrevista consular, incluso con una negativa previa. Cita gratuita de admisión.',
      eyebrow: 'Visas de turista B-1/B-2 · Preparación de entrevista',
      heading: 'Traiga a su familia para los momentos que importan.',
      lead: 'Una boda, un nacimiento, una graduación, las fiestas. Si está ayudando a un padre, madre o familiar a solicitar la visa de turista, Vanderwall Immigration prepara el DS-160 y la entrevista para que su ser querido llegue listo. Le damos una evaluación honesta antes de solicitar.',
      disclaimer: 'Vanderwall Immigration es un bufete privado de abogados de inmigración y no está afiliado a USCIS, al Departamento de Estado de EE. UU. ni a ninguna agencia del gobierno de EE. UU.',
      checks: ['DS-160 preparado junto con su familiar, no solo revisado.', 'Preparación de entrevista en inglés o español antes de la cita.', 'Experiencia con negativas previas, estadías excedidas e historiales complejos.'],
      formTitle: 'Cuéntenos a quién quiere traer',
      questions: [
        ['¿Quién vendrá de visita a Estados Unidos?', ['Un padre o madre', 'Mi cónyuge o pareja', 'Un hijo o hija menor de edad', 'Un hijo o hija adulto', 'Un hermano o hermana', 'Otro familiar o amigo cercano', 'Yo soy la persona que solicita']],
        ['¿Esta persona ha solicitado antes una visa de turista?', ['Nunca ha solicitado', 'Ya fue aprobada antes', 'Fue negada (214(b) u otra razón)', 'No estoy seguro(a)']]
      ],
      servicesTitle: 'Una visa de turista, preparada como debe ser',
      servicesLead: 'Lo que presenta, lo que dice y lo que lleva importan. Le ayudamos con cada parte.',
      services: [
        ['Preparación estándar', 'DS-160 completado junto con su familiar, lista de documentos y sesión de preparación para la entrevista.'],
        ['Historiales complejos', 'Negativas previas, estadías excedidas, historial de deportación u otros temas que requieren trabajo honesto antes de volver a solicitar.'],
        ['Reaplicación tras una negativa', 'Revisamos qué ocurrió en la entrevista anterior y planeamos qué debe cambiar antes de volver a intentarlo.']
      ],
      stanceTitle: 'La visa se decide en minutos. La preparación decide el resultado.',
      stanceLead: 'El oficial consular lee el DS-160, hace una entrevista corta y decide. Le ayudamos al familiar que está pagando a hacer las preguntas correctas antes de pagar las tarifas del gobierno.',
      cards: [
        ['Usted es quien paga', 'En la mayoría de los casos quien nos contrata es un familiar en Estados Unidos. El solicitante está fuera, pero la persona que organiza el caso está aquí. La cita de admisión es con usted.'],
        ['214(b) no es un rechazo a la persona', 'Una negativa 214(b) significa que el solicitante no logró demostrar que piensa regresar. No es permanente, pero volver a solicitar sin cambiar nada rara vez funciona.'],
        ['Una entrevista, varios solicitantes', 'Los adultos suelen tener entrevistas separadas. Un menor puede ser entrevistado junto a un padre o madre. Planeamos para el grupo familiar, no solo para un solicitante.']
      ],
      stanceCta: 'Hablar con admisión sobre mi familiar',
      faqs: [
        ['¿Pueden garantizar la aprobación de la visa?', 'Ningún abogado puede prometer la aprobación de una visa de turista. El oficial consular decide. Preparamos el DS-160, los documentos y la entrevista para que su familiar dé su mejor respuesta, con honestidad.', sources.visitor],
        ['¿Qué significa una negativa 214(b)?', 'El oficial no quedó convencido de que el solicitante regresará después de visitar. Es la negativa de turista más común y no es una prohibición permanente. Hable de qué ha cambiado desde la última entrevista antes de volver a solicitar.', sources.refusal214b],
        ['¿Importa una estadía excedida o historial migratorio?', 'Sí. Estadías excedidas, remociones previas, peticiones migratorias pendientes y cierto historial penal afectan cómo lee el caso un oficial. Pida que un abogado revise todo el historial antes de pagar tarifas.', sources.visitor],
        ['¿Puede un abogado acompañar la entrevista consular?', 'No. Las entrevistas consulares las hace el oficial con el solicitante. Nuestra ayuda está en la preparación y en la honestidad de la solicitud.', sources.visitor],
        ['¿Cuánto tiempo dura una visa de turista?', 'La validez de la visa y el tiempo de admisión los determinan el consulado y CBP. No asuma que una visa aprobada significa una estadía larga. Pregunte por el tiempo esperado antes de planear el viaje.', sources.visitor],
        ['¿Qué debemos preparar para la cita de admisión?', 'Los datos básicos del solicitante, su historial de visas estadounidenses previas, una descripción corta del viaje y cualquier documentación de negativas anteriores. No necesita tener el DS-160 completado para reservar la cita de admisión.']
      ],
      finalTitle: 'Dele a su familia la mejor oportunidad antes de solicitar.',
      finalLead: 'Reserve una cita gratuita de admisión para hablar del solicitante, del viaje y de cualquier historial previo, en inglés o español.',
      related: ['¿Su familiar ya tiene entrevista programada? Preparación de entrevista', '/es/interview-prep/']
    }
  },
  {
    slug: 'interview-prep',
    // Placeholder form IDs; swap for service-specific Lawmatics IDs when Samuel sends them.
    book: {
      en: { formId: '8c824c55-e3b4-433b-ba13-23c1598e96a5', title: 'Book a free appointment about your interview' },
      es: { formId: 'e5de6d79-14ee-4b31-98c9-0f3defac6c7b', title: 'Reserve una cita gratuita para su entrevista' }
    },
    en: {
      title: 'USCIS Interview Preparation & Attorney Attendance | Vanderwall Immigration',
      description: 'Interview coming up in Portland? Walk in prepared, with an attorney beside you if you choose. Marriage green card, citizenship and other USCIS interviews. Free intake.',
      eyebrow: 'Interview preparation · Attorney at the interview',
      heading: 'Walk into your interview prepared, and not alone.',
      lead: 'If you have a USCIS or consular interview scheduled, the next few weeks matter more than the rest of the case. Vanderwall Immigration prepares you for the questions, the documents and the day, with an experienced attorney who can attend the Portland USCIS interview with you.',
      checks: ['Dedicated preparation session covering questions, documents and conduct.', 'Attorney attendance at your Portland USCIS interview, in person.', 'Help for cases you or someone else filed, not just our own clients.'],
      formTitle: 'Tell us about your interview',
      questions: [
        ['What type of interview is scheduled?', ['Marriage-based green card', 'Other family-based green card', 'Naturalization (citizenship)', 'Adjustment of status interview', 'Consular interview (outside the U.S.)', 'Another USCIS interview', 'No interview yet — I expect one soon']],
        ['What kind of support do you want?', ['Preparation session only', 'Attorney attendance at the interview', 'Preparation and attorney attendance', 'Not sure yet']]
      ],
      servicesTitle: 'Three ways we help before an interview',
      servicesLead: 'Pick what you need. Many people choose both preparation and attorney attendance.',
      services: [
        ['Preparation session', 'A focused meeting that covers likely questions, document organization and how to handle unexpected questions, in English or Spanish.'],
        ['Attorney at the interview', 'An experienced attorney attends with you at the Portland USCIS office, observes, protects the record and helps clarify questions.'],
        ['Full preparation plus attendance', 'The most common choice for marriage green card interviews. Prepare together first, then walk in with your attorney beside you.']
      ],
      stanceTitle: 'Interviews are short, time-sensitive and hard to redo.',
      stanceLead: 'A rescheduled interview costs weeks, sometimes months. A poorly handled one can be worse. Preparation is not optional work.',
      cards: [
        ['You filed on your own', 'You are not required to be our client to hire us for the interview. We can prepare and attend even when we did not file the case.'],
        ['You filed with someone else', 'If your filing was prepared by another attorney or a non-attorney, we can still prepare you for the interview. Bring the full file to the intake appointment.'],
        ['Your interview is close', 'Interviews are time-sensitive. Tell our intake team your interview date up front so they can prioritize scheduling and preparation time.']
      ],
      stanceCta: 'Call about my interview',
      faqs: [
        ['Where would the attorney attend the interview?', 'In person at the USCIS Portland field office. We do not currently travel to other field offices for attendance. Preparation sessions can be scheduled regardless of where the interview is.', sources.gcInterview],
        ['Can you prepare me for a consular interview overseas?', 'Yes. Attorneys do not attend consular interviews, but we can prepare the applicant for the questions, documents and conduct expected at the consulate.', sources.visitor],
        ['What should I bring to the interview?', 'USCIS asks for identification, originals of civil documents, evidence of your qualifying relationship or eligibility and any requested updates. Bring the full packet you filed, plus updates since filing.', sources.gcInterview],
        ['How long will my interview take?', 'Interviews vary widely. Marriage green card interviews commonly run 20 to 60 minutes, sometimes longer in complex cases. Plan the full day.', sources.gcInterview],
        ['What if I filed with a different attorney?', 'You can hire new counsel for the interview. Your prior attorney will need to be replaced on Form G-28 before interview day. Bring any representation paperwork to the intake appointment.'],
        ['What is a Stokes interview?', 'A separated marriage interview in which each spouse is asked the same questions apart. It is used when officers have concerns about the marriage. Preparation helps both spouses answer consistently and truthfully.', sources.gcInterview]
      ],
      finalTitle: 'Your interview is close. Preparation starts today.',
      finalLead: 'Book a free intake appointment and give us your interview date. We will tell you what we can do in the time you have.',
      related: ['Preparing for the next step? Adjustment of status', '/adjustment-of-status/']
    },
    es: {
      title: 'Preparación y Abogado para su Entrevista de USCIS | Vanderwall Immigration',
      description: '¿Tiene una entrevista próxima en Portland? Llegue preparado(a), con un abogado a su lado si lo desea. Entrevistas de residencia, ciudadanía y más. Cita gratuita de admisión.',
      eyebrow: 'Preparación de entrevista · Abogado presente en la entrevista',
      heading: 'Llegue preparado(a) a su entrevista, y no vaya solo(a).',
      lead: 'Si tiene una entrevista programada con USCIS o un consulado, las próximas semanas importan más que el resto del caso. Vanderwall Immigration le prepara para las preguntas, los documentos y el día, con un abogado con experiencia que puede acompañarle en la entrevista en el USCIS de Portland.',
      checks: ['Sesión dedicada que cubre preguntas, documentos y comportamiento.', 'Acompañamiento del abogado, en persona, en el USCIS de Portland.', 'Ayuda para casos que usted u otra persona presentó, no solo los nuestros.'],
      formTitle: 'Cuéntenos de su entrevista',
      questions: [
        ['¿Qué tipo de entrevista está programada?', ['Residencia por matrimonio', 'Residencia por otro familiar', 'Ciudadanía / naturalización', 'Entrevista de ajuste de estatus', 'Entrevista consular (fuera de EE. UU.)', 'Otra entrevista con USCIS', 'Aún sin fecha — la esperamos pronto']],
        ['¿Qué tipo de apoyo busca?', ['Solo sesión de preparación', 'Que el abogado me acompañe a la entrevista', 'Preparación y acompañamiento del abogado', 'No estoy seguro(a) todavía']]
      ],
      servicesTitle: 'Tres formas de apoyarle antes de una entrevista',
      servicesLead: 'Elija lo que necesita. Muchos eligen preparación y acompañamiento.',
      services: [
        ['Sesión de preparación', 'Reunión enfocada en las posibles preguntas, la organización de los documentos y cómo manejar preguntas inesperadas, en inglés o español.'],
        ['Abogado en la entrevista', 'Un abogado con experiencia le acompaña en persona en el USCIS de Portland, observa, protege el expediente y ayuda a aclarar preguntas.'],
        ['Preparación y acompañamiento', 'La opción más común para entrevistas de residencia por matrimonio. Primero preparamos juntos y luego entra con su abogado al lado.']
      ],
      stanceTitle: 'Las entrevistas son cortas, urgentes y difíciles de repetir.',
      stanceLead: 'Reprogramar una entrevista cuesta semanas, a veces meses. Hacerla mal puede ser peor. La preparación no es opcional.',
      cards: [
        ['Presentó su caso solo(a)', 'No tiene que ser nuestro cliente para contratarnos para la entrevista. Podemos preparar y acompañar aunque no hayamos presentado el caso.'],
        ['Otra persona preparó su caso', 'Si su solicitud la preparó otro abogado o un no abogado, podemos prepararle para la entrevista. Traiga todo el expediente a la cita de admisión.'],
        ['Su entrevista está cerca', 'Las entrevistas son urgentes. Dígale al equipo de admisión la fecha de su entrevista desde el inicio para priorizar el tiempo.']
      ],
      stanceCta: 'Llamar sobre mi entrevista',
      faqs: [
        ['¿Dónde acompañaría el abogado la entrevista?', 'En persona en la oficina de USCIS de Portland. Por ahora no viajamos a otras oficinas para acompañamiento. Las sesiones de preparación pueden programarse sin importar dónde sea la entrevista.', sources.gcInterview],
        ['¿Pueden prepararme para una entrevista consular en el extranjero?', 'Sí. Los abogados no asisten a las entrevistas consulares, pero sí podemos preparar al solicitante para las preguntas, los documentos y lo que se espera en el consulado.', sources.visitor],
        ['¿Qué debo llevar a la entrevista?', 'USCIS pide identificación, documentos originales, pruebas de la relación o elegibilidad y cualquier actualización solicitada. Lleve todo el paquete que presentó, más lo nuevo desde entonces.', sources.gcInterview],
        ['¿Cuánto dura mi entrevista?', 'Depende mucho del caso. Las entrevistas de residencia por matrimonio suelen durar de 20 a 60 minutos, a veces más en casos complejos. Planee el día completo.', sources.gcInterview],
        ['¿Y si presenté mi caso con otro abogado?', 'Puede contratar un nuevo abogado para la entrevista. El abogado anterior debe ser sustituido en el formulario G-28 antes del día de la entrevista. Lleve cualquier documento de representación a la cita de admisión.'],
        ['¿Qué es una entrevista Stokes?', 'Es una entrevista de matrimonio en la que cada cónyuge responde por separado las mismas preguntas. Se usa cuando el oficial tiene dudas sobre el matrimonio. La preparación ayuda a responder con coherencia y con la verdad.', sources.gcInterview]
      ],
      finalTitle: 'Su entrevista está cerca. La preparación empieza hoy.',
      finalLead: 'Reserve una cita gratuita de admisión y díganos la fecha de su entrevista. Le diremos qué podemos hacer en el tiempo que queda.',
      related: ['¿Preparándose para el siguiente paso? Ajuste de estatus', '/es/adjustment-of-status/']
    }
  },
  {
    slug: 'mandamus',
    // Placeholder form IDs; swap for service-specific Lawmatics IDs when Samuel sends them.
    book: {
      en: { formId: '8c824c55-e3b4-433b-ba13-23c1598e96a5', title: 'Book a free appointment about your delayed case' },
      es: { formId: 'e5de6d79-14ee-4b31-98c9-0f3defac6c7b', title: 'Reserve una cita gratuita para su caso atrasado' }
    },
    en: {
      title: 'Mandamus Lawsuits for Delayed Immigration Cases | Vanderwall Immigration',
      description: 'Has your immigration case waited far past posted processing times? A mandamus lawsuit asks a federal judge to compel a decision. Free intake appointment.',
      eyebrow: 'Mandamus · Delayed USCIS, NVC and consular cases',
      heading: 'When your case has been waiting too long, a federal court can be asked to compel a decision.',
      lead: 'A mandamus lawsuit asks a federal judge to order USCIS, the National Visa Center or a U.S. consulate to decide an application that has been delayed far beyond normal processing times. It asks for a decision, not a particular outcome. If you have already tried status inquiries without progress, Vanderwall Immigration will review whether mandamus is appropriate for your case.',
      checks: ['Review of your processing history and whether the delay is unreasonable.', 'Federal-court filing for cases in Oregon and southwestern Washington.', 'Honest advice: mandamus is not right for every delayed case.'],
      formTitle: 'Tell us about the delay',
      questions: [
        ['Which type of case is delayed?', ['Green card / I-485', 'I-751 removal of conditions', 'Naturalization / N-400', 'Family petition / I-130', 'Case at NVC or a U.S. consulate', 'Administrative processing (221(g))', 'Another delayed case']],
        ['How far past the posted processing time has it been?', ['Less than 3 months', '3 to 6 months', '6 to 12 months', 'More than 12 months', 'Not sure']]
      ],
      servicesTitle: 'Mandamus, from case review to filing',
      servicesLead: 'Not every delay justifies a lawsuit. Here is how we work through yours.',
      services: [
        ['Delay review', 'Check your processing times, past inquiries and immigration history to decide whether a mandamus complaint is likely to move your case.'],
        ['Mandamus complaint', 'Draft and file the federal-court complaint against the responsible agency when the delay has become legally unreasonable.'],
        ['Contested litigation', 'If the government contests the case or raises other issues, continue the litigation to seek a decision from the court.']
      ],
      stanceTitle: 'A lawsuit for a decision. Not a guarantee of approval.',
      stanceLead: 'Mandamus asks a judge to order the agency to decide, within a reasonable time. It does not tell the agency what to decide. We will not promise a result we cannot deliver.',
      cards: [
        ['You have already asked and waited', 'Mandamus is usually for people who have made status inquiries, contacted the Ombudsman or a Congressional office, and still have no decision.'],
        ['Your case is in Oregon or SW Washington', 'These cases are filed in federal court. We start with the districts we are set up to file in. Ask about other jurisdictions during intake before planning.'],
        ['A family member can join the complaint', 'Sometimes a delayed case affects several related applications. A joint complaint can be appropriate when applicants share the same delay.']
      ],
      stanceCta: 'Discuss my delay',
      faqs: [
        ['What is a mandamus lawsuit?', 'A federal-court action under 28 U.S.C. § 1361 and the Administrative Procedure Act asking the court to compel an agency to perform a duty it owes, such as deciding a long-pending application.', sources.mandamusStatute],
        ['Will the court tell USCIS to approve my case?', 'No. Mandamus asks the court to compel a decision within a reasonable time. The agency still decides whether the answer is approval, denial or further request.', sources.apa],
        ['How long is “unreasonable”?', 'There is no fixed rule. Courts weigh the agency’s posted processing times, the applicant’s history, prior inquiries and the reasons for delay. Expect an honest assessment before filing.', sources.processingTimes],
        ['Will filing a lawsuit upset USCIS?', 'Agencies receive many mandamus actions each year. Filing a lawful complaint is not a reason for a negative decision on the merits. The attorneys you hire should still manage the litigation professionally.', sources.apa],
        ['Can I sue a consulate for a delayed visa?', 'Delays at a consulate, including cases in administrative processing under 221(g), sometimes support mandamus. The standards are different from a USCIS case. Have an attorney review before deciding.', sources.visitor],
        ['What about the Writ of Habeas Corpus?', 'Habeas corpus is a separate remedy used mainly in detention cases, not routine processing delays. Ask us about the right remedy for your situation at the intake appointment.']
      ],
      finalTitle: 'Has your case been waiting too long?',
      finalLead: 'Book a free intake appointment. We will review the timeline, your prior inquiries and whether mandamus is the right next step.',
      related: ['Case or packet that needs an attorney second opinion? File review', '/file-review/']
    },
    es: {
      title: 'Demandas de Mandamus por Casos Migratorios Atrasados | Vanderwall Immigration',
      description: '¿Su caso migratorio lleva mucho tiempo sin respuesta? Una demanda de mandamus pide a un juez federal exigir una decisión. Cita gratuita de admisión.',
      eyebrow: 'Mandamus · Casos atrasados en USCIS, NVC y consulados',
      heading: 'Cuando su caso lleva demasiado tiempo esperando, se puede pedir a una corte federal que exija una decisión.',
      lead: 'Una demanda de mandamus pide a un juez federal que ordene a USCIS, al National Visa Center o a un consulado decidir una solicitud atrasada mucho más allá de los tiempos normales. Pide una decisión, no un resultado en particular. Si ya ha hecho consultas de estatus sin avances, Vanderwall Immigration revisará si el mandamus es apropiado para su caso.',
      checks: ['Revisión de su historial de procesamiento y si la demora es irrazonable.', 'Presentación en corte federal para casos en Oregón y el suroeste de Washington.', 'Consejo honesto: el mandamus no es adecuado para toda demora.'],
      formTitle: 'Cuéntenos sobre la demora',
      questions: [
        ['¿Qué tipo de caso está atrasado?', ['Residencia / I-485', 'I-751 (eliminación de condiciones)', 'Ciudadanía / N-400', 'Petición familiar / I-130', 'Caso en NVC o un consulado de EE. UU.', 'Procesamiento administrativo (221(g))', 'Otro caso atrasado']],
        ['¿Cuánto tiempo ha pasado del tiempo normal de procesamiento?', ['Menos de 3 meses', 'Entre 3 y 6 meses', 'Entre 6 y 12 meses', 'Más de 12 meses', 'No estoy seguro(a)']]
      ],
      servicesTitle: 'Mandamus: del análisis a la presentación',
      servicesLead: 'No toda demora justifica una demanda. Así trabajamos la suya.',
      services: [
        ['Análisis de la demora', 'Revisamos los tiempos de procesamiento, las consultas previas y el historial migratorio para decidir si una demanda de mandamus puede mover su caso.'],
        ['Presentar la demanda', 'Redactamos y presentamos la demanda ante la corte federal contra la agencia responsable cuando la demora se vuelve irrazonable.'],
        ['Litigio contencioso', 'Si el gobierno se opone o plantea otros temas, continuamos el litigio para buscar una decisión del tribunal.']
      ],
      stanceTitle: 'Una demanda para una decisión. No una garantía de aprobación.',
      stanceLead: 'El mandamus pide al juez que ordene a la agencia decidir, en un tiempo razonable. No le dice a la agencia qué decidir. No prometemos resultados que no podemos cumplir.',
      cards: [
        ['Usted ya ha preguntado y esperado', 'El mandamus suele ser para quienes ya hicieron consultas de estatus, contactaron al Ombudsman o a un congresista y aún no tienen decisión.'],
        ['Su caso está en Oregón o el suroeste de Washington', 'Estos casos se presentan en corte federal. Empezamos con los distritos en los que estamos preparados para presentar. Pregunte por otras jurisdicciones durante la admisión antes de planear.'],
        ['Un familiar puede sumarse a la demanda', 'A veces una demora afecta a varias solicitudes relacionadas. Una demanda conjunta puede ser apropiada cuando los solicitantes comparten la misma demora.']
      ],
      stanceCta: 'Hablar de mi demora',
      faqs: [
        ['¿Qué es una demanda de mandamus?', 'Es una acción en corte federal bajo 28 U.S.C. § 1361 y la Ley de Procedimiento Administrativo (APA) que pide al tribunal exigir a una agencia cumplir con una obligación, como decidir una solicitud muy atrasada.', sources.mandamusStatute],
        ['¿La corte le ordenará a USCIS aprobar mi caso?', 'No. El mandamus pide al tribunal exigir una decisión en un tiempo razonable. La agencia sigue decidiendo si la respuesta es aprobación, negación o un requerimiento adicional.', sources.apa],
        ['¿Qué se considera “irrazonable”?', 'No hay una regla fija. Las cortes consideran los tiempos publicados por la agencia, el historial del solicitante, las consultas previas y las razones de la demora. Espere una evaluación honesta antes de presentar.', sources.processingTimes],
        ['¿Presentar una demanda molestará a USCIS?', 'Las agencias reciben muchas demandas de mandamus cada año. Presentar una demanda legal no es motivo para una decisión negativa sobre el fondo del caso. Aun así, el abogado debe manejar el litigio con profesionalismo.', sources.apa],
        ['¿Puedo demandar a un consulado por una visa atrasada?', 'Las demoras consulares, incluidos los casos en procesamiento administrativo 221(g), a veces permiten mandamus. Los estándares son distintos a los de un caso de USCIS. Consulte con un abogado antes de decidir.', sources.visitor],
        ['¿Y qué es el “Habeas Corpus”?', 'El habeas corpus es un recurso distinto, se usa principalmente en casos de detención, no para demoras de procesamiento normal. Pregúntenos sobre el recurso correcto para su situación en la cita de admisión.']
      ],
      finalTitle: '¿Su caso lleva demasiado tiempo esperando?',
      finalLead: 'Reserve una cita gratuita de admisión. Revisaremos la línea de tiempo, sus consultas previas y si el mandamus es el próximo paso correcto.',
      related: ['¿Necesita una segunda opinión sobre su caso? Revisión de expediente', '/es/file-review/']
    }
  },
  {
    slug: 'file-review',
    // Placeholder form IDs; swap for service-specific Lawmatics IDs when Samuel sends them.
    book: {
      en: { formId: '8c824c55-e3b4-433b-ba13-23c1598e96a5', title: 'Book a free appointment about your immigration file' },
      es: { formId: 'e5de6d79-14ee-4b31-98c9-0f3defac6c7b', title: 'Reserve una cita gratuita para revisar su expediente' }
    },
    en: {
      title: 'Immigration File Review & Second Opinion | Vanderwall Immigration',
      description: 'Filed on your own or with help you are no longer sure about? Get an attorney review of your immigration paperwork and clear next steps. Free intake appointment.',
      eyebrow: 'Immigration file review · Attorney second opinion',
      heading: 'Know where your case really stands.',
      lead: 'If you filed on your own, or if someone helped prepare your paperwork and you want an attorney’s eyes on it, Vanderwall Immigration will review what you have and tell you what we see. An honest read of your file, and the next step that actually fits your situation.',
      checks: ['Attorney review of the forms, evidence and notices you already have.', 'A clear explanation of where the case stands and what comes next.', 'Available in English or Spanish, with offices in Beaverton and Salem.'],
      formTitle: 'Tell us what you want reviewed',
      questions: [
        ['What have you filed or started?', ['One application (for example, I-130 or I-485)', 'A full packet (several forms together)', 'Not filed yet, but I have paperwork prepared', 'Not sure what to call it']],
        ['Who helped prepare it?', ['I prepared it myself', 'A document preparer or notario helped', 'Another attorney helped', 'Not sure']]
      ],
      servicesTitle: 'A review you can act on',
      servicesLead: 'Two levels of review. The right one depends on what you have.',
      services: [
        ['Single application review', 'An attorney reviews one form and its supporting documents, flags issues and explains what the next step looks like.'],
        ['Full packet review', 'An attorney reviews the complete filing, from the petition to the supporting evidence, and gives a written or verbal summary of findings.'],
        ['After the review', 'Decide whether to continue on your own, hire the firm for next steps or address the issues identified. No pressure to move forward.']
      ],
      stanceTitle: 'Clarity about what you have, without judgment about how it got here.',
      stanceLead: 'People get help from many places. What matters now is understanding what was filed and what the government will see. The review focuses forward, not back.',
      cards: [
        ['Filed on your own', 'Many people file an initial petition without a lawyer and want a check before the next step. A review tells you what is strong and what needs attention.'],
        ['Help from a non-attorney', 'Document preparers and notarios can complete forms but are not immigration attorneys. A review gives you an attorney’s assessment of what was prepared.'],
        ['Help from another attorney', 'A second opinion is normal in immigration, especially before an interview or after a difficult notice. You can ask for a review without changing representation.']
      ],
      stanceCta: 'Book a review',
      faqs: [
        ['What will the review tell me?', 'What forms were used, how the evidence lines up with the legal standards, where USCIS may ask questions, and the realistic next steps for your case.'],
        ['Will you tell me what my previous preparer did wrong?', 'The review focuses on your case going forward, not on criticizing anyone who helped before. If something must be corrected or disclosed, we explain it clearly.'],
        ['Do I have to hire the firm after the review?', 'No. The review stands on its own. If you want help with the next step, we can discuss representation. If not, you leave with information you can use.'],
        ['What should I bring to the review?', 'The forms you filed or prepared, any USCIS or consulate notices, identification, and a short summary of the timeline. Copies are fine.'],
        ['Can the review address a Request for Evidence (RFE) or NOID?', 'Yes. A targeted review can focus on what USCIS is asking and how a response should be built. Watch the deadline closely before booking.', sources.filing],
        ['Is the review confidential?', 'Yes, to the same extent as any attorney-client communication. The intake appointment is with our intake team; the attorney review happens separately and is subject to the usual confidentiality rules.']
      ],
      finalTitle: 'Know what you have before you take the next step.',
      finalLead: 'Book a free intake appointment. Tell us what you want reviewed and we will explain how the attorney review works.',
      related: ['Case delayed well past processing times? Mandamus', '/mandamus/']
    },
    es: {
      title: 'Revisión de Expediente Migratorio y Segunda Opinión | Vanderwall Immigration',
      description: '¿Presentó su caso solo(a) o con alguien de quien ya no está seguro(a)? Un abogado revisa sus documentos y le indica los próximos pasos. Cita gratuita de admisión.',
      eyebrow: 'Revisión de expediente migratorio · Segunda opinión de abogado',
      heading: 'Sepa dónde está realmente su caso.',
      lead: 'Si presentó su caso por su cuenta, o si alguien le ayudó a preparar los documentos y quiere que un abogado los revise, Vanderwall Immigration revisará lo que tiene y le dirá lo que vemos. Una lectura honesta de su expediente y el próximo paso que realmente se ajusta a su situación.',
      checks: ['Revisión por un abogado de los formularios, pruebas y avisos que ya tiene.', 'Explicación clara de dónde está el caso y qué sigue.', 'Disponible en inglés o español, con oficinas en Beaverton y Salem.'],
      formTitle: 'Cuéntenos qué quiere revisar',
      questions: [
        ['¿Qué ha presentado o comenzado a preparar?', ['Una sola solicitud (por ejemplo, I-130 o I-485)', 'Un paquete completo (varios formularios)', 'Aún no he presentado, pero tengo documentos preparados', 'No estoy seguro(a) de cómo llamarlo']],
        ['¿Quién le ayudó a prepararlo?', ['Lo preparé yo mismo(a)', 'Un preparador de documentos o notario me ayudó', 'Otro abogado me ayudó', 'No estoy seguro(a)']]
      ],
      servicesTitle: 'Una revisión sobre la que puede actuar',
      servicesLead: 'Dos niveles de revisión. El indicado depende de lo que tenga.',
      services: [
        ['Revisión de una solicitud', 'Un abogado revisa un formulario y sus documentos de respaldo, señala problemas y explica cómo se ve el próximo paso.'],
        ['Revisión de paquete completo', 'Un abogado revisa toda la presentación, desde la petición hasta las pruebas, y entrega un resumen verbal o por escrito.'],
        ['Después de la revisión', 'Decida si quiere continuar por su cuenta, contratarnos para los próximos pasos o atender los temas identificados. Sin presión para seguir.']
      ],
      stanceTitle: 'Claridad sobre lo que tiene, sin juzgar cómo llegó aquí.',
      stanceLead: 'Las personas reciben ayuda en muchos lugares. Lo que importa ahora es entender qué se presentó y qué verá el gobierno. La revisión mira hacia adelante, no hacia atrás.',
      cards: [
        ['Presentó su caso solo(a)', 'Muchas personas presentan una petición inicial sin abogado y quieren una revisión antes del siguiente paso. Le dice qué está sólido y qué necesita atención.'],
        ['Ayuda de un no abogado', 'Los preparadores de documentos y notarios pueden completar formularios, pero no son abogados de inmigración. La revisión le da una evaluación por un abogado de lo que se preparó.'],
        ['Ayuda de otro abogado', 'Pedir una segunda opinión es normal en inmigración, especialmente antes de una entrevista o después de un aviso difícil. Puede pedir una revisión sin cambiar de abogado.']
      ],
      stanceCta: 'Reservar una revisión',
      faqs: [
        ['¿Qué me dirá la revisión?', 'Qué formularios se usaron, cómo las pruebas se alinean con los estándares legales, dónde USCIS podría hacer preguntas y los próximos pasos realistas para su caso.'],
        ['¿Me dirán qué hizo mal mi preparador anterior?', 'La revisión se enfoca en el futuro de su caso, no en criticar a quien le ayudó antes. Si algo debe corregirse o informarse, lo explicamos con claridad.'],
        ['¿Tengo que contratar al despacho después de la revisión?', 'No. La revisión vale por sí sola. Si quiere ayuda con el siguiente paso, podemos hablar de representación. Si no, se va con información que puede usar.'],
        ['¿Qué debo llevar a la revisión?', 'Los formularios que presentó o preparó, cualquier aviso de USCIS o del consulado, identificación y un breve resumen de la línea de tiempo. Copias son suficientes.'],
        ['¿La revisión puede atender una Solicitud de Evidencia (RFE) o un NOID?', 'Sí. Una revisión enfocada puede concentrarse en lo que USCIS está pidiendo y cómo construir una respuesta. Vigile la fecha límite antes de reservar.', sources.filing],
        ['¿La revisión es confidencial?', 'Sí, en la misma medida que cualquier comunicación con un abogado. La cita de admisión es con nuestro equipo de admisión; la revisión por el abogado es aparte y está sujeta a las reglas normales de confidencialidad.']
      ],
      finalTitle: 'Sepa qué tiene antes de dar el próximo paso.',
      finalLead: 'Reserve una cita gratuita de admisión. Díganos qué quiere que revisemos y le explicaremos cómo funciona la revisión del abogado.',
      related: ['¿Caso atrasado muy por encima del tiempo normal? Mandamus', '/es/mandamus/']
    }
  }
];
