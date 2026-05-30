import {
  AlertTriangle,
  BookOpen,
  Building2,
  Compass,
  Cpu,
  CopyX,
  Eye,
  Gauge,
  Globe2,
  HandCoins,
  Layers,
  Lightbulb,
  Link2,
  ListChecks,
  Map,
  Search,
  Sparkles,
  Target,
  Users,
  UserX,
  Wrench,
} from "lucide-react";

export const field = {
  "name": "Digital Design",
  "micrositeTitle": "Digital Design Field Microsite",
  "heroCopy": "A navigable context pack for developing a future multidisciplinary design agency around UX, AI, connected systems, digital services and responsible innovation.",
  "footer": "NACAATHON 2026 · Digital Design Field Microsite · Context only. Students still define client, problem, agency, services, pilot and pitch.",
  "meaningTitle": "What Digital Design means in this NACAATHON",
  "definition": [
    "Digital Design is the design of digital and physical-digital experiences: interfaces, platforms, services, data flows, AI interactions, connected objects, immersive environments and the systems around them.",
    "It is not only screen design or making an app. In this NACAATHON, Digital Design is about how technology becomes useful, trusted, accessible, responsible and connected to real human and organisational needs."
  ],
  "coreRule": "Do not start by adding an app, AI feature or interface. First understand the user need, the client pressure, the data relationship, the workflow and the trust issue.",
  "belongs": "UX and interaction design, AI experience design, digital services, connected objects, IoT, civic UX, enterprise tools, data visualization, XR/immersive systems, platform services, digital inclusion and trust design.",
  "notBelongs": "A decorative interface mockup, a generic app idea, AI added without purpose, a dashboard no one uses, a platform that ignores workers or vulnerable users, or a digital product that hides data and trust problems.",
  "chinaIntro": "These notes help teams understand why Digital Design matters for China 2030. They are not agency ideas. Use them to identify pressure, urgency and relevance.",
  "chinaUse": "Pick the one or two context forces most connected to your direction. Then ask which B2B organisation has a reason, responsibility or budget to act.",
  "stakeholderTitle": "Who is involved in the digital system",
  "stakeholderNote": "The person using a digital service may not be the organisation that buys design services. Separate user, buyer, operator, platform owner, regulator and implementation partner.",
  "clientTitle": "Who might buy Digital Design support",
  "buyingTitle": "Why organisations commission Digital Design work",
  "shiftsTitle": "What is changing in Digital Design",
  "valueNote": "The important move is to connect digital capability to real client pressure. “We design apps” is too general. A useful service must answer a problem around adoption, trust, inclusion, AI, workflow, data, experience or service performance.",
  "lensTitle": "Ways to look at digital issues"
};

export const sections = [
  { id: "start", label: "Meaning", icon: BookOpen },
  { id: "china", label: "China 2030 Context", icon: Globe2 },
  { id: "workflow", label: "Workflow Guide", icon: Compass },
  { id: "shifts", label: "Key Shifts", icon: Sparkles },
  { id: "stakeholders", label: "Stakeholders", icon: Users },
  { id: "clients", label: "B2B Clients", icon: Building2 },
  { id: "buying", label: "B2B Buying Context", icon: HandCoins },
  { id: "tensions", label: "Tensions", icon: AlertTriangle },
  { id: "examples", label: "Examples", icon: Eye },
  { id: "value", label: "Design Value", icon: Layers },
  { id: "lenses", label: "Opportunity Lenses", icon: Map },
  { id: "vocabulary", label: "Vocabulary", icon: Search },
  { id: "watchouts", label: "Watch-outs", icon: AlertTriangle },
];

