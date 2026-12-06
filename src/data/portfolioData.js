// -----------------------------------------------------------------------------
// PORTFOLIO DATA FILE
// -----------------------------------------------------------------------------
// Update this file with your references to change the website content.
// No coding updates are required in the components.
// -----------------------------------------------------------------------------
import elevatexImg from '../assets/elevatex.webp';
import elevatexMobileCoverImg from '../assets/elevatex-mobile-cover.webp';
import conqueroneImg from '../assets/conquerone.webp';
import portfolioCoverImg from '../assets/portfolio-cover.webp';
import medfindImg from '../assets/medfind.webp';
import rvToursImg from '../assets/rv-tours.webp';
import spotterRoutingImg from '../assets/spotter-routing.webp';

// Project Logos
import elevatexLogo from '../assets/logos/elevatex-logo.webp';
import elevatexBolt from '../assets/logos/elevatex-bolt.webp';
import conqueroneLogo from '../assets/logos/conquerone-logo.webp';
import portfolioLogo from '../assets/logos/portfolio-logo.svg';
import medfindLogo from '../assets/logos/medfind-logo.webp';
import rvToursLogo from '../assets/logos/rv-tours-logo.webp';
import spotterRoutingLogo from '../assets/logos/spotter-routing-logo.webp';

export const portfolioData = {
    // ----------------------------------------------------
    // HERO SECTION
    // ----------------------------------------------------
    hero: {
        name: "Vivaswan Shetty",
        role: "Future Engineering Leader",
        tagline: "Building the future through code, leadership, and entrepreneurship.",
        description: "Engineering undergraduate passionate about solving complex problems and creating high-impact solutions.",
        actions: [
            { label: "View Resume", href: "#resume", primary: true },
            { label: "Connect", href: "#contact", primary: false }
        ]
    },

    // ----------------------------------------------------
    // ABOUT SECTION
    // ----------------------------------------------------
    about: {
        title: "About Me",
        tagline: "Visionary. Builder. Leader.",
        description: "I'm Vivaswan Shetty, a 20-year-old Computer Science & Engineering student at BMS College of Engineering, Bengaluru, driven by a fascination with technology, product innovation, and entrepreneurship. I build digital products, explore emerging technologies, and turn ideas into tangible solutions. From developing web platforms and mobile applications to building ventures, my focus lies at the intersection of engineering, business, and human experience. I believe great products emerge when technical thinking meets bold vision and disciplined execution. My goal is to build technology that solves meaningful problems, creates lasting value, and scales into something bigger than an idea.",
        highlights: [
            "Aspiring Tech Entrepreneur",
            "Full Stack Developer",
            "Community Leader",
            "Problem Solver"
        ],
        stats: [
            { label: "Lines of Code", value: "60k+", numeric: 60000 },
            { label: "Biryani Consumed", value: "50kg+", numeric: 0 },
            { label: "Bugs Squashed", value: "800+", numeric: 800 },
            { label: "Hours in Flow", value: "1500+", numeric: 1500 }
        ]
    },

    // ----------------------------------------------------
    // RESUME SECTION
    // ----------------------------------------------------
    resume: {
        education: [
            {
                degree: "Bachelor of Engineering in Computer Science & Engineering",
                institution: "BMS College of Engineering, Bengaluru",
                location: "Bengaluru",
                duration: "2024 - 2028",
                description: "Focused on core Computer Science, Data Structures & Algorithms, System Design, and building scalable full-stack applications with strong leadership and entrepreneurial initiatives."
            },
            {
                degree: "Pre-University (PCMC)",
                institution: "Poornaprajna PU College, Udupi",
                location: "Udupi",
                duration: "2022 - 2024",
                description: "State Board Top Ranker with a score of 398/400 (99.5%). Ranked ~5000 in KCET (Top 2% state-wide)."
            }
        ],
        experience: [
            {
                role: "Full-Stack & Spatial Routing Architect",
                company: "Spotter Weather-Aware Truck Routing",
                duration: "2026",
                description: "Engineered a production React 18, TypeScript, and Django 5 REST dispatch platform for Class 8 semi-trucks (up to 80,000 lb GVWR). Built 60 FPS MapLibre GL hexagonal IDW radar heatmaps updated in <4 ms via GeoJSONSource.setData(), guaranteed 3-corridor OSRM perpendicular waypoint synthesis, continuous float weather thresholds with commercial weight overrides, and 44 automated backend tests.",
                highlights: ["Django 5.2", "React 18", "TypeScript", "MapLibre GL", "Open-Meteo", "OSRM", "Tailwind CSS"]
            },
            {
                role: "Lead Mobile Architect",
                company: "MedFind (Healthcare Discovery System)",
                duration: "2026",
                description: "Architected an Android-first emergency medicine discovery client with React Native 0.88, Expo SDK 58, and TypeScript. Implemented an honest 4-tier stock freshness decay engine, OpenStreetMap Overpass live radius queries with coordinate privacy rounding, emergency direct dialer across 87 countries, and offline-first medicine expiry notifications.",
                highlights: ["React Native 0.88", "Expo SDK 58", "OpenStreetMap", "TypeScript", "Supabase", "AsyncStorage"]
            },
            {
                role: "Full-Stack Architect & Consultant",
                company: "RV Tours & Travels (Udupi, Karnataka)",
                duration: "2026 - Present",
                description: "Designed and deployed a luxury travel booking platform with Next.js 16 (App Router + Turbopack), React 19, and Tailwind CSS v4. Created a vintage departure manifest aesthetic with split-flap counters, ticket-stub CTAs, macOS liquid glass header, serverless booking dispatch with unique manifest IDs, and structured WhatsApp deep links.",
                highlights: ["Next.js 16", "React 19", "Turbopack", "Tailwind CSS v4", "TypeScript", "Vercel Edge"]
            },
            {
                role: "Creator & Lead Developer",
                company: "ConquerONE (AI Fitness Mobile App)",
                duration: "2026 - Present",
                description: "Engineered an offline-first 6-day split gym training application with React Native 0.81 & Expo SDK 54. Features unilateral set tracking, automatic PR detection, streak freeze protections, and Google Gemini AI 2.5 Flash coaching with multi-model fallback. Integrated Android Health Connect for active energy/steps and Expo EAS OTA release channels.",
                highlights: ["React Native 0.81", "Expo SDK 54", "Cloud Firestore", "Gemini 2.5 Flash", "Health Connect", "AsyncStorage"]
            },
            {
                role: "Founder & Lead Developer",
                company: "ElevateX (Gamified Developer Marketplace)",
                duration: "2025 - Present",
                description: "Architected a full-stack monorepo gamified marketplace and developer network serving web (React 18 + Vite) and mobile (React Native + Expo SDK 52 + Bun). Features real-time Socket.io chat with follow-locked DMs and read receipts, Elev AI draggable co-pilot, multiplayer 1v1 productivity duels, and LLM Cost-Guard rate limiting.",
                highlights: ["MERN Stack", "React Native", "Socket.io", "TypeScript", "Bun", "Gemini API", "Cloudinary"]
            }
        ],
        achievements: [
            "CGPA of 8.67/10 at BMS College of Engineering",
            "Grade of 398/400 in Pre-University Board Exams (Top Ranker)",
            "KCET rank ~5000 (Top 2% of state-level applicants)",
            "Created and deployed high-performance full-stack web and mobile apps"
        ],
        certifications: [
            { name: "Agentic Automation Training", issuer: "UiPath", year: "2026" },
            { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", year: "2026", link: "https://www.credly.com/badges/afe19ac7-c00f-4c48-bdcf-cd1c23fda260" },
            { name: "Generative AI Certification", issuer: "Google for Education", year: "2026", link: "https://simpli.app.link/uwziGhZTW2b" },
            { name: "Red Hat Certified Architect (RHCA)", issuer: "Red Hat", year: "2025", link: "https://www.credly.com/badges/25f8c763-54ed-48b7-96da-a59564f5cc37" },
            { name: "Responsive Web Design Certification", issuer: "Infosys Springboard", year: "2025" },
            { name: "Google UX Design Professional Certificate", issuer: "Coursera (Offered by Google)", year: "2024", link: "https://www.coursera.org/account/accomplishments/verify/P2YULGTZLCKQ" },
            { name: "C Programming Certification", issuer: "Great Learning", year: "2024", link: "https://www.mygreatlearning.com/certificate/KPDLYXCV" }
        ]
    },

    // ----------------------------------------------------
    // PROJECTS SECTION
    // ----------------------------------------------------
    projects: [
        {
            slug: "spotter-routing",
            title: "Spotter Weather-Aware Truck Routing",
            category: "Full-Stack Web",
            tagline: "Commercial Class 8 Freight Safety & 0–48h Synoptic Weather Dispatch Engine",
            logo: spotterRoutingLogo,
            image: spotterRoutingImg,
            problem: "Commercial tractor-trailers hauling up to 80,000 lb GVWR face severe aerodynamic rollover hazards in high crosswinds and traction loss across winter storm fronts, while standard navigation tools optimize strictly for travel duration. Spotter Routing pairs an interactive 60 FPS MapLibre GL Dark Matter map with a deterministic Django REST risk engine that evaluates 3 distinct interstate corridors across 10/25/50-mile geodesic checkpoints and enforces load-weight escalation rules.",
            tech: [
                "React 18 + TypeScript 5.6",
                "Django 5.2 + DRF",
                "MapLibre GL v4.7",
                "Open-Meteo Synoptic API",
                "OSRM Routing Synthesis",
                "Tailwind CSS v3.4",
                "Python 3.11 + Gunicorn",
                "Render + Vercel Deploy"
            ],
            impact: "Minimizes hazard exposure across NO_TRAVEL, SEVERE, and HIGH zones via a strict 5-tier lexicographical safety tuple while cutting repeat corridor weather latency from 2.8 s to under 180 ms via 0.25-degree spatial clustering and 15-minute TTL caching, backed by 44 automated Django tests.",
            link: "https://weather-aware-truck-routing-gules.vercel.app",
            repo: "https://github.com/vivaswanshetty/Weather-Aware-Truck-Routing",
            metrics: [
                { label: "Radar Scrubber", val: "<4 ms (60 FPS GeoJSON)" },
                { label: "Weather Cache", val: "15m TTL (<180 ms)" },
                { label: "Spatial Grid", val: "448 Hex IDW Nodes" },
                { label: "Verification", val: "44 Automated Django Tests" }
            ],
            architecture: "Decoupled TypeScript/Vite SPA and Django 5 REST backend deployed via Render Blueprint (Gunicorn + WhiteNoise) and Vercel. Requests race-free corridor analyses using AbortController cancellation, synthesize guaranteed northern/baseline/southern routes via +-20% perpendicular OSRM waypoints, cluster checkpoints onto a 0.25-degree Open-Meteo grid with 15-minute in-memory TTL caching, and stream 49-hour 32x14 hexagonal IDW radar heatmaps with corridor falloff feathering directly to MapLibre layers via GeoJSONSource.setData().",
            challenges: [
                "5-Tier Lexicographical Safety Optimization: Implemented strict priority tuple sorting over NO_TRAVEL miles, SEVERE miles, HIGH miles, mileage-weighted average risk, and ETA with >30,000 lb and >40,000 lb GVWR aerodynamic rollover escalations.",
                "Hexagonal IDW Heatmap & 60 FPS Scrubbing: Built a 32x14 staggered grid with minimum corridor distance falloff feathering and zero-remount GPU GeoJSONSource.setData() updates under 4 ms.",
                "Guaranteed 3-Corridor Synthesis & Smart Labels: Synthesizes symmetric perpendicular OSRM waypoints validated by coordinate mean latitude and places map pills using greedy distance maximization along the [25%, 75%] middle corridor span.",
                "0.25-Degree Spatial Clustering & Dual Modes: Batches 100+ geodesic checkpoints into grid-clustered Open-Meteo requests with 15-minute TTL caching plus a deterministic simulated winter storm front mode for offline stress testing."
            ]
        },
        {
            slug: "medfind",
            title: "MedFind",
            category: "Mobile Apps",
            tagline: "Emergency-Aware Medicine Discovery & Verified Care Access",
            logo: medfindLogo,
            image: medfindImg,
            problem: "MedFind is an Android-first mobile discovery application engineered to eliminate critical information friction when searching for prescribed medicines across local community pharmacies and locating emergency healthcare services. Rather than relying on unverified claims of 'live' inventory, MedFind introduces an honest 4-tier stock freshness system (Recent ≤30 mins, Aging ≤2h, Stale >2h, Unreported) with strict dosage formulation isolation (e.g., tablet vs. suspension). It includes a worldwide emergency directory across 87 countries with intent-based native dialer launching, privacy-preserving nearby pharmacy discovery via OpenStreetMap Overpass API, an offline-first 'My Medicine Box' tracker with 30-day expiry push alerts, and a rapid dispensary portal for pharmacy staff.",
            tech: [
                "React Native 0.88",
                "Expo SDK 58",
                "TypeScript (Strict)",
                "Expo Router",
                "OpenStreetMap Overpass API",
                "Supabase",
                "AsyncStorage",
                "Expo Notifications & Haptics",
                "React Native Reanimated v4"
            ],
            impact: "Eliminates wasted travel during urgent medical emergencies, safeguards patient location privacy via 2-decimal GPS truncation (~1km radius), provides verified emergency dialing across 87 countries, and ensures reliable offline access to personal medicine regimens.",
            link: "https://github.com/vivaswanshetty/MedFind",
            repo: "https://github.com/vivaswanshetty/MedFind",
            metrics: [
                { label: "Stock Freshness", val: "4-Tier Timestamp Engine" },
                { label: "Emergency Directory", val: "87 Countries (112/911)" },
                { label: "Privacy Protection", val: "OSM ~1km Precision" },
                { label: "Offline Cache", val: "AsyncStorage + Local Push" }
            ],
            architecture: "Android-first Expo Router architecture built with strict TypeScript and offline-first device persistence via AsyncStorage. Integrates live OpenStreetMap Overpass queries with coordinate rounding and 24-hour local caching to query nearby healthcare facilities without leaking exact user GPS locations. Backed by Supabase cloud inventory synchronization with an instant fallback to verified local emergency records and dispensary audit logs.",
            challenges: [
                "Honest Stock Freshness & Decay Algorithm: Engineered a transparent 4-tier snapshot decay engine (Recent, Aging, Stale, Unreported) preventing misleading 'in-stock' claims during urgent prescription searches.",
                "Privacy-Preserving Geolocation Queries: Built coordinate truncation down to 2 decimals (~1km radius) and secondary mirror fallbacks for OpenStreetMap Overpass API calls to shield user location privacy.",
                "Global Emergency Directory & Native Dialer: Curated government-verified emergency numbers across 87 countries with intent-based native dialer invocation, avoiding accidental automatic dialing.",
                "Offline-First Refill & Expiry Daemon: Implemented local AsyncStorage persistence capped at 30 items for device safety, scheduling device push notifications 30 days prior to medicine expiration."
            ]
        },
        {
            slug: "rv-tours-and-travels",
            title: "RV Tours & Travels",
            category: "Full-Stack Web",
            tagline: "Vintage Luxury Chauffeur, Outstation Travels & Coastal Tour Platform",
            logo: rvToursLogo,
            image: rvToursImg,
            problem: "RV Tours & Travels is a bespoke web platform created for boutique transportation operator R Ramesh based in Udupi, Karnataka. Replaces generic travel aggregators with a tactile vintage-railway and aviation aesthetic ('Vintage Boarding Pass & Departure Manifest') blended with modern macOS liquid glass ergonomics. Features real-time split-flap status indicators, ticket-stub boarding pass action buttons with dashed perforation lines and cutout notches, full fleet specs (Toyota Etios, Innova Crysta, Force Tempo Traveller), temple and coastal pilgrimage tour circuits, serverless booking dispatch (/api/contact) generating unique manifest codes (RV-YYYYMMDD-XXXX), and direct WhatsApp dispatch.",
            tech: [
                "Next.js 16 (Turbopack)",
                "React 19",
                "TypeScript (Strict)",
                "Tailwind CSS v4",
                "Motion (Framer Motion)",
                "Serverless API Routes",
                "Next.js Image Optimization",
                "Vercel Edge Platform",
                "Lucide React"
            ],
            impact: "Powers direct production client bookings for coastal Karnataka and South India pilgrimage circuits, achieving sub-second Turbopack page navigation, 100/100 Lighthouse SEO scores, and structured WhatsApp booking manifests.",
            link: "https://rvtravelsudupi.com",
            repo: "https://github.com/vivaswanshetty/RV-Tours-and-Travels",
            metrics: [
                { label: "Framework", val: "Next.js 16 + React 19" },
                { label: "Design System", val: "macOS Liquid Glass UI" },
                { label: "Dispatch Engine", val: "WhatsApp Manifest Deep-Links" },
                { label: "Lighthouse Score", val: "100 SEO & Performance" }
            ],
            architecture: "Production Next.js 16 App Router platform with Turbopack and React 19 Server Components. Leverages Tailwind CSS v4 design tokens, serverless API route handlers with request validation, unique trip manifest generation (RV-YYYYMMDD-XXXX), dynamic XML sitemaps, and optimized Next.js WebP/AVIF image delivery deployed on Vercel.",
            challenges: [
                "Vintage Departure Board & Ticket-Stub UI: Engineered split-flap typography and boarding pass action buttons with CSS mask cutouts, dashed perforation lines, and tactile hover lifts.",
                "macOS Liquid Glass Capsule Navigation: Crafted a floating glassmorphic header with specular highlights, backdrop blur filters, and accessible mobile drawer interaction.",
                "Structured WhatsApp Booking Deep-Links: Built dynamic deep-linking service generating pre-filled trip manifests and instant quote requests directly to the operator's WhatsApp line.",
                "Zero-Middleware High-Speed Performance: Optimized vehicle fleet showcases and destination galleries achieving sub-second page loads without heavy client-side bundles."
            ]
        },
        {
            slug: "elevatex-web",
            title: "ElevateX Web Platform",
            category: "Full-Stack Web",
            tagline: "Gamified Developer Marketplace, Community & AI Co-Pilot",
            logo: elevatexBolt,
            image: elevatexImg,
            problem: "ElevateX transforms mundane coding reviews, bug hunts, and freelance micro-tasks into engaging RPG quests that earn experience points (XP) and virtual gold. Structured as a full-stack monorepo (React 18 + Vite + Tailwind frontend and Node.js + Express + Socket.io + MongoDB backend), it features a community social feed with engagement ranking, private chat lobbies, real-time duels, and Elev AI—a draggable Gemini-powered floating co-pilot.",
            tech: [
                "React 18 (Vite)",
                "Tailwind CSS",
                "Node.js & Express",
                "MongoDB & Mongoose",
                "Socket.io WebSockets",
                "Gemini AI API",
                "Cloudinary CDN",
                "Nodemailer SMTP",
                "Framer Motion"
            ],
            impact: "Reimagines developer productivity and freelance collaboration with zero-friction micro-tasks, live multiplayer sprint duels, and cost-guard rate-limited AI assistance.",
            link: "https://elevatex-one.vercel.app",
            metrics: [
                { label: "Architecture", val: "Full-Stack Monorepo" },
                { label: "Real-Time Sync", val: "Socket.io <50ms" },
                { label: "AI Assistant", val: "Elev AI (Draggable)" },
                { label: "Rate Limiting", val: "Cost-Guard Active" }
            ],
            architecture: "Full-Stack Monorepo architecture pairing a React + Vite + Tailwind frontend on Vercel with an Express.js backend on Railway. Features MongoDB Atlas schemas for users, tasks, posts, and AI chats, linked via a bidirectional Socket.io WebSocket cluster for live room state syncing.",
            challenges: [
                "Draggable Floating Elev AI Widget: Custom viewport boundary clamping, relative drag calculations, line-level quotation parsing, and in-memory session isolation before DB commit.",
                "Real-Time Productivity Duels: Bidirectional WebSocket synchronization ensuring clock-drift resilience during concurrent 1v1 developer sprint sessions.",
                "LLM Cost-Guard Protection: Implemented express-rate-limit middleware capping chatbot traffic at 20 requests per 5 minutes per IP to safeguard API budgets.",
                "Dynamic Trending Feed Algorithm: Real-time engagement ranking computed via dynamic weighted formula (likes + comments) with user discovery search."
            ]
        },
        {
            slug: "elevatex-mobile",
            title: "ElevateX Mobile App",
            category: "Mobile Apps",
            tagline: "High-Performance Gamified Momentum Network & Mobile Client",
            logo: elevatexLogo,
            image: elevatexMobileCoverImg,
            problem: "ElevateX Mobile is a high-performance cross-platform Expo client built with React Native 0.76, Expo SDK 52, TypeScript, and Bun. Features dark glassmorphism styling, native haptic feedback, Google OAuth & guest logins, Instagram-style real-time messaging with 200MB rich media uploads, 1v1 multiplayer skill duels, and a live task marketplace synchronized with the shared backend.",
            tech: [
                "React Native 0.76",
                "Expo SDK 52",
                "TypeScript (Strict)",
                "Bun Package Manager",
                "Expo Router",
                "TanStack React Query",
                "Zustand + AsyncStorage",
                "Socket.io Client",
                "Expo EAS Cloud Builds"
            ],
            impact: "Delivers a 60 FPS mobile client with custom HapticPressables, follow-locked messaging to eliminate spam, and seamless cross-platform synchronization with the ElevateX web ecosystem.",
            link: "https://github.com/vivaswanshetty/ElevateX-Mobile",
            repo: "https://github.com/vivaswanshetty/ElevateX-Mobile",
            metrics: [
                { label: "Runtime", val: "Expo SDK 52 + Bun" },
                { label: "Navigation", val: "Expo Router" },
                { label: "Messaging", val: "200MB Rich Media" },
                { label: "Performance", val: "60 FPS Haptics" }
            ],
            architecture: "Expo Router file-based architecture in apps/mobile/, leveraging TanStack React Query for cached server state, Zustand with AsyncStorage persistence for auth and user mutes, socket.io-client for real-time channels, and EAS Cloud Build profiles.",
            challenges: [
                "Instagram-Style Real-time Messaging: Built follow-locked DMs, double-tick read receipts, and asynchronous chunked 200MB photo/video upload streams with inline progress monitors.",
                "Suggested for You Discovery Carousel: Created interactive horizontal card sliders with Zustand-powered persistent user muting filters.",
                "Responsive Floating Tab Bar: Engineered keyboard listeners that automatically tuck the floating glass navigation bar away when typing.",
                "Multiplayer Duels Engine: Synchronized countdown timers and duel outcome verification over WebSocket events."
            ]
        },
        {
            slug: "conquerone",
            title: "CONQUER ONE",
            category: "Mobile Apps",
            tagline: "Elite Gym Training Protocol & Health Connect Engine",
            logo: conqueroneLogo,
            image: conqueroneImg,
            problem: "CONQUER ONE is an offline-first 6-day gym workout split training application built with React Native 0.81 and Expo SDK 54. Tailored for athletes who demand maximum performance, it combines a tactical dark mode and crimson aesthetic with Google Health Connect biometric integration, intelligent rest overlays, auto PR detection, CSV exports, and custom Gemini AI coaching with automated multi-model fallback.",
            tech: [
                "React Native 0.81",
                "Expo SDK 54",
                "React Navigation v7",
                "Firebase Auth v12",
                "Cloud Firestore",
                "AsyncStorage",
                "Google Gemini 2.5 Flash",
                "Health Connect Native Bridge",
                "Expo EAS OTA Updates"
            ],
            impact: "Provides distraction-free, structured 6-day split workouts with automated rest timers, bilateral unilateral tracking, voice cues, and cloud synchronization without subscriptions or intrusive ads.",
            link: "https://github.com/vivaswanshetty/ConquerONE",
            repo: "https://github.com/vivaswanshetty/ConquerONE",
            metrics: [
                { label: "Training Split", val: "6-Day Split" },
                { label: "AI Engine", val: "Gemini 2.5 Flash" },
                { label: "Biometrics", val: "Health Connect" },
                { label: "Offline Mode", val: "100% Local DB" }
            ],
            architecture: "Offline-first React Native architecture with local SQLite-backed AsyncStorage cache linked to an auto-sync background daemon that hydrates and pushes data to Cloud Firestore upon authentication. Integrated with Android Health Connect for biometric steps and MET calorie reads.",
            challenges: [
                "Gemini AI Multi-Model Fallback: Designed a resilient fallback cascade (Gemini 2.5 Flash -> Pro -> Flash 8b) to guarantee 99.9% uptime during rate limits.",
                "Offline-First Auto-Sync Daemon: Engineered conflict-resolution algorithms that merge local set logs with Cloud Firestore when transitioning between offline and online states.",
                "Unilateral Side-Isolated Tracking: Built independent left/right rep and weight logging with live previous-session record comparisons on active set cards.",
                "Biometric Device Integration: Interfaced with Android Health Connect API for background permission handling, step ingestion, and MET calorie calculations."
            ]
        },
        {
            slug: "portfolio",
            title: "Developer Portfolio",
            category: "Spatial WebGL & Full-Stack Web",
            tagline: "Interactive Three.js, Custom GLSL & React 19 Spatial Showcase",
            logo: portfolioLogo,
            image: portfolioCoverImg,
            problem: "Engineered as a multi-world spatial WebGL and React 19 portfolio featuring a rainy Harbor Hero, a 36-tape curved 3D VHS build archive, a bloom-lit Night Flower Valley 3D canyon, a 21-node Fibonacci project sphere, a 60-plate cylindrical 3D skills corridor, a skyline window-pullback resume, and a persistent 3D CyberDrone navigator.",
            tech: [
                "React 19 (Vite 7)",
                "Three.js & Custom GLSL",
                "Framer Motion 12",
                "Snell Liquid Glass",
                "Web Audio API",
                "Vercel Analytics & GA4"
            ],
            impact: "Delivers 60fps visibility-gated WebGL and canvas rendering, zero-jank GPU scroll choreography, responsive accessible fallbacks, and 9 Node assertion test suites.",
            link: "/",
            repo: "https://github.com/vivaswanshetty/Portfolio-Website",
            metrics: [
                { label: "3D Spatial Worlds", val: "4 Custom Engines" },
                { label: "Showcase Density", val: "36 VHS · 21 Sphere · 60 Plates" },
                { label: "Navigation Rig", val: "Dynamic Island & Drone" },
                { label: "Verification", val: "9 Node Assert Suites" }
            ],
            architecture: "React 19 + Vite 7 SPA with deterministic chunk splitting (three-core, three-extras, motion-vendor, router-vendor), GPU-accelerated WebGL stages (UnrealBloomPass Night Valley, cylindrical museum gallery, Fibonacci project sphere, GLSL Starfield, Snell-law Liquid Glass), Dynamic Island Peek Tray navbar, 3D CyberDrone companion, and consent-gated Vercel/GA4 analytics.",
            challenges: [
                "Orchestrating four distinct Three.js and DOM 3D worlds (Harbor + VHS Shelf, Night Flower Valley, Fibonacci Sphere, and Cylindrical Skills Corridor) without GPU memory growth or idle rAF drain.",
                "Building depth-masked scroll choreography for the Skyline-to-Studio Resume pullback alongside accessible keyboard/list fallbacks and zero-jank compositor transforms.",
                "Shipping custom Snell-refraction Liquid Glass optical shaders, persistent Web Audio synth controls, and consent-gated analytics backed by 9 standalone pure-math verification suites."
            ]
        }
    ],

    // ----------------------------------------------------
    // SKILLS SECTION
    // ----------------------------------------------------
    skills: {
        technical: [
            { name: "React & React Native (Expo)", level: 95 },
            { name: "JavaScript / TypeScript", level: 95 },
            { name: "Node.js & Express.js", level: 90 },
            { name: "Django REST & Python", level: 88 },
            { name: "MongoDB & Cloud Firestore", level: 92 },
            { name: "Firebase (Auth, DB, Storage)", level: 88 },
            { name: "C / C++", level: 85 }
        ],
        domain: [
            "System Design & Architecture",
            "Mobile App Development (iOS & Android)",
            "Spatial Mapping (MapLibre GL & OSRM)",
            "UI/UX Design & User Research",
            "Full-Stack Web Engineering",
            "Real-Time Systems (Socket.io WebSockets)",
            "Product Strategy & Management",
            "DevOps & EAS Cloud Distribution"
        ],
        tools: [
            "VS Code",
            "Android Studio",
            "Expo EAS Builds",
            "Bun & npm",
            "Git & GitHub",
            "Figma",
            "Vercel, Render & Railway",
            "MongoDB Atlas",
            "Postman",
            "Notion"
        ]
    },

    // ----------------------------------------------------
    // TESTIMONIALS SECTION
    // ----------------------------------------------------
    // TODO: Replace with real testimonials when ready (name, role, company, photoUrl, linkedinUrl, quote)
    // NOTE: If this array is empty ([]), the testimonials section & nav links hide automatically.
    testimonials: [
        {
            name: "Academic Mentor",
            role: "Professor & Systems Advisor",
            company: "BMS College of Engineering",
            photoUrl: "", // Optional: url to avatar image
            linkedinUrl: "", // Optional: e.g. "https://www.linkedin.com/in/..."
            quote: "This guy is absolutely insane man like his communication skills, his way of carrying himself, his confidence and his problem solving skills are top notch. The fact that he's just 20 and already has this vision and execution capability is just mind-blowing."
        },
        {
            name: "Engineering Collaborator",
            role: "Core Full-Stack Developer",
            company: "ElevateX Team",
            photoUrl: "",
            linkedinUrl: "",
            quote: "Working with Vivaswan on ElevateX was inspiring. He has an acute sense of UI/UX aesthetics combined with rock-solid full-stack engineering principles. He delivers production-grade code rapidly and thoughtfully."
        },
        {
            name: "Mobile Systems Reviewer",
            role: "Lead Mobile Architect",
            company: "Developer Community",
            photoUrl: "",
            linkedinUrl: "",
            quote: "ConquerONE stands out as a masterclass in offline-first mobile engineering. The seamless background synchronization, Gemini AI fallback integration, and clean haptic flows showcase his high engineering standards."
        }
    ],

    // ----------------------------------------------------
    // CONTACT SECTION
    // ----------------------------------------------------
    contact: {
        email: "vivaswanprofessional@gmail.com",
        location: "Bengaluru, India",
        linkedin: "https://www.linkedin.com/in/vivaswanshetty",
        github: "https://github.com/vivaswanshetty",
        instagram: "https://www.instagram.com/vivaswanshettyy",
        x: "https://x.com/vivaswanshetty",
        tagline: "Always open to collaborating on high-impact projects, tech startups, and visionary engineering challenges."
    }
};
