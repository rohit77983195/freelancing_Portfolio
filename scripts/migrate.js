import fs from 'fs';
import path from 'path';

console.log('Running comprehensive migration for Rohit Chavan portfolio...');

// 1. UPDATE index.html
let index = fs.readFileSync('/app/applet/index.html', 'utf8');

// Title and metadata
index = index.replace(
  /<title>.*?<\/title>/,
  '<title>Rohit Chavan — Data Science, Machine Learning &amp; Analytics Portfolio</title>'
);
index = index.replace(
  /<meta name="description" content=".*?" \/>/,
  '<meta name="description" content="BSc Data Science student passionate about turning data into insights. Skilled in Python, Machine Learning, and Data Visualization." />'
);
index = index.replace(
  /<meta name="author" content=".*?" \/>/,
  '<meta name="author" content="Rohit Chavan" />'
);
index = index.replace(
  /<meta property="og:site_name" content=".*?" \/>/,
  '<meta property="og:site_name" content="Rohit Chavan" />'
);
index = index.replace(
  /<meta property="og:title" content=".*?" \/>/,
  '<meta property="og:title" content="Rohit Chavan — Data Science, Machine Learning &amp; Analytics Portfolio" />'
);
index = index.replace(
  /<meta property="og:description" content=".*?" \/>/,
  '<meta property="og:description" content="BSc Data Science student passionate about turning data into insights. Skilled in Python, Machine Learning, and Data Visualization." />'
);
index = index.replace(
  /<meta property="og:image:alt" content=".*?" \/>/,
  '<meta property="og:image:alt" content="Rohit Chavan&#39;s portfolio" />'
);
index = index.replace(
  /<meta name="twitter:title" content=".*?" \/>/,
  '<meta name="twitter:title" content="Rohit Chavan — Data Science, Machine Learning &amp; Analytics Portfolio" />'
);
index = index.replace(
  /<meta name="twitter:description" content=".*?" \/>/,
  '<meta name="twitter:description" content="BSc Data Science student passionate about turning data into insights. Skilled in Python, Machine Learning, and Data Visualization." />'
);
index = index.replace(
  /<link rel="icon" [^>]+>/,
  '<link rel="icon" type="image/png" href="/favicon.png" />'
);

// Loader and banners
index = index.replace(/<span>Rishi Thakor<\/span>/g, '<span>Rohit Chavan</span>');
index = index.replace(/<b>Rishi Thakor<\/b> · Portfolio/g, '<b>Rohit Chavan</b> · Portfolio');
index = index.replace(/Web · App · UI\/UX · Graphic design/g, 'Data Science · Machine Learning · Analytics');

// Hero Eyebrow & Greeting
index = index.replace(
  /<p class="eyebrow rv" style="--d:200ms">.*?<\/p>/,
  '<p class="eyebrow rv" style="--d:200ms">Data Science &amp; AI Explorer</p>'
);
index = index.replace(
  /<span class="sr-only">.*?<\/span>/,
  "<span class=\"sr-only\">Hi, I'm Rohit Chavan. I am a data scientist, ML explorer, data analyst and dashboard developer.</span>"
);
index = index.replace(
  /<span class="line"><span style="--d:250ms">Hi, I'm Rishi\.<\/span><\/span>/,
  "<span class=\"line\"><span style=\"--d:250ms\">Hi, I'm Rohit.</span></span>"
);

// Replace hero figure base64 with profile picture
index = index.replace(
  /<img src="data:image\/webp;base64,[^"]+" alt="" decoding="async" fetchpriority="high" aria-hidden="true">/,
  '<img src="/assets/profile-picture-CRZIL6z0.webp" alt="Rohit Chavan" decoding="async" fetchpriority="high" aria-hidden="true" style="object-fit:cover;border-radius:1.5rem">'
);

// Replace COLOUR_SRC in script
index = index.replace(
  /const COLOUR_SRC = "data:image\/webp;base64,[^"]+";/,
  'const COLOUR_SRC = "/assets/profile-picture-CRZIL6z0.webp";'
);

