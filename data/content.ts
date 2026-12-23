// All portfolio content lives here. Edit text once, the whole site updates.

export const GITHUB = "https://github.com/divyani-22";
export const LINKEDIN = "https://www.linkedin.com/in/divyani-papalkar-83a195410/";
export const EMAIL = "divyanipapalkar224@gmail.com";

export const person = {
  name: "Divyani Papalkar",
  short: "Divyani",
  role: "AI/ML & Flutter Developer",
  city: "Pune",
};

export const RESUME = "/Divyani-Papalkar-Resume.pdf";
export const LEETCODE = "https://leetcode.com/u/divyani22/";

export const roles = ["AI/ML Intern", "Backend Developer", "Open Source Dev", "ML Engineer", "Flutter Developer"];

export type Project = {
  slug: string;
  n: string;
  title: string;
  kind: string; // category line
  summary: string;
  chips: [string, string];
  year: string;
  headline: string[]; // 2 lines
  type: string;
  services: string;
  stats: [string, string][];
  challenge: string;
  approach: [string, string][];
  result: string;
  stack: string;
  note: string;
  identity: string;
  typeLabel: string;
  github: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "pulseforge",
    n: "01",
    title: "PulseForge",
    kind: "Health monitoring · AI/ML",
    summary: "Live wearable vitals, risk detection and doctor–patient dashboards. Healthcare Track Winner at the Young Researchers Conference (YRC) 2026.",
    chips: ["12 conditions", "3 languages"],
    year: "2026",
    headline: ["Live vitals.", "Earlier signals."],
    type: "Student / hackathon project",
    services: "AI/ML & app development",
    stats: [["12", "conditions detected"], ["3", "chatbot languages"], ["YRC", "2026 healthcare track"]],
    challenge:
      "Doctors need timely signals when a patient’s condition turns risky. PulseForge brings wearable heart rate, blood oxygen and temperature readings into one live monitoring and triage system.",
    approach: [
      ["01 / Problem & stack", "Built around an ESP32 wearable (pulse-oximeter and temperature probe) streaming over Wi-Fi to a Flask backend, with React dashboards for doctors and patients."],
      ["02 / Core solution", "Random Forest and Gradient Boosting models use vital signs to detect 12 conditions, including sepsis and hypoxia, and alert the doctor when a patient turns risky."],
      ["03 / Patient support", "A Gemini chatbot answers from the patient’s own vitals in 3 languages, so readings come with plain-language context."],
    ],
    result:
      "Healthcare Track Winner at the Young Researchers Conference (YRC) 2026. Presented PulseForge as a research paper, bringing live sensing, machine-learning triage and multilingual patient support into one end-to-end system.",
    stack: "ESP32, React, Flask, Scikit-Learn, Gemini",
    note: "I built the wearable-to-backend pipeline so live readings could support timely triage, not just passive tracking.",
    identity: "PULSEFORGE",
    typeLabel: "IoT · AI/ML",
    github: "https://github.com/divyani-22/PulseForge-site",
    live: "https://pulseforge-divyani22.vercel.app/",
  },
  {
    slug: "greenyuva",
    n: "02",
    title: "GreenYuva",
    kind: "Climate action · Flutter",
    summary: "A gamified campus climate app with eco-activities, live alerts and nearby student swaps. Eco Vision 2026 runner-up.",
    chips: ["15 live screens", "Android & iOS"],
    year: "2026",
    headline: ["Climate action,", "made playable."],
    type: "Student / competition project",
    services: "Flutter & app development",
    stats: [["15", "live screens"], ["2", "platforms: Android & iOS"], ["2nd", "Eco Vision 2026"]],
    challenge:
      "Students care about the climate but need easy, local ways to act. GreenYuva turns campus eco-activities into a game and shows the air quality and weather around them.",
    approach: [
      ["01 / Problem & stack", "A Flutter and Dart app on Android and iOS, backed by Firebase and Supabase."],
      ["02 / Core solution", "Geofenced eco-activities, live CPCB air-quality (AQI) data and IMD weather alerts for the student’s location."],
      ["03 / Community", "A GPS student swap marketplace for nearby exchanges, plus a Gemini climate tutor."],
    ],
    result: "2nd place at Eco Vision (CiESA, PCCoE), presented as a working app with 15 live screens.",
    stack: "Flutter, Dart, Firebase, Supabase, Gemini",
    note: "I wanted climate action to feel like something you do with friends nearby, not a lecture.",
    identity: "GREENYUVA",
    typeLabel: "Flutter · Climate",
    github: "https://github.com/divyani-22/GreenYuva",
    live: "https://greenyuva-e56f6.web.app",
  },
  {
    slug: "vocalyze",
    n: "03",
    title: "Vocalyze",
    kind: "Workplace feedback · AI",
    summary: "Anonymous feedback by text, voice or paper, with multilingual AI triage and cited HR search. Synapse 1.0 winner.",
    chips: ["40+ languages", "Anonymous intake"],
    year: "2026",
    headline: ["Speak up.", "Stay anonymous."],
    type: "Hackathon project",
    services: "Full-stack web & AI",
    stats: [["40+", "languages translated"], ["3", "ways to submit"], ["1st", "Synapse 1.0"]],
    challenge:
      "Employees often keep workplace problems to themselves for fear of being identified. Vocalyze lets them report by text, voice note or a photo of a paper slip without revealing who they are.",
    approach: [
      ["01 / Problem & stack", "A Next.js and TypeScript web app on Supabase, with pgvector for search and Gemini for language tasks."],
      ["02 / Core solution", "An AI pipeline translates 40+ languages, strips names and phone numbers, and tags theme, urgency and risk. HR gets a dashboard to review and act."],
      ["03 / Trust by design", "Anonymity is enforced in the database: identity blocked, raw text deleted, audio not stored. HR asks questions in plain English via RAG search that cites the exact feedback."],
    ],
    result: "1st place (Finance track) at Synapse 1.0, SIT Pune, built in an 8-hour hackathon.",
    stack: "Next.js, TypeScript, Supabase, pgvector, Gemini",
    note: "Privacy had to be a database rule, not a promise, so anonymity is enforced at the data layer.",
    identity: "VOCALYZE",
    typeLabel: "Web · AI",
    github: "https://github.com/VeerbhadraMahant/sit-hc",
  },
  {
    slug: "kisan-sathi",
    n: "04",
    title: "Kisan Sathi",
    kind: "Agritech · AI/ML",
    summary: "A farmer’s assistant that detects leaf diseases from a photo, advises on fertilizer and answers by voice.",
    chips: ["ResNet18", "Voice assistant"],
    year: "2026",
    headline: ["From leaf photo", "to treatment plan."],
    type: "Student / hackathon project",
    services: "AI/ML & full-stack web",
    stats: [["95.7%", "pest-risk accuracy"], ["0.99", "yield forecast R²"], ["2", "treatment plans"]],
    challenge:
      "Farmers need quick, practical answers in the field. Kisan Sathi lets a farmer upload a photo of a diseased leaf, calculate how much fertilizer to use and ask farming questions by voice.",
    approach: [
      ["01 / Problem & stack", "A React frontend on Vercel and a FastAPI backend on Render, with PyTorch and Scikit-Learn models."],
      ["02 / Core solution", "A PyTorch ResNet18 model detects crop diseases and returns chemical and organic treatment plans."],
      ["03 / Advice models", "Random Forest models for fertilizer dosage, pest risk (95.7% accuracy) and yield forecasting (R² = 0.99), plus a Gemini-powered voice assistant."],
    ],
    result: "A deployed end-to-end farming assistant: detection, dosage advice, forecasting and a voice assistant in one web app.",
    stack: "React, FastAPI, PyTorch, Scikit-Learn, Gemini",
    note: "The goal was one simple screen a farmer can use without reading a manual.",
    identity: "KISAN SATHI",
    typeLabel: "Agritech · ML",
    github: "https://github.com/madhavzanwar/kisan-sathi-app",
    live: "https://kisan-sathi-app-kappa.vercel.app/",
  },
  {
    slug: "matrusetu",
    n: "05",
    title: "MatruSetu",
    kind: "Healthcare · Full-stack web",
    summary: "A doctor’s portal for OB-GYN clinics to track pregnancies week by week and keep patients in follow-up.",
    chips: ["Offline PWA", "Built-in OCR"],
    year: "2026",
    headline: ["Every pregnancy,", "one clear timeline."],
    type: "Hackathon project",
    services: "Full-stack web",
    stats: [["₹2.5L", "Health-a-thon prize"], ["Week by week", "pregnancy tracking"], ["PWA", "installable & offline"]],
    challenge:
      "OB-GYN clinics lose track of patients who drift out of follow-up. MatruSetu tracks each pregnancy week by week and keeps every patient’s records in one searchable timeline.",
    approach: [
      ["01 / Problem & stack", "Next.js, TypeScript, Supabase, Tesseract.js and Tailwind CSS, installable as an offline PWA."],
      ["02 / Core solution", "Auto-generated ANC schedules (scans, tests, injections) and a follow-up call queue with one-tap WhatsApp and call links."],
      ["03 / Records & privacy", "In-browser OCR turns photographed case papers and PDFs into searchable records, and Supabase row-level security isolates each clinic’s data."],
    ],
    result: "Built with Team MatruSeva — 1st runner-up and a ₹2,50,000 prize at Health-a-thon 2026 (IIT Bombay × Koita Foundation).",
    stack: "Next.js, TypeScript, Supabase, Tesseract.js, Tailwind CSS",
    note: "Doctors are busy, so every screen is built around the next action: who to call, what to schedule.",
    identity: "MATRUSETU",
    typeLabel: "Healthcare · Web",
    github: "https://github.com/VeerbhadraMahant/Matruseva",
    live: "https://matruseva.vercel.app",
  },
  {
    slug: "samarth",
    n: "06",
    title: "Samarth",
    kind: "Fintech · AI assistant",
    summary: "An AI assistant that matches people to 27 verified government financial schemes, in three languages.",
    chips: ["27 schemes", "3 languages"],
    year: "2026",
    headline: ["The right scheme,", "in your language."],
    type: "Student project",
    services: "AI & full-stack web",
    stats: [["27", "verified schemes"], ["3", "languages"], ["OCR", "document reading"]],
    challenge:
      "Many people miss government schemes they qualify for because the rules are hard to read. Samarth matches users to verified financial schemes and explains why.",
    approach: [
      ["01 / Problem & stack", "An AI assistant that reads documents with OCR and works in English, Hindi and Assamese."],
      ["02 / Core solution", "Clause-cited eligibility so every answer points to the rule behind it."],
      ["03 / Clear outcomes", "A 3-state triage tells the user whether they qualify, may qualify, or do not."],
    ],
    result: "A multilingual assistant covering 27 verified government financial schemes, with cited eligibility.",
    stack: "AI assistant, OCR, multilingual",
    note: "An answer people can’t verify isn’t helpful, so every eligibility result cites its clause.",
    identity: "SAMARTH",
    typeLabel: "Fintech · AI",
    github: "https://github.com/divyani-22/samarth_hackmatrix",
  },
];

