/**
 * SITE CONTENT
 *
 * Change copy and links here first. Save the file; the local site should refresh.
 * Full walkthrough: README.md
 *
 * Do not invent papers or projects. Add an item only when you have a real title and link.
 *
 * PROFILE PHOTO
 *   Put the full-resolution photo at:  originals/headshot-full.jpg
 *   Then run:  npm run headshot
 *   That writes the files the page actually serves, public/headshot.webp,
 *   public/headshot.jpg, and public/favicon.png, cropped square. Do not put
 *   a camera-sized JPEG in public/ directly; it is the whole page weight.
 *
 * RESUME / CV
 *   The filename is CV_FILE in vite.config.js, currently
 *   public/Biniyam_Lombe_AI.pdf. Drop the new PDF in public/, update
 *   CV_FILE, and restart the dev server. The sidebar row is hidden if
 *   that file is missing.
 */

/** Files in public/. Uses Vite BASE_URL so local and GitHub Pages stay in sync. */
export function publicFile(name) {
  return `${import.meta.env.BASE_URL}${String(name).replace(/^\//, '')}`;
}

export const site = {
  name: 'Biniyam Lombe',
  // Used to bold your name in publication author lists. Keep this as your first name.
  shortName: 'Biniyam',
  role: 'M.S. CS, Yale',
  degree: 'M.S. in Computer Science',
  school: 'Yale University',
  email: 'biniyam.lombe@yale.edu',
  location: 'New Haven, CT',
  mapsUrl: 'https://maps.app.goo.gl/WSAzsdBWbeH9uUxF9',
  availability: 'Incoming Intern, IFC (World Bank Group)',
  schoolHref: 'https://www.cs.yale.edu/',
  // Public site origin. Also update public/robots.txt and public/sitemap.xml if this changes.
  url: 'https://biniyamlombe.github.io/',
  // Search snippet. The link-preview blurb is `summary`.
  description:
    'Biniyam Lombe, incoming intern at International Finance Corporation (IFC), World Bank Group, and Machine Learning Researcher at Yale (M.S. CS). Machine learning, privacy, and security.',
  summary:
    'Incoming Intern at IFC (World Bank Group) & Machine Learning Researcher at Yale (M.S. CS).',
  alumniOf: [
    { name: 'Yale University', url: 'https://www.cs.yale.edu/' },
    { name: 'University of Bristol', url: 'https://www.bristol.ac.uk/' },
  ],
  knowsAbout: [
    'Machine Learning',
    'Natural Language Processing',
    'Computer Vision',
    'Differential Privacy',
    'Federated Learning',
    'Adversarial Robustness',
    'Machine Learning Security',
  ],
  /**
   * Left-rail links. Add a row by copying an object below.
   * icon must be one of: map, mail, coffee, scholar, github, linkedin, twitter, cv
   * (To support a new icon name, also add it to the `icons` map in Sidebar.jsx.)
   *
   * Resume/CV: set CV_FILE in vite.config.js. The row below is added only
   * when that file exists in public/.
   */
  contacts: [
    { name: 'New Haven, CT', href: 'https://maps.app.goo.gl/WSAzsdBWbeH9uUxF9', icon: 'map' },
    { name: 'biniyam.lombe@yale.edu', href: 'mailto:biniyam.lombe@yale.edu', icon: 'mail' },
    { name: 'Coffee chat', href: 'https://cal.com/biniyam-lombe', icon: 'coffee' },
    // Name search, not a citations?user= profile. Replace this href if you create a profile.
    { name: 'Google Scholar', href: 'https://scholar.google.com/scholar?q=Biniyam+Lombe', icon: 'scholar' },
    { name: 'GitHub', href: 'https://github.com/biniyamlombe', icon: 'github' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/biniyamlombe', icon: 'linkedin' },
    { name: 'Twitter', href: 'https://x.com/biniyamlombe', icon: 'twitter' },
    // The CV row appears only when the PDF is really in public/, so a missing
    // file shows nothing instead of a link that 404s. The filename lives in
    // CV_FILE in vite.config.js, which sets __CV_FILE__ at build time.
    // __CV_FILE__ is injected by Vite. The typeof check lets vite.config.js
    // import this module in Node, where that binding does not exist.
    ...(typeof __CV_FILE__ === 'undefined' || !__CV_FILE__
      ? []
      : [{ name: 'CV / Resume', href: publicFile(__CV_FILE__), icon: 'cv' }]),
  ],
};

/** Interests paragraph. Replace this string to change that section. */
export const interestsCopy =
  'I work across natural language processing, computer vision, privacy-preserving machine learning, and ML security. That includes language models, multilingual understanding, visual representation learning, differential privacy, federated learning, and adversarial robustness. I also care about turning that research into software that holds up: training pipelines, evaluation, and systems people can actually run.';

/**
 * EDUCATION
 *
 * Newest first. An empty array omits the section.
 *
 * {
 *   school: 'Yale University',
 *   degree: 'M.S. in Computer Science',
 *   date: 'May 2026',
 *   dateTime: '2026-05',
 *   href: 'https://www.cs.yale.edu/',
 *   detail: 'Optional honor or note.',
 * }
 *
 * RESEARCH
 * Add a section only when you have a real lab, advisor, and what you did.
 * // TODO(Biniyam): fill in
 * // {
 * //   group: 'Lab or group',
 * //   advisor: 'Advisor Name',
 * //   dates: 'Sep 2024 - May 2025',
 * //   dateTime: '2024-09',
 * //   href: 'https://lab.example.edu/',
 * //   summary: 'One sentence on what you did.',
 * // }
 */
export const education = [
  {
    school: 'Yale University',
    degree: 'M.S. in Computer Science',
    date: 'May 2026',
    dateTime: '2026-05',
    href: 'https://www.cs.yale.edu/',
  },
  {
    school: 'University of Bristol',
    degree: 'B.Eng. in Electrical and Electronic Engineering',
    date: 'Jun 2022',
    dateTime: '2022-06',
    href: 'https://www.bristol.ac.uk/',
    detail: 'First Class Honours.',
  },
  {
    school: 'University of Bristol',
    degree: 'Cert. International Foundation Programme (STEM)',
    date: 'Jun 2019',
    dateTime: '2019-06',
    href: 'https://www.bristol.ac.uk/',
    detail: 'First Class (81%).',
  },
];

/**
 * HONORS & AWARDS
 *
 * Scholarships, fellowships, and major awards. Newest first.
 * An empty array omits the section.
 */
export const honors = [
  {
    title: 'Certificate of College Teaching Preparation (CIRTL Associate)',
    issuer: 'Yale Poorvu Center for Teaching and Learning (40+ hours of pedagogy training and university teaching)',
    date: 'Apr 2026',
    dateTime: '2026-04',
  },
  {
    title: 'Google Cybersecurity Certificate',
    issuer: 'Google',
    date: 'Jan 2026',
    dateTime: '2026-01',
    href: 'https://www.credly.com/badges/4c843da1-c0d2-4d49-aa20-fbd07426bc24/linked_in_profile',
  },
  {
    title: 'Wade Scholarship ($50,000)',
    issuer: 'Wade Institute of Technology',
    date: 'Apr 2024',
    dateTime: '2024-04',
    href: 'https://wadescholarship.org/',
  },
  {
    title: 'Full-Ride M.S. Scholarship',
    issuer: 'Yale University',
    date: 'Mar 2024',
    dateTime: '2024-03',
    href: 'https://www.cs.yale.edu/',
  },
  {
    title: 'McCall MacBain Regional Award ($10,000)',
    issuer: 'McCall MacBain Scholarships',
    date: 'Feb 2024',
    dateTime: '2024-02',
    href: 'https://mccallmacbainscholars.org/2024-finalists/',
  },
  {
    title: 'New Enterprise Competition Ideation Fund',
    issuer: 'University of Bristol Career Office',
    date: 'Jan 2023',
    dateTime: '2023-01',
    href: 'https://navigatr.app/badge/2038/university-of-bristol-new-enterprise-competition-ideation-fund',
  },
  {
    title: 'FACE Pius Adesanmi Memorial Student Award Finalist',
    issuer: 'FACE 2020',
    date: 'Jun 2020',
    dateTime: '2020-06',
    href: 'https://folukeafrica.com/face-2020-forever-africa-online/biniyam-lombe/',
  },
  {
    title: 'Think Big Scholarship',
    issuer: 'University of Bristol',
    date: 'Oct 2019',
    dateTime: '2019-10',
  },
  {
    title: 'AAI Full-Ride Scholarship',
    issuer: 'Fully funded undergraduate scholarship (selected among 200 applicants in Ethiopia)',
    date: 'Jul 2017',
    dateTime: '2017-07',
  },
];

/**
 * SELECTED WORK
 *
 * Add objects to this array for SWE / ML hiring. Do not invent projects.
 * If the array stays empty, the Selected work section is omitted. GitHub stays in the sidebar.
 *
 * {
 *   title: 'Project name',
 *   blurb: 'One or two sentences on what it does and your role.',
 *   stack: ['PyTorch', 'React'],
 *   href: 'https://github.com/biniyamlombe/your-repo',
 *   links: [
 *     { label: 'Code', href: 'https://github.com/biniyamlombe/your-repo' },
 *     { label: 'Live', href: 'https://your-demo.example' },
 *   ],
 * }
 */
export const projects = [
  {
    title: 'Cite',
    domain: 'Full-Stack · Systems',
    blurb:
      'Rental housing law navigator that extracts rules from a legal corpus, checks which ordinances apply to an address on a given date, and tracks law changes. Every answer carries an exact quote from the source and returns unknown rather than guessing.',
    stack: ['TypeScript', 'PostgreSQL', 'Docker', 'Cloud Run', 'Vercel'],
    href: 'https://cite-eight.vercel.app',
    links: [
      { label: 'Live', href: 'https://cite-eight.vercel.app' },
      { label: 'Code', href: 'https://github.com/biniyamlombe/cite' },
    ],
  },
  {
    title: 'Hagglr',
    domain: 'Voice Agents · Full-Stack',
    blurb:
      'Calls moving companies in parallel with ElevenLabs voice agents, pulls itemized quotes from the transcripts, negotiates using real competing bids, and returns a ranked comparison backed by the call transcripts.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'ElevenLabs', 'OpenAI'],
    href: 'https://hagglr-frontend.onrender.com/',
    links: [
      { label: 'Live', href: 'https://hagglr-frontend.onrender.com/' },
      { label: 'Code', href: 'https://github.com/biniyamlombe/hagglr' },
    ],
  },
  {
    title: 'Beyond Chinchilla: Scaling Laws Break Down for Truly Low-Resource Languages',
    domain: 'NLP · Scaling Laws',
    blurb:
      'With BABEL we trained language models from scratch for Amharic, Yiddish, and Tibetan. We fit a scaling law in the Chinchilla form on a grid of 75 runs for each language and corpus, and compared those models with Qwen2.5 after fine tuning.',
    stack: ['PyTorch', 'Transformers', 'BPE', 'SLURM'],
    href: 'https://github.com/biniyamlombe/BABEL',
    links: [
      { label: 'Code', href: 'https://github.com/biniyamlombe/BABEL' },
    ],
  },
  {
    title: 'Evaluating Fairness and Robustness of Facial Recognition Systems Under Realistic Image Degradations',
    domain: 'Vision · Fairness',
    blurb:
      'We benchmarked DeepFace models on LFW. We measured how blur, compression, noise, and brightness change verification accuracy and the gaps by race and gender.',
    stack: ['Python', 'DeepFace', 'TensorFlow', 'Fairlearn'],
    href: 'https://github.com/apurvagyan/fair-recognition',
    links: [
      { label: 'Code', href: 'https://github.com/apurvagyan/fair-recognition' },
    ],
  },
  {
    title: 'AMIST: Adaptive Multimodal Integration for Spatial Domain Identification in Spatial Transcriptomics',
    domain: 'BioML · Multimodal',
    blurb:
      'AMIST integrates gene expression and H&E histology for spatial transcriptomics. We align the two with contrastive learning, then fine tune a masked graph autoencoder so the model can identify spatial niches in tissue.',
    stack: ['PyTorch', 'Contrastive Learning', 'Graph Autoencoder'],
    href: 'https://github.com/biniyamlombe/AMIST',
    links: [
      { label: 'Code', href: 'https://github.com/biniyamlombe/AMIST' },
    ],
  },
];

/**
 * OPEN SOURCE
 *
 * Open-source organizations and repositories you contribute to.
 * An empty array omits the section.
 */
export const openSource = [
  {
    role: 'Open Source Contributor',
    organization: 'NEURON Simulator (neuronsimulator/nrn)',
    href: 'https://github.com/neuronsimulator/nrn',
    stack: ['C++', 'Python C-API', 'CMake'],
    summary:
      'Merged core C++ and Python C-API fixes to the NEURON simulation environment, improving Python 3.15 ABI3 compatibility, reference counting, error propagation, and CMake 4 build support.',
    prs: [
      {
        number: '#4031',
        title: 'Update CLI11 to 2.7.2 to fix CMake 4 deprecation warnings',
        href: 'https://github.com/neuronsimulator/nrn/pull/4031',
      },
      {
        number: '#4030',
        title: 'ParallelContext: keep the Python error text when a job fails',
        href: 'https://github.com/neuronsimulator/nrn/pull/4030',
      },
      {
        number: '#4013',
        title: 'nrnpyenv: quote Python executable paths containing spaces',
        href: 'https://github.com/neuronsimulator/nrn/pull/4013',
      },
      {
        number: '#4012',
        title: 'netcvode: unref temporary Python cell wrappers from nrn_sec2cell',
        href: 'https://github.com/neuronsimulator/nrn/pull/4012',
      },
      {
        number: '#4011',
        title: 'nrnpython: replace PyWeakref_GetObject with ABI3-safe helper for Python 3.15',
        href: 'https://github.com/neuronsimulator/nrn/pull/4011',
      },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/neuronsimulator' },
    ],
  },
];

/**
 * TEACHING
 *
 * Add courses newest first. Copy an object below.
 *
 * {
 *   code: 'CPSC 2230',
 *   title: 'Data Structures & Programming Techniques',
 *   term: 'Fall 2024',
 *   role: 'TA',
 *   href: 'https://zoo.cs.yale.edu/classes/cs437/fall/',
 * }
 *
 * Optional titles: several course names on one row, one per line.
 * Use that instead of title.
 * Optional until: end month on the same line, e.g. term: 'Jan 2023', until: 'Aug 2024'.
 * dateTime: machine-readable start month, 'YYYY-MM'. For a range, also set
 * untilDateTime to the end month, e.g. untilDateTime: '2024-08'.
 */
export const teaching = [
  {
    code: 'CPSC 5580',
    title: 'Automated Decision Systems',
    term: 'Spring 2026',
    dateTime: '2026-01',
    role: 'TA',
    href: 'https://zoo.cs.yale.edu/classes/cs458/index.html',
  },
  {
    code: 'CPSC 5370',
    title: 'Database Systems',
    term: 'Fall 2025',
    dateTime: '2025-09',
    role: 'TA',
    href: 'https://zoo.cs.yale.edu/classes/cs437/fall/',
  },
  {
    code: 'AddisCoder',
    title: 'Programming and Algorithms',
    term: 'Jul 2025',
    dateTime: '2025-07',
    role: 'Head TA',
    href: 'https://www.addiscoder.com/',
  },
  {
    code: 'CPSC 1700',
    title: 'AI for Future Presidents',
    term: 'Spring 2025',
    dateTime: '2025-01',
    role: 'TA',
    href: 'https://catalog.yale.edu/ycps/courses/cpsc/',
  },
  {
    code: 'CPSC 2230',
    title: 'Data Structures & Programming Techniques',
    term: 'Fall 2024',
    dateTime: '2024-09',
    role: 'TA',
    // TODO(Biniyam): fill in the Fall 2024 course page. The old link was the Fall 2022 site.
  },
  {
    code: 'AddisCoder',
    title: 'Programming and Algorithms',
    term: 'Summer 2024',
    dateTime: '2024-06',
    role: 'TA',
    href: 'https://www.addiscoder.com/',
  },
  {
    code: 'UWE Bristol',
    titles: [
      'Principles of Electrical and Electronic Engineering',
      'Fluid Mechanics',
      'Foundation Physics',
      'Foundation Mathematics',
      'Introduction to Computer Programming in Python',
    ],
    term: 'Jan 2023',
    until: 'Aug 2024',
    dateTime: '2023-01',
    untilDateTime: '2024-08',
    role: 'Lecturer',
    href: 'https://www.uwe.ac.uk/courses/international-study/international-college',
  },
  {
    code: 'AddisCoder',
    title: 'Programming and Algorithms',
    term: 'Summer 2023',
    dateTime: '2023-06',
    role: 'TA',
    href: 'https://www.addiscoder.com/',
  },
  {
    code: 'Addis Ababa University',
    title: 'Fundamentals of Circuit Theory',
    term: 'Jun 2021',
    until: 'Aug 2021',
    dateTime: '2021-06',
    untilDateTime: '2021-08',
    role: 'TA',
    href: 'https://www.aau.edu.et/',
  },
];

/**
 * PUBLICATIONS
 *
 * Add objects to this array. Newest year is shown first automatically.
 * If the array stays empty, the Publications section is omitted. Scholar stays in the sidebar.
 *
 * Copy this object, fill it in, and paste it into the array:
 *
 * {
 *   title: 'Paper title',
 *   authors: ['Biniyam Lombe', 'Collaborator Name'],
 *   venue: 'NeurIPS',
 *   year: 2026,
 *   href: 'https://arxiv.org/abs/0000.00000',
 *   links: [
 *     { label: 'PDF', href: publicFile('papers/your-file.pdf') },
 *     { label: 'Code', href: 'https://github.com/biniyamlombe/your-repo' },
 *   ],
 * }
 *
 * Optional: href (title link), links (PDF / code / slides).
 * Host a PDF yourself: put it in public/papers/ and use href '/papers/your-file.pdf'.
 */
export const publications = [];

/**
 * NEWS
 *
 * Add items at the top of this array (newest first).
 *
 * date: short label shown in terracotta, e.g. 'Aug 2026'
 * dateTime: machine-readable month, 'YYYY-MM'
 * parts: the main sentence, split so links can sit in the middle
 *   { text: 'plain words' }
 *   { text: 'Yale', href: 'https://www.cs.yale.edu/' }
 * notes: optional bullets under that item
 *
 * Example to copy:
 *
 * {
 *   date: 'Sep 2026',
 *   dateTime: '2026-09',
 *   parts: [
 *     { text: 'Paper accepted at ' },
 *     { text: 'NeurIPS', href: 'https://neurips.cc/' },
 *     { text: '.' },
 *   ],
 *   notes: ['Optional extra line.'],
 * }
 */
export const news = [
  {
    date: 'Jan 2027',
    dateTime: '2027-01',
    parts: [
      { text: 'Joining the ' },
      { text: 'International Finance Corporation (IFC)', href: 'https://www.ifc.org/' },
      { text: ', World Bank Group, as an intern in CIT Architecture & Technology.' },
    ],
  },
  {
    date: 'Oct 2026',
    dateTime: '2026-10',
    parts: [
      { text: 'Joined ' },
      { text: 'Yale University', href: 'https://www.yale.edu/' },
      { text: ' as a Machine Learning Researcher.' },
    ],
  },
  {
    date: 'Aug 2026',
    dateTime: '2026-08',
    parts: [
      { text: 'Open to SWE / ML roles. Happy to talk about trustworthy ML, privacy, and security.' },
    ],
    notes: [
      'Interests: language models, vision, differential privacy, and adversarial robustness.',
    ],
  },
  {
    date: 'May 2026',
    dateTime: '2026-05',
    parts: [
      { text: 'Completed my M.S. in Computer Science at ' },
      { text: 'Yale', href: 'https://www.cs.yale.edu/' },
      { text: '.' },
    ],
    notes: [
      'Coursework and research at the seam of machine learning, privacy, and security.',
    ],
  },
  {
    date: 'Feb 2026',
    dateTime: '2026-02',
    parts: [
      { text: 'Interviewed by ' },
      { text: 'Deutsche Welle', href: 'https://www.dw.com/am/%E1%89%A2%E1%8A%92%E1%8B%AB%E1%88%9D-%E1%88%8E%E1%88%8A%E1%88%B6/a-75826516' },
      { text: ' about ' },
      { text: 'AddisCoder', href: 'https://www.addiscoder.com/' },
      { text: ', mentorship, and education access in Ethiopia.' },
    ],
  },
  {
    date: 'Jul 2025',
    dateTime: '2025-07',
    parts: [
      { text: 'Head TA for ' },
      { text: 'AddisCoder', href: 'https://www.addiscoder.com/' },
      { text: ', after teaching the same summer program in 2024 and 2023.' },
    ],
  },
  {
    date: 'Apr 2024',
    dateTime: '2024-04',
    parts: [
      { text: 'Received a $50,000 ' },
      { text: 'Wade Scholarship', href: 'https://wadescholarship.org/' },
      { text: ' to support my M.S. at ' },
      { text: 'Yale', href: 'https://www.cs.yale.edu/' },
      { text: '.' },
    ],
  },
  {
    date: 'Mar 2024',
    dateTime: '2024-03',
    parts: [
      { text: 'Received a full-ride scholarship to pursue my M.S. in Computer Science at ' },
      { text: 'Yale University', href: 'https://www.cs.yale.edu/' },
      { text: '.' },
    ],
  },
  {
    date: 'Feb 2024',
    dateTime: '2024-02',
    parts: [
      { text: 'Received a $10,000 ' },
      { text: 'McCall MacBain Regional Award', href: 'https://mccallmacbainscholars.org/2024-finalists/' },
      { text: '.' },
    ],
  },
  {
    date: 'Jun 2022',
    dateTime: '2022-06',
    parts: [
      { text: 'Completed my B.Eng. in Electrical and Electronic Engineering at the ' },
      { text: 'University of Bristol', href: 'https://www.bristol.ac.uk/' },
      { text: '.' },
    ],
  },
  {
    date: 'Jun 2020',
    dateTime: '2020-06',
    parts: [
      { text: 'Named a finalist for the FACE Pius Adesanmi Memorial Student Award at ' },
      { text: 'FACE 2020', href: 'https://folukeafrica.com/face-2020-forever-africa-online/biniyam-lombe/' },
      { text: '.' },
    ],
  },
];

/**
 * EXPERIENCE
 *
 * Internships, externships, and engineering or industry roles. Newest first.
 * An empty array omits the section.
 */
export const experience = [
  {
    role: 'CIT Architecture & Technology Intern',
    organization: 'International Finance Corporation (IFC), World Bank Group',
    type: 'Internship',
    start: 'Jan 2027',
    startDateTime: '2027-01',
    current: true,
    href: 'https://www.ifc.org/',
  },
  {
    role: 'Machine Learning Researcher',
    organization: 'Yale University',
    type: 'Full-time',
    location: 'New Haven, CT · On-site',
    start: 'Oct 2026',
    startDateTime: '2026-10',
    end: 'Present',
    current: true,
    href: 'https://www.yale.edu/',
    highlights: [
      'Design, build, and evaluate machine learning pipelines for interdisciplinary research involving geospatial, visual, and historical domains.',
      'Develop rigorous spatial validation, data-leakage auditing, and reproducible evaluation workflows.',
      'Train and benchmark graph neural networks, deep tabular models, and foundation-model representations on GPU clusters.',
      'Collaborate across technical and domain-research teams to translate modeling work into interpretable outputs and research manuscripts.',
    ],
  },
  {
    role: 'Graduate Teaching Fellow',
    organization: 'Yale University',
    type: 'Part-time',
    location: 'New Haven, CT · On-site',
    start: 'Aug 2024',
    startDateTime: '2024-08',
    end: 'May 2026',
    endDateTime: '2026-05',
    href: 'https://www.cs.yale.edu/',
    highlights: [
      'Taught and supported 300+ students across Data Structures & Programming Techniques, Artificial Intelligence, Database Systems, and Automated Decision Systems.',
      'Led office hours, debugging sessions, and code reviews covering Python, C, SQL, algorithms, data structures, memory management, database design, query optimization, and responsible AI.',
      'Built automated grading workflows in Python and C, reducing grading time by 40% while improving consistency and feedback turnaround.',
      'Mentored students through technical problem solving, system design, and communicating complex ideas clearly.',
    ],
  },
  {
    role: 'Head Teaching Assistant',
    organization: 'AddisCoder',
    type: 'Full-time',
    location: 'Addis Ababa, Ethiopia · On-site',
    start: 'Jul 2025',
    startDateTime: '2025-07',
    end: 'Aug 2025',
    endDateTime: '2025-08',
    href: 'https://www.addiscoder.com/',
    highlights: [
      'Returned for a third consecutive summer with AddisCoder, progressing from Teaching Assistant (2023, 2024) to Head Teaching Assistant (2025).',
      'Led a team of 30 Teaching Assistants as Head TA for AddisCoder 2025, coordinating instruction for 125 Ethiopian high school students in Python programming and algorithms.',
      'Reviewed TA applications and selected top-performing students for admission to the 2025 program.',
      'Taught programming and algorithm fundamentals in Python across all three summers, including recursion, graphs, and memoization, providing hands-on guidance to strengthen student learning outcomes.',
    ],
  },
  {
    role: 'Machine Learning Researcher',
    organization: 'Yale Vision Lab',
    type: 'Internship',
    location: 'New Haven, CT · On-site',
    start: 'May 2025',
    startDateTime: '2025-05',
    end: 'Aug 2025',
    endDateTime: '2025-08',
    highlights: [
      'Built end-to-end PyTorch computer-vision pipelines using ResNet, VGG, and U-Net for surgical video analysis and real-time instrument tracking, achieving 96% F1 on manipulator localization.',
      'Processed 29,400+ video frames through a versioned data pipeline with validation and integrity checks.',
      'Applied deep learning, computer vision, model training, model evaluation, data pipelines, and MLOps workflows.',
    ],
  },
  {
    role: 'Investment Banking Extern',
    organization: 'iXperience',
    type: 'Internship',
    location: 'United States · Remote',
    start: 'May 2025',
    startDateTime: '2025-05',
    end: 'Jun 2025',
    endDateTime: '2025-06',
    highlights: [
      'Completed a 6-week investment banking program, including a client project for Flying Tiger Capital.',
      'Built Excel financial models, including DCF valuation and scenario analysis.',
      'Valued AristAI and delivered pitch decks with recommendations.',
    ],
  },
  {
    role: 'Lecturer',
    organization: "UWE Bristol's International College",
    type: 'Full-time',
    location: 'Bristol, England, UK · On-site',
    start: 'Jan 2023',
    startDateTime: '2023-01',
    end: 'Jul 2024',
    endDateTime: '2024-07',
    href: 'https://www.uwe.ac.uk/courses/international-study/international-college',
    highlights: [
      'Delivered International Year One and A-level equivalent classes at UWEBIC, focusing on Electrical Engineering, Physics, Introduction to Computer Programming in Python, and Mathematics.',
      'Facilitated student learning through engaging lectures, practical demonstrations, and interactive discussions.',
      'Implemented innovative teaching strategies to enhance student understanding and academic performance.',
    ],
  },
  {
    role: 'Electronics Design Engineer Intern',
    organization: 'Fosera',
    type: 'Internship',
    location: 'Bahir Dar, Amhara Region, Ethiopia · On-site',
    start: 'Aug 2022',
    startDateTime: '2022-08',
    end: 'Sep 2022',
    endDateTime: '2022-09',
    highlights: [
      'Researched testing strategies for Fosera solar home systems and trained technicians on PCB design tools.',
      'Designed a 7-port USB-Hub PCB using Altium Designer, from schematic capture through layout.',
      'Contributed to maximizing product testing strategies and co-authored a company Waste Management Guide.',
    ],
  },
  {
    role: 'Energy Service Intern',
    organization: 'Bristol City Council',
    type: 'Internship',
    location: 'Bristol, England, UK · On-site',
    start: 'Sep 2021',
    startDateTime: '2021-09',
    end: 'Oct 2021',
    endDateTime: '2021-10',
    highlights: [
      "Conducted GIS-based site suitability analysis in ArcGIS to select 400+ residential sites across Bristol for lamppost EV charger installations, directly informing the city's capital deployment decisions for its decarbonization program.",
      "Supported deployment of a 300kW Lithium-Ion battery storage system and EV charging infrastructure as part of Bristol's citywide clean-energy rollout.",
      'Validated charger-to-grid connectivity and data integrity across a distributed hardware network through hands-on signal testing, confirming system readiness before operational turnover.',
      'Collaborated cross-functionally with Engineering and Operations teams, carrying projects from data analysis through physical deployment and field validation.',
    ],
  },
];

/**
 * LEADERSHIP
 *
 * Founding, community, and organizational leadership. Newest first.
 * An empty array omits the section.
 */
export const leadership = [
  {
    role: 'Founder & Executive Director',
    organization: 'Albert Tutorial and Volunteerism Centre (ATVC)',
    location: 'Nazareth (Adama), Ethiopia',
    start: 'Sep 2012',
    startDateTime: '2012-09',
    end: 'Present',
    current: true,
    featured: true,
    summary:
      'Founded at age 15 to give students in my community the academic support they had no access to.',
    stats: [
      { value: '55+', label: 'Volunteer teachers' },
      { value: '300+', label: 'Students / year' },
      { value: '40+', label: 'Students supported / yr (2015–2019)' },
    ],
    highlights: [
      'Grew a self-recruited volunteer effort into a structured program run by 55+ volunteer teachers.',
      'Serve 300+ disadvantaged students a year with free tutoring, mentorship, and school supplies.',
      'Mobilized the teaching team, families, and donors (2015–2019) to provide educational materials for 40+ students who could not afford them each year.',
    ],
  },
  {
    role: 'Community Engagement Project in Uganda',
    organization: 'Ashinaga Uganda',
    category: 'Environment',
    location: 'Nansana, Uganda',
    start: 'May 2018',
    startDateTime: '2018-05',
    end: 'Jun 2018',
    endDateTime: '2018-06',
    highlights: [
      'Conducted research on the impact of oil disposal from motorcycles in Nansana, Uganda.',
      'Presented findings to the Nansana community and stakeholders.',
      'Collaborated with a diverse group of students from different African countries.',
    ],
  },
  {
    role: 'STEM Teacher',
    organization: 'Ethio-Five Project',
    category: 'Education',
    location: 'Adama, Ethiopia',
    start: 'Jul 2015',
    startDateTime: '2015-07',
    end: 'Aug 2015',
    endDateTime: '2015-08',
    highlights: [
      'Provided free educational support to economically disadvantaged students at Burka Boku Primary School in Adama, Ethiopia.',
      'Developed engaging lesson plans to enhance student learning outcomes.',
      'Collaborated with teachers and parents to create a supportive learning environment.',
    ],
  },
];

/**
 * SERVICE
 *
 * Reviewing and other professional service. Newest first.
 * An empty array omits the section.
 * Do not put a submission number here. It can identify a paper still under review.
 *
 * {
 *   venue: 'NeurIPS',
 *   date: '2026',
 *   dateTime: '2026',
 *   role: 'Ethics reviewer for the Evaluations and Datasets track',
 *   href: 'https://neurips.cc/',
 * }
 */
export const service = [
  {
    venue: 'NeurIPS',
    date: 'Aug 2026',
    dateTime: '2026-08',
    role: 'Ethics reviewer for the Evaluations and Datasets track',
    href: 'https://neurips.cc/',
  },
  {
    venue: 'ICML',
    date: 'May 2026',
    dateTime: '2026-05',
    role: 'Reviewer for the Epistemic Intelligence in Machine Learning workshop',
    href: 'https://icml.cc/virtual/2026/workshop/54075',
  },
  {
    venue: 'ACL',
    date: 'Apr 2026',
    dateTime: '2026-04',
    role: 'Reviewer for the DravidianLangTech workshop',
    href: 'https://www.aclweb.org/portal/content/sixth-workshop-speech-and-language-technologies-dravidian-languages-acl-2026',
  },
  {
    venue: 'YURC',
    date: 'Feb 2026',
    dateTime: '2026-02',
    role: 'Judge in the Mathematics and Engineering category',
    href: 'https://www.yura.yale.edu/yurc',
  },
];

/**
 * BEYOND WORK
 *
 * Hobbies, creative pursuits, and side projects outside engineering and research.
 * An empty array omits the section.
 */
export const beyondWork = [
  {
    title: 'Radio Show Host',
    place: 'Burst Radio · University of Bristol Student Radio',
    location: 'Bristol, United Kingdom',
    start: 'Feb 2019',
    startDateTime: '2019-02',
    end: 'Mar 2020',
    endDateTime: '2020-03',
    summary:
      'Hosted a weekly African music and culture show on Burst Radio, blending curated playlists with live conversations.',
    highlights: [
      'Celebrated African musical and cultural heritage on University of Bristol student radio.',
      'Facilitated discussions on pressing issues across Africa with guests and experts from diverse fields.',
      'Collaborated with the production team to curate playlists, research topics, and run live broadcasts.',
    ],
  },
];