export const shifts = [
  {
    "title": "From screen design to experience ecosystems",
    "text": "Digital Design used to be easily associated with screens, websites and apps. Today the important questions often sit across devices, environments, services, data flows, physical touchpoints and organizational processes. This shift matters because many digital failures happen outside the interface: unclear onboarding, poor data handover, weak service recovery, confusing offline-to-online transitions, or missing human support.",
    "question": "Where does the user experience actually start and end?"
  },
  {
    "title": "From UX usability to responsible digital impact",
    "text": "Usability still matters, but the design question now includes privacy, accessibility, carbon footprint, attention, wellbeing, misinformation, fairness and long-term social effects. Digital services can be easy to use and still harmful. A frictionless interface may encourage overuse, data leakage, bias, addiction or exclusion.",
    "question": "What negative effect could appear if the interface works too well?"
  },
  {
    "title": "From AI as feature to AI as collaborator",
    "text": "AI is becoming embedded in search, writing, design, customer service, production planning, education, health, finance and industrial systems. The design challenge is no longer only where to add AI; it is how people understand, trust, correct, reject or collaborate with AI outputs.",
    "question": "When should AI suggest, decide, explain, ask for help or stay silent?"
  },
  {
    "title": "From data extraction to data relationship",
    "text": "Data is often treated as something collected from users. But users increasingly care about what is collected, why, how it is used, who benefits and what risks appear. Trust is damaged when data practices feel hidden, excessive or irrelevant. Design has to make data practices legible without turning every interaction into legal text.",
    "question": "What data is truly needed, and what should not be collected?"
  },
  {
    "title": "From one-size-fits-all interfaces to inclusive digital access",
    "text": "Digital systems often assume literate, fast, confident, urban, smartphone-fluent users. Many users do not fit that model. China's high internet adoption still leaves important inclusion challenges for older, rural, disabled and low-confidence users. [R6]",
    "question": "Who is excluded by the default digital journey?"
  },
  {
    "title": "From consumer apps to enterprise and industrial digitalization",
    "text": "China's digital transformation is deeply industrial and organizational, not only consumer-facing. AI, IoT, data platforms and digital twins increasingly appear in manufacturing, logistics, energy and operations. [R3, R13] Many enterprise tools fail because they do not fit real workflows, operator cognition or organizational incentives.",
    "question": "What task, decision or handover is the digital system supposed to improve?"
  },
  {
    "title": "From digital convenience to digital dependence",
    "text": "Payment, mobility, public services, food delivery, healthcare and work increasingly depend on digital platforms. Convenience becomes risk when people cannot access offline alternatives, understand the service, recover from failure or protect themselves from scams.",
    "question": "What happens when the app fails, the user makes a mistake or the account is blocked?"
  },
  {
    "title": "From immersive spectacle to meaningful XR and spatial computing",
    "text": "VR, AR, mixed reality, spatial interfaces and immersive environments can create powerful experiences, but they often risk becoming demos without durable value. EDNA's Digital Design Lab works with immersive and tangible experiences, but the key question is not spectacle; it is what the experience helps people learn, decide, feel, practice or coordinate. [R1, R2]",
    "question": "What does immersion help users do better than a normal screen?"
  },
  {
    "title": "From digital product launch to continuous adaptation",
    "text": "Digital products are never finished. They are updated, A/B tested, localized, regulated, hacked, copied, reconfigured and reinterpreted by users. A launch-focused design approach misses maintenance, feedback, versioning, content governance, accessibility updates, model drift and service operations.",
    "question": "How will the product learn after launch without becoming incoherent?"
  },
  {
    "title": "From platform growth to platform accountability",
    "text": "Platforms organize markets, work, content, payment, delivery, education and social interaction. Their design choices shape power and responsibility. Design can create unfair incentives, opaque rankings, worker stress, manipulative nudges or user dependence. It can also create transparency, fairness and better coordination.",
    "question": "Who is affected by the platform logic but cannot change it?"
  },
  {
    "title": "From digital literacy to AI literacy",
    "text": "Users increasingly need to understand not only how to use tools, but how to judge AI outputs, detect synthetic content, question confidence and avoid over-trust. AI-generated content labeling and broader AI adoption make user education part of interface design and communication design. [R5, R12]",
    "question": "What does the user need to understand before trusting the output?"
  },
  {
    "title": "From digital innovation to digital resilience",
    "text": "Digital systems must withstand outages, cyber risks, misinformation, data incidents, rapid policy changes and user distrust. Resilience is not only technical; it is also experiential: what users are told, how they recover, how they verify information and how services continue during disruption.",
    "question": "How does the service behave when something goes wrong?"
  }
];