export const otherProjects = [
  { title: "CryptPilot", live: "https://cryptpilot-8nef6cuod-divyani2.vercel.app", text: "An AI \u00d7 crypto app that scores how risky a wallet is before you send funds \u2014 TigerGraph risk queries, voice input and EAS attestations. Hacker House Goa 2026 finalist (247 builders from 10,000+). I owned the backend live-run work.", tags: ["TigerGraph", "EAS"] },
  { title: "Fake News Detector", text: "Classifies Indian news headlines as real or fake with 94.9% accuracy, trained on 56,714 IFND headlines using TF-IDF and Logistic Regression, deployed with Flask.", tags: ["TF-IDF", "Flask"], link: "https://github.com/divyani-22/fake-news-detector", live: "https://fake-news-detector-rqnc.onrender.com" },
  { title: "Interactive Area Lab", text: "A virtual maths lab visualising area between curves with the Desmos API, dynamic graphing and step-by-step solutions.", tags: ["Desmos API"], link: "https://github.com/divyani-22/interactive-area-lab" },
  { title: "VoltCap", text: "EV charging demand forecaster: a Random Forest predicts next-hour load with an 80% confidence interval, and a greedy Earliest-Deadline-First scheduler keeps charging under the transformer cap. Streamlit dashboard.", tags: ["Random Forest", "Streamlit"], link: "https://github.com/divyani-22/tech_roulette" },
  { title: "ChronoVault", text: "An evidence-vault prototype for women facing online impersonation and deepfakes: hashes media in the browser with SHA-256, keeps a timestamped archive and generates a formal incident report.", tags: ["React", "TypeScript"], link: "https://github.com/siyaagrawal475-rgb/code_divas" },
];