// Flip calendar skills
index = index.replace(
  /const SKILLS = \['Web Developer', 'App Developer', 'UI\/UX Designer', 'Graphic Designer', 'Photographer'\];/,
  "const SKILLS = ['Data Scientist', 'ML Explorer', 'Data Analyst', 'Dashboard Dev', 'Python Engineer'];"
);

// Doorway plates in HTML
index = index.replace(
  /<span class="plate">Web Developer<\/span>/,
  '<span class="plate">Web &amp; Dashboards</span>'
);
index = index.replace(
  /<span class="plate">App Developer<\/span>/,
  '<span class="plate">AI &amp; ML Systems</span>'
);
index = index.replace(
  /<span class="plate">UI\/UX Designer<\/span>/,
  '<span class="plate">Business Analytics</span>'
);
index = index.replace(
  /<span class="plate">Graphic Designer<\/span>/,
  '<span class="plate">Data Research</span>'
);
index = index.replace(
  /<span class="plate">Photographer<\/span>/,
  '<span class="plate">Certifications</span>'
);

// Door aria-labels
index = index.replace(/aria-label="Open the Web Developer door"/g, 'aria-label="Open the Web &amp; Dashboards door"');
index = index.replace(/aria-label="Open the App Developer door"/g, 'aria-label="Open the AI &amp; Machine Learning door"');
index = index.replace(/aria-label="Open the UI\/UX Designer door"/g, 'aria-label="Open the Business Analytics door"');
index = index.replace(/aria-label="Open the Graphic Designer door"/g, 'aria-label="Open the Data Research door"');
index = index.replace(/aria-label="Open the Photographer door"/g, 'aria-label="Open the Certifications door"');

// Header nav labels
index = index.replace(
  /<li><button data-door="0"><span[^>]*>Web Development<\/span><\/button><\/li>/,
  '<li><button data-door="0"><span data-h="y 0 -2|o .8 1" data-hs="320 22" data-ht="button">Web &amp; Dashboards</span></button></li>'
);
index = index.replace(
  /<li><button data-door="1"><span[^>]*>App Development<\/span><\/button><\/li>/,
  '<li><button data-door="1"><span data-h="y 0 -2|o .8 1" data-hs="320 22" data-ht="button">AI &amp; ML Systems</span></button></li>'
);
index = index.replace(
  /<li><button data-door="2"><span[^>]*>UI\/UX Design<\/span><\/button><\/li>/,
  '<li><button data-door="2"><span data-h="y 0 -2|o .8 1" data-hs="320 22" data-ht="button">Business Analytics</span></button></li>'
);
index = index.replace(
  /<li><button data-door="3"><span[^>]*>Graphic Design<\/span><\/button><\/li>/,
  '<li><button data-door="3"><span data-h="y 0 -2|o .8 1" data-hs="320 22" data-ht="button">Data Research</span></button></li>'
);

// Nav menu and room titles in JS
index = index.replace(
  /const NAV = \[\['Home','home'\],\['Web Development',0\],\['App Development',1\],\['UI\/UX Design',2\],\['Graphic Design',3\],\['My story','about'\],\['Contact',null\]\];/,
  "const NAV = [['Home','home'],['Web & Dashboards',0],['AI & ML Systems',1],['Business Analytics',2],['Data Research',3],['My story','about'],['Contact',null]];"
);
index = index.replace(
  /TITLES = \['Web Development', 'App Development', 'UI\/UX Design', 'Graphic Design', 'Photography'\]/,
  "TITLES = ['Web & Dashboards', 'AI & ML Systems', 'Business Analytics', 'Data Research', 'Certifications']"
);

