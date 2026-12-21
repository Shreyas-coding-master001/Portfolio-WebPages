export const project = [
    // ==================== FREELANCE PROJECTS ====================
    {
        id: 1,
        slug: "hk-gidwani-school-website",
        title: "H.K. Gidwani School Website",
        subtitle: "Modern School Management & Digital Platform",
        category: "Freelance Project",
        role: "Full-Stack MERN Developer",
        description:
            "A modern school management website built to streamline academic and administrative activities. It includes student data handling, announcements, authentication, and a responsive UI for a seamless user experience.",
        longDescription:
            "Developed a modern digital platform for H.K. Gidwani Cosmopolitan English High School and Jr. College, along with Sri Dasmesh Public School. Built using the MERN stack with a scalable React architecture, modular components, API integration, and efficient state management. Implemented secure admin authentication, dynamic content management, announcements, and responsive layouts. Integrated ImageKit for optimized image delivery and Framer Motion for interactive UI experiences. Focused on performance optimization, maintainability, and delivering a seamless experience across devices.",
        coverImage: "https://ik.imagekit.io/fczc2w1de/OS-Portfolio/Screenshot%202026-06-03%20001526.png",
        heroImage: "/projects/hkgidwani/hero.png",
        gallery: [
            "/projects/hkgidwani/home.png",
            "/projects/hkgidwani/about.png",
            "/projects/hkgidwani/admin.png"
        ],
        tags: [
            "MERN Stack",
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST APIs",
            "Authentication",
            "Framer Motion",
            "ImageKit",
            "SCSS"
        ],
        live: "https://hkgidwani.org/"
    },

    // ==================== HACKATHON PROJECTS ====================
    {
        id: 2,
        slug: "smart-help-ai",
        title: "Smart-Help AI",
        subtitle: "AI-Powered Multi-Tenant Customer Support System",
        category: "Sheriyans Hackathon 2.0",
        role: "Backend Developer & AI Integration",
        description:
            "An AI-powered customer support platform that allows businesses to integrate intelligent support widgets into their websites, automate customer interactions, and manage support tickets through real-time communication.",
        longDescription:
            "Built during Sheriyans Hackathon 2.0, Smart-Help AI is a multi-tenant customer support platform featuring an embeddable widget that businesses can integrate using a simple script tag. It combines Mistral AI and Retrieval-Augmented Generation (RAG) to generate context-aware responses using uploaded documentation. The platform also features real-time communication using Socket.io, ticket management, and role-based access control for Admins, Agents, and Customers. My contributions focused on backend development, AI integration, widget functionality, and real-time communication.",
        coverImage: "https://ik.imagekit.io/fczc2w1de/OS-Portfolio/Screenshot%202026-06-07%20205549.png",
        heroImage: "/projects/smart-help-ai/hero.png",
        gallery: [
            "/projects/smart-help-ai/dashboard.png",
            "/projects/smart-help-ai/widget.png",
            "/projects/smart-help-ai/chat.png"
        ],
        tags: [
            "MERN Stack",
            "Mistral AI",
            "Gemini",
            "RAG",
            "Socket.io",
            "Multi-Tenant Architecture",
            "RBAC",
            "MongoDB",
            "REST APIs"
        ],
        live: "https://sheryians-hackethon.vercel.app/"
    },

    {
        id: 3,
        slug: "voicescribe-ai",
        title: "VoiceScribe AI",
        subtitle: "AI-Powered Healthcare Intelligence & Clinical Documentation",
        category: "GDG AI Hackathon 2.0",
        role: "AI & Full-Stack Developer",
        description:
            "A healthcare intelligence system that transforms doctor-patient conversations into structured clinical notes and prescriptions while identifying anonymized symptom patterns for early health insights.",
        longDescription:
            "Developed during GDG AI Hackathon 2.0, VoiceScribe AI simplifies clinical documentation by converting doctor-patient conversations into structured medical notes and prescriptions. Beyond documentation, the system analyzes anonymized symptom patterns to generate early health insights while maintaining patient privacy. It is designed to assist healthcare professionals by reducing documentation overhead and supporting data-driven observations without replacing doctors, medical examinations, or laboratory diagnostics.",
        coverImage: "/projects/voicescribe-ai/cover.png",
        heroImage: "/projects/voicescribe-ai/hero.png",
        gallery: [
            "/projects/voicescribe-ai/dashboard.png",
            "/projects/voicescribe-ai/clinical-notes.png",
            "/projects/voicescribe-ai/health-insights.png"
        ],
        tags: [
            "Artificial Intelligence",
            "Healthcare AI",
            "NLP",
            "Clinical Documentation",
            "Speech Processing",
            "Data Anonymization",
            "AI Insights"
        ],
        github: "https://github.com/YashRaut24/MedScribe-360",
        live: "https://medscribe-360.vercel.app/"
    },

    {
        id: 4,
        slug: "vitality",
        title: "Vitality",
        subtitle: "Healthcare & Well-Being Web Experience",
        category: "Web Development Competition",
        role: "Frontend Developer",
        description:
            "A healthcare and well-being website developed during a timed web development competition, where the challenge was to design and build a complete website within 90 minutes.",
        longDescription:
            "Created as part of a web development competition, Vitality focuses on healthcare and personal well-being. The challenge required building a complete website within just 1 hour and 30 minutes based on the assigned healthcare and well-being theme. The project demonstrates rapid UI development, creative problem-solving, frontend implementation, and the ability to deliver a functional web experience under strict time constraints.",
        coverImage: "/projects/vitality/cover.png",
        heroImage: "/projects/vitality/hero.png",
        gallery: [
            "/projects/vitality/home.png",
            "/projects/vitality/features.png",
            "/projects/vitality/contact.png"
        ],
        tags: [
            "Web Development",
            "Healthcare",
            "Well-Being",
            "Frontend Development",
            "Responsive Design",
            "UI/UX"
        ],
        github: "https://github.com/Shreyas-coding-master001/Web-Master-Project",
        live: "https://vitallt.netlify.app/"
    },

    // ==================== PERSONAL PROJECTS ====================
    {
        id: 5,
        slug: "scribble-clone-game",
        title: "Scribble Clone Game",
        subtitle: "Real-Time Multiplayer Drawing & Guessing Game",
        category: "Personal Project",
        role: "Full-Stack Developer",
        description:
            "A real-time multiplayer drawing and guessing game where players take turns sketching words while others compete to guess them. Built to explore WebSocket communication and real-time application development using Socket.io.",
        longDescription:
            "Scribble Clone Game is a multiplayer browser-based game inspired by online drawing and guessing games. Developed as a hands-on learning experience to understand Socket.io and real-time bidirectional communication. It enables multiple players to participate in shared game rooms, receive live drawing updates, and interact through real-time events. The project helped me understand socket connections, event handling, room-based communication, and synchronizing game states across multiple clients.",
        coverImage: "/projects/scribble/cover.png",
        heroImage: "/projects/scribble/hero.png",
        gallery: [
            "/projects/scribble/lobby.png",
            "/projects/scribble/gameplay.png",
            "/projects/scribble/drawing.png"
        ],
        tags: [
            "Socket.io",
            "React.js",
            "Node.js",
            "Express.js",
            "WebSockets",
            "Real-Time Communication"
        ],
        github: "https://github.com/Shreyas-coding-master001/Scribble-Clone-Game",
        live: "https://scribble-clone-game.vercel.app/"
    },

    {
        id: 6,
        slug: "moodify",
        title: "Moodify",
        subtitle: "Real-Time Emotion-Based Music Recommendation System",
        category: "Personal Project",
        role: "Full-Stack ML Developer",
        description:
            "An AI-powered music recommendation application that detects facial emotions in real-time and recommends songs matching the user's mood using Google MediaPipe.",
        longDescription:
            "Moodify is an emotion-aware music recommendation platform that combines computer vision with personalized music discovery. Using Google MediaPipe Face Detection and emotion analysis, the application identifies facial emotions such as Happy, Sad, Angry, and Surprised. Based on the detected emotion, it recommends songs from a curated music dataset that match the user's current mood. The project explores real-time facial analysis, machine learning integration, and intelligent recommendation systems within a full-stack web application.",
        coverImage: "https://ik.imagekit.io/fczc2w1de/OS-Portfolio/Screenshot%202026-08-15%20170402.png",
        heroImage: "/projects/moodify/hero.png",
        gallery: [
            "/projects/moodify/home.png",
            "/projects/moodify/emotion-detection.png",
            "/projects/moodify/music-player.png"
        ],
        tags: [
            "MERN Stack",
            "Machine Learning",
            "Google MediaPipe",
            "Computer Vision",
            "Emotion Detection",
            "Music Recommendation",
            "ImageKit"
        ],
        github: "https://github.com/Shreyas-coding-master001/Moodify-Project",
        live: "https://moodify-project.vercel.app/"
    },

    {
        id: 7,
        slug: "perplexity-ai-clone",
        title: "Perplexity AI Clone",
        subtitle: "AI-Powered Search Assistant with RAG",
        category: "Personal Project",
        role: "Full-Stack AI Developer",
        description:
            "An AI-powered search assistant inspired by Perplexity AI that uses Large Language Models and Retrieval-Augmented Generation to deliver context-aware answers with references and source citations.",
        longDescription:
            "Perplexity AI is an intelligent search assistant designed to provide meaningful and contextual answers. It combines Large Language Models (LLMs) with Retrieval-Augmented Generation (RAG) to retrieve relevant information from trusted sources and generate concise, context-aware responses. The application focuses on improving answer accuracy, reducing hallucinations, and providing source references to make AI-generated information more transparent and verifiable.",
        coverImage: "/projects/perplexity/cover.png",
        heroImage: "/projects/perplexity/hero.png",
        gallery: [
            "/projects/perplexity/search.png",
            "/projects/perplexity/response.png",
            "/projects/perplexity/sources.png"
        ],
        tags: [
            "MERN Stack",
            "LLMs",
            "RAG",
            "AI Integration",
            "Information Retrieval",
            "Prompt Engineering"
        ],
        github: "https://github.com/Shreyas-coding-master001/Perplexity_AI"
    },

    {
        id: 8,
        slug: "macos-inspired-portfolio",
        title: "MacOS Inspired Portfolio",
        subtitle: "Interactive Desktop Experience for Developer Portfolio",
        category: "Personal Project",
        role: "Frontend Developer",
        description:
            "An interactive developer portfolio inspired by macOS, featuring draggable applications, terminal-based navigation, desktop interactions, animations, and responsive mobile experiences.",
        longDescription:
            "A macOS-inspired interactive portfolio designed to present projects and technical skills through a desktop operating system experience. The application features draggable windows, interactive desktop applications, terminal-based navigation, smooth animations, and dedicated mobile experiences. Rather than following a traditional portfolio layout, it transforms project exploration into an interactive experience while showcasing full-stack development work and technical achievements.",
        coverImage: "https://ik.imagekit.io/fczc2w1de/OS-Portfolio/image.png",
        heroImage: "/projects/macos-portfolio/hero.png",
        gallery: [
            "/projects/macos-portfolio/desktop.png",
            "/projects/macos-portfolio/terminal.png",
            "/projects/macos-portfolio/mobile.png"
        ],
        tags: [
            "React.js",
            "JavaScript",
            "CSS",
            "Framer Motion",
            "Responsive Design",
            "Interactive UI",
            "Animations"
        ],
        live: "https://my-os-portfolio-eta.vercel.app/"
    }
];