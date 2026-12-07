// The five project groups as shown on /apply: one line, three paragraphs (purpose, how we work, who we are
// looking for), and the areas an applicant can tick.
export type Way = 'pool' | 'role';

export interface ProjectGroup {
  id: string;
  name: string;
  way: Way;
  line: string;
  text: [string, string, string];
  areas: string[];
  /** Examples only, shown for the talent pool groups. */
  projects?: { name: string; text: string }[];
}

export const ways: Record<Way, { title: string; label: string; text: string }> = {
  pool: {
    title: 'Join the talent pool',
    label: 'Talent pool',
    text: 'For students who want to work on AI projects. You tell us what interests you, and when a project starts we form a team of three to five from the pool, mixing schools and skills. From then on you are a team member of that project group.',
  },
  role: {
    title: 'Take an operational role',
    label: 'Operational role',
    text: 'For students who want to run a part of JU AIS. You join a project group as a team member and own a part of its work, such as our partnerships, our channels and events, or our platform.',
  },
};

export const groups: ProjectGroup[] = [
  {
    id: 'development',
    name: 'AI Development',
    way: 'pool',
    line: 'Take real problems from idea to working AI tool, in teams that mix schools.',
    text: [
      'AI Development builds what JU AIS is judged by. Events show what AI can do. This group proves what students can do with it, by delivering working tools for problems that real organisations have. The people who know a problem best, on a ward, in a classroom, on a factory floor, or in a finance team, are rarely the ones who get to build the answer. Here they are on the team.',
      'Project teams of three to five, each with a Team Lead, take one project from idea to working demo in short sprints over a semester. Briefs come from nonprofits, public organisations, companies, and members, and each has someone on the other side who expects a result. AI tools carry much of the technical work, which moves the hard part to understanding the problem, designing something people will use, and testing it until it holds. Its members also mentor at our build nights and lead the technical workshops, so what the teams learn reaches every member.',
      'We are looking for students who want their work used, not graded. Bring what you study, because a team of only builders ships the wrong thing. Experience with software counts, and so does knowing a field well enough to see where AI would change it. The standard is simple. You show up, you work in the open with your team, and you finish.',
    ],
    areas: [
      'Build features with AI tools',
      'Design the interface and user experience',
      'Test with users and gather feedback',
      'Bring knowledge from my own field',
      'Prototype with hardware',
      'Mentor at build nights and lead workshops',
    ],
    projects: [
      { name: 'Patient simulator', text: 'Nursing students practise patient conversations with an AI patient.' },
      { name: 'Reading-level rewriter', text: 'Paste a text and get it back at three reading levels.' },
      { name: 'AI pitch investor', text: 'Pitch a startup idea to an AI investor who asks the hard questions.' },
      { name: 'Company scout', text: 'AI reads regional companies’ websites and tells you what they do.' },
      { name: 'Voice-controlled robot', text: 'Give a small robot instructions in plain language.' },
      { name: 'Human or AI', text: 'A game for events where you guess which image the AI made.' },
    ],
  },
  {
    id: 'research',
    name: 'AI Research',
    way: 'pool',
    line: 'Read, test, and question AI through academic research, from medical imaging to AI policy.',
    text: [
      'AI Research is where JU AIS earns the right to have an opinion. Anyone can use a model. Fewer can say how it works, where it fails, and whether a claim about it holds up. This group reads the research, tests it, and reports what it finds, for the fields we are about to enter, from healthcare and teaching to industry and finance.',
      'We do academic and applied AI research. Members join a research pool, and teams of three to five form around a question, each with a Team Lead. A team reads the academic papers, reproduces published results, runs its own experiments, and compares and benchmarks models, across all of AI and not only language models. Every project ends in something others can check, whether a report, a benchmark, or a demo, and it is published whether or not the result was the one we hoped for. The group also owns Paper Club and the AI case nights, and brings researchers in to speak.',
      'We are looking for students who are not satisfied with being told that something works. A research team needs people who can train a model and people who know healthcare, education, business, or communication well enough to ask what the model gets wrong. You don’t need to have done research before. You need to read closely, argue honestly, and change your mind when the evidence does.',
    ],
    areas: [
      'Read and summarise academic papers',
      'Run experiments and train models',
      'Compare and benchmark AI models',
      'Collect, clean, and label data',
      'Bring knowledge from my own field',
      'Analyse ethics, risk, and regulation',
      'Write up findings',
      'Organise Paper Club and AI case nights',
    ],
    projects: [
      { name: 'Pneumonia detection on X-rays', text: 'Train a model on chest X-rays and compare it with how healthcare students assess the same images.' },
      { name: 'Where does the AI look?', text: 'Heatmaps that show what an image model bases its answer on.' },
      { name: 'EU AI Act in practice', text: 'How would the EU AI Act classify a medical AI model?' },
      { name: 'Defect detection for industry', text: 'Find defects in product images and estimate what it would save a manufacturer.' },
      { name: 'Benchmarking open AI models', text: 'Test open models against each other on quality, cost, and energy use.' },
      { name: 'Robot learning', text: 'Train a robot in simulation and run it in the real world.' },
      { name: 'Paper reproduction', text: 'Pick a published AI paper and reproduce its main result on a small scale.' },
    ],
  },
  {
    id: 'business',
    name: 'Business & Partnerships',
    way: 'role',
    line: 'Bring in the companies, funding, and real problems that our projects and events run on.',
    text: [
      'A student association runs on what others choose to put into it. Every event, project, and research effort at JU AIS depends on a company, an organisation, or a funder deciding it is worth their money, their time, or their problem. Business & Partnerships is the group that earns those decisions, and it answers for how the society looks to everyone outside it.',
      'The group runs the society’s whole external and commercial side. It decides which companies, public organisations, and funders to approach and why, writes the proposals, negotiates the terms, and stays responsible until what was agreed has been delivered. The range is wide, from one guest speaker or a venue for an evening to the sponsorship of a hackathon and project briefs that occupy a team for a semester. Each one is treated as a case, with its own answer to what is needed, who fits, and what each side gains. The group brings the speakers, hosts, and cases for our talks, panels, and company visits, brings companies to AI Development and AI Research with real problems, and keeps the budget and every agreement in writing through the Head of Treasury.',
      'This is a role for students who want responsibility early. You will speak for JU AIS in front of people who do this for a living. We are looking for people who think commercially, are curious about AI, start things without being asked, and finish them. The group is new, so there is no playbook to inherit. You will write it.',
    ],
    areas: [
      'Finding the right companies for a project or event',
      'Outreach and follow-up',
      'Proposals and negotiation',
      'Sponsorship and funding',
      'Speakers and hosts for talks, panels, and visits',
      'Project briefs from companies',
      'Partner data and reporting',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    way: 'role',
    line: 'Shape how JU AIS reaches four schools, through content, events, AI journalism, and community.',
    text: [
      'Growth is how students meet JU AIS. A project nobody hears about changes nothing, and an event with an empty room teaches no one. This group builds the society’s voice, its audience, and its community across all four schools, so that every student feels invited to explore AI, whatever they study.',
      'The group runs the brand, the channels, and the event programme. It plans and produces what goes out on Instagram and LinkedIn, designs the posters, templates, and patches, and leads member recruitment on campus and online. It organises our talks, panels, workshops, and community evenings together with the group that brings the content, from booking the room and hosting the evening to interviewing the guests on stage and publishing the recap. It is also our newsroom. With AI Research it follows what happens in AI each week and reports it in plain language, in posts, interviews, and a newsletter.',
      'We are looking for students who write, design, film, photograph, host, or organise, and who hold their work to a standard. The role fits students in media, marketing, design, and education, and anyone who wants to follow AI closely and explain it well. What goes out under our name is seen by students, teachers, and companies, so it has to be right, and it has to be on time.',
    ],
    areas: [
      'Content and social media',
      'AI journalism',
      'Graphic design',
      'Photo and video at events',
      'Organising talks, panels, and workshops',
      'Hosting and interviewing guests',
      'Community and member recruitment',
      'Brand and strategy',
    ],
  },
  {
    id: 'tech',
    name: 'Tech & Platform',
    way: 'role',
    line: 'Run the platform and build the tools that every project group works on.',
    text: [
      'Tech & Platform is the reason the rest of JU AIS can work. Every sign-up, event page, member check, and project submission runs on something this group built. Its purpose is to give every project group the tools it needs, so that their time goes to AI and not to administration.',
      'The group owns the society’s digital platform and builds the tools the other project groups work with. The platform covers this website, the Discord server, membership through HiTract, and the shared accounts. The tools are whatever a group needs to do its work, such as a partner log for Business & Partnerships, sign-up and check-in for events, a dashboard for the board, and the repositories and templates that project teams start from. Team members work closely with the group they build for, find what is done by hand more than twice, and automate it. Everything is documented, so the platform outlasts the people who built it.',
      'We are looking for students who care that systems work and are bothered when they don’t. You will run a real platform that members and partners depend on, and build tools that people use the same week. It is a role for someone who wants that responsibility and can be trusted with it.',
    ],
    areas: [
      'Website',
      'Discord',
      'Tools for other project groups',
      'Event tech (sign-up, check-in, setup on site)',
      'Automation and integrations',
      'Accounts and documentation',
    ],
  },
];