export const stakeholders = [
  [
    "Users / citizens / customers",
    "Consumers, students, patients, workers, older adults, rural users, disabled users, creators, merchants.",
    "Usability, trust, access, autonomy, safety, convenience, confidence, recovery."
  ],
  [
    "Product and platform companies",
    "Internet platforms, app developers, AI service providers, SaaS companies, e-commerce platforms, content platforms.",
    "Growth, retention, compliance, differentiation, trust, product quality, ecosystem value."
  ],
  [
    "Public institutions",
    "Digital government offices, public-service agencies, schools, hospitals, transport authorities, cultural institutions.",
    "Service coverage, inclusion, efficiency, policy implementation, public trust, accessibility."
  ],
  [
    "Industrial and enterprise actors",
    "Manufacturers, logistics companies, industrial parks, energy firms, B2B software providers, SMEs.",
    "Operational efficiency, worker adoption, safety, training, dashboard clarity, data use."
  ],
  [
    "Technology providers",
    "AI model providers, cloud vendors, IoT suppliers, hardware makers, cybersecurity firms, data infrastructure companies.",
    "Product adoption, integration, explainability, workflow fit, trust, ecosystem partnerships."
  ],
  [
    "Regulators and standards bodies",
    "Cyberspace authorities, data regulators, consumer protection bodies, accessibility and cybersecurity standards organizations.",
    "Data protection, security, AI labeling, platform responsibility, accessibility, public interest."
  ],
  [
    "Employees and operators",
    "Customer support teams, moderators, care staff, factory operators, public-service clerks, field technicians.",
    "Workload, error recovery, workflow fit, training, mental load, performance pressure."
  ],
  [
    "Design and research partners",
    "UX researchers, service designers, interaction designers, developers, data scientists, accessibility specialists, universities.",
    "Evidence, feasibility, prototyping, user research, implementation support, impact."
  ]
];

