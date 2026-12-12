export type ProjectDeploymentStatus = "active" | "inactive";

interface ProjectLinkSource {
  deploymentStatus: ProjectDeploymentStatus;
  links: Record<string, string | undefined>;
}

// Keep all URLs in project data so reactivation only requires changing the status.
export function getVisibleProjectLinks({ deploymentStatus, links }: ProjectLinkSource) {
  return Object.entries(links).filter(
    (entry): entry is [string, string] =>
      Boolean(entry[1]) &&
      !(deploymentStatus === "inactive" && entry[0] === "Live Site")
  );
}

export const featuredProjectIds = [11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export const featuredProjectImages: Record<number, string> = {
  11: "/images/outgrown-featured.png",
  0: "/images/picio-featured.png",
  1: "/images/leaplogger-detail-v3.png",
  2: "/images/device-mockups/retry/clickk-macbook-v2.png",
  3: "/images/freekik-featured.png",
  4: "/images/textilepoms-featured.png",
  5: "/images/device-mockups/regenerated/rsvpme-v3.png",
  6: "/images/device-mockups/regenerated/futbolscores-v6.png",
  7: "/images/device-mockups/regenerated/stlsoccer-studio-display-v8.png",
  8: "/images/device-mockups/regenerated/practibot-dual-phones-v6.png",
  9: "/images/device-mockups/regenerated/futbolrules-macbook-v8.png",
  10: "/images/device-mockups/regenerated/aroundtheus-v3.png",
};

export interface ProjectCaseStudySummary {
  category: string;
  tagline: string;
  role: string;
  stack: string[];
  highlights: string[];
}

export const projectCaseStudySummaries: Record<
  number,
  ProjectCaseStudySummary
> = {
  11: {
    category: "iOS music player",
    tagline: "Shape what plays next by sorting the songs in your music library.",
    role: "Product designer & iOS engineer",
    stack: ["React Native", "Expo", "TypeScript", "Swift", "MusicKit"],
    highlights: [
      "Designed and built a focused listening flow for keeping, removing, or favoriting songs.",
      "Added durable local rotation decisions, accessible controls, and undo support.",
      "Connected playback and managed playlist updates through an iOS MusicKit bridge.",
    ],
  },
  0: {
    category: "Mobile product",
    tagline: "AI-assisted nutrition and activity tracking built for everyday use.",
    role: "Product designer & full-stack engineer",
    stack: ["React Native", "Expo", "Next.js", "PostgreSQL", "OpenAI"],
    highlights: [
      "Designed the complete mobile experience from onboarding through weekly progress.",
      "Built an editable AI meal-analysis workflow with secure server-side processing.",
      "Shipped authentication, subscriptions, reminders, and an App Store release.",
    ],
  },
  1: {
    category: "SaaS product",
    tagline: "A focused writing workspace with production-ready account and billing flows.",
    role: "Independent product designer & full-stack engineer",
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "Stripe"],
    highlights: [
      "Created a distraction-free rich-text writing and organization experience.",
      "Integrated subscriptions, authentication, grammar assistance, and email workflows.",
      "Designed, deployed, and soft-launched the complete product independently.",
    ],
  },
  2: {
    category: "Production platform",
    tagline: "Interactive lead-generation workflows powered by product data and AI.",
    role: "Full-stack engineer",
    stack: ["Next.js", "TypeScript", "Rust", "AWS", "Kubernetes"],
    highlights: [
      "Delivered AI lead insights, offer suggestions, and image-generation workflows.",
      "Owned quiz offers, lead pages, metrics auditing, and responsive product UX.",
      "Reduced technical debt through architecture-focused refactors and shared patterns.",
    ],
  },
  3: {
    category: "Progressive web app",
    tagline: "Fast, accessible football match information for supporters on the move.",
    role: "Full-stack engineer",
    stack: ["Next.js", "tRPC", "TanStack Query", "Docker", "Cloudflare"],
    highlights: [
      "Built live match views with an evolving formation-pitch visualization.",
      "Created typed data flows, recent search history, and accessible UI primitives.",
      "Delivered installable PWA support with containerized production deployment.",
    ],
  },
  4: {
    category: "Client platform",
    tagline: "A polished adoption website paired with a secure custom content system.",
    role: "Designer & full-stack engineer",
    stack: ["Next.js", "TypeScript", "AWS", "Stripe", "Clerk"],
    highlights: [
      "Built responsive puppy listings, galleries, blog content, and inquiry flows.",
      "Created a custom CMS for listings, posts, images, and administrative work.",
      "Integrated secure authentication, payments, cloud storage, and deployment.",
    ],
  },
  5: {
    category: "Full-stack web app",
    tagline: "A streamlined way to create events and coordinate attendance.",
    role: "Full-stack engineer",
    stack: ["React", "TypeScript", "Express", "MongoDB", "Auth0"],
    highlights: [
      "Designed event creation and RSVP tracking around a low-friction workflow.",
      "Integrated maps, authentication, email communication, and real-time updates.",
      "Deployed a separated frontend and API with production process management.",
    ],
  },
  6: {
    category: "Full-stack web app",
    tagline: "Live football scores and saved matches without the usual visual clutter.",
    role: "Full-stack engineer",
    stack: ["React", "Express", "MongoDB", "JWT", "Football API"],
    highlights: [
      "Built live, upcoming, and saved-match experiences around real-time football data.",
      "Implemented account authentication, protected routes, and persistent favorites.",
      "Created reusable match interactions across search, live, and profile surfaces.",
    ],
  },
  7: {
    category: "Client website",
    tagline: "A modern club website with simple tools for schedules and results.",
    role: "Designer & full-stack engineer",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js"],
    highlights: [
      "Reworked an outdated club experience into a clear responsive website.",
      "Built schedule, season, rules, field, and contact information around club needs.",
      "Added secure administrative tools for maintaining schedules and results.",
    ],
  },
  8: {
    category: "AI product",
    tagline: "A conversational music tutor for theory, technique, and tablature.",
    role: "Full-stack engineer",
    stack: ["React", "TypeScript", "Python", "FastAPI", "OpenAI"],
    highlights: [
      "Created a mobile-first conversational interface for practical music questions.",
      "Built an asynchronous Python API for reliable AI-assisted responses.",
      "Formatted custom tablature and music concepts into readable learning material.",
    ],
  },
  9: {
    category: "AI product",
    tagline: "Clear, immediate explanations for questions about football rules.",
    role: "Full-stack engineer",
    stack: ["React", "Express", "OpenAI", "AWS", "Nginx"],
    highlights: [
      "Built a focused question-and-answer flow around generative AI responses.",
      "Added validation, rate limiting, logging, and secure HTTP configuration.",
      "Provisioned and deployed the application on AWS infrastructure.",
    ],
  },
  10: {
    category: "Frontend project",
    tagline: "A responsive photo-sharing experience built with modular JavaScript.",
    role: "Frontend developer",
    stack: ["JavaScript", "CSS", "BEM", "OOP", "REST API"],
    highlights: [
      "Built responsive layouts and interactive photo-card experiences from scratch.",
      "Organized the interface into reusable object-oriented JavaScript modules.",
      "Connected profile, image, and engagement actions to a remote API.",
    ],
  },
};

