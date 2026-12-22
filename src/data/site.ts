// Everything the site says about you lives in this file.
// Change it here and every page, including the CV, follows.

export const person = {
  name: 'Isuru Dilantha',
  role: 'Senior Software Engineer',
  cvRole: 'Senior Software Engineer, full stack (Java, Spring Boot, React)',
  email: 'isurudilantha@gmail.com',
  linkedin: 'https://www.linkedin.com/in/isuru-dilantha',
  github: 'https://github.com/IDilantha',
  place: 'Horana, Sri Lanka',
  cvFile: 'cv/Isuru-Dilantha-CV.pdf',
};

export const nav = [
  { label: 'Work', href: 'work.html' },
  { label: 'Apps', href: 'apps.html' },
  { label: 'About', href: 'about.html' },
  { label: 'CV', href: 'cv.html' },
  { label: 'Contact', href: 'contact.html' },
];

// Bars: "before" and "after" are widths in percent, so the pair shows the change.
export type Result = { label: string; value: string; before: number; after: number };

export const jobs: {
  when: string; company: string; role: string; text: string; results?: Result[]; stack?: string;
}[] = [
  {
    when: 'Apr 2025 to now',
    company: 'OXO Tech',
    role: 'Senior Software Engineer',
    text: 'Since January 2026 I’ve worked across the stack on a recruitment portal and led technical development of its My Portal module, from React screens to the APIs behind them. Before that I was contracted to Pearson Lanka, writing Java and Spring services for its higher education subscription system.',
    stack: 'React, Java, Spring, REST APIs',
  },
  {
    when: 'Jun 2022 to Nov 2024',
    company: 'LOLC Technologies',
    role: 'Software Engineer',
    text: 'Designed and built microservices for a core banking platform that covers banking, leasing, lending and loan management. I owned major components, estimated the work and mentored junior engineers.',
    results: [
      { label: 'Transaction processing speed', value: '20% faster', before: 83, after: 100 },
      { label: 'Bugs reported after release', value: '25% fewer', before: 100, after: 75 },
    ],
  },
  {
    when: 'Feb 2020 to Mar 2022',
    company: 'EIMSKY Business Solutions',
    role: 'Software Engineer, promoted from Associate',
    text: 'Led a team of three on the company intranet. Designed the SAP integration behind a workflow system that handles employee claims, used by more than 400 people.',
    results: [
      { label: 'Data processing time, with SAP', value: '80% less', before: 100, after: 20 },
      { label: 'Time on manual processes', value: '70% less', before: 100, after: 30 },
    ],
  },
];

export const skills = [
  { name: 'Languages', list: 'Java, JavaScript, SQL' },
  { name: 'Frameworks', list: 'Spring Boot, Spring MVC, Hibernate, React' },
  { name: 'Data and messaging', list: 'MySQL, Oracle, SQL Server, Kafka, Liquibase' },
  { name: 'Delivery', list: 'Docker, Kubernetes, Jenkins, Argo CD, Azure' },
];

export const path: { year: string; title: string; text: string; big?: boolean }[] = [
  { year: '2014', title: 'Learning Java', text: 'A software engineering diploma (CMJD) at IJSE in Panadura. I practised on a tea factory system and a cinema booking system.' },
  { year: '2016', title: 'University', text: 'A BSc in Computer Science and Mathematics at Rajarata University of Sri Lanka, in Mihintale.' },
  { year: '2018', title: 'Tracking elephants', text: 'A small team of us built a security system that followed elephants with RFID tags and predicted where they would be next. It ran on Arduino, PHP and Python.', big: true },
  { year: '2018', title: 'Starting an IEEE branch', text: 'I co-founded the IEEE Student Branch at Rajarata University and was its first treasurer, looking after budgets, sponsors and technology events.' },
  { year: '2020', title: 'First engineering job', text: 'Joined EIMSKY as an associate and was promoted the same year. Led a team of three and connected a claims system to SAP.' },
  { year: '2022', title: 'Core banking', text: 'Built microservices at LOLC Technologies for a platform that covers banking, leasing and loans.' },
  { year: '2025', title: 'Senior engineer, full stack', text: 'Java and Spring for Pearson Lanka through OXO Tech, then React and Java across a recruitment portal.' },
];