export const clients = [
  [
    "AI service / SaaS platform provider",
    "A company building AI-powered products, enterprise tools, agents or productivity platforms.",
    "User trust, adoption barriers, explainability, workflow integration, regulatory pressure, differentiation.",
    "Design can create AI interaction flows, feedback mechanisms, prompt systems, trust signals, onboarding and human escalation paths.",
    "Product lead, UX director, AI product manager, enterprise solutions lead."
  ],
  [
    "Digital government / public-service agency",
    "A public body responsible for digital service delivery, citizen interfaces or administrative platforms.",
    "Service complexity, public satisfaction, digital inclusion, accessibility, policy translation, efficiency targets.",
    "Design can simplify journeys, map service pain points, improve forms, design offline fallback and translate policy into usable touchpoints.",
    "Digital service lead, public service director, transformation officer."
  ],
  [
    "E-commerce / retail platform",
    "A platform connecting brands, merchants, content, payments, logistics and consumers.",
    "Trust, conversion, merchant tools, consumer protection, content overload, service recovery.",
    "Design can improve shopping journeys, trust cues, merchant dashboards, complaint flows, AI shopping assistance and post-purchase service.",
    "Product director, platform operations lead, merchant experience lead."
  ],
  [
    "Industrial digitalization provider",
    "A B2B technology company or integrator building tools for factories, logistics, energy or field operations.",
    "Low adoption by workers, workflow mismatch, dashboard overload, training gaps, safety and error costs.",
    "Design can create operator interfaces, decision dashboards, training tools, digital twins, handover flows and field-service support.",
    "Industrial product manager, operations digitalization lead, solution architect."
  ],
  [
    "Healthcare / care technology company",
    "A company building digital health, remote monitoring, appointment, triage, medical AI or elderly-care technology.",
    "Trust, clinical workflow fit, privacy, user confidence, caregiver involvement, regulatory sensitivity.",
    "Design can map patient and caregiver journeys, improve consent, clarify risk, design handoffs and create accessible interfaces.",
    "Digital health product manager, service operations lead, clinical innovation lead."
  ],
  [
    "Education technology provider",
    "A platform or institution providing digital learning, AI tutoring, assessment, content or school-management tools.",
    "Student engagement, teacher workload, assessment trust, AI literacy, parent communication, data protection.",
    "Design can improve learning journeys, teacher dashboards, AI feedback, progress visualization and safe-use guidance.",
    "Product lead, learning experience director, school partnerships lead."
  ],
  [
    "Mobility / smart-city platform",
    "A company or public-private operator building mobility apps, mapping, traffic systems, station interfaces or urban data tools.",
    "Multi-stakeholder integration, trust, accessibility, real-time information, service reliability.",
    "Design can improve mobility journeys, wayfinding interfaces, incident communication, data visualization and service recovery.",
    "Mobility product lead, city solutions manager, passenger experience director."
  ],
  [
    "Financial technology / payment service",
    "A digital bank, payment platform, insurance-tech provider or consumer finance service.",
    "Fraud risk, trust, compliance, accessibility, onboarding, financial literacy, support burden.",
    "Design can simplify verification, risk explanation, complaint flows, consent, account recovery and financial decision support.",
    "Product director, compliance product lead, customer experience lead."
  ],
  [
    "Cultural / media technology organization",
    "A museum, exhibition provider, content platform, XR studio or digital cultural institution.",
    "Audience engagement, accessibility, knowledge mediation, content trust, immersive experience quality.",
    "Design can create interactive exhibitions, dataviz, XR learning, digital archives, audience journeys and participation formats.",
    "Experience director, digital culture lead, exhibition producer."
  ]
];

export const tensions = [
  [
    "Automation vs human agency",
    "Automation can reduce effort, but users may lose control, understanding or dignity when the system acts too much on their behalf.",
    "Where does automation help, and where does it remove necessary control?"
  ],
  [
    "Personalization vs privacy",
    "More personalized services need more data, but data collection can feel intrusive or risky.",
    "What data is really needed, and how is the value of sharing it made clear?"
  ],
  [
    "Efficiency vs explainability",
    "A system may work quickly, but people still need to understand why it makes a recommendation, decision or restriction.",
    "Where does the system need to slow down and explain itself?"
  ],
  [
    "Frictionless convenience vs healthy boundaries",
    "Easy interfaces can remove necessary moments of reflection, especially in finance, health, shopping, gaming or social media.",
    "Where should the design add a moment of reflection instead of removing friction?"
  ],
  [
    "AI confidence vs AI uncertainty",
    "AI outputs often sound confident, but users need to know when the system may be wrong, biased or incomplete.",
    "How can the interface show uncertainty without destroying usefulness?"
  ],
  [
    "Digital-first vs inclusive access",
    "Digital-first services can be efficient while excluding people who need human support, accessibility features or offline options.",
    "Who is left out when the service becomes digital-first?"
  ],
  [
    "Platform growth vs ecosystem fairness",
    "Growth metrics may conflict with fair treatment of merchants, creators, workers or vulnerable users.",
    "Which ecosystem participant carries the hidden cost of growth?"
  ],
  [
    "Immersion vs purpose",
    "XR and interactive environments can be impressive but meaningless if they do not help users learn, decide, practice or connect.",
    "What does immersion help people understand, practise or decide better?"
  ],
  [
    "Data visibility vs overload",
    "Dashboards can make data visible, but too much information creates confusion and poor decisions.",
    "Which data helps action, and which data only creates noise?"
  ],
  [
    "Innovation speed vs governance",
    "Fast digital product cycles can conflict with data protection, content moderation, security, accessibility and public trust.",
    "What must be governed before the product scales?"
  ]
];

