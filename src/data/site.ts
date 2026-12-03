// All page content lives here. Edit this file to update the site; the layout reads from it.

export const person = {
  name: "Muhamad Arjun Dewana",
  short: "Arjun Dewana",
  role: "AI Engineer, NLP and retrieval-augmented generation",
  location: "Garut, West Java",
  email: "arjuna.dewana@gmail.com",
  cv: "assets/files/CV_Muhamad_Arjun_Dewana.pdf",
  site: "https://jundewana.github.io/Portofolio/",
};

export const links = [
  { label: "GitHub", href: "https://github.com/Jundewana" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jundewana/" },
  { label: "X", href: "https://twitter.com/JunDewana" },
  { label: "Instagram", href: "https://www.instagram.com/jundewana/" },
];

// Context recall, GraphRAG vs naive RAG, from the thesis (RAGAS, 200 scenario questions).
export const recall = [
  { law: "Shipping law", graph: 0.99, naive: 0.2 },
  { law: "Fisheries law", graph: 0.94, naive: 0.43 },
];

export const thesis = {
  facts: [
    { term: "Extraction", text: "A tool that parses court decision PDFs with LandingAI ADE and has LLMs (Ollama or OpenAI) draft the QA pairs." },
    { term: "Method", text: "MiniRAG adapted into a GraphRAG with multi-index retrieval over one knowledge graph per regulation, tested against a FAISS naive RAG." },
    { term: "Compute", text: "Answer generation and LLM-as-judge on Ollama (gemma3:12b), run on BRIN’s HPC through SLURM." },
  ],
  stack: "Python, FastAPI, React, MiniRAG, FAISS, Ollama, RAGAS, LandingAI ADE, SLURM",
  pairs: 200,
  tiers: ["Cross-article", "Analogical", "Criminal sanction", "Subject comparison"],
  repos: [
    { label: "Chatbot and evaluation panel", href: "https://github.com/Jundewana/web_ta_maritim" },
    { label: "Prompts", href: "https://github.com/Jundewana/prompt_ta" },
    { label: "The thesis", href: "https://repository.upi.edu/156741/" },
    { label: "The IC3INA 2026 paper", href: "https://ieeexplore.ieee.org/document/11714890" },
  ],
};

export const racik = {
  steps: [
    { title: "Footage and one line", text: "Raw clips plus a short instruction in Indonesian." },
    { title: "The model plans", text: "The LLM writes an edit plan as JSON, validated with Pydantic." },
    { title: "FFmpeg renders", text: "Cuts, subtitles, music and a hook. Any plan can be rendered again." },
    { title: "Code checks", text: "Duration, a hook in the first 3 seconds, loudness, safe zones." },
    { title: "A 9:16 reel", text: "A second LLM scores it and can ask for two revisions." },
  ],
  extras: "Scene analysis with OpenCV, local transcription with faster-whisper, face and licence-plate blurring, a 2D/3D mode on Remotion, a React UI and a CLI.",
  stack: "Python, FastAPI, React, Remotion, FFmpeg, OpenCV, faster-whisper, LiteLLM, Pydantic",
  repo: "https://github.com/Jundewana/racik-reels",
};

export const dalang = [
  "Trend research",
  "Content planning",
  "Scripting",
  "Video editing with Racik",
  "Quality checks",
  "Admin approval",
  "Posting to Instagram",
];

export const experience = [
  {
    when: "Nov 2026 to now",
    role: "AI Engineer (intern)",
    org: "PT Tradco Energi Indonesia",
    place: "Garut",
    points: [
      "Building AI agents for the company’s daily operations, starting with its social media.",
      "Dalang, the agent orchestrator, and AutoReels, which turns raw footage into Reels, are both in development.",
    ],
  },
  {
    when: "Aug 2025 to Jul 2026",
    role: "Research assistant (intern)",
    org: "BRIN, NLP Research Group",
    place: "Bandung",
    points: [
      "Built and evaluated RAG and GraphRAG pipelines for scenario-based legal QA on BRIN’s HPC.",
      "Co-wrote and presented the GraphRAG paper at IC3INA 2026; contributed to Pelayaran-QA.",
    ],
  },
  {
    when: "Sep 2024 to Jan 2025",
    role: "Chief Operating Officer",
    org: "Netradapt Tech",
    place: "Bandung",
    points: [
      "Ran operations at an edtech startup for visually impaired students.",
      "Shipped QuizSense, a Raspberry Pi learning device, and NetraBot, its chatbot.",
    ],
  },
  {
    when: "Aug 2022 to Jul 2026",
    role: "B.Eng. Computer Engineering, GPA 3.83",
    org: "Universitas Pendidikan Indonesia",
    place: "Bandung",
    points: ["Thesis on a RAG framework for scenario-based questions over Indonesian maritime law, with BRIN."],
  },
];

export type Kind = "AI" | "Software" | "Embedded";

export const projects: {
  year: string;
  name: string;
  kind: Kind;
  text: string;
  stack: string;
  href?: string;
  where?: string;
}[] = [
  { year: "2025", name: "NetraBot", kind: "AI", text: "A Google Generative AI chatbot that answers questions about Netradapt and assistive learning, served over a Node.js REST API to a web app and a Flutter Android app.", stack: "Node.js, Gemini, Flutter", href: "https://github.com/Jundewana/Chatbot_Netradapt", where: "GitHub" },
  { year: "2025", name: "Weight lifting exercise prediction", kind: "AI", text: "Predicts the exercise from sensor data. Compared decision trees, random forests, gradient boosted trees and SVMs; random forest scored highest.", stack: "R, machine learning", href: "https://github.com/Jundewana/Weight_Lifting_Prediction_Project", where: "GitHub" },
  { year: "2024", name: "QuizSense", kind: "Embedded", text: "A Raspberry Pi Zero device that reads quiz questions aloud with Prosa AI text-to-speech and takes answers through GPIO buttons, with web and Android companions.", stack: "Raspberry Pi, Python, Prosa AI", href: "https://netradapt.com/", where: "Netradapt" },
  { year: "2024", name: "License plate detection", kind: "AI", text: "YOLOv8 plate detection trained on a Roboflow dataset with augmentation, built to hold up across lighting and angle.", stack: "Python, YOLOv8, Roboflow", href: "https://github.com/Jundewana/CV-LicensePlateDetection", where: "GitHub" },
  { year: "2024", name: "QuizSense desktop", kind: "Software", text: "A Java desktop app that reads questions aloud and records answers for visually impaired students.", stack: "Java, NetBeans", href: "https://github.com/Jundewana/Java-Interactive-Learning-Tool", where: "GitHub" },
  { year: "2024", name: "Hotel management system", kind: "Software", text: "Bookings, check-ins and billing in one PHP web system.", stack: "PHP", href: "https://github.com/Jundewana/HotelManagementSystem", where: "GitHub" },
  { year: "2023", name: "Sorting and queue game", kind: "Software", text: "A game for learning sorting and queue algorithms, built in Pixel Game Maker MV and published in Jurnal Tekno Kompak (SINTA 4).", stack: "Pixel Game Maker MV", href: "https://ejurnal.teknokrat.ac.id/index.php/teknokompak/article/view/3888", where: "Journal" },
  { year: "2023", name: "Light intensity monitor", kind: "Embedded", text: "Reads a BH1750 sensor on an Arduino Uno, shows lux on a 16x2 LCD and lights an LED when it gets dark.", stack: "Arduino, C++, BH1750", href: "https://drive.google.com/drive/folders/1-0wb84JSVH4DS5AC_zrG93enfXPMwggV?usp=drive_link", where: "Drive" },
  { year: "2023", name: "DC motor to servo", kind: "Embedded", text: "A standard DC motor turned into a position-controlled servo with an ATmega328P, as a cheap alternative to a bought servo.", stack: "ATmega328P, mechatronics", href: "https://drive.google.com/drive/folders/14-674jnnX5wMaVyRxkMQaTf67U0NrdQr?usp=sharing", where: "Drive" },
  { year: "2023", name: "PIC16F84 digital clock", kind: "Embedded", text: "A low-cost clock on a PIC16F84A driving a common-cathode 7-segment display.", stack: "PIC16F84A, embedded C", href: "https://drive.google.com/drive/folders/1zVaoC7RjSIcHKB2o1cRVsRyRsIjCCzmj?usp=sharing", where: "Drive" },
  { year: "2023", name: "Discord AI bot", kind: "AI", text: "A Node.js Discord bot that answers questions through the OpenAI API. Built to learn Node.js.", stack: "Node.js, discord.js, OpenAI", href: "https://github.com/Jundewana/botdiscordAI", where: "GitHub" },
];

export const publications = [
  { year: "2026", title: "Adapting GraphRAG for Scenario-Based Question Answering in Indonesian Maritime Law", venue: "IC3INA 2026, 13th International Conference on Computer, Control, Informatics and Its Applications. Author and presenter.", href: "https://ieeexplore.ieee.org/document/11714890", where: "IEEE Xplore" },
  { year: "2026", title: "Pengembangan Framework Retrieval Augmented Generation (RAG) untuk Sistem Tanya Jawab Dokumen Hukum Berbasis Skenario", venue: "Undergraduate thesis, Universitas Pendidikan Indonesia", href: "https://repository.upi.edu/156741/", where: "the UPI repository" },
  { year: "2026", title: "Pelayaran-QA: Dataset Tanya Jawab Berbasis Dokumen Hukum Keamanan Laut", venue: "Copyright registration No. 001243138, Kementerian Hukum RI" },
  { year: "2024", title: "Perspektif Islam dalam Game Persona 4 Golden: Analisis Karakter, Pesan Moral, dan Pembelajaran", venue: "Edudeena 8(1), pp. 87-100", href: "https://jurnalfaktarbiyah.iainkediri.ac.id/index.php/edudeena/article/view/2799" },
  { year: "2024", title: "Perancangan Media Pembelajaran Algoritma Sorting dan Queue menggunakan Pixel Game Maker MV", venue: "Jurnal Tekno Kompak 18(2), pp. 233-245", href: "https://www.semanticscholar.org/paper/Perancangan-Media-Pembelajaran-Algoritma-Sorting-MV-Nugraha-Dewana/e716b4f8b9ab22ddc1aba230636b25c88ed6f329" },
];

export const skills = [
  { term: "LLM and NLP", text: "RAG, GraphRAG and MiniRAG, RAGAS and LLM-as-judge, prompt engineering, Ollama, LiteLLM, OpenAI and Gemini APIs, FAISS, faster-whisper" },
  { term: "Languages", text: "Python, JavaScript, Java, C++, PHP, R, MATLAB" },
  { term: "Apps and media", text: "FastAPI, React, Node.js, Flutter, FFmpeg, Remotion" },
  { term: "Vision and ML", text: "OpenCV, YOLOv8, Roboflow, scikit-learn" },
  { term: "Infra", text: "Linux, SLURM on HPC, Git, GitHub Actions" },
  { term: "Hardware", text: "Arduino, Raspberry Pi, PIC16F84A, sensors and GPIO" },
  { term: "Spoken", text: "Indonesian (native), English (PTESOL 523, March 2026)" },
];

export const certificates = [
  { name: "AI Infrastructure and Operations Fundamentals", issuer: "NVIDIA", date: "Apr 2025" },
  { name: "AI Capstone Project with Deep Learning", issuer: "IBM", date: "Jun 2025" },
  { name: "Introduction to Machine Learning", issuer: "Duke University", date: "Jun 2025" },
  { name: "Deep Learning for Computer Vision", issuer: "MathWorks", date: "Jun 2025" },
  { name: "Modern Robotics, courses 1 to 6", issuer: "Northwestern University", date: "Jun 2025" },
  { name: "Internship and thesis, PRSDI", issuer: "BRIN", date: "Jul 2026" },
];

export const racikShot = {
  src: "assets/images/racik-siap-unggah.jpg",
  width: 1897,
  height: 1032,
  alt: "Racik Reels ready-to-post screen: a 65.7 second reel with 28 cuts, its hook and body segments on a timeline, the 9:16 preview and the caption to copy",
};

export const now = [
  { term: "Looking for", text: "AI engineering roles" },
  { term: "Now", text: "AI Engineer, PT Tradco Energi Indonesia" },
  { term: "Before", text: "Research assistant, BRIN NLP group" },
  { term: "Degree", text: "Computer Engineering, UPI 2026" },
];

export const portrait = {
  src: "assets/images/arjun-970.jpg",
  small: "assets/images/arjun-485.jpg",
  pixel: "assets/images/arjun-dither.png",
  alt: "Muhamad Arjun Dewana, in glasses and a white shirt",
};

// The full list from LinkedIn (75), grouped. Names as issued, typos corrected.
export const certificateGroups: { group: string; items: [name: string, issuer: string, date: string][] }[] = [
  { group: "Research and academic", items: [
    ["Author, IC3INA 2026: Adapting GraphRAG for Scenario-Based QA in Indonesian Maritime Law", "BRIN", "Sep 2026"],
    ["Presenter, IC3INA 2026", "BRIN", "Sep 2026"],
    ["Magang & TA BRIN, Pusat Riset Sains Data dan Informasi", "BRIN", "Jul 2026"],
    ["Surat Pencatatan Ciptaan: Pelayaran-QA", "Kementerian Hukum RI", "Feb 2026"],
    ["Menguasai Teknik Presentasi Ilmiah 3 Menit", "BRIN", "Dec 2025"],
    ["Membuat Poster Ilmiah yang Memikat", "BRIN", "Dec 2025"],
    ["Bahasa Tubuh (Body Language) pada Teknik Presentasi", "BRIN", "Dec 2025"],
    ["Participant, IC3INA 2025: From Data to Knowledge", "BRIN", "Oct 2025"],
    ["Pelatihan Pembekalan Magang BRIN Semester Ganjil 2025/2026", "BRIN", "Aug 2025"],
  ] },
  { group: "AI, machine learning and data", items: [
    ["AI Capstone Project with Deep Learning", "IBM", "Jun 2025"],
    ["Introduction to Computer Vision and Image Processing", "IBM", "Jun 2025"],
    ["Introduction to Deep Learning for Computer Vision", "MathWorks", "Jun 2025"],
    ["Introduction to Machine Learning", "Duke University", "Jun 2025"],
    ["AI Literacy Program", "Coursera", "Jun 2025"],
    ["Generative AI: Prompt Engineering Basics", "IBM", "May 2025"],
    ["Advanced Prompt Engineering for Everyone", "Vanderbilt University", "May 2025"],
    ["Prompt Engineering for ChatGPT", "Vanderbilt University", "May 2025"],
    ["Ethics of Artificial Intelligence", "Politecnico di Milano", "May 2025"],
    ["Artificial Intelligence (AI) Education for Teachers", "IBM", "May 2025"],
    ["TEKKOM: Teknologi Nirkabel dalam AI dan Machine Learning", "Coursera", "May 2025"],
    ["AI Infrastructure and Operations Fundamentals", "NVIDIA", "Apr 2025"],
    ["Introduction to Generative AI", "Google Cloud Skills Boost", "Apr 2025"],
    ["Introduction to GitHub Copilot", "MICROS Systems Inc", "Apr 2025"],
    ["Practical Machine Learning", "United Latino Students Association", "Feb 2025"],
    ["AI For Everyone", "DeepLearning.AI", "Feb 2025"],
    ["Generative AI for Everyone", "DeepLearning.AI", "Feb 2025"],
    ["AI for Business: Generation & Prediction", "Coursera", "Feb 2025"],
    ["Scikit-Learn For Machine Learning Classification Problems", "Coursera Project Network", "Jan 2025"],
    ["Gemini for Data Scientists and Analysts", "Google Cloud Skills Boost", "Jan 2025"],
    ["TEKKOM: Literasi Artificial Intelligence", "Coursera", ""],
    ["Certificate of Achievement, Digital Festival Data Science", "Rakamin Academy", "Oct 2022"],
    ["Certificate of Participation, Digital Festival Data Science", "Rakamin Academy", "Oct 2022"],
  ] },
  { group: "Robotics and embedded", items: [
    ["Modern Robotics, Course 1: Foundations of Robot Motion", "Northwestern University", "Jun 2025"],
    ["Modern Robotics, Course 2: Robot Kinematics", "Northwestern University", "Jun 2025"],
    ["Modern Robotics, Course 3: Robot Dynamics", "Northwestern University", "Jun 2025"],
    ["Modern Robotics, Course 4: Robot Motion Planning and Control", "Northwestern University", "Jun 2025"],
    ["Modern Robotics, Course 5: Robot Manipulation and Wheeled Mobile Robots", "Northwestern University", "Jun 2025"],
    ["Modern Robotics, Course 6: Capstone Project, Mobile Manipulation", "Northwestern University", "Jun 2025"],
    ["Robotics Engineering & Applications", "L&T EduTech", "Jun 2025"],
    ["TEKKOM: Robotik", "Coursera", "Jun 2025"],
    ["TEKKOM: Sistem Navigasi, Sensor dan Kendali Aktuator", "Coursera", "Jun 2025"],
    ["TEKKOM: Probabilistic Robotics", "Coursera", "Jun 2025"],
    ["How to Get Into Robotics", "University of Leeds", "Apr 2025"],
  ] },
  { group: "Programming and tools", items: [
    ["Introduction to Python", "Arizona State University", "Jun 2025"],
    ["Introduction to Programming with MATLAB", "Vanderbilt University", "Jun 2025"],
    ["Mastering UI/UX Design With Figma: From Basic To Advanced Technique", "HIMA Teknik Komputer UPI", "Oct 2024"],
    ["Digital Literacy Certification IC3", "Certiport (Pearson VUE)", "Oct 2023"],
    ["NodeJS Bootcamp Study Group Kompetegram 2022/2023", "KOMPETEGRAM", "Apr 2023"],
  ] },
  { group: "Entrepreneurship, business and marketing", items: [
    ["Financing for Startup Businesses", "Duke University", "Jun 2025"],
    ["Entrepreneurship Micro Credential Courses", "Coursera", "Jun 2025"],
    ["Public Speaking and Presentations", "Arizona State University", "May 2025"],
    ["Introduction to Digital Marketing", "UC Irvine", "May 2025"],
    ["Interviewing, Negotiating a Job Offer, and Career Planning", "UC Irvine", "May 2025"],
    ["High Performance Collaboration: Leadership, Teamwork, and Negotiation", "Northwestern University", "May 2025"],
    ["Preparing to Secure Your Startup Funding with Pitch Canvas", "Coursera Project Network", "May 2025"],
    ["Entrepreneurship", "The Chinese University of Hong Kong", "May 2025"],
    ["Innovation & Entrepreneurship: From Basics to Open Innovation", "28DIGITAL", "May 2025"],
    ["GenAI in Social Media Marketing", "Meta", "May 2025"],
    ["The \"Who\" of the Marketing Strategy: Segmentation & Targeting", "IE Business School", "May 2025"],
    ["Nestlé's Introduction to Marketing", "Nestlé", "May 2025"],
    ["Developing Innovative Ideas for New Companies", "University of Maryland", "May 2025"],
    ["Creativity and Entrepreneurship", "Berklee Valencia", "May 2025"],
    ["Basics of Entrepreneurship: Thinking and Doing", "ESSEC Business School", "May 2025"],
    ["ChatGPT 4o for Beginners: Create Social Media Content", "Coursera Project Network", "May 2025"],
    ["Gemini for Beginners: Develop a Social Media Marketing Plan", "Coursera", "Feb 2025"],
    ["Data Analytics Methods for Marketing", "Meta", "Feb 2025"],
    ["What is Technology Entrepreneurship and Innovation?", "Arizona State University", "Feb 2025"],
    ["Innovation & Entrepreneurship: From Design Thinking to Funding", "28DIGITAL", "Jan 2025"],
    ["Introduction to Financial Literacy", "Dicoding Indonesia", "Jan 2026"],
  ] },
  { group: "School years", items: [
    ["Piagam Penghargaan KPOS", "SMAN 11 Garut", "Feb 2022"],
    ["Seminar Nasional Pekan Informasi dan Teknologi (PING) 2021", "Universitas Sebelas Maret", "Oct 2021"],
    ["Research Youth National Science Webinar (YNSW)", "SMA Regina Pacis Bogor", "Apr 2021"],
    ["Optimalkan Bisnis Anda dengan Menggunakan Google Ads", "Münevver Koca", "Apr 2021"],
    ["Ilmupedia Season II", "Telkomsel", "Feb 2021"],
    ["Computational Thinking Challenge 2020", "International Bebras Community", "Nov 2020"],
  ] },
];