export type App = {
  slug: string; name: string; group: string; line: string; runs: string;
  page?: boolean; demo?: string; color?: string; edge?: string; dark?: boolean;
  tagline?: string; wide?: { src: string; alt: string };
  screens?: { src: string; alt: string; title?: string; text?: string }[];
  why?: string; demoNote?: string; settle?: boolean;
  points?: { title: string; text: string }[];
};

export const groups = ['Money', 'Getting things done', 'Free time'];

export const apps: App[] = [
  {
    slug: 'fuelme', name: 'FuelMe', group: 'Money', runs: 'Android, web', page: true, demo: 'demos/fuelme.html',
    line: 'What your car really does per litre, and what each kilometre costs.',
    color: '#0B666A', edge: '#063F42',
    tagline: 'A fuel log that tells you what your car really does per litre, and what each kilometre costs.',
    wide: { src: 'fuelme-pc', alt: 'FuelMe on a computer: average economy, monthly spend and recent fill-ups' },
    why: 'A receipt tells you what you paid, not how the car is doing. I wanted one place for every fill-up, with the odometer reading and a photo of the pump, that works out the rest.',
    screens: [
      { src: 'fuelme-home', alt: 'FuelMe home screen showing 18.6 km per litre on average', title: 'Economy first', text: 'The number you care about, then range, cost per km and the next likely fill-up.' },
      { src: 'fuelme-stats', alt: 'FuelMe stats screen with money spent per month', title: 'Trends by month and grade', text: 'Spend, economy, price and distance, filtered by vehicle or by fuel grade.' },
      { src: 'fuelme-garage', alt: 'FuelMe garage with a hybrid, a petrol scooter and an electric car', title: 'Any vehicle', text: 'Petrol, diesel, hybrid, plug-in and electric, in litres, gallons or kWh.' },
    ],
    points: [
      { title: 'Everything stays on the device', text: 'No account and no server. One backup file moves your history between phone and computer, with a password if you want one.' },
      { title: 'One web app, a thin Android shell', text: 'The same screens run in both places, in plain JavaScript with no outside libraries. The first Android version was 108 KB.' },
      { title: 'Tested through the real screens', text: '132 automated checks drive version 2 the way a person would, plus a restore test and a speed test.' },
    ],
  },
  {
    slug: 'splitme', name: 'SplitMe', group: 'Money', runs: 'Android, web', page: true, demo: 'demos/splitme.html',
    line: 'Shared bills, settled in the fewest payments.',
    color: '#2B44E6', edge: '#14227A', settle: true,
    tagline: 'Add a bill in a few taps. SplitMe keeps the balance and works out the fewest payments to settle up.',
    why: 'Every trip with friends ends with a pile of small debts. I wanted one clear answer, in rupees first, that works even where there’s no signal.',
    screens: [
      { src: 'splitme-group', alt: 'A SplitMe trip group: who owes what, and each bill' },
      { src: 'splitme-groups', alt: 'SplitMe list of groups with balances' },
      { src: 'splitme-settle', alt: 'SplitMe settle up screen with three payments', title: 'Settle up in one screen', text: 'Tap a payment when it’s done and the balance clears.' },
    ],
    points: [
      { title: 'Works offline', text: 'Bills live on your own phone, and balances go out as a WhatsApp message or a PDF. Version 2 can also share live groups between phones.' },
      { title: 'Rupees first, any currency', text: 'Sri Lankan rupees by default, with other currencies when you travel.' },
      { title: 'Works with my other apps', text: 'Turn a TripMe trip into a group, or send your share to Money Manager.' },
    ],
  },
  {
    slug: 'money-manager', name: 'Money Manager', group: 'Money', runs: 'Android, web', page: true, demo: 'demos/money-manager.html',
    line: 'Accounts in any currency, budgets, credit cards and instalments.',
    color: '#26304F', edge: '#10162B',
    tagline: 'Know where every bit of your money goes, across cash, bank accounts and credit cards.',
    wide: { src: 'money-pc', alt: 'Money Manager on a computer: income, spending, latest entries and accounts, with sample data' },
    screens: [{ src: 'money-home', alt: 'Money Manager month overview on a phone, with sample data', title: 'The month in one sentence', text: 'What you earned, what you spent, and how much of it is left.' }],
    points: [
      { title: 'Cards and instalments', text: 'See what’s still owed on each card and on every instalment plan, next to your net worth.' },
      { title: 'Any currency', text: 'Each account can have its own, and totals come out in your main one.' },
      { title: 'Brings your history along', text: 'Import an Excel or CSV export from the app you used before.' },
      { title: 'Opens on a computer too', text: 'Use it in a browser on your PC, on the same Wi-Fi as the phone.' },
    ],
  },
  {
    slug: 'dealzz', name: 'Dealzz', group: 'Money', runs: 'Android',
    line: 'Reads card offers in your text messages and shows the best one. It never goes online.',
  },
  {
    slug: 'toolme', name: 'ToolMe', group: 'Getting things done', runs: 'Android, web', page: true,
    line: 'Scan, sign, merge, convert and protect documents.',
    color: '#FFC72E', edge: '#1C1B19', dark: true,
    tagline: 'The paper jobs you’d normally need a computer for, done on your phone.',
    screens: [
      { src: 'toolme-home', alt: 'ToolMe home screen with a scan button and pinned tools', title: 'Start with the job', text: 'Search for what you need to do, or pin the tools you use most.' },
      { src: 'toolme-tools', alt: 'ToolMe list of tools for scanning and converting', title: '51 tools in one place', text: 'Scanning, PDFs, photos and everyday jobs such as QR codes and units.' },
    ],
    points: [
      { title: 'Files stay with you', text: 'Pages are scanned, converted and signed on the device.' },
      { title: 'Reads three languages', text: 'Text recognition works in English, Sinhala and Tamil.' },
      { title: 'Several steps, one tap', text: 'Workflows run several tools in a row, so a repeated job becomes one button.' },
    ],
  },
  {
    slug: 'lockme', name: 'LockMe', group: 'Getting things done', runs: 'Android', page: true, demo: 'demos/lockme.html',
    line: 'Locks the apps you choose, and hides their previews and notifications.',
    color: '#12302E', edge: '#050F0E',
    tagline: 'Locks the apps you choose, the moment they open.',
    demoNote: 'The demo runs LockMe inside a pretend phone, because a browser can’t lock real apps.',
    screens: [{ src: 'lockme-pin', alt: 'LockMe PIN pad during setup', title: 'PIN, pattern or password', text: 'LockMe keeps only a scrambled hash of it, never the PIN itself.' },
      { src: 'lockme-setup', alt: 'LockMe setup screen listing the permissions it needs and why', title: 'Says why it asks', text: 'Every permission comes with the reason, and the optional ones are marked.' }],
    points: [
      { title: 'Nothing leaks around the lock', text: 'Locked apps are covered in the recent apps view, and their notifications can be hidden.' },
      { title: 'Wrong guesses slow down', text: 'Five wrong tries start a pause and leave an entry in the intruder log.' },
      { title: 'Built automatically', text: 'GitHub Actions builds the Android app from the source code.' },
    ],
  },
  {
    slug: 'shopme', name: 'ShopMe', group: 'Getting things done', runs: 'Android, web', page: true, demo: 'demos/shopme.html',
    line: 'Sales, stock and the credit book for a small shop.',
    color: '#0A6B4C', edge: '#043A29',
    tagline: 'Sales, stock and the credit book for a small shop, without a till or a computer.',
    screens: [
      { src: 'shopme-sell', alt: 'ShopMe new sale screen with groceries and prices', title: 'Sell by tap or barcode', text: 'Tap an item, or scan it. Loose goods sell by weight.' },
      { src: 'shopme-home', alt: 'ShopMe home screen for a sample shop', title: 'The day at a glance', text: 'Sales, bills, profit and what should be in the drawer.' },
    ],
    points: [
      { title: 'The credit book, kept straight', text: 'Regular customers who pay later are tracked, so nothing lives on scraps of paper.' },
      { title: 'Knows what’s running low', text: 'Stock goes down with each sale, and items to reorder show on the home screen.' },
      { title: 'Easy to start', text: 'Bring in an item list from Excel or CSV, or try it first with a sample shop.' },
    ],
  },
  {
    slug: 'tripme', name: 'TripMe', group: 'Free time', runs: 'Android, web', page: true,
    line: 'Itinerary, map, costs and visa steps in one place.',
    color: '#0B4F6C', edge: '#062F41',
    tagline: 'One place for a trip: the plan, the map, the costs and the visa steps.',
    screens: [{ src: 'tripme-plan', alt: 'TripMe day plan for a sample trip to Kandy', title: 'The day, stop by stop', text: 'Times, places and travel between them, as a timeline, a table or a calendar.' },
      { src: 'tripme-overview', alt: 'TripMe overview of a sample trip to Kandy and Ella', title: 'The whole trip on one page', text: 'Days to go, bookings, what’s been paid and the lists still to finish.' }],
    points: [
      { title: 'Near or far', text: 'Plans a weekend in Sri Lanka or two weeks abroad, for a whole group.' },
      { title: 'Visa steps for Sri Lankan passports', text: 'Guides for South-East Asia, the UAE and the Schengen area.' },
      { title: 'Costs that add up', text: 'Log spending in each currency, then send it to Money Manager with one button.' },
    ],
  },
  {
    slug: 'cinetrack', name: 'CineTrack', group: 'Free time', runs: 'Android, web', page: true, demo: 'demos/cinetrack.html',
    line: 'The next episode of every show you watch, and the movies you still want to see.',
    color: '#14213D', edge: '#F2B03A',
    tagline: 'The next episode of every show you watch, and the movies you still want to see.',
    demoNote: 'The demo uses made-up shows. Add a free TMDB key in its settings to use real ones.',
    screens: [{ src: 'cinetrack-next', alt: 'CineTrack list of next episodes, with made-up sample titles', title: 'What’s next', text: 'Tick an episode off and the show moves on to the one after.' },
      { src: 'cinetrack-stats', alt: 'CineTrack stats with a year in review, sample data', title: 'Your year on screen', text: 'What you watched, how long it took and what you rated highest.' }],
    points: [
      { title: 'A year in review', text: 'See what you watched and for how long, and save a highlight as an image.' },
      { title: 'Brings your history along', text: 'Import backups from SeriesGuide, both shows and movies.' },
      { title: 'A calendar of evenings', text: 'Open any day to see what you watched, or what’s coming.' },
    ],
  },
];

