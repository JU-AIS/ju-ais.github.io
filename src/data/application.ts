// Where /apply sends its answers: a Google Form on our own account, the same way /partners/contact does.
// Empty action: the page shows what would be sent and sends nothing.
export const application = {
  action: '' as string,
  // Entry ids of the questions in the Google Form, one per key. Filled in when the form exists.
  entries: {
    name: '',
    email: '',
    school: '',
    programme: '',
    graduation: '',
    way: '',
    first: '',
    second: '',
    third: '',
    'areas-development': '',
    'areas-research': '',
    'areas-business': '',
    'areas-growth': '',
    'areas-tech': '',
    'projects-development': '',
    'projects-research': '',
    idea: '',
    hours: '',
    away: '',
    lead: '',
    link: '',
    note: '',
    consent: '',
  } as Record<string, string>,
};

export const schools = ['JTH', 'JIBS', 'HLK', 'HHJ'];
export const hours = ['1–2 hours', '3–5 hours', 'More than 5 hours', 'Not sure yet'];
export const maxGroups = 3;