export const experience = [
  { n: "01", when: "AUG 2026–NOW", title: "Executive – Flutter / GDGC PCCoE", text: "Part-time Flutter Executive at GDGC PCCoE since August 2026. Contributing to coding initiatives and technical events with the Flutter team, while supporting event management and the campus developer community." },
  { n: "02", when: "JUL 2026–NOW", title: "Event Management Affiliate, IR Cell", text: "Part-time Affiliate in the International Relations Cell at PCCoE since July 2026. Helping plan and coordinate events and international outreach, with a focus on teamwork, communication and practical event management." },
  { n: "03", when: "APR 2026–NOW", title: "Open Source Contributor / GSSoC 2026", text: "Contributing to GirlScript Summer of Code 2026 since April 2026. Learning through open-source collaboration and hands-on development, alongside building AI products and strengthening my programming fundamentals." },
];

export const wins = [
  { place: "1st runner-up", name: "Health-a-thon 2026", where: "IIT Bombay × Koita Foundation", text: "₹2,50,000 prize for MatruSetu, built with Team MatruSeva.", href: "/case-study/matrusetu", color: "pink" },
  { place: "1st place", name: "Synapse 1.0", where: "SIT Pune · Finance", text: "Built Vocalyze in an 8-hour hackathon.", href: "/case-study/vocalyze", color: "lime" },
  { place: "Finalist", name: "Hacker House Goa 2026", where: "AI × crypto residency", text: "Built CryptPilot with Team DoubleStack. 247 selected from 10,000+ applicants.", demo: "https://cryptpilot-8nef6cuod-divyani2.vercel.app", color: "blue" },
  { place: "Track winner", name: "Young Researchers Conference (YRC)", where: "AIML Pioneer’s Summit 2026 · Healthcare", text: "Research paper on PulseForge.", href: "/case-study/pulseforge", color: "blue" },
  { place: "Winner", name: "ResearchX", where: "₹6,000 prize", text: "Wrote and presented a research paper on the spot.", color: "pink" },
  { place: "2nd place", name: "Eco Vision", where: "CiESA, PCCoE", text: "Presented GreenYuva, a campus climate-action app.", href: "/case-study/greenyuva", color: "lime" },
];

