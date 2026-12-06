// -----------------------------------------------------------------------------
// PROJECT SCREENSHOTS & GALLERY METADATA
// -----------------------------------------------------------------------------

// Spotter Routing Screenshots
import spCorridorMap from '../assets/projects/spotter-routing/Corridor-Map.webp';
import spRadarScrubber from '../assets/projects/spotter-routing/Radar-Scrubber.webp';
import spComparisonDeck from '../assets/projects/spotter-routing/Comparison-Deck.webp';
import spDispatchTelemetry from '../assets/projects/spotter-routing/Dispatch-Telemetry.webp';
import spRiskRules from '../assets/projects/spotter-routing/Risk-Load-Rules.webp';

// ConquerONE Screenshots
import c1Home from '../assets/projects/conquerone/Home.webp';
import c1ActiveWorkout from '../assets/projects/conquerone/Actice Workout Screen.webp';
import c1WorkoutOverview from '../assets/projects/conquerone/Workout overview.webp';
import c1AiScreen from '../assets/projects/conquerone/AI Screen.webp';
import c1Overview from '../assets/projects/conquerone/Overview.webp';
import c1RestDay from '../assets/projects/conquerone/Rest Day View.webp';
import c1Settings from '../assets/projects/conquerone/Settings.webp';
import c1Connectors from '../assets/projects/conquerone/Additonal Connectors.webp';

// ElevateX Mobile Screenshots
import emHome from '../assets/projects/elevatex-mobile/Home.webp';
import emFeed from '../assets/projects/elevatex-mobile/Feed.webp';
import emExplore from '../assets/projects/elevatex-mobile/Explore Tasks.webp';
import emCreateTask from '../assets/projects/elevatex-mobile/Create Task.webp';
import emLobby from '../assets/projects/elevatex-mobile/Lobby.webp';
import emDuels from '../assets/projects/elevatex-mobile/Duels.webp';
import emChat from '../assets/projects/elevatex-mobile/Chat.webp';
import emAiAssistant from '../assets/projects/elevatex-mobile/AI Assistant.webp';
import emProfile from '../assets/projects/elevatex-mobile/Profile.webp';

// ElevateX Web Screenshots
import ewOpportunities from '../assets/projects/elevatex-web/Open opportunities.webp';
import ewLeaderboard from '../assets/projects/elevatex-web/Leaderboard.webp';
import ewResonance from '../assets/projects/elevatex-web/Resonance Chamber.webp';
import ewAlchemy from '../assets/projects/elevatex-web/Alchemy Lab.webp';
import ewCreateTask from '../assets/projects/elevatex-web/Create Task.webp';
import ewProductivity from '../assets/projects/elevatex-web/Productivity.webp';
import ewProfile from '../assets/projects/elevatex-web/Profile.webp';
import ewChat from '../assets/projects/elevatex-web/Chat.webp';
import ewSubscription from '../assets/projects/elevatex-web/Subscription.webp';
import ewUserSearch from '../assets/projects/elevatex-web/User Search.webp';
import ewWallet from '../assets/projects/elevatex-web/Wallet.webp';
import ewActivity from '../assets/projects/elevatex-web/Activity.webp';

// RV Tours & Travels Screenshots
import rvHome from '../assets/projects/rv-tours/Home.webp';
import rvFleet from '../assets/projects/rv-tours/Fleet.webp';
import rvPlan from '../assets/projects/rv-tours/Plan-Your-Trip.webp';
import rvTours from '../assets/projects/rv-tours/Tour-Packages.webp';
import rvOperations from '../assets/projects/rv-tours/Operations.webp';

// MedFind Screenshots
import mfHomeDark from '../assets/projects/medfind/Home-Dark.webp';
import mfHomeLight from '../assets/projects/medfind/Home-Light.webp';
import mfSearch from '../assets/projects/medfind/Search-Medicines.webp';
import mfDecayDark from '../assets/projects/medfind/Freshness-Scale-Dark.webp';
import mfDecayLight from '../assets/projects/medfind/Freshness-Scale-Light.webp';
import mfNearbyCare from '../assets/projects/medfind/Nearby-Care.webp';
import mfEmergency from '../assets/projects/medfind/Emergency-Screen.webp';