export const projectsData = [
  {
    id: 11,
    title: "Outgrown",
    deploymentStatus: "active" as const,
    demoDevice: "iphone" as const,
    description:
      "Outgrown is an iOS music player for reshaping a personal listening rotation over time. While listening, keep a song and move on, remove it from Outgrown’s future rotation, or favorite it for another time. Removed songs stay in the listener’s source library. I designed and built the app’s sorting and player experience, combining React Native with a native iOS MusicKit bridge.",
    backgroundImage: "/images/outgrown-featured.png",
    links: {
      Website: "https://outgrownmusic.com/",
      "App Store": "https://apps.apple.com/app/outgrown-curate-your-music/id6813162138",
    },
    frontendFramework: `
      <p><strong>Outgrown’s iOS app</strong> uses <strong>React Native, Expo, TypeScript, and Expo Router</strong>. The listening flow presents library tracks as album-art cards with Keep, Remove, Favorite, and Undo controls, alongside playback and rotation progress. Actions support both gestures and accessible buttons.</p>

      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>React Native & Expo</strong> – The native iOS product foundation.</li>
        <li><strong>TypeScript</strong> – Typed app, domain, and service boundaries.</li>
        <li><strong>Expo Router</strong> – File-based navigation across the app’s listening and library screens.</li>
        <li><strong>TanStack Query</strong> – Provider request lifecycle and cached server state.</li>
        <li><strong>AsyncStorage</strong> – Durable on-device storage for rotation decisions.</li>
      </ul>
    `,
    backendFramework: `
      <p>Outgrown uses native and provider integrations in place of a custom application server. TypeScript services keep rotation decisions and playback logic behind normalized music-provider contracts. A Swift MusicKit bridge handles iOS music capabilities, while the local repository persists user choices. Supported playlist changes synchronize separately from the local decision so the app can report pending, unsupported, or failed sync states.</p>

      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Swift & MusicKit</strong> – Native Apple Music access and iOS playback integration.</li>
        <li><strong>Provider adapters</strong> – Keep provider SDK types behind the integration boundary.</li>
        <li><strong>RotationService</strong> – Applies local Keep, Remove, Favorite, and undo decisions before playlist synchronization.</li>
        <li><strong>LocalRotationRepository</strong> – Validates and stores rotation state on device.</li>
      </ul>
    `,
    challengesFaced:
      "The central engineering challenge was keeping the listening experience responsive while coordinating playback, durable user decisions, and provider playlist updates. Outgrown saves rotation choices locally first, then handles provider synchronization with explicit pending, unsupported, and failed states. The app also needs to keep queue behavior consistent as songs are kept or removed, while preserving a safe undo path.",
    futureImprovements: `
      <p>The current product focuses on music playback and sorting a personal library. Recommendations, discovery, social features, custom streaming, and providers beyond Apple Music and Spotify are outside its defined product scope.</p>
    `,
    finalThoughts:
      "Outgrown brings product design, React Native development, native iOS integration, music playback, and durable state management into one focused listening experience. Its central idea is simple: let listeners decide what belongs in their rotation while the music keeps playing.",
    videoUrl: "/videos/outgrown-video.mov",
    details: `
      <p><strong>Key Features:</strong></p>
      <ul>
        <li><strong>Sort while listening</strong> – Keep a track and advance, remove it from Outgrown’s rotation, or favorite it without leaving the current song.</li>
        <li><strong>Accessible actions</strong> – Sorting decisions are available through labeled controls as well as gestures.</li>
        <li><strong>Undo</strong> – Restore a recent rotation decision through the app’s undo flow.</li>
        <li><strong>Rotation progress</strong> – See reviewed and remaining library counts as sorting progresses.</li>
        <li><strong>Managed playlists</strong> – Where supported, Outgrown mirrors removed songs and favorites into its Apple Music playlists.</li>
        <li><strong>Explicit sync state</strong> – The interface distinguishes pending, successful, unsupported, and failed provider operations.</li>
        <li><strong>On-device state</strong> – Rotation choices are persisted locally before network synchronization.</li>
      </ul>
      <p>Removing a song changes its eligibility in Outgrown’s rotation. It does not delete the song from the listener’s music library.</p>
    `,
  },
  {
    id: 0,
    title: "Picio",
    deploymentStatus: "active" as const,
    demoDevice: "iphone" as const,
    description:
      "Picio is an iOS meal and activity tracker I designed and built to make nutrition logging faster, clearer, and easier to repeat. Users can photograph a meal, review and correct an AI-generated nutrition estimate, save it to their daily log, track workouts, receive customizable meal reminders, review historical entries, and see weekly progress. I also implemented Apple’s Liquid Glass UI for the app’s navigation bar, giving the primary navigation a native, modern iOS feel while preserving accessible fallbacks. A differentiating workflow suggests encouraging cardio options when a user goes over their maintenance calories, helping them understand practical ways to balance the day without guilt-driven messaging.",
    backgroundImage: "/images/picio-image.png",
    links: {
      "Live Site": "https://www.getpicio.com/",
      "App Store": "https://apps.apple.com/us/app/picio/id6781760563",
    },
    frontendFramework: `
      <p><strong>Picio’s mobile app</strong> is built with <strong>React Native, Expo, TypeScript, and Expo Router</strong>, with a polished iOS-first interface. I implemented <strong>Apple’s Liquid Glass UI</strong> for the navigation bar, integrating the native visual treatment into the app’s primary navigation while maintaining platform-aware, accessible fallbacks. I also designed and implemented the complete product workflow, including onboarding, meal photography, AI result review, daily progress, backlog logging, workout logging, reminders, settings, and weekly summaries.</p>

      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>React Native & Expo</strong> – Cross-platform mobile foundation with an iOS-focused product experience.</li>
        <li><strong>TypeScript</strong> – Type-safe development across the mobile application.</li>
        <li><strong>Expo Router</strong> – File-based routing and navigation structure.</li>
        <li><strong>NativeWind</strong> – Consistent styling and reusable visual patterns.</li>
        <li><strong>Expo Camera & Image Picker</strong> – Meal photography and saved-photo workflows.</li>
        <li><strong>React Hook Form & Zod</strong> – Structured, validated input flows across onboarding and editing.</li>
        <li><strong>TanStack Query</strong> – Server-state fetching, caching, and mutations.</li>
        <li><strong>Apple Liquid Glass Navigation</strong> – A native Liquid Glass navigation bar with platform-aware behavior and accessible fallbacks.</li>
      </ul>
    `,
    backendFramework: `
      <p><strong>Picio’s backend</strong> is built with <strong>Next.js API routes, Prisma, and PostgreSQL</strong>. The backend owns authentication-aware data access, nutrition analysis, meal persistence, activity tracking, reminder configuration, progress calculations, and subscription-related workflows. The AI pipeline runs on the server so provider credentials and business logic remain outside the mobile client.</p>

      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Next.js API Routes</strong> – Validated HTTP endpoints for the mobile application.</li>
        <li><strong>Prisma & PostgreSQL</strong> – Relational data modeling and persistent user data.</li>
        <li><strong>Auth0</strong> – Authentication and identity management.</li>
        <li><strong>OpenAI Vision</strong> – Server-side meal-image analysis and nutrition estimation.</li>
        <li><strong>AWS S3</strong> – Secure image storage and upload workflows.</li>
        <li><strong>RevenueCat</strong> – Subscription and entitlement management.</li>
        <li><strong>Supabase-hosted PostgreSQL</strong> – Production database hosting with Row-Level Security enabled on public tables.</li>
        <li><strong>Zod validation</strong> – Request and AI-response validation at the backend boundary.</li>
      </ul>
    `,
    challengesFaced:
      "The biggest challenge with Picio was making an AI-assisted nutrition workflow feel useful without making it feel opaque or overly complicated. The analysis needs to be fast enough to encourage repeated use, but the result also needs to be editable and transparent so users can correct assumptions before saving. I also had to coordinate camera behavior, loading states, keyboard handling, reminders, historical logging, nutrition calculations, workout suggestions, subscriptions, and platform-specific navigation into one consistent mobile experience.",
    futureImprovements: `
      <p>Planned improvements for Picio include:</p>
      <ul>
        <li><strong>Faster repeat logging</strong> – Continue reducing the number of steps required for common meals and saved foods.</li>
        <li><strong>Smarter personalization</strong> – Use a user’s history to improve meal corrections and workout suggestions over time.</li>
        <li><strong>Progress insights</strong> – Expand weekly trends while keeping the experience simple and encouraging.</li>
        <li><strong>Reliability and accessibility</strong> – Continue improving edge cases, offline behavior, accessibility states, and cross-device polish.</li>
      </ul>
    `,
    finalThoughts:
      "Picio is a complete independent mobile product that brought together product design, React Native development, backend architecture, AI integration, authentication, subscriptions, data security, and App Store distribution. The project pushed me to think carefully about how to make a technically complex workflow feel calm, understandable, and genuinely useful in everyday life.",
    videoUrl: "/videos/picio-demo-portrait.mp4",
    details: `
      <p><strong>Key Features:</strong></p>
      <ul>
        <li><strong>AI Meal Analyzer</strong> – Photograph a meal and receive an editable nutrition estimate.</li>
        <li><strong>Meal Review</strong> – Review detected items, correct details, re-analyze, and save with confidence.</li>
        <li><strong>Daily Meal Reminders</strong> – Configure separate breakfast, lunch, and dinner reminder times.</li>
        <li><strong>Backlog Logging</strong> – Add past meals from a description or saved photo.</li>
        <li><strong>Workout Logging</strong> – Track activities and calories burned alongside meals.</li>
        <li><strong>Over-Maintenance Suggestions</strong> – Get practical cardio suggestions when daily intake exceeds maintenance.</li>
        <li><strong>Weekly Progress</strong> – Review activity, nutrition, consistency, and balance trends.</li>
        <li><strong>Liquid Glass Navigation</strong> – Apple’s Liquid Glass UI applied to the app’s native navigation bar.</li>
        <li><strong>Secure Production Architecture</strong> – Authenticated server access, validated AI responses, protected database tables, and subscription entitlements.</li>
        <li><strong>End-to-End Product Ownership</strong> – Independently designed, developed, deployed, secured, and published to the App Store.</li>
      </ul>
    `,
  },
  {
    id: 1,
    title: "LeapLogger",
    deploymentStatus: "active" as const,
    demoDevice: "laptop" as const,
    description:
      "LeapLogger is a full-stack SaaS writing and note-taking platform I designed, built, and soft-launched independently. It combines a focused writing experience with rich-text editing, grammar assistance, organization tools, account management, and subscription-based access. I owned the product end-to-end, from architecture and UI/UX through authentication, billing, third-party integrations, deployment, and production polish.",
    backgroundImage: "/images/leaplogger-image.png",
    links: {
      "Live Site": "https://leaplogger.com/",
    },
    frontendFramework: `
      <p><strong>LeapLogger’s frontend</strong> is built with <strong>Next.js, TypeScript, Tailwind CSS, and TipTap</strong>, with a focus on creating a clean, distraction-free writing experience. I built the product from the ground up, including the note editor, account flows, subscription experiences, responsive layouts, and the surrounding product UI.</p>

      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Next.js</strong> – Application framework, routing, server rendering, and product architecture.</li>
        <li><strong>TypeScript</strong> – Type-safe development across the application.</li>
        <li><strong>Tailwind CSS</strong> – Responsive styling and reusable UI patterns.</li>
        <li><strong>TipTap</strong> – Rich-text editing and structured writing experiences.</li>
        <li><strong>Responsive UI</strong> – Built the writing and account experiences to work across desktop and mobile layouts.</li>
        <li><strong>Product UX</strong> – Designed workflows for writing, editing, subscriptions, authentication, and account management.</li>
      </ul>
    `,
    backendFramework: `
      <p><strong>LeapLogger’s backend</strong> supports authentication, persistent note storage, subscriptions, grammar assistance, email workflows, security, and account management. I designed the application as a full SaaS product rather than a standalone demo, integrating production services for billing, data storage, email delivery, caching, security, and infrastructure.</p>

      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Prisma & PostgreSQL</strong> – Persistent application data and relational data modeling.</li>
        <li><strong>Java / Spring Boot</strong> – Backend services and application logic.</li>
        <li><strong>Stripe</strong> – Subscription billing across three pricing tiers, checkout, recurring payments, and access controls.</li>
        <li><strong>Brevo</strong> – Transactional email delivery and product communication.</li>
        <li><strong>Redis</strong> – Caching and supporting application performance.</li>
        <li><strong>Cloudflare & Turnstile</strong> – DNS, security, bot protection, and production infrastructure.</li>
        <li><strong>LanguageTool</strong> – Grammar and writing assistance inside the editor.</li>
      </ul>
    `,
    challengesFaced:
      "The biggest challenge with LeapLogger was building the product entirely end-to-end while keeping the architecture maintainable as the scope grew. Features like rich-text editing, subscription access, authentication, grammar assistance, and third-party services all needed to work together without making the core writing experience feel complicated. Taking the product from an idea to a live SaaS application pushed me to think beyond individual features and make decisions around architecture, UX, reliability, security, and maintainability as a whole.",
    futureImprovements: `
      <p>Planned improvements for LeapLogger include:</p>
      <ul>
        <li><strong>Writing experience</strong> – Continue refining the editor, organization tools, and overall writing workflow based on real usage.</li>
        <li><strong>AI-assisted features</strong> – Explore useful writing assistance without distracting from the core note-taking experience.</li>
        <li><strong>Performance & reliability</strong> – Continue optimizing production performance as usage grows.</li>
        <li><strong>Product iteration</strong> – Use feedback from the soft launch to prioritize new workflows and usability improvements.</li>
      </ul>
    `,
    finalThoughts:
      "LeapLogger has been my most complete independent SaaS project to date. Building and soft-launching it required me to work across product design, frontend and backend architecture, authentication, payments, integrations, infrastructure, and production deployment. More than anything, it gave me experience making the kinds of tradeoffs that come with owning a real product rather than simply completing individual features.",
    videoUrl: "/videos/leaplogger-demo-h264.mp4",
    details: `
      <p><strong>Key Features:</strong></p>
      <ul>
        <li><strong>Rich-Text Note Editor</strong> – Structured writing and editing experience powered by TipTap.</li>
        <li><strong>Grammar Assistance</strong> – Integrated writing feedback and grammar tools directly into the product.</li>
        <li><strong>Subscription Billing</strong> – Three Stripe-powered pricing tiers with recurring billing and feature access controls.</li>
        <li><strong>Authentication & Accounts</strong> – Secure user authentication and account management workflows.</li>
        <li><strong>Persistent Notes</strong> – PostgreSQL-backed note storage and user data management through Prisma.</li>
        <li><strong>Email Workflows</strong> – Transactional communication and account emails powered by Brevo.</li>
        <li><strong>Production Security</strong> – Cloudflare and Turnstile integration for infrastructure and bot protection.</li>
        <li><strong>End-to-End Product Ownership</strong> – Independently designed, developed, deployed, and soft-launched the platform.</li>
      </ul>
    `,
  },
  {
    id: 2,
    title: "Clickk",
    deploymentStatus: "active" as const,
    demoDevice: "laptop" as const,
    description:
      "Clickk is a lead generation system that uses interactive offers, AI-powered insights, and optimized user flows to capture and qualify leads through content-driven engagement. I handle a broad mix of product work including features, bug fixes, chores, maintenance, and larger end-to-end flows across the frontend and backend. The examples below highlight some of the work I’ve owned, such as AI-driven lead insights, offer suggestions, lead pages, metrics auditing, quiz offers, mobile UX, and architectural refactors that improved consistency and reduced technical debt.",
    backgroundImage: "/images/clickk-image.png",
    links: {"Live Site": "https://www.clickk.com/",},
    frontendFramework: `
      <p><strong>Clickk’s frontend</strong> work focused on turning product requirements into polished, responsive experiences across lead pages, lead details, fan pages, user settings, and mobile interactions. As part of my broader full-stack role, I also handle feature work, bug fixes, chores, and ongoing maintenance across the product. The frontend stack included <strong>Next.js, TypeScript, Axios, and TanStack Query</strong>, and I used it to improve the mobile landscape layout and pagination/search UX so the app felt easier to use across screen sizes.</p>
      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Next.js</strong> – App structure, routing, and page composition.</li>
        <li><strong>TypeScript</strong> – Type-safe frontend development.</li>
        <li><strong>Axios</strong> – API requests and client-server communication.</li>
        <li><strong>TanStack Query</strong> – Server state, caching, and data synchronization.</li>
        <li><strong>UI/UX Flow Ownership</strong> – Lead pages, lead details pages, user settings, fan page mobile design, and mobile landscape polish.</li>
        <li><strong>Paginated Search</strong> – Improved search behavior across the site for smoother browsing and navigation.</li>
        <li><strong>Responsive Design</strong> – Tuned layouts for mobile and tablet experiences.</li>
        <li><strong>UX Refinement</strong> – Refined interactions to keep core workflows clear and fast.</li>
      </ul>
    `,
    backendFramework: `
      <p><strong>Clickk’s backend</strong> work centered on AI-powered and data-heavy product flows. As a full-stack engineer, I also contribute across the codebase through feature work, bug fixes, chores, maintenance, and refactors as needed. The backend stack included a <strong>Rust</strong> service layer, with infrastructure and deployment supported by <strong>AWS, Docker, and Kubernetes</strong>. I owned the lead insights pipeline, AI offer suggestions, AI image creation, the quiz offer feature, the metrics audit flow, and architecture-focused refactors that reduced technical debt and improved consistency.</p>
      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Rust Backend</strong> – Core service logic and backend feature work.</li>
        <li><strong>AWS</strong> – Cloud infrastructure and deployment support.</li>
        <li><strong>Docker</strong> – Containerized development and deployment workflows.</li>
        <li><strong>Kubernetes</strong> – Orchestration and production deployment management.</li>
        <li><strong>AI Lead Insights</strong> – End-to-end frontend/backend flow for generated lead summaries and insights.</li>
        <li><strong>AI Offer Suggestions</strong> – Built the offer suggestion flow across both the UI and backend services.</li>
        <li><strong>AI Image Creation</strong> – Integrated image generation tooling into the product experience.</li>
        <li><strong>Architecture & Refactoring</strong> – Refactored legacy code, followed architectural rules, and improved maintainability and optimization.</li>
      </ul>
    `,
    challengesFaced:
      "The biggest challenge at Clickk was balancing new feature delivery with deeper cleanup work. I had to keep AI-powered workflows, mobile UX, and legacy refactors aligned so the product stayed consistent, reliable, and easy to extend.",
    futureImprovements: `
      <p>Future improvements for Clickk could include:</p>
      <ul>
        <li><strong>Expanded AI workflows</strong> – Continue refining AI-assisted product features and automation.</li>
        <li><strong>Additional UX polish</strong> – Keep iterating on edge-case layouts and mobile interactions.</li>
        <li><strong>Performance tuning</strong> – Further optimize heavy pages and search flows as the product grows.</li>
      </ul>
    `,
    finalThoughts:
      "Clickk has been a strong opportunity to work as a full-stack engineer on a wide range of product work, from features and bug fixes to maintenance and deeper architecture improvements. It’s also pushed me to improve architectural discipline, keep code quality high, and reduce technical debt while moving fast.",
    videoUrl: "/videos/clickk-demo-h264.mp4",
    details: `
      <p><strong>Key Contributions:</strong></p>
      <ul>
        <li>AI-powered lead insights across the frontend and backend.</li>
        <li>AI-powered offer suggestion flow across the frontend and backend.</li>
        <li>Lead pages, lead details pages, and UX improvements.</li>
        <li>Metrics audit and quiz offer feature ownership.</li>
        <li>Fan page mobile design and mobile landscape UX.</li>
        <li>User settings page improvements and paginated search throughout the site.</li>
        <li>Legacy refactors, architectural rule adherence, and technical debt reduction.</li>
        <li>AI image creation feature integration.</li>
      </ul>
    `,
  },
  {
      id: 3,
      title: "Freekik",
      deploymentStatus: "active" as const,
      demoDevice: "iphone" as const,
      description: "Freekik is a modern football match info app built to practice a modernized full-stack workflow — focused on fast, accessible live match data, search with recent history, and PWA support so you can follow games on the go.",
      backgroundImage: "/images/freekik-image.png",
      links: {
        "Live Site": "https://freekik.net/",
        "Frontend Repository": "https://github.com/gillty1995/freekik",
      },
      frontendFramework: `
      <p><strong>Freekik’s frontend</strong> is built with <strong>Next.js</strong> and styled with <strong>Tailwind CSS</strong>, using <strong>shadcn/ui</strong> + <strong>Radix UI</strong> for accessible, composable components. The app is a Progressive Web App (Next-PWA) so you can install it on mobile or desktop for quick match checks while you're on the run.</p>
      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Next.js</strong> – App framework and routing.</li>
        <li><strong>shadcn/ui & Radix</strong> – Accessible, ready-made UI primitives and components.</li>
        <li><strong>Tailwind CSS</strong> – Utility-first styling.</li>
        <li><strong>TanStack Query</strong> – Data fetching, cache, and synchronization.</li>
        <li><strong>Next-PWA</strong> – Installable PWA support for mobile/desktop.</li>
      </ul>
    `,
      backendFramework: `
    <p><strong>Freekik’s backend</strong> uses <strong>tRPC</strong> (typesafe APIs) alongside Next.js to provide strongly-typed endpoints. The stack is containerized with Docker and secured/deployed using Cloudflare for DNS and SSL.</p>
    <h4 class="font-semibold">Technologies Used:</h4>
    <ul>
      <li><strong>tRPC</strong> – Typesafe, end-to-end typed APIs.</li>
      <li><strong>TanStack Query</strong> – Client-side syncing with server state.</li>
      <li><strong>Docker</strong> – Containerized deployment.</li>
      <li><strong>Cloudflare</strong> – DNS, HTTPS, and edge security.</li>
    </ul>
  `,
      challengesFaced: "Creating the formation pitch UI to accurately reflect a real soccer pitch and team formations — including incorporating incoming substitutions so the on-field formation stayed up-to-date during the match — was the biggest challenge.",
      futureImprovements: `
      <p>Planned improvements include:</p>
      <ul>
        <li><strong>Improved Pitch</strong> by adding additional updates to formation pitch section to include red card events.</li>
        <li><strong>Push notifications</strong> for key match events to PWA users.</li>
        <li><strong>Graph stats</strong> for improved UX of player performance and match analytics.</li>
      </ul>
    `,
      finalThoughts: "Freekik was a great practice project to sharpen modern full-stack tools — especially tRPC, TanStack Query, shadcn/radix component work, Docker deployment, and Cloudflare. I built it as a PWA because I use my phone a lot to follow games while I'm on the run, so installability and fast access were priorities.",
      videoUrl: "/videos/freekik-demo-portrait.mp4",
      details: `
      <p><strong>Key Features:</strong></p>
      <ul>
        <li>Live football match info with formation visualization.</li>
        <li>Search with recent history for quick lookups.</li>
        <li>Responsive, accessible UI using shadcn/ui and Radix.</li>
        <li>PWA support (installable) for mobile and desktop.</li>
        <li>Deployed with Docker and secured via Cloudflare.</li>
      </ul>
    `,
    },
  {
    id: 4,
    title: "Textile Poms",
    deploymentStatus: "active" as const,
    demoDevice: "laptop" as const,
    description: 
      "Textile Poms is a responsive Pomeranian adoption website showcasing healthy, AKC-registered puppies born and raised in St. Louis. Visitors can view detailed puppy profiles, read the blog, and get in touch via a contact form, while admins manage content through a custom CMS with secure tools behind the scenes.",
    backgroundImage: "/images/textilepoms-image.png",
    links: {
      "Live Site": "https://textilepoms.com/",
      "Frontend Repository": "https://github.com/gillty1995/puppy-website",
    },
    frontendFramework: `
      <p><strong>Textile Poms’ frontend</strong> is built with <strong>Next.js, TypeScript, and Tailwind CSS</strong>, offering a <strong>fully responsive</strong>, <strong>server-side rendered</strong> experience that looks great on any device. I also improved the blog experience to make reading, browsing, and content management feel smoother for both visitors and admins.</p>
      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>Next.js & TypeScript</strong> – Provides route-based code splitting and type safety.</li>
        <li><strong>Tailwind CSS</strong> – Enables rapid styling with utility classes.</li>
        <li><strong>Framer Motion</strong> – Adds smooth, interactive animations for hover effects and transitions.</li>
        <li><strong>React Icons</strong> – Supplies a versatile set of SVG icons.</li>
        <li><strong>Nodemailer</strong> – Powers the contact form submission with Gmail SMTP.</li>
      </ul>
    `,
    backendFramework: `
    <p><strong>Textile Poms’ backend</strong> runs entirely within <strong>Next.js API routes</strong> using <strong>TypeScript</strong>. It now functions more like a custom CMS, handling CRUD for blog posts and puppy content, secure admin login, image uploads, and payments for deposits and puppy purchases.</p>
    <h4 class="font-semibold">Technologies Used:</h4>
    <ul>
      <li><strong>Next.js API Routes</strong> – Serverless endpoints for managing puppies, blog posts, and admin tasks.</li>
      <li><strong>TypeScript</strong> – Ensures type safety across both frontend and API code.</li>
      <li><strong>Nodemailer</strong> – Sends emails via Gmail SMTP for contact inquiries.</li>
      <li><strong>Clerk</strong> – Provides secure admin authentication and session handling.</li>
      <li><strong>AWS S3</strong> – Stores and serves uploaded images for puppy and blog content.</li>
      <li><strong>Stripe</strong> – Handles deposits and puppy payments through secure checkout flows.</li>
      <li><strong>AWS EC2, PM2, & Nginx</strong> – Hosts the Next.js application with process management and reverse proxy.</li>
      <li><strong>Cloudflare</strong> – Adds security layers and firewall controls to help protect the site.</li>
    </ul>
  `,
  challengesFaced: 
  "The biggest challenge I faced was evolving the admin area from a basic dashboard into a more complete custom CMS while keeping the experience intuitive, secure, and responsive across different screen sizes.",
  futureImprovements: `
      <p>Future enhancements for Textile Poms include:</p>
      <ul>
        <li><strong>Image Optimization</strong> – Integrate automatic image resizing and lazy loading with Next.js Image component for faster page loads.</li>
        <li><strong>Puppy Filtering</strong> – Add search and filter options (age, color, gender) to help visitors find their perfect pup.</li>
        <li><strong>Admin Roles</strong> – Expand admin functionality with role-based access, allowing content editors separate from full admins.</li>
        <li><strong>Blog Categories</strong> – Implement tags and categories for blog posts to improve content organization.</li>
      </ul>
    `,
    finalThoughts: 
      "Textile Poms blends my love for design and development into a delightful adoption platform. With the custom CMS, secure login, payments, image storage, and stronger security in place, it’s much easier to manage while staying polished for visitors.",
      videoUrl: "/videos/textilepoms-video.mp4",
    details: `
      <p><strong>Key Features:</strong></p>
      <ul>
        <li>🐾 <strong>Puppy Listings</strong> – Browse available Pomeranian puppies with images, age, color, and personality details.</li>
        <li>🖼️ <strong>High-Quality Gallery</strong> – View full-screen puppy photos with lightbox support.</li>
        <li>💻 <strong>Custom CMS Admin</strong> – Secure login to create, edit, and delete listings, blog posts, and other site content.</li>
        <li>✉️ <strong>Contact Form</strong> – Visitors can send inquiries, and receive confirmation; powered by Nodemailer.</li>
        <li>💬 <strong>Blog UX</strong> – Read and browse updates with a smoother content experience for both visitors and admins.</li>
        <li>💳 <strong>Payments</strong> – Collect deposits and puppy payments with Stripe.</li>
      </ul>
    `,
  },
    {
    id: 5,
      title: "RSVPMe",
      deploymentStatus: "inactive" as const,
      demoDevice: "laptop" as const,
      description:
        "Ever struggled to keep track of who’s coming to your events? RSVPMe makes event planning effortless by allowing users to create, manage, and track RSVPs — all in one place. Whether it’s a small gathering or a large party, RSVPMe ensures smooth coordination with built-in location services and real-time updates.",
      backgroundImage: "/images/rsvpme-image.png",
      links: {
        "Live Site": "https://rsvpme.mine.bz/",
        "Frontend Repository": "https://github.com/gillty1995/rsvpme",
        "Backend Repository": "https://github.com/gillty1995/rsvpme_api",
      },
      frontendFramework: `
      <p><strong>RSVPMe’s frontend</strong> was built with <strong>React, TypeScript, and TailwindCSS</strong>, offering a fast, <strong>component-based</strong> experience that works seamlessly across all devices.</p>
      <h4 class="font-semibold">Technologies Used:</h4>
      <ul>
        <li><strong>React & TypeScript</strong> – Ensures a dynamic and type-safe UI.</li>
        <li><strong>TailwindCSS</strong> – Provides a sleek, responsive design.</li>
        <li><strong>Framer Motion</strong> – Adds smooth animations and interactions.</li>
        <li><strong>Google Maps API</strong> – Enables location selection and event directions.</li>
      </ul>
    `,
    backendFramework: `
    <p><strong>RSVPMe’s backend</strong> is built with <strong>Node.js, Express, and TypeScript</strong>, ensuring a <strong>scalable, high-performance API</strong> for handling event creation, authentication, and user management.</p>
    <h4 class="font-semibold">Technologies Used:</h4>
    <ul>
      <li><strong>Node.js & Express</strong> – API development with RESTful principles.</li>
      <li><strong>MongoDB</strong> – Stores event data, user profiles, and RSVPs.</li>
      <li><strong>Auth0</strong> – Handles secure authentication.</li>
      <li><strong>Nodemailer</strong> – Enables email communication for RSVP confirmations.</li>
      <li><strong>AWS EC2, PM2, & Nginx</strong> – Deployment, process management, and reverse proxy configuration.</li>
    </ul>
  `,
      challengesFaced:
       "One of the biggest challenges I faced was learning how to implement Auth0 for authentication, as I typically use JWT for user verification. Auth0 introduced a different approach to handling authentication, requiring me to understand how it manages user sessions, tokens, and API authorization. Initially, figuring out how to retrieve and manage user data across the frontend and backend was a bit of a learning curve. However, once I grasped the Auth0 flow — including login, logout, and token verification — it became much easier to integrate seamlessly into my application! ",
       futureImprovements: `
      <p>Here are several ideas for enhancing RSVPMe to make event planning even more user-friendly:</p>
      <ul>
        <li><strong>Improved Sharing Options</strong> – Expanding sharing features to allow users to easily send RSVPs via <strong>social media, SMS, and direct links</strong>, further streamlining the invitation process.</li>
        <li><strong>Customizable RSVP Formats</strong> – Giving users the ability to <strong>personalize</strong> the design and layout of their RSVP messages, ensuring they align with their event’s theme and branding.</li>
        <li><strong>Calendar Integrations</strong> – Implementing <strong>Google Calendar and Apple Calendar integrations</strong>, allowing users to <strong>add events directly to their calendars</strong> with a single click, ensuring better organization and reminders.</li>
      </ul>
    `,
      finalThoughts:
        "RSVPMe is a modern event planning solution, eliminating unnecessary complexity while making event coordination seamless. If you love hassle-free planning, give it a try! ",
      videoUrl: "/videos/rsvpme-video.mp4",
      details: `
      <p><strong>RSVPMe</strong> was built to make event planning <strong>easy, clutter-free, and intuitive</strong>. Users can:</p>
      <ul>
        <li>✅ <strong>Create and manage events</strong> with a few clicks.</li>
        <li>📍 <strong>Select event locations</strong> using Google Maps integration.</li>
        <li>🔔 <strong>Send and track RSVPs</strong> to see who’s attending.</li>
        <li>📧 <strong>Stay connected</strong> with attendees via built-in messaging.</li>
        <li>🔐 <strong>Secure authentication</strong> powered by Auth0.</li>
      </ul>
      <p>With a sleek, interactive UI and powerful backend architecture, RSVPMe makes event coordination a breeze!</p>
    `,
    },
    {
    id: 6,
      title: "FutbolScores",
      deploymentStatus: "inactive" as const,
      demoDevice: "laptop" as const,
      description: "A football-themed web application that allows users to search for teams, view live games, and save their favorite matches. It integrates RapidAPI’s Football API to display real-time data. Users can create accounts, log in, and manage saved games.",
      backgroundImage: "/images/futbolscores-image.png", 
      links: {
        "Live Site": "https://www.futbolsc.mine.bz/",
        "Frontend Repository": "https://github.com/gillty1995/futbol-scores-frontend",
        "Backend Repository": "https://github.com/gillty1995/futbol-scores-backend",
      },
      frontendFramework: `<p>Developed the frontend of my football scores website using <strong>React</strong> to create a dynamic and responsive interface. I organized the codebase into modular components for easy management, using <strong>React Router</strong> to handle page navigation. API requests were made with <strong>Axios</strong> to both the backend and RapidAPI’s Football API to fetch and display real-time football data.</p>
      
      <p>Global state was managed with <strong>Context APIs</strong> (AuthContext and CurrentUserContext) to store user authentication and session data. CSS Modules ensured maintainable and scoped component styling. I also implemented <strong>localStorage</strong> to persist user sessions by saving JWT tokens across reloads. Error handling mechanisms provided feedback for failed logins or searches, ensuring a smooth user experience.</p>
      
      <p>Each route is protected to ensure only authenticated users can access features like viewing or saving favorite games. This frontend integrates seamlessly with the backend, enabling a personalized experience for football fans.</p>
      
      <h4><strong>Technologies Used:</strong></h4>
      <ul>
        <li><strong>React</strong> – Used for building the dynamic and responsive user interface.</li>
        <li><strong>React Router</strong> – Handles navigation between different pages.</li>
        <li><strong>Axios</strong> – For making API requests to the backend and RapidAPI’s Football API.</li>
        <li><strong>Context APIs</strong> – Manages global state, including user authentication and session data.</li>
        <li><strong>CSS Modules</strong> – Provides scoped and maintainable styling for components.</li>
        <li><strong>localStorage</strong> – Saves JWT tokens to persist user sessions across page reloads.</li>
      </ul>
      
      <p>This project follows the basic <strong>MERN stack</strong> architecture, with a <strong>React</strong> frontend and a <strong>JavaScript</strong> backend. It integrates with the <strong>football-api</strong> to retrieve live and upcoming fixtures for soccer teams.</p>`,
      backendFramework: `<p>The backend for <strong>Futbol Scores</strong> was built using <strong>Node.js</strong> and <strong>Express.js</strong> to handle user authentication, game management, and interactions with a <strong>MongoDB</strong> database. Below is a detailed breakdown:</p>

      <h4><strong>Technologies Used:</strong></h4>
      <ul>
        <li><strong>Node.js</strong>: Provides a server-side runtime environment.</li>
        <li><strong>Express.js</strong>: Framework for building RESTful APIs.</li>
        <li><strong>MongoDB</strong>: Stores user profiles and saved matches.</li>
        <li><strong>Mongoose</strong>: Handles database interactions with an easy-to-use schema model.</li>
        <li><strong>Celebrate</strong>: Validates request data to ensure consistency.</li>
        <li><strong>CORS</strong>: Allows the frontend to make requests to the backend.</li>
        <li><strong>dotenv</strong>: Manages environment variables securely.</li>
        <li><strong>PM2</strong>: Ensures smooth deployment by managing server processes.</li>
      </ul>`,
      challengesFaced: "One of the biggest challenges was implementing the game modal consistently across different sections without making the code complex or cluttered. I aimed to keep the logic clear and reusable to ensure the modal could work seamlessly throughout the site, whether for live matches or saved games.",
      futureImprovements: "I plan to add a notification feature that emails users before their saved games begin. Additionally, I’d like to introduce a standings or statistics modal accessible from the game modal, providing more in-depth team data such as performance metrics and league standings.",
      finalThoughts: "One of my favorite projects I've worked on to date. I love being able to keep track of my favorite teams and check on the scores live no matter where I am. If you're a soccer fan like me then check it out!",
      videoUrl: "/videos/futbolscores-video.mp4",
      details: "I’m a big soccer fan, so I’m constantly checking different websites and apps to see live scores or the time of an upcoming game. In my experience using the available apps out in the current market is that they’re very cluttered, albeit with useful data, but unnecessary to what I was looking to experience. I just want to know the score and know when the next game is. So I made a clean, simple to use, aesthetic application that users can use to look up their favorite teams, stay up to date on upcoming games, save games to their personal account, and even see the live scores. I also added a Live Now section that displays all the live games going on around the world so people can discover new teams.",
    },
    {
    id: 7,
      title: "St. Louis Men's Soccer",
      deploymentStatus: "inactive" as const,
    demoDevice: "laptop" as const,
      description: "I joined a local soccer club and noticed that their website was super outdated, so I decided to throw together a modernized website for them. The aim was to provide a cleaner, more pleasant layout along with an intuitive admin interface for easy schedule updates and content management. It was a fun experience incorporating all their data and meeting their requirements for a dynamic, user-friendly online presence.",
      backgroundImage: "/images/stlsoccer-image.png", 
      links: {
        "Live Site": "https://www.example-stlmenssoccer.mine.bz/",
        "Frontend Repository": "https://github.com/gillty1995/stl-soccer-website"
      },
      frontendFramework: `<p>The frontend is developed using <strong>Next.js 13</strong> with the new App Router for dynamic routing and server-side rendering. The site is styled with <strong>Tailwind CSS</strong> to ensure a sleek, responsive design across all devices, and <strong>Framer Motion</strong> is used to add smooth, engaging animations.</p>
    
      <h4><strong>Technologies Used:</strong></h4>
      <ul>
        <li><strong>Next.js 13 (App Router)</strong>: Provides dynamic, scalable routing and server-side rendering.</li>
        <li><strong>TypeScript</strong>: Ensures robust, maintainable code with static typing.</li>
        <li><strong>Tailwind CSS</strong>: A utility-first framework for responsive and modern design.</li>
        <li><strong>Framer Motion</strong>: Enhances user interactions with smooth animations.</li>
      </ul>`,
      backendFramework: `<p>The backend is built within Next.js using API routes to handle server-side operations. It leverages Node.js for file-based storage that manages schedule and season data. Integrated admin functionality allows club administrators to securely log in and update schedules and season results with ease.</p>
    
      <h4><strong>Technologies Used:</strong></h4>
      <ul>
        <li><strong>Next.js API Routes</strong>: For building scalable backend functionalities within the same framework.</li>
        <li><strong>Node.js</strong>: Handles file system operations and server-side logic.</li>
        <li><strong>TypeScript</strong>: Provides static typing across the backend codebase.</li>
        <li><strong>File-Based Storage</strong>: Manages schedule and season data using JSON files.</li>
        <li><strong>Admin Authentication</strong>: Secure token-based authentication for managing website content.</li>
      </ul>`,
      challengesFaced: "A fun challenge was implementing the admin features. Ensuring that the admin could easily update the schedule, manage seasons, and post results seamlessly — while maintaining secure authentication — required creative solutions and robust testing.",
      futureImprovements: `
      <ul>
        <li><strong>SEO Optimization</strong>: Enhance the site's search engine ranking to boost online visibility.</li>
        <li><strong>Enhanced Mobile Experience</strong>: Continue refining the mobile layout and performance based on user feedback.</li>
      </ul>`,
      finalThoughts: "Modernizing the club's outdated website was both challenging and rewarding. Integrating dynamic content management with a clean, modern design has not only enhanced the user experience but also provided the club with a platform that’s easier to update and maintain.",
      videoUrl: "/videos/stlmenssoccer-video.mp4",
      details: `<p><strong>St. Louis Men’s Soccer Website</strong> is a modern, responsive platform built for a local soccer club. The website offers a dynamic public-facing interface where fans can view schedules, season results, and club news, along with a secure admin panel for updating content.</p>
      
      <p>This project leverages the powerful features of <strong>Next.js 13</strong> combined with <strong>TypeScript</strong> for enhanced developer productivity and reliability. Styling is handled by <strong>Tailwind CSS</strong>, while <strong>Framer Motion</strong> adds engaging animations throughout the site.</p>

      </ul>`
    },  
    {      
    id: 8,
    title: "Practibot",
    deploymentStatus: "inactive" as const,
    demoDevice: "laptop" as const,
    description: "Ever wanted a music tutor at your fingertips? 🎶 Practibot is here to help you learn and improve your music skills with the power of AI! Designed for musicians and aspiring learners alike, Practibot offers detailed guidance on music theory, composition, and practice techniques through a conversational, user-friendly chatbot.",
    backgroundImage: "/images/practibot-image.png", 
    links: {
      "Live Site": "https://practibot.mine.bz/",
      "Frontend Repository": "https://github.com/gillty1995/practibot-frontend",
      "Backend Repository": "https://github.com/gillty1995/practibot-backend",
    },
    frontendFramework: `<p>Practibot’s frontend provides an intuitive, responsive interface, ensuring that users can interact with the chatbot effortlessly. Built with <strong>React</strong> and <strong>Typescript</strong>, the frontend prioritizes usability and responsiveness.</p>

    <h4><strong>Technologies Used:</strong></h4>
    <ul>
      <li><strong>React</strong>: For a dynamic, component-based architecture.</li>
      <li><strong>Typescript</strong>: Ensures type safety and better code quality.</li>
      <li><strong>TailwindCSS</strong>: Provides sleek, responsive designs with minimal effort.</li>
    </ul>`,
    backendFramework: `<p>Practibot’s backend is built with <strong>Python</strong> and <strong>FastAPI</strong>, leveraging asynchronous programming for efficient handling of user queries.</p>

    <h4><strong>Technologies Used:</strong></h4>
    <ul>
      <li><strong>Python</strong>: For logic, asynchronous processing, and integrations.</li>
      <li><strong>FastAPI</strong>: To build a scalable, high-performance API for the chatbot.</li>
      <li><strong>OpenAI GPT-4</strong>: Powers the chatbot’s intelligent and interactive responses.</li>
      <li><strong>Pytest</strong>: Used to write unit tests and ensure backend reliability.</li>
    </ul>`,
    challengesFaced: "As this was my first project with Python, I had to quickly adapt to its syntax and ecosystem. Learning FastAPI was an exciting challenge, and it provided invaluable insights into asynchronous programming. Also formatting custom tablature required precise string manipulation and error handling, which was both challenging and rewarding.",
    futureImprovements: `
    <ul>
      <li><strong>Expanded Instrument Support</strong>: Adding support for piano, violin, and other instruments to widen Practibot’s audience.</li>
      <li><strong>Audio Feedback</strong>: Introducing text-to-speech capabilities to provide audio responses for improved accessibility.</li>
      <li><strong>Advanced Music Theory Tools</strong>: Including functionalities like key modulation suggestions and rhythm pattern generation.</li>
    </ul>`,
    finalThoughts: "This project was a perfect blend of my love for music and software development. Practibot stands as a testament to my ability to learn new technologies and integrate them into meaningful, real-world applications. If you’re curious about AI, music, or both, check it out! 🎶",
    videoUrl: "/videos/practibot-video.mp4",
    details: `<p><strong>Practibot</strong> combines my passion for music and software engineering to provide a unique platform for learning music. Users can interact with the chatbot to get:</p>

    <ul>
      <li>🎵 <strong>Detailed explanations of music theory concepts.</strong></li>
      <li>🎸 <strong>Guitar and bass tablature for custom chord progressions.</strong></li>
      <li>🤖 <strong>Real-time responses powered by OpenAI’s GPT-4, making learning intuitive and engaging.</strong></li>
    </ul>
    
    <p>With its sleek interface and intelligent backend, Practibot makes music learning accessible to everyone, whether you’re a seasoned musician or just starting out.</p>
    `,
    },
    {
    id: 9,
    title: "FutbolRules",
    deploymentStatus: "inactive" as const,
    demoDevice: "laptop" as const,
    description: "What the heck is an offside rule? What makes a foul a foul? 🤷‍♂️ FutbolRules will help you get accurate, real-time answers to any question about soccer rules using Generative AI. It’s a user-friendly platform where users can input their queries, and the AI-powered backend responds with detailed answers, helping users better understand the intricacies of the game.",
    backgroundImage: "/images/futbolrules-image.png", 
    links: {
       "Live Site": "https://futbolrules.mine.bz/",
       "Frontend Repository": "https://github.com/gillty1995/genai-soccer-assistant",
       "Backend Repository": "https://github.com/gillty1995/genai-soccer-assistant-backend",
    },
    frontendFramework: `<p>The frontend is developed using <strong>React</strong> and <strong>Vite</strong>, providing a dynamic, interactive interface where users can ask questions and get real-time responses. I used <strong>TailwindCSS</strong> for styling to ensure a responsive, mobile-friendly layout. Here’s an overview of how I built the frontend:</p>

    <h4><strong>Technologies Used:</strong></h4>
    <ul>
      <li><strong>React</strong>: Frontend framework for building interactive UIs.</li>
      <li><strong>Vite</strong>: Fast build tool for quicker development iterations.</li>
      <li><strong>TailwindCSS</strong>: Utility-first CSS framework for responsive design.</li>
    </ul>`,
    backendFramework: `<p>The backend for <strong>GenAI Soccer Assistant</strong> is built using <strong>Node.js</strong> and <strong>Express.js</strong>, with integration to OpenAI’s GPT-4 model. The app provides secure endpoints for handling user queries. Here’s how I built it:</p>

    <h4><strong>Technologies Used:</strong></h4>
    <ul>
      <li><strong>Node.js</strong>: Server-side JavaScript runtime.</li>
      <li><strong>Express.js</strong>: Lightweight framework for building RESTful APIs.</li>
      <li><strong>OpenAI GPT-4</strong>: AI model used to generate responses to soccer rule questions.</li>
      <li><strong>Joi</strong>: For input validation to ensure clean and correct data.</li>
      <li><strong>Winston</strong>: Logging requests and errors for debugging and monitoring.</li>
      <li><strong>express-rate-limit</strong>: Prevents brute-force attacks by limiting the rate of incoming requests.</li>
      <li><strong>Helmet</strong>: For securing HTTP headers.</li>
    </ul>`,
    challengesFaced: "A challenge I faced during this project was integrating the AI and ensuring it returned meaningful and accurate answers. Additionally, setting up the correct Nginx configuration for deployment took some time, and I had to troubleshoot several issues to get everything running smoothly in a production environment.",
    futureImprovements: `
    <ul>
      <li><strong>Real-Time Updates</strong>: I’m curious if I can integrate the app with live data to answer questions about ongoing matches or current events in soccer.</li>
      <li><strong>Multi-language Support</strong>: I’d like to add a language option to cater to soccer enthusiasts from different regions.</li>
    </ul>`,
    finalThoughts: "I’m curious if I can integrate the app with live data to answer questions about ongoing matches or current events in soccer. I’d also like to add a language option to cater to soccer enthusiasts from different regions.",
    videoUrl: "/videos/futbolrules-video.mp4",
    details: `<p><strong>GenAI Soccer Assistant</strong>, a tool that leverages the power of Generative AI to answer any question about soccer rules in real-time.</p>

    <p>This app allows users to submit soccer-related questions, and the backend, powered by OpenAI’s GPT-4, generates immediate and accurate responses. The clean interface ensures a user-friendly experience, whether you’re looking up a rule for fun or need to clarify an official decision.</p>
    
    <p>I took this project as an opportunity to learn how to deploy a web application using AWS Cloud.</p>
    
    <h4><strong>Cloud Technologies Used:</strong></h4>
    <ul>
      <li><strong>Amazon EC2 (Elastic Compute Cloud)</strong>: I provisioned virtual servers using EC2 to host the application and handle traffic.</li>
      <li><strong>Firewall Settings</strong>: I configured firewall rules to ensure secure communication between the web server and the internet, ensuring only the necessary ports were open.</li>
      <li><strong>Ubuntu Server</strong>: I used an Ubuntu server for hosting the application, adding additional experience to my skillset with Linux-based environments for deployment.</li>
      <li><strong>Security Groups</strong>: Managed security groups on EC2 to control access and restrict traffic based on IP addresses and ports.</li>
    </ul>`,
    },  
    {
      id: 10,
      title: "Around the U.S.",
      deploymentStatus: "active" as const,
      demoDevice: "laptop" as const,
      description: "Around the U.S. is a responsive web project that adapts seamlessly to different screen sizes and devices. It includes JavaScript-powered interactivity for uploading and saving data to a server. This project was developed using modular components and follows best practices such as the BEM methodology and OOP principles to ensure clean, reusable code.",
      backgroundImage: "/images/aroundtheus-image.png",
      links: {
        "Live Site": "https://gillty1995.github.io/se_project_aroundtheus/",
        "Frontend Repository": "https://github.com/gillty1995/se_project_aroundtheus"
      },
      frontendFramework: `<p>This project was built with vanilla JavaScript and is organized into modular components for easy scalability and maintenance. The design adheres to BEM naming conventions, and all styles are carefully structured to maintain consistency and simplicity.</p>
      
      <h4><strong>Technologies Used:</strong></h4>
      <ul>
        <li><strong>JavaScript</strong>: Provides dynamic functionality and interactivity throughout the project.</li>
        <li><strong>BEM</strong>: Ensures a clear, maintainable CSS structure that aligns with OOP principles.</li>
        <li><strong>CSS</strong>: Custom styles built from scratch, optimized for readability and performance.</li>
      </ul>`,
      backendFramework: `<p>The backend is powered by a lightweight JavaScript API that interacts with a remote server to store and retrieve user data. It includes secure token-based authentication for safe data handling and makes use of asynchronous operations to ensure a smooth user experience.</p>
      
      <h4><strong>Technologies Used:</strong></h4>
      <ul>
        <li><strong>Custom API</strong>: A simple JavaScript-based API for communication with the server.</li>
        <li><strong>Token-Based Authentication</strong>: Ensures that data operations are secure and verified.</li>
      </ul>`,
      challengesFaced: "One of the main challenges was organizing the codebase into reusable components while maintaining a clean and consistent style. Ensuring all data interactions were seamless and properly validated also required careful attention to detail.",
      futureImprovements: `
      <ul>
        <li><strong>Enhanced User Experience</strong>: Add more interactive elements and animations to improve engagement.</li>
        <li><strong>Refined Performance</strong>: Optimize the data fetching and rendering pipeline to reduce load times.</li>
      </ul>`,
      finalThoughts: "Around the U.S. was a rewarding project that allowed me to hone my modular JavaScript skills and create a polished, responsive design. By incorporating OOP and BEM principles, I built a codebase that’s not only functional but also maintainable and scalable.",
      videoUrl: "/videos/aroundtheus-video.mp4",
      details: `<p><strong>Around the U.S.</strong> is a responsive web project designed to display content seamlessly across all popular screen sizes. Using modular JavaScript components, I implemented features that allow users to interact with the interface in a dynamic, intuitive way.</p>
      
      <p>The project structure reflects a commitment to clean code practices, utilizing BEM for consistent styling and OOP principles to ensure maintainability. Through the use of an organized CSS structure and a JavaScript-based API, the site is not only visually appealing but also functional and user-friendly.</p>`
    },
  ];