export const examples = [
  [
    "Generative AI service regulation in China",
    "China's interim generative AI measures show that AI products are not only technical systems; they are public-facing services shaped by safety, content, data and responsibility requirements. Students can learn that AI experience design includes user trust, transparency, escalation and governance."
  ],
  [
    "AI-generated content labeling",
    "China's AI labeling requirements make synthetic content identification a practical interface and communication design problem. Students can learn that trust can be designed through visible labels, provenance cues and clear user expectations."
  ],
  [
    "Digital China plan",
    "The Digital China plan connects digital infrastructure, digital economy, digital government, public services and ecological governance. Students can learn that digital design agencies may serve public, industrial and social transformation, not only app-making."
  ],
  [
    "CNNIC internet and AI adoption reporting",
    "CNNIC reporting shows the scale of China's internet adoption and generative AI usage, as well as remaining inclusion gaps. Students can learn to think about scale and exclusion at the same time."
  ],
  [
    "EDNA Digital Design Lab projects and methods",
    "EDNA's Digital Design Lab works with UX, AI, MLUX, connected objects, immersive experiences, tangible systems and practice-based research. Students can learn that digital design can connect research, prototyping, industrial collaboration and user experience."
  ],
  [
    "Speak UX / conversational interface design",
    "The EDNA Digital Design Lab references UX work on chatbots, text and voice interfaces, with MLUX integrated into its curriculum. Students can learn that conversational systems require interaction logic, tone, error handling and trust, not only scripted dialogue."
  ],
  [
    "Fischain / digital transparency concept",
    "The EDNA lab references a digital project around transparent labelling for fish, linking digital design with sustainability, traceability and food-system trust. Students can learn how digital interfaces can make hidden supply-chain information visible and actionable."
  ],
  [
    "Quicktask / work task reporting tool",
    "EDNA describes Quicktask as a portable tool that simplifies task and presence reporting while giving managers visibility on work progress. Students can learn that enterprise UX must serve both workers and managers without creating surveillance-heavy or burdensome workflows."
  ],
  [
    "Digital accessibility standards",
    "WCAG 2.2 provides guidance for making web content more accessible to people with diverse disabilities and interaction needs. Students can learn that accessibility is not optional decoration; it is part of digital quality."
  ]
];

export const designValues = [
  [
    "UX / interaction design",
    "Information architecture, flows, navigation, onboarding, controls, feedback, error states, accessibility and interface clarity."
  ],
  [
    "Service design",
    "Digital journeys across front stage and back stage, including onboarding, support, handover, recovery and human assistance."
  ],
  [
    "AI experience design",
    "Prompting, transparency, feedback loops, confidence cues, human-in-the-loop workflows and responsible defaults."
  ],
  [
    "Connected object / IoT design",
    "Physical-digital devices, smart environments, tangible interfaces, sensors, wearables and embedded service touchpoints."
  ],
  [
    "XR / immersive design",
    "VR, AR, mixed reality, simulations, spatial experiences, training environments and scenographic interfaces."
  ],
  [
    "Data visualization",
    "Dashboards, maps, operational interfaces, decision tools, public data communication and insight translation."
  ],
  [
    "Accessibility and inclusive design",
    "Interfaces, content and service paths that work for older users, disabled users, low-literacy users and low-confidence users."
  ],
  [
    "Digital product strategy",
    "Defining the role of the product, user value, service boundaries, product-market fit, governance and long-term adaptation."
  ],
  [
    "Trust and risk communication",
    "Consent, privacy, verification, AI labeling, fraud warnings, terms explanation and failure recovery."
  ],
  [
    "Enterprise workflow design",
    "Tools for employees, operators, technicians, managers and service teams that fit real work rather than ideal process diagrams."
  ]
];

