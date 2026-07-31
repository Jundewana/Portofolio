// Tambahkan project baru cukup dengan menambah satu object ke array ini.
// image: path relatif ke assets/images, atau URL penuh.
// category: dipakai filter tab di atas grid ("Software" | "AI" | "Embedded").
// tags: opsional, dipakai untuk badge kecil di kartu project.
const projectsData = [
  {
    title: "Legal RAG: Scenario-Based Legal QA Framework",
    description:
      "Undergraduate thesis solving a real gap in legal-tech: standard RAG struggles when questions require reasoning across multiple regulations. Built a GraphRAG framework using per-regulation knowledge graphs, lifting context recall to 0.94 vs 0.43 for Naive RAG, and shipped it as a web chatbot demo.",
    image: "./assets/images/legal-rag-placeholder.png",
    link: "https://github.com/Jundewana/web_ta_maritim",
    linkLabel: "Undergraduate Thesis",
    category: "AI",
    tags: ["RAG", "GraphRAG", "Knowledge Graph", "Python", "React", "Flask"],
  },
  {
    title: "Bot Discord AI",
    description:
      "A Node.js Discord bot that brings AI-powered chat responses directly into a server, exploring how LLMs can be integrated into everyday community tools.",
    image: "./assets/images/discordbot.jpeg",
    link: "https://github.com/Jundewana/botdiscordAI",
    category: "AI",
    tags: ["Node.js", "AI"],
  },
  {
    title: "License Plate Detection",
    description:
      "A computer vision system that detects and localizes vehicle license plates in real time using YOLOv8, exploring object detection for practical traffic and security use cases.",
    image: "./assets/images/plat.png",
    link: "https://github.com/Jundewana/Java-Interactive-Learning-Tool",
    category: "AI",
    tags: ["AI", "Computer Vision", "YOLOv8"],
  },
  {
    title: "Media Pembelajaran Digital",
    description:
      "A gamified way to teach sorting and queue algorithms — turning abstract data structure concepts into an interactive game built with Pixel Game Maker MV, published in a national tech journal.",
    image: "./assets/images/pxg.jpg",
    link: "https://ejurnal.teknokrat.ac.id/index.php/teknokompak/article/view/3888",
    category: "Software",
    tags: ["Game", "Education"],
  },
  {
    title: "Hotel Management System",
    description:
      "A full-stack system that streamlines bookings, check-ins, and billing into one platform, replacing manual, paper-based workflows for hotel staff.",
    image: "./assets/images/hotel.jpg",
    link: "https://github.com/Jundewana/HotelManagementSystem",
    category: "Software",
    tags: ["Web", "Database"],
  },
  {
    title: "Quizsense",
    description:
      "An accessibility-first quiz tool for blind users, using audio-based interaction on a Raspberry Pi to make learning possible without relying on a screen.",
    image: "./assets/images/quizsense.png",
    link: "https://netradapt.com/",
    category: "Embedded",
    tags: ["Raspberry Pi", "Accessibility"],
  },
  {
    title: "DC Motor into a Servo Motor",
    description:
      "Converted a standard DC motor into a precision-controlled servo motor using an ATmega328P microcontroller — a low-cost, custom alternative to commercial servo motors.",
    image: "./assets/images/MEKATRON.png",
    link: "https://drive.google.com/drive/folders/14-674jnnX5wMaVyRxkMQaTf67U0NrdQr?usp=sharing",
    category: "Embedded",
    tags: ["Embedded", "Mechatronics"],
  },
  {
    title: "Digital Clock",
    description:
      "A digital clock built from scratch on a PIC16F84A microcontroller, handling timekeeping logic and 7-segment display output entirely in embedded software.",
    image: "./assets/images/RE.png",
    link: "https://drive.google.com/drive/folders/1zVaoC7RjSIcHKB2o1cRVsRyRsIjCCzmj?usp=sharing",
    category: "Embedded",
    tags: ["Embedded"],
  },
  {
    title: "Light Intensity Monitor",
    description:
      "A light intensity monitoring tool combining an ATmega328P microcontroller with a BH1750 sensor, built to demonstrate real-time environmental sensing for embedded systems.",
    image: "./assets/images/SBK.jpg",
    link: "https://drive.google.com/drive/folders/1-0wb84JSVH4DS5AC_zrG93enfXPMwggV?usp=drive_link",
    category: "Embedded",
    tags: ["Embedded", "IoT"],
  },
];
