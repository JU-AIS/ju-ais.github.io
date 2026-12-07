// Where /apply sends its answers: a Google Form on our own account, the same way /partners/contact does.
export const application = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLScchuzr-nGUBI_-xib1EXTHJhJFEt39nN4nOOSlmXOwJgCn1A/formResponse' as string,
  // Entry ids of the questions in the Google Form, one per key. Created by create-apply-form.gs in tech-handover.
  entries: {
    name: 'entry.1349287761',
    email: 'entry.760697612',
    school: 'entry.1309665258',
    programme: 'entry.570388733',
    graduation: 'entry.237557221',
    way: 'entry.913924309',
    first: 'entry.1829866855',
    second: 'entry.1645969440',
    third: 'entry.1377735961',
    'areas-development': 'entry.1233754137',
    'areas-research': 'entry.26879897',
    'areas-business': 'entry.1439948791',
    'areas-growth': 'entry.458183452',
    'areas-tech': 'entry.683142137',
    'projects-development': 'entry.669985912',
    'projects-research': 'entry.475698454',
    idea: 'entry.789761386',
    hours: 'entry.924611534',
    away: 'entry.1534362980',
    lead: 'entry.1339259520',
    link: 'entry.1975021739',
    note: 'entry.1776616091',
    consent: 'entry.1230289640',
  } as Record<string, string>,
};

export const schools = ['JTH', 'JIBS', 'HLK', 'HHJ'];
export const hours = ['1–2 hours', '3–5 hours', 'More than 5 hours', 'Not sure yet'];
export const maxGroups = 3;