// Portfolio Screenshots
import pHome from '../assets/projects/portfolio/Home.webp';
import pVhs from '../assets/projects/portfolio/VHS-Archive.webp';
import pAbout from '../assets/projects/portfolio/About.webp';
import pProjects from '../assets/projects/portfolio/Projects.webp';
import pSkills from '../assets/projects/portfolio/Skills.webp';
import pResume from '../assets/projects/portfolio/Resume.webp';
import pContact from '../assets/projects/portfolio/Contact.webp';

export const projectScreenshots = {
    'spotter-routing': [
        { src: spCorridorMap, title: "MapLibre GL Corridor Dispatch Console", category: "Spatial Routing", description: "Dark Matter vector canvas rendering 3 OSRM-synthesized interstate routes, active Class 8 truck position, and coordinated telemetry decks." },
        { src: spRadarScrubber, title: "448-Node Hexagonal IDW Weather Radar", category: "Weather Radar", description: "Staggered 32x14 hexagonal radar interpolation with 1.8-degree corridor feathering and <4 ms 0–48h GeoJSONSource.setData() playback." },
        { src: spComparisonDeck, title: "5-Tier Safety Corridor Comparison", category: "Risk Optimization", description: "Lexicographical corridor ranking across NO_TRAVEL, SEVERE, HIGH miles, weighted risk score, and travel duration." },
        { src: spDispatchTelemetry, title: "Geodesic Checkpoint Telemetry Matrix", category: "Telemetry Log", description: "10/25/50-mile geodesic interval sampling paired with Open-Meteo 0.25-degree spatial clustering and tabular wind/precip audit rows." },
        { src: spRiskRules, title: "Commercial Load & Weather Rules Engine", category: "Safety Rules", description: "Continuous float interval thresholds [a, b) with >30,000 lb and >40,000 lb GVWR aerodynamic rollover escalations." }
    ],
    'medfind': [
        { src: mfHomeDark, title: "Emergency Dashboard (Dark Mode)", category: "Core UI", description: "Real-time medicine search bar, emergency SOS quick dialer banner, and category access." },
        { src: mfHomeLight, title: "Emergency Dashboard (Light Mode)", category: "Core UI", description: "High-contrast daylight theme with clean typography and fast facility directory cards." },
        { src: mfSearch, title: "Medicine & Pharmacy Inventory Search", category: "Search & Inventory", description: "Dosage formulation isolation (tablets, suspensions) with stock verification status and pharmacy locations." },
        { src: mfDecayDark, title: "Stock Freshness & Decay Matrix (Dark)", category: "Inventory Architecture", description: "Transparent 4-tier stock decay engine (Recent ≤30m, Aging ≤2h, Stale >2h, Unreported) preventing phantom stock claims." },
        { src: mfDecayLight, title: "Stock Freshness & Decay Matrix (Light)", category: "Inventory Architecture", description: "Clear daylight verification metrics showing real audit decay timestamps." },
        { src: mfNearbyCare, title: "Nearby Healthcare & Geolocation Discovery", category: "Healthcare Geolocation", description: "Privacy-preserving OpenStreetMap Overpass queries with coordinate truncation to 2 decimals (~1km radius)." },
        { src: mfEmergency, title: "Global Emergency Directory & Native Dialer", category: "Emergency Services", description: "Curated emergency helpline numbers across 87 countries with intent-based native dialer invocation." }
    ],
    'rv-tours-and-travels': [
        { src: rvHome, title: "Vintage Departure Manifest & Hero Stage", category: "Brand & Hero", description: "Vintage aviation and railway luxury boarding pass design with split-flap departure board and liquid glass aesthetics." },
        { src: rvFleet, title: "Executive Fleet Lineup & Specs", category: "Fleet Showcase", description: "Comprehensive vehicle specifications for Toyota Etios, Innova Crysta, and Force Tempo Traveller with luggage and passenger capacity." },
        { src: rvPlan, title: "Serverless Trip Planner & Boarding Pass Booking", category: "Booking Engine", description: "Interactive booking form dispatch generating unique trip manifest codes (RV-YYYYMMDD-XXXX) with direct WhatsApp routing." },
        { src: rvTours, title: "Pilgrimage Circuits & Coastal Tour Packages", category: "Tour Packages", description: "Curated itineraries for temple circuits, coastal exploration, and multi-day bespoke travel routes." },
        { src: rvOperations, title: "Operational Coverage & Chauffeur Network", category: "Operations", description: "Regional route coverage, airport pickup protocols, transparent per-kilometer fare manifests, and 24/7 helpline." }
    ],
    'conquerone': [
        { src: c1Home, title: "Training Dashboard & Streak Tracker", category: "Core UI", description: "Daily program routine, weekly split progress, rank tier status, and automated active day streak." },
        { src: c1ActiveWorkout, title: "Active Workout & Live Set Timer", category: "Training Engine", description: "Live rest countdowns, automated rep & weight logging, progressive overload prompts, and haptic feedback." },
        { src: c1WorkoutOverview, title: "Split Breakdown & Exercise Library", category: "Training Engine", description: "Target muscle engagement metrics, detailed movement video cues, and custom set configuration." },
        { src: c1AiScreen, title: "Gemini AI Coach & Form Advisor", category: "AI Intelligence", description: "Context-aware workout adjustments, recovery recommendations, and automated 6-model fallback architecture." },
        { src: c1Overview, title: "Analytics & Volume Progression", category: "Analytics", description: "Total tonnage lifted, MET-calculated calorie burn, and weekly muscle group volume distribution." },
        { src: c1RestDay, title: "Rest Day Recovery & Mobility", category: "Core UI", description: "Active recovery protocols, dynamic stretching routines, and sleep & hydration logging." },
        { src: c1Connectors, title: "Health Connect & Cloud Sync", category: "System Integration", description: "Google Health Connect bi-directional data flow, offline queue synchronization, and Firebase sync." },
        { src: c1Settings, title: "Profile, Preferences & EAS Updates", category: "Settings", description: "Custom weight units, dark/light ambient modes, and instant OTA firmware updates via Expo EAS." }
    ],
    'elevatex-mobile': [
        { src: emHome, title: "Gamified Hub & Task Feed", category: "Core UI", description: "User XP level progression, active bounties, skill exchange leaderboards, and quick task creation." },
        { src: emFeed, title: "Community Social Feed", category: "Social Network", description: "Real-time updates, task milestones, portfolio showcases, reactions, and threaded discussions." },
        { src: emExplore, title: "Explore Skill Opportunities", category: "Marketplace", description: "Geo-targeted and category-filtered task discovery with reward tiers and verified skill badges." },
        { src: emCreateTask, title: "Bounty & Task Composer", category: "Marketplace", description: "Rich media attachments, deadline scheduling, XP reward setting, and escrow deposit." },
        { src: emLobby, title: "Multiplayer Skill Lobbies", category: "Gamification", description: "Live skill matchmaking rooms, collaborative sprint sessions, and guild challenges." },
        { src: emDuels, title: "1v1 Timed Skill Duels", category: "Gamification", description: "Synchronous coding and design challenges with live timers, XP wagering, and anti-cheat validation." },
        { src: emChat, title: "Real-Time Socket.io Messenger", category: "Communication", description: "WhatsApp-style read receipts, audio messaging, media attachments, and end-to-end task escrow chat." },
        { src: emAiAssistant, title: "ElevateX AI Assistant", category: "AI Intelligence", description: "Automated task requirement generation, helper matching suggestions, and dispute resolution assistant." },
        { src: emProfile, title: "Gamer CV & Verified Portfolio", category: "Profile", description: "Dynamic skill radar charts, earned badges, completed task testimonials, and payout wallet." }
    ],
    'elevatex-web': [
        { src: ewOpportunities, title: "Open Opportunities Marketplace", category: "Marketplace", description: "Browse curated skill requests with real-time filtering, reward chips, and urgent request spotlights." },
        { src: ewLeaderboard, title: "Global XP & Reputation Leaderboard", category: "Gamification", description: "Tier rankings (Master, Diamond, Platinum), seasonal XP ladders, and community champions." },
        { src: ewResonance, title: "Resonance Chamber & Guild Hub", category: "Community", description: "Virtual co-working rooms, team hackathons, and real-time audio/chat collaboration spaces." },
        { src: ewAlchemy, title: "Alchemy Lab & Skill Crafting", category: "Gamification", description: "Combine micro-credentials into verified professional badges and unlock exclusive high-tier gigs." },
        { src: ewCreateTask, title: "Task Publisher & Milestone Escrow", category: "Marketplace", description: "Define task requirements, attach design files, set milestone deadlines, and secure funds." },
        { src: ewProductivity, title: "Sprint Analytics & Time Tracker", category: "Productivity", description: "Pomodoro-integrated task timers, weekly productivity heatmaps, and focus score ratings." },
        { src: ewChat, title: "Real-Time Collaborative Messenger", category: "Communication", description: "Socket.io real-time chat with file previews, code snippet formatting, and live status." },
        { src: ewSubscription, title: "Razorpay Pro Subscription Portal", category: "Monetization", description: "Tiered subscription management, automated invoice generation, and premium feature unlock." },
        { src: ewWallet, title: "Digital Earnings & Escrow Wallet", category: "Finance", description: "Instant Razorpay withdrawals, transaction audit history, platform fee breakdowns, and earnings graph." },
        { src: ewUserSearch, title: "Talent Search & Verified Directory", category: "Marketplace", description: "Search skilled helpers by specific technology stack, hourly rate, and peer review score." },
        { src: ewProfile, title: "Comprehensive Developer Profile", category: "Profile", description: "GitHub repository integration, verified skill badges, customer reviews, and bio showcase." },
        { src: ewActivity, title: "Activity Log & Audit Trail", category: "Analytics", description: "Real-time timeline of XP gains, task applications, payouts, and system alerts." }
    ],
    'portfolio': [
        { src: pHome, title: "Rainy Harbor Hero & Dynamic Island Stage", category: "Hero & Spatial Stage", description: "Rain-streaked twilight harbor penthouse parallax behind layered typography, interactive 3D CyberDrone navigator, and Dynamic Island nav bar." },
        { src: pVhs, title: "Curved 3D VHS Build Archive (VS-01–VS-12)", category: "Interactive Archive", description: "36 cylindrical curved VHS tape slots tracking 12 releases (2022–2026) with custom 4x3 cover sprites, timeline scrubber, and ink-blot reveal modal." },
        { src: pAbout, title: "Night Flower Valley 3D & Liquid Glass", category: "3D About Portal", description: "Three.js obsidian canyon terrain with UnrealBloomPass bioluminescent flora, warp-portal entry (#go), and Snell-refraction Liquid Glass identity cards." },
        { src: pProjects, title: "21-Node 3D Fibonacci Project Sphere", category: "WebGL Showcase", description: "Interactive spherical project lattice with drag inertia kinematics, depth-based dark wash fades, lightbox inspection, and scroll-to-grid morph." },
        { src: pSkills, title: "3D Cylindrical Skills Gallery & Spec Sheet", category: "Exhibition Corridor", description: "60-plate 3D curved museum corridor across 9 core engineering capabilities with shortest-arc camera glide, frame finish selector, and Stack Brief drawer." },
        { src: pResume, title: "Skyline-to-Studio Window Pullback", category: "Career Dossier", description: "Depth-masked metropolis sunrise hero transitioning via cubic-bezier pullback into the studio window framing roles and the full engineering CV." },
        { src: pContact, title: "Laptop Dive Studio & Interactive Terminal", category: "Contact Hub", description: "Interactive burgundy studio hero diving into Vivaswan's silver MacBook to reveal punched ticket case cards, live channels, and Web3Forms inquiry composer." }
    ]
};