export const lenses = [
  [
    "User confidence lens",
    "Look at where users hesitate, misunderstand, fear making a mistake or need reassurance."
  ],
  [
    "AI trust lens",
    "Look at how users know what AI did, why it did it, how confident it is and how they can correct it."
  ],
  [
    "Data relationship lens",
    "Look at what data is collected, how value is explained, what control users have and where trust is lost."
  ],
  [
    "Accessibility lens",
    "Look at users with visual, motor, cognitive, literacy, language, age-related or contextual limitations."
  ],
  [
    "Workflow lens",
    "Look at real tasks, roles, handovers, interruptions and back-stage work, especially in B2B or public-service systems."
  ],
  [
    "Failure recovery lens",
    "Look at what happens after a wrong input, failed payment, account lock, outage, scam, AI error or complaint."
  ],
  [
    "Platform fairness lens",
    "Look at how rules, rankings, fees, content moderation and dispute systems affect different platform participants."
  ],
  [
    "Immersion purpose lens",
    "Look at whether XR or immersive design helps people learn, rehearse, explore, feel or decide better than other media."
  ],
  [
    "Digital public service lens",
    "Look at how policy and administration become forms, flows, portals, service queues, notifications and help."
  ],
  [
    "Sustainability lens",
    "Look at energy, hardware, attention, device lifespan, digital waste, frugality and responsible interaction patterns."
  ],
  [
    "Portfolio evidence lens",
    "Look at student projects as evidence of research, interface design, prototyping, coding, system thinking or storytelling."
  ]
];

export const vocab = [
  [
    "AI experience design",
    "Designing how people understand, control, correct and work with AI systems."
  ],
  [
    "Algorithmic transparency",
    "Making automated logic understandable enough for users or stakeholders to trust and question it."
  ],
  [
    "API",
    "A technical interface that lets systems exchange data or functions with each other."
  ],
  [
    "Civic UX",
    "User experience design for public services, government platforms and citizen-facing systems."
  ],
  [
    "Conversational interface",
    "An interface based on text, voice or chat-like interaction."
  ],
  [
    "Data visualization",
    "The design of visual representations that help people understand data and make decisions."
  ],
  [
    "Digital inclusion",
    "Ensuring digital systems can be accessed and used by people with different abilities, contexts and confidence levels."
  ],
  [
    "Digital service",
    "A service delivered partly or fully through digital touchpoints, often connected to back-stage operations."
  ],
  [
    "Digital twin",
    "A digital representation of a physical system used for monitoring, simulation or decision support."
  ],
  [
    "Explainability",
    "The degree to which a system's output, decision or recommendation can be understood."
  ],
  [
    "Human-in-the-loop",
    "A process where people can review, guide, correct or override automated system outputs."
  ],
  [
    "Interaction design",
    "Designing the behaviour of digital or physical-digital interfaces over time."
  ],
  [
    "IoT",
    "Internet of Things: connected objects, devices or environments that collect or exchange data."
  ],
  [
    "Journey map",
    "A representation of the steps, feelings, touchpoints and problems in a user experience."
  ],
  [
    "MLUX",
    "UX methods applied to machine-learning systems, including prediction, feedback, training and uncertainty."
  ],
  [
    "Onboarding",
    "The process of helping a new user understand and start using a product or service."
  ],
  [
    "Service blueprint",
    "A map linking user-facing touchpoints with back-stage processes and responsibilities."
  ],
  [
    "Trust signal",
    "A visible cue that helps users understand safety, legitimacy, reliability or accountability."
  ],
  [
    "UX research",
    "Research into users' behaviours, needs, contexts, expectations and pain points."
  ],
  [
    "WCAG",
    "Web Content Accessibility Guidelines for making digital content more accessible."
  ]
];