export const achievements = [
  { title: "Hacker House Goa 2026 — Finalist", text: "Built CryptPilot, an AI wallet risk checker, with Team DoubleStack. 247 selected from 10,000+ (~2.5%) for the AI × crypto residency." },
  { title: "Health-a-thon 2026 — Maternal & Child Health", text: "IIT Bombay × Koita Foundation (KCDH). Team MatruSeva placed 1st runner-up and won a ₹2,50,000 prize at India’s first Doctor × Technology health hackathon. Built an OB-GYN-facing AI platform for pregnancy tracking, OPD digitisation and continuity of care — in collaboration with an FOGSI-affiliated clinical partner." },
  { title: "Synapse 1.0, SIT Pune — 1st Place (Finance)", text: "Built Vocalyze in an 8-hour hackathon." },
  { title: "Young Researchers Conference (YRC), AIML Pioneer’s Summit 2026 — Healthcare Track Winner", text: "Presented a research paper on PulseForge." },
  { title: "ResearchX — Winner (₹6,000)", text: "Wrote and presented a research paper on the spot." },
  { title: "Eco Vision, CiESA PCCoE — 2nd Place", text: "Presented GreenYuva, a campus climate-action app." },
  { title: "Open Source — GSSoC 2026", text: "Selected from 35,000+ applicants." },
  { title: "Competitive Programming", text: "200+ problems solved on LeetCode." },
];

export const certifications = [
  ["Supervised Machine Learning: Regression and Classification", "DeepLearning.AI & Stanford Online"],
  ["FlutterFlow Workshop", "GDGC PCCoE · Jul 2026"],
  ["LLM Design Workshop (RAG) & AI Odyssey Hackathon", "AiMSA × AAAI"],
  ["Web Sprint Hackathon", "PCCoE’s AiMSA"],
  ["Java Programming Certification", "E-Cell Kshitij, IIT Kharagpur × 1Stop"],
];

export const principles = [
  ["◎", "Keep it clear", "Remove distractions so the important things are easy to find and understand."],
  ["✳", "Start with why", "Understand the problem, the data and the people before writing a solution."],
  ["✦", "Care for the craft", "Clean code, reliable models and testing make useful products."],
  ["↗", "Leave room to grow", "Build modular models, APIs and apps that can evolve together."],
];