// Replace INFO array
const newInfo = `const INFO = [   // [headline, sub-headline, body]
    ['Web & Dashboards', 'Interactive data exploration & visual platforms', ['Full-stack data apps & tools', 'Dynamic visualization & charting', 'CSV & Excel automated parsers', 'Responsive analytical dashboards', 'Real-time state & metric filtering']],
    ['AI & ML Systems', 'Grounded retrieval & predictive intelligence', ['Retrieval-Augmented Generation (RAG)', 'LangChain & Vector search (FAISS)', 'Open-source LLM inference (Llama 3.1 8B)', 'Automation & job disruption modeling', 'End-to-end Python ML pipelines']],
    ['Business Analytics', 'Translating transactional records into revenue', ['Customer retention & churn analytics', 'Product-mix & profitability diagnostics', 'Retail performance & sales breakdowns', 'Streaming content growth trends', 'Executive decision-making reports']],
    ['Data Research', 'Empirical modeling of behavioral & market data', ['Multi-variable depression risk modeling', 'Market sentiment vs trader positioning', 'Educational outcome correlation studies', 'Historical demographic survival odds', 'Hypothesis testing & statistical models']],
    ['Certifications', 'Verified credentials & industry coursework', ['365 Data Science: Pandas & Cleaning (5 CPE)', 'Deloitte: Data Analytics Job Simulation', 'Kaggle: Machine Learning & Pandas', 'CollegeTips.in: Summer Internship 2025', 'Hands-on project problem-solving']],
  ];`;