export const workflow = [
  [
    "Day 1 / Workshop 1",
    "Fast Sector Immersion",
    "Use: meaning, China context, key shifts, stakeholders, examples and vocabulary."
  ],
  [
    "Day 1 / Workshop 2",
    "Client + Problem Framing",
    "Use: B2B client types, buying context, stakeholders, tensions and exclusion risks."
  ],
  [
    "Day 1 / Workshop 3",
    "First Agency Concept Sprint",
    "Use: design value spaces, opportunity lenses and watch-outs to avoid a generic UX agency."
  ],
  [
    "Day 2 / Workshop 4",
    "Identity + Service Definition",
    "Use: EDNA framing, digital responsibility, AI trust and clear service boundaries."
  ],
  [
    "Day 2 / Workshop 5",
    "Pilot + Portfolio Evidence",
    "Use: examples, B2B pressures, evidence logic and portfolio capability translation."
  ],
  [
    "Day 2 / Workshop 6",
    "Agency Expression + Fair Blueprint",
    "Use: vocabulary, visual clarity, interface metaphors, experience story and proof language."
  ],
  [
    "Day 3",
    "Production",
    "Use: terminology, service scope, examples and watch-outs for deck, booth, interface mockups and evidence."
  ],
  [
    "Day 4",
    "Fair",
    "Use: working summary, client value, clear problem explanation and 30-second agency logic."
  ]
];

export const chinaContext = [
  [
    "Digital China is a national development agenda",
    "China's Digital China plan frames digital development as part of Chinese modernization, with goals for digital infrastructure, digital economy, digital government, digital public services and ecological governance. For students, this means Digital Design should not be reduced to app screens; it sits inside a much larger transformation of services, industries, public institutions and everyday life.",
    "Digital Design should connect screens and services to broader institutional, industrial and everyday-life transformation."
  ],
  [
    "AI adoption is moving from novelty to infrastructure",
    "Official reporting says China had 1.125 billion internet users by the end of 2025, and generative AI users reached 602 million by December 2025. This makes AI experience design, AI trust, AI literacy and AI integration mainstream design questions rather than niche technology topics.",
    "Students should treat AI as a mainstream experience-design problem: trust, control, feedback and responsibility."
  ],
  [
    "Digital inclusion is still unfinished",
    "China's internet penetration is high, but 2025 reporting still points to a gap for older and rural users: 161 million internet users aged 60+ and 322 million rural users, with lower penetration among those groups than the overall population. Digital Design must therefore consider exclusion, low confidence, accessibility, literacy and trust.",
    "A strong agency must design for people who are older, rural, disabled, low-confidence or digitally excluded."
  ],
  [
    "Data governance is becoming part of design work",
    "Digital products and services operate under personal information, data security and cybersecurity requirements. Students do not need to become lawyers, but they should understand that data collection, consent, transparency, risk and accountability shape the experience.",
    "Data collection, consent, privacy and accountability must be visible in the service logic, not hidden in legal text."
  ],
  [
    "AI transparency and labeling are becoming practical design issues",
    "China has released measures requiring labeling of AI-generated online content. This turns explainability, provenance, labeling, metadata and user understanding into interface and service-design concerns.",
    "Interfaces must help users understand when content or decisions are AI-generated, uncertain or synthetic."
  ],
  [
    "Digital transformation is industrial, not only consumer-facing",
    "China's digital push includes manufacturing, energy, transport, finance, agriculture, education, medical services and other sectors. Digital Design agencies can therefore work with enterprise systems, industrial interfaces, service platforms and organizational workflows, not only consumer apps.",
    "Digital agencies can work on B2B workflows, dashboards, training tools and industrial services, not only consumer apps."
  ],
  [
    "Digital services increasingly shape public services",
    "Digital government and public-service platforms make digital access part of citizenship, social services and urban life. The design question is whether digital systems make services more usable and fair, or simply move administrative complexity onto users.",
    "Digital public services need to reduce complexity rather than move bureaucracy onto users."
  ],
  [
    "Environmental and social responsibility matter for digital systems",
    "EDNA's Digital Design Lab explicitly raises questions of less polluting, adaptable connected objects and social/environmental responsibility. Digital Design is not automatically clean or immaterial; it uses hardware, energy, data, attention and labour.",
    "Digital work should consider energy, hardware, attention, labour, accessibility and long-term impact."
  ]
];