export const toolkit = [
  ["Languages", "Python · C++ · JavaScript · TypeScript · Dart"],
  ["AI / ML", "Scikit-Learn · TF-IDF · Logistic Regression · EfficientNet"],
  ["Deep learning", "PyTorch · ResNet18 · MediaPipe"],
  ["LLMs & APIs", "Gemini · Prompt engineering · NLP · RAG basics"],
  ["Mobile", "Flutter · Dart · FlutterFlow · Firebase"],
  ["Front-end", "React · Next.js · Tailwind CSS · HTML · CSS"],
  ["Back-end", "Flask · FastAPI · Node.js · REST APIs"],
  ["Data", "Pandas · NumPy · Matplotlib · Streamlit"],
  ["Databases", "Firebase · Supabase"],
  ["Ship & deploy", "Git · GitHub · Vercel · Render · Netlify"],
  ["Foundations", "DSA · OOP"],
  ["Ways of working", "Hackathons · Open source"],
];

export const expertise = [
  { n: "01", step: "2025 — START", title: "PCCoE, Pune", text: "Began B.Tech in Computer Science (AI & ML) at Pimpri Chinchwad College of Engineering, and started building projects from the first year.", tags: "DSA · Python · AI & ML fundamentals", color: "pink", art: 0 },
  { n: "02", step: "APR 2026", title: "GSSoC 2026 contributor", text: "Selected as an open-source contributor for GirlScript Summer of Code 2026, from more than 35,000 applicants.", tags: "Open source · Git & GitHub · Code review", color: "lime", art: 2 },
  { n: "03", step: "JUL 2026", title: "Event Management Affiliate, IR Cell", text: "Joined the PCCoE International Relations Cell, planning and running campus events and international outreach.", tags: "Event management · Outreach · Teamwork", color: "blue", art: 3 },
  { n: "04", step: "AUG 2026", title: "Flutter Executive, GDGC PCCoE", text: "Flutter Executive at the Google Developer Groups on Campus chapter, contributing to coding initiatives and technical events and supporting event management.", tags: "Flutter · Dart · Tech events", color: "pink", art: 1 },
];

export const process = [
  { n: "01", step: "DISCOVER", chip: "Group notes", title: "Discover first", text: "Understand people, pain points and the problem worth solving.", tags: ["Research", "User journeys"], color: "pink" },
  { n: "02", step: "DEVELOP", chip: "Select frame", title: "Build with intent", text: "Turn the problem into a working model, clear APIs and a useful interface.", tags: ["ML models", "REST APIs"], color: "lime" },
  { n: "03", step: "VALIDATE", chip: "Run test", title: "Make it work", text: "Test predictions, debug the backend and refine the app before deployment.", tags: ["Prototype", "Validation"], color: "blue" },
  { n: "04", step: "DELIVER", chip: "Ship build", title: "Ready to ship", text: "Connect the stack, document the code and deploy an end-to-end product.", tags: ["GitHub", "Build"], color: "purple" },
];

export const faqs = [
  { q: "What kind of work do you do?", a: "I build AI/ML products, Flutter apps and full-stack web systems, connecting predictive models and REST APIs to practical user-facing apps." },
  { q: "What are your achievements?", a: "Hacker House Goa 2026 finalist (top 2.5%), Health-a-thon 2026 1st runner-up (₹2,50,000, IIT Bombay × Koita Foundation), 1st at Synapse 1.0, Young Researchers Conference 2026 healthcare track winner, ResearchX winner and 2nd at Eco Vision." },
  { q: "How can I get in touch?", a: "Email me at " + EMAIL + ", or find me on LinkedIn and GitHub. The contact page also has a short enquiry form." },
  { q: "What are you learning now?", a: "LLM design and RAG, more Flutter and FlutterFlow, and open-source collaboration through GSSoC, alongside DSA practice on LeetCode." },
];

export const nextSteps = [
  ["01", "Say hello", "Share what you’re building, the problem you want to solve and your ideal outcome.", "First message"],
  ["02", "Find the fit", "We explore the scope, goals and practical details to see if working together makes sense.", "Discovery"],
  ["03", "Make a plan", "If it’s a good fit, we agree on a clear direction, deliverables and a way forward.", "Project plan"],
];
