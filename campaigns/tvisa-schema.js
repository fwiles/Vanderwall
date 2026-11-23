export function questions(es, answers) {
  return [
    { name: 'for', title: es ? '¿Nos contactas por ti o por otra persona?' : 'Are you contacting us for yourself or for someone else?', options: [['self', es ? 'Por mí' : 'For myself'], ['other', es ? 'Por otra persona' : 'For someone else']] },
    { name: 'location', title: answers.for === 'other' ? (es ? '¿La persona por la que preguntas está en Estados Unidos?' : "Is the person you're asking about in the United States?") : (es ? '¿Estás en Estados Unidos ahorita?' : 'Are you in the United States right now?'), options: [['yes', es ? 'Sí' : 'Yes'], ['no', 'No'], ...(answers.for === 'other' ? [['unsure', es ? 'No estoy seguro(a)' : 'Not sure']] : [])] },
    { name: 'consultation', title: es ? '¿Estarías dispuesto(a) a invertir $150 en una consulta de 45 minutos directamente con un abogado de inmigración para hablar de tu caso y tus opciones?' : 'Would you be willing to invest $150 in a 45-minute consultation directly with an immigration attorney to discuss your case and immigration options?', options: [
      ['ready', es ? 'Sí, estoy listo(a) para invertir $150 y hablar directamente con un abogado de inmigración.' : 'Yes, I am ready to invest $150 to speak directly with an immigration attorney about my case.'],
      ['later', es ? 'Me interesa una consulta pagada, pero todavía no estoy listo(a) para agendarla.' : 'I am open to a paid consultation, but I am not ready to schedule it yet.'],
      ['free', es ? 'Busco ayuda migratoria gratis o pro bono.' : 'I am looking for free or pro bono immigration assistance.']
    ] }
  ];
}
export const disqualified = answers => answers.location === 'no' || answers.consultation === 'free';