export const buyingContext = [
  [
    "Adoption gap",
    "A digital product exists, but users, employees or clients do not understand it, trust it or use it regularly.",
    "The agency must diagnose whether the problem is usability, trust, workflow fit, communication, training or incentive design."
  ],
  [
    "AI integration pressure",
    "A company wants to add AI to products, services or operations but does not know how to make it useful or acceptable.",
    "The agency must define the role of AI, user control, transparency, feedback loops and human escalation."
  ],
  [
    "Regulatory / trust pressure",
    "Data, AI labeling, privacy, security or platform responsibility becomes a risk for the organization.",
    "The agency must translate compliance into understandable user experience and trustworthy service behavior."
  ],
  [
    "Service complexity",
    "A public or private service becomes too difficult to navigate because it spans many steps, channels and stakeholders.",
    "The agency must map journeys, remove unnecessary complexity and design visible guidance."
  ],
  [
    "Digital inclusion problem",
    "A service works for confident users but excludes older, rural, disabled or low-literacy users.",
    "The agency must design alternatives, accessibility, human support, low-confidence onboarding and recovery paths."
  ],
  [
    "Enterprise workflow friction",
    "Employees are expected to use a new system that does not fit their actual tasks or decision logic.",
    "The agency must observe work, map roles, simplify interfaces and design around real operating conditions."
  ],
  [
    "Platform ecosystem conflict",
    "Users, merchants, creators, workers or service providers experience unfairness, opacity or poor support inside a platform.",
    "The agency must make platform rules, dispute flows, ranking logic or worker tools more understandable and balanced."
  ],
  [
    "Experience differentiation",
    "A digital market becomes crowded and the client needs a more distinctive, trusted and meaningful user experience.",
    "The agency must connect brand meaning, interaction logic, service evidence and product behavior."
  ],
  [
    "Crisis / failure recovery",
    "Outages, scams, mistakes, account problems or data incidents create user frustration and trust loss.",
    "The agency must design status communication, support flows, recovery journeys and trust repair."
  ]
];

export const watchouts = [
  ["Calling everything an app", "Digital Design is not automatically app design. The strongest digital solutions may involve services, data, hardware, interfaces, workflows or physical-digital systems.", Target],
  ["Adding AI because it sounds future-facing", "AI should have a clear role in the user journey. If it does not reduce uncertainty, effort, risk or complexity, it may be decoration.", Lightbulb],
  ["Confusing users with buyers", "A user may be a student, patient, worker or consumer. The buyer may be a platform company, school, hospital, public body or enterprise client.", UserX],
  ["Ignoring data responsibility", "Consent, privacy, security, labeling and data use affect trust. They cannot be hidden at the end.", Wrench],
  ["Designing for confident young users only", "Digital services often fail older, rural, disabled, low-literacy or low-confidence users. Inclusion should be part of the concept.", Gauge],
  ["Making the agency a generic UX studio", "A strong agency has a specific point of view, client focus and service logic, not only 'we do UX/UI'.", ListChecks],
  ["Overdesigning screens and underdesigning service", "A beautiful screen can fail if onboarding, support, recovery, data handover or operations are weak.", Cpu],
  ["Copying global digital examples", "Do not copy Apple, TikTok, ChatGPT, WeChat, Notion or a famous UX case. Interpret the principle and adapt it to the client problem.", CopyX],
  ["Ignoring failure states", "Digital trust is built when things go wrong: errors, scams, outages, mistakes, AI hallucinations and blocked accounts.", AlertTriangle],
  ["Weak portfolio connection", "A school project is proof only if it demonstrates a capability the agency claims: research, prototyping, system logic, interface design, coding, visualization or experience storytelling.", Link2],
];