index = index.replace(/const INFO = \[\s*\/\/ [^\n]*\n\s*\['Web Development'[\s\S]*?\['Photography'[\s\S]*?\]\s*\];/, newInfo);

// Replace Story Timeline chapters
const newStoryList = `<ol class="story__list">
          <li class="ch ch--now" data-y="2026" data-when="2026 — 2028">
            <p class="ch__date">2026 — 2028</p>
            <h3 class="ch__t">Master of Computer Applications (MCA)</h3>
            <p class="ch__org">Institute of Management Research and Development, Shirpur</p>
            <ul class="ch__b">
              <li>Advanced studies in computer applications, distributed architectures, software engineering, and large-scale data science solutions.</li>
              <li>Building intelligent systems, deep learning pipelines, and predictive analytics.</li>
            </ul>
          </li>
          <li class="ch" data-y="2023" data-when="2023 — 2026">
            <p class="ch__date">2023 — 2026</p>
            <h3 class="ch__t">BSc Data Science</h3>
            <p class="ch__org">Kavayitri Bahinabai Chaudhari North Maharashtra University, Jalgaon</p>
            <ul class="ch__b">
              <li>Relevant Coursework: Machine Learning, Statistical Analysis, Database Management, Data Structures, Algorithms.</li>
              <li>Hands-on end-to-end projects with Python, Pandas, Matplotlib, and SQL across real-world data pipelines.</li>
            </ul>
          </li>
          <li class="ch" data-y="2025" data-when="Summer 2025">
            <p class="ch__date">Summer 2025</p>
            <h3 class="ch__t">Intern — College Tips</h3>
            <p class="ch__org">Remote Internship</p>
            <ul class="ch__b">
              <li>Engaged in online internship activities aimed at boosting creativity and social media strategies.</li>
              <li>Collaborated on structured digital deliverables and campaign planning.</li>
            </ul>
          </li>
          <li class="ch" data-y="2022" data-when="2020 — 2022">
            <p class="ch__date">2020 — 2022</p>
            <h3 class="ch__t">Higher Secondary Certificate (XII)</h3>
            <p class="ch__org">R.C. Patel Junior College, Shirpur</p>
            <ul class="ch__b">
              <li>Completed higher secondary education with a focus on science subjects.</li>
              <li>Built strong foundations in mathematics, statistics, and programming logic.</li>
            </ul>
          </li>
        </ol>`;

index = index.replace(/<ol class="story__list">[\s\S]*?<\/ol>/, newStoryList);

// Contact email and copyright
index = index.replace(
  /const CONTACT_EMAIL = \['rishithakor218', 'gmail\.com'\]\.join\('@'\);/,
  "const CONTACT_EMAIL = ['chavanrohit2213', 'gmail.com'].join('@');"
);
index = index.replace(/© <span data-fyear>2026<\/span> Rishi Thakor\. Designed and built by Rishi\./g, '© <span data-fyear>2026</span> Rohit Chavan. Built by Rohit Chavan.');
index = index.replace(/Rishi Thakor/g, 'Rohit Chavan');
index = index.replace(/Rishi/g, 'Rohit');

// Service options in contact modal
index = index.replace(/<span>Website or web app<\/span>/, '<span>Data Science &amp; Machine Learning</span>');
index = index.replace(/<span>iOS or mobile app<\/span>/, '<span>Data Analytics &amp; Insights</span>');
index = index.replace(/<span>UI\/UX design for a product<\/span>/, '<span>Interactive Dashboard / Visualization</span>');
index = index.replace(/<span>Brand or graphic design<\/span>/, '<span>Statistical Modeling &amp; Research</span>');
index = index.replace(/<span>Photography<\/span>/, '<span>Technical Consultation &amp; Collaboration</span>');

fs.writeFileSync('/app/applet/index.html', index);
console.log('✓ index.html migrated successfully');

// 2. UPDATE ability-card/index.html
let ability = fs.readFileSync('/app/applet/ability-card/index.html', 'utf8');
ability = ability.replace(/<title>.*?<\/title>/, '<title>Rohit Chavan — Ability Card</title>');
ability = ability.replace(/Rishi Thakor/g, 'Rohit Chavan');
ability = ability.replace(/Rishi/g, 'Rohit');
ability = ability.replace(
  /web development 90, UI\/UX design 85, graphic design 85, app development 75/g,
  'Python 95, Data Analysis 90, Pandas 90, Machine Learning 85, NumPy 85, Statistical Modeling 85'
);
fs.writeFileSync('/app/applet/ability-card/index.html', ability);
console.log('✓ ability-card/index.html migrated successfully');

// 3. UPDATE web-developer/index.html
let webDev = fs.readFileSync('/app/applet/web-developer/index.html', 'utf8');
webDev = webDev.replace(/<title>.*?<\/title>/, '<title>Web &amp; Dashboards — Rohit Chavan</title>');
webDev = webDev.replace(/Rishi Thakor/g, 'Rohit Chavan');
webDev = webDev.replace(/Rishi/g, 'Rohit');
webDev = webDev.replace(/rishithakor218@gmail\.com/g, 'chavanrohit2213@gmail.com');
webDev = webDev.replace(/Freelance Web Developer/g, 'Web &amp; Dashboards Developer');

const webProjects = [
  {
    kind: "Interactive Web App · Live",
    title: "LuminaViz - Interactive Analytics Dashboard",
    sub: "Dynamic Visual Analytics · luminaviz.netlify.app",
    desc: "An interactive web application that empowers users to upload custom datasets (CSV/Excel) and instantly generate dynamic visual dashboards. Features highly customizable chart modules including bar graphs, scatter plots, line trends, and donut charts with auto-inferred data types, responsive resizing, and clean analytical insights.",
    tags: ["React", "TypeScript", "TailwindCSS", "Recharts", "CSV/Excel Parser"],
    url: "https://luminaviz.netlify.app/",
    shot: "/assets/luminaviz-UoP_lkp-.webp",
    poster: "/assets/luminaviz-UoP_lkp-.webp",
    bg: "#10b981"
  },
  {
    kind: "AI Web Assistant · Open Source",
    title: "MediBot - Medical RAG Assistant",
    sub: "Literature-Grounded LLM · Streamlit",
    desc: "An AI-powered medical assistant application built with Retrieval-Augmented Generation (RAG). It provides accurate, context-grounded answers to medical queries based on reference literature using LangChain, Hugging Face models, FAISS vector search, and Streamlit.",
    tags: ["Python", "RAG", "LangChain", "Llama 3.1 8B", "FAISS", "Streamlit"],
    url: "https://github.com/Rohit7798-ai/medibot",
    shot: "/medibot-cover.webp",
    poster: "/medibot-cover.webp",
    bg: "#1e293b"
  },
  {
    kind: "Data Intelligence · Exploratory Study",
    title: "Netflix Data Analysis Project",
    sub: "Content Growth & Demographics · Jupyter",
    desc: "Analysis of Netflix content growth over time, popular genres and countries, clear dominance of Movies over TV Shows, and key content contributors (e.g., US, India).",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    url: "https://github.com/Rohit7798-ai",
    shot: "/uploads/1b1a06e0-9aff-45c7-a7e7-e9a02971cb69.webp",
    poster: "/uploads/1b1a06e0-9aff-45c7-a7e7-e9a02971cb69.webp",
    bg: "#e50914"
  }
];

webDev = webDev.replace(
  /const PROJECTS = \[[\s\S]*?\];\s*const ARROW/,
  `const PROJECTS = ${JSON.stringify(webProjects)};\nconst ARROW`
);
fs.writeFileSync('/app/applet/web-developer/index.html', webDev);
console.log('✓ web-developer/index.html migrated successfully');

// 4. UPDATE app-developer/index.html
let appDev = fs.readFileSync('/app/applet/app-developer/index.html', 'utf8');
appDev = appDev.replace(/<title>.*?<\/title>/, '<title>AI &amp; Machine Learning Systems — Rohit Chavan</title>');
appDev = appDev.replace(/Rishi Thakor/g, 'Rohit Chavan');
appDev = appDev.replace(/Rishi/g, 'Rohit');
appDev = appDev.replace(/rishithakor218@gmail\.com/g, 'chavanrohit2213@gmail.com');
appDev = appDev.replace(/Freelance iOS App Developer/g, 'AI &amp; Machine Learning Systems');

const mlProjects = [
  {
    kind: "AI & Machine Learning · RAG",
    title: "MediBot - Medical RAG Assistant",
    sub: "Llama 3.1 8B + FAISS + LangChain",
    desc: "Built with Retrieval-Augmented Generation to minimize hallucination. Parses PDF medical texts, splits them into semantic chunks with RecursiveCharacterTextSplitter, builds vector stores with FAISS and MiniLM-L6-v2 embeddings, and generates answers via Meta Llama 3.1 8B Instruct with citation page numbers.",
    tags: ["Python", "RAG", "LangChain", "Llama 3.1 8B", "FAISS", "Hugging Face"],
    url: "https://github.com/Rohit7798-ai/medibot",
    poster: "/medibot-cover.webp",
    icon: "/assets/profile-picture-CRZIL6z0.webp"
  },
  {
    kind: "Predictive Analytics · Labor Market",
    title: "AI Impact on Jobs by 2030",
    sub: "Risk Modeling across 3,000 Job Profiles",
    desc: "Analyzed 3,000 job records including salary, AI Exposure Index, Automation Probability, and skill profiles to categorize roles into risk bands. Challenged the assumption that high-paying jobs are automation-safe; identified future-proof roles and demonstrated that skills matter more than education credentials alone.",
    tags: ["Python", "Pandas", "NumPy", "Seaborn", "Predictive Modeling"],
    url: "https://github.com/Rohit7798-ai",
    poster: "/assets/ai-jobs-impact-wYzQ0UmL.webp",
    icon: "/assets/profile-picture-CRZIL6z0.webp"
  },
  {
    kind: "Churn Intelligence · Predictive Model",
    title: "Telecom Customer Churn Analysis",
    sub: "Predictive Retention Modeling (7,000+ records)",
    desc: "Analyzed churn across 7,000+ customer records, identifying an overall churn rate of 26.5% with month-to-month contract holders churning at 42.5% vs. just 3.2% for two-year contracts. Formulated retention strategies projected to reduce churn by up to 30+ percentage points.",
    tags: ["Python", "Pandas", "Seaborn", "Predictive Modeling"],
    url: "https://github.com/Rohit7798-ai",
    poster: "/assets/telecom-churn-analysis-CMTomBhN.webp",
    icon: "/assets/profile-picture-CRZIL6z0.webp"
  }
];

appDev = appDev.replace(
  /const PROJECTS = \[[\s\S]*?\];\s*const ARROW/,
  `const PROJECTS = ${JSON.stringify(mlProjects)};\nconst ARROW`
);
fs.writeFileSync('/app/applet/app-developer/index.html', appDev);
console.log('✓ app-developer/index.html migrated successfully');

// 5. UPDATE ui-ux-designer/index.html
let uiDev = fs.readFileSync('/app/applet/ui-ux-designer/index.html', 'utf8');
uiDev = uiDev.replace(/<title>.*?<\/title>/, '<title>Business &amp; Churn Analytics — Rohit Chavan</title>');
uiDev = uiDev.replace(/Rishi Thakor/g, 'Rohit Chavan');
uiDev = uiDev.replace(/Rishi/g, 'Rohit');
uiDev = uiDev.replace(/rishithakor218@gmail\.com/g, 'chavanrohit2213@gmail.com');
uiDev = uiDev.replace(/Freelance UI\/UX Designer/g, 'Business &amp; Churn Analytics');

const analyticsProjects = [
  {
    kind: "Business Intelligence · Retail Revenue",
    title: "Superstore Business Performance Analysis",
    sub: "Revenue & Margin Diagnostics (9,994 records)",
    desc: "Explored 9,994 retail transaction records spanning multiple years, segmenting $2.2M+ in revenue by shipping mode, customer type, and geography. Identified furniture as a loss-making category (Tables: -$17,725 despite $206K in sales) and Technology as the top profit driver ($145K+).",
    tags: ["Python", "Pandas", "Matplotlib", "Business Analytics", "Financial Analysis"],
    url: "https://github.com/Rohit7798-ai",
    poster: "/assets/superstore-performance-DCUSBugt.webp",
    bg: "#1e293b",
    fit: "cover"
  },
  {
    kind: "Retention Modeling · Customer Cohorts",
    title: "Telecom Customer Churn Analysis",
    sub: "Cohort & Payment Method Diagnostics",
    desc: "Segmented churn by tenure, payment method, and service bundles; found 40%+ churn in the 0-2 month cohort and 44% churn for electronic-check payers. Delivered executive recommendations on AutoPay incentives and onboarding.",
    tags: ["Python", "Pandas", "Seaborn", "Churn Analytics"],
    url: "https://github.com/Rohit7798-ai",
    poster: "/assets/telecom-churn-analysis-CMTomBhN.webp",
    bg: "#0f172a",
    fit: "cover"
  },
  {
    kind: "Streaming Intelligence · Catalog Trends",
    title: "Netflix Data Analysis Project",
    sub: "Growth Trajectory & Content Distribution",
    desc: "Analysis of Netflix content growth over time, popular genres and countries, clear dominance of Movies over TV Shows, and key content contributors across international markets.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    url: "https://github.com/Rohit7798-ai",
    poster: "/uploads/1b1a06e0-9aff-45c7-a7e7-e9a02971cb69.webp",
    bg: "#e50914",
    fit: "cover"
  }
];

uiDev = uiDev.replace(
  /const PROJECTS = \[[\s\S]*?\];\s*const ARROW/,
  `const PROJECTS = ${JSON.stringify(analyticsProjects)};\nconst ARROW`
);
fs.writeFileSync('/app/applet/ui-ux-designer/index.html', uiDev);
console.log('✓ ui-ux-designer/index.html migrated successfully');

// 6. UPDATE graphic-designer/index.html
let gdDev = fs.readFileSync('/app/applet/graphic-designer/index.html', 'utf8');
gdDev = gdDev.replace(/<title>.*?<\/title>/, '<title>Data Research &amp; Modeling — Rohit Chavan</title>');
gdDev = gdDev.replace(/Rishi Thakor/g, 'Rohit Chavan');
gdDev = gdDev.replace(/Rishi/g, 'Rohit');
gdDev = gdDev.replace(/rishithakor218@gmail\.com/g, 'chavanrohit2213@gmail.com');
gdDev = gdDev.replace(/Freelance Graphic Designer/g, 'Data Research &amp; Empirical Modeling');
fs.writeFileSync('/app/applet/graphic-designer/index.html', gdDev);
console.log('✓ graphic-designer/index.html migrated successfully');

// 7. UPDATE photographer/index.html & photographer/photos.js with Certifications
let photoDev = fs.readFileSync('/app/applet/photographer/index.html', 'utf8');
photoDev = photoDev.replace(/<title>.*?<\/title>/, '<title>Verified Certifications — Rohit Chavan</title>');
photoDev = photoDev.replace(/Rishi Thakor/g, 'Rohit Chavan');
photoDev = photoDev.replace(/Rishi/g, 'Rohit');
photoDev = photoDev.replace(/Photography/g, 'Certifications');
photoDev = photoDev.replace(/A wall of photographs/g, 'A wall of verified credentials and professional certifications');
fs.writeFileSync('/app/applet/photographer/index.html', photoDev);

const certPhotos = [
  {
    t: "/uploads/data-cleaning-and-preprocessing-with-pandas-365.webp",
    f: "/uploads/data-cleaning-and-preprocessing-with-pandas-365.webp",
    w: 3840,
    h: 2700,
    n: "365 Data Science: Pandas & Cleaning (5 CPE Credits)",
    c: "Professional Certificate",
    a: "365 Data Science Certificate of Achievement for Rohit Chavan"
  },
  {
    t: "/uploads/1a2a8169-37d1-4ec7-adaf-7d303df90df3.webp",
    f: "/uploads/1a2a8169-37d1-4ec7-adaf-7d303df90df3.webp",
    w: 800,
    h: 492,
    n: "Kaggle: Pandas",
    c: "Course Completion",
    a: "Kaggle Pandas Certificate for Rohit Chavan"
  },
  {
    t: "/uploads/97c2e73b-64d8-4c48-8966-0dad4b39046f.webp",
    f: "/uploads/97c2e73b-64d8-4c48-8966-0dad4b39046f.webp",
    w: 800,
    h: 565,
    n: "Deloitte: Data Analytics Job Simulation",
    c: "Industry Simulation",
    a: "Deloitte Data Analytics Certificate for Rohit Chavan"
  },
  {
    t: "/uploads/ea446889-743c-4bf0-a5c0-5eb1f6d13945.webp",
    f: "/uploads/ea446889-743c-4bf0-a5c0-5eb1f6d13945.webp",
    w: 800,
    h: 492,
    n: "Kaggle: Intro to Machine Learning",
    c: "Course Completion",
    a: "Kaggle Intro to Machine Learning Certificate for Rohit Chavan"
  },
  {
    t: "/uploads/collegetips-internship-offer-letter.webp",
    f: "/uploads/collegetips-internship-offer-letter.webp",
    w: 566,
    h: 800,
    n: "CollegeTips.in: Summer Internship 2025",
    c: "Internship Offer",
    a: "CollegeTips.in Internship Offer Letter for Rohit Chavan"
  }
];

fs.writeFileSync('/app/applet/photographer/photos.js', `const PHOTOS = ${JSON.stringify(certPhotos, null, 2)};\nwindow.PHOTOS_AT = "${new Date().toISOString()}";\n`);
console.log('✓ photographer/photos.js migrated with 5 certifications');

// 8. UPDATE legal/index.html
let legal = fs.readFileSync('/app/applet/legal/index.html', 'utf8');
legal = legal.replace(/Rishi Thakor/g, 'Rohit Chavan');
legal = legal.replace(/Rishi/g, 'Rohit');
legal = legal.replace(/rishithakor218@gmail\.com/g, 'chavanrohit2213@gmail.com');
fs.writeFileSync('/app/applet/legal/index.html', legal);
console.log('✓ legal/index.html migrated successfully');

console.log('All migrations completed successfully!');