export const app = (slug: string) => apps.find((a) => a.slug === slug)!;

export const myPart =
  'I set the requirements, chose the features and approved the designs, and I test the builds on my own phone. I used AI tools to help write the code.';

// ---------- CV ----------
export const cv = {
  summary:
    'Senior full-stack engineer with six years’ experience building systems for banking, education, recruitment and enterprise clients. Strongest in Java, Spring Boot, microservices and system integration, with current work in React. Cut data processing time by 80% with an SAP integration, sped up banking transactions by 20% and reduced post-release bugs by 25%. Has led a team of three and mentored junior engineers.',
  skills: [
    ['Languages', 'Java, JavaScript, SQL'],
    ['Backend', 'Spring Boot, Spring MVC, Hibernate, REST APIs, microservices'],
    ['Frontend', 'React, jQuery, Bootstrap'],
    ['Databases', 'MySQL, Oracle, Microsoft SQL Server, Liquibase'],
    ['Messaging and integration', 'Apache Kafka, SAP integration'],
    ['DevOps and cloud', 'Docker, Kubernetes, Jenkins, Argo CD, GitHub Actions, Microsoft Azure, Linux'],
    ['Testing and quality', 'Postman test collections, SonarQube, code reviews'],
    ['Design', 'Layered architecture, MVC, design patterns (Singleton, Strategy, Facade, Factory, DTO)'],
    ['Reporting', 'JasperReports, BI Reports'],
    ['Tools', 'Git, GitHub, GitLab, Maven, Jira, Confluence, Figma, OpenAPI (Swagger), IntelliJ IDEA'],
  ],
  jobs: [
    {
      title: 'Senior Software Engineer (frontend and full stack)', company: 'OXO Tech (Pvt) Ltd, Colombo', when: 'Jan 2026 – Present',
      points: [
        'Lead technical development of the My Portal module on a recruitment portal, from React components to API integration.',
        'Deliver vacancy scheduling and candidate matching features across the React frontend and Java services.',
        'Built a background worker that scores candidate pools in batches and reports its progress to the screen.',
        'Trace and fix gateway timeouts and backend bottlenecks.',
        'Write API documentation, ER and sequence diagrams, and proposed the team’s release flow.',
      ],
      stack: 'React, Java, Spring Boot, REST APIs, OpenAPI, Figma, Git, Jira',
    },
    {
      title: 'Senior Software Engineer (contracted to Pearson Lanka)', company: 'OXO Tech (Pvt) Ltd, Colombo', when: 'Apr 2025 – Dec 2025',
      points: [
        'Developed Java and Spring solutions for the Pearson Higher Education subscription management system.',
        'Found and resolved critical backend bottlenecks in testing and in production, keeping APIs reliable.',
      ],
    },
    {
      title: 'Software Engineer', company: 'LOLC Technologies Ltd, Rajagiriya', when: 'Jun 2022 – Nov 2024',
      points: [
        'Designed and built microservices for a core banking platform covering banking, leasing, lending and loan management.',
        'Resolved performance bottlenecks, improving transaction processing speed by 20%.',
        'Cut post-deployment bug reports by 25% through testing and code reviews.',
        'Reduced average turnaround time by 20% with knowledge-transfer sessions on recurring bugs.',
        'Built automated API test collections in Postman and reports in JasperReports.',
        'Owned major components, estimated tasks and mentored junior engineers.',
      ],
      stack: 'Java, Spring Boot, React, Kafka, MySQL, Oracle, Liquibase, Docker, Kubernetes, Jenkins, Argo CD, Azure',
    },
    {
      title: 'Software Engineer (Oct 2020), promoted from Associate Software Engineer', company: 'EIMSKY Business Solutions (Pvt) Ltd, Colombo', when: 'Feb 2020 – Mar 2022',
      points: [
        'Designed an SAP integration that cut data processing time by 80% for 400+ employees.',
        'Led a team of three to develop and deploy a company intranet.',
        'Automated business processes, reducing processing time by 70%.',
        'Optimised code to improve system performance by 30%, while strengthening security.',
        'Trained and supported users, resolving their concerns within 24 hours.',
      ],
      stack: 'Java, Spring Boot, SQL Server, React, SAP, Docker, Linux, Azure',
    },
  ],
  projects: [
    ['FuelMe', 'Fuel and running-cost log for Android and web. Works offline, with 132 automated checks.'],
    ['SplitMe', 'Shared bills for Android and web, settled in the fewest payments.'],
    ['ToolMe', '51 document and photo tools, with text recognition in English, Sinhala and Tamil.'],
    ['Also built', 'Money Manager, TripMe, CineTrack, ShopMe, LockMe and Dealzz.'],
  ],
  education: [
    ['BSc in Computer Science and Mathematics', 'Rajarata University of Sri Lanka', '2016 – 2019'],
    ['Diploma in Software Engineering (CMJD)', 'Institute of Java and Software Engineering (IJSE)', '2014 – 2016'],
  ],
  certificates: [
    ['BCS Level 4 Certificate in IT', '2017'],
    ['HackerRank: SQL (Intermediate), SQL (Basic), Java (Basic)', '2022'],
  ],
  leadership: 'Co-founder and first treasurer, IEEE Student Branch of Rajarata University, 2018 – 2020',
  languages: 'English (professional), Sinhala (native)',
};
