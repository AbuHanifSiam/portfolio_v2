/**
 * Project data for the case study grid and detail pages.
 *
 * Shape per project:
 *  id, name, logo, liveUrl, status ('live' | 'handed-over')
 *  tag            short engagement type shown as the card eyebrow
 *  role, months, teamCount, team (string), client, stack, tools
 *  summary        two-sentence card copy
 *  highlights     three {value,label} metrics shown on the card and page header
 *  headline       one-sentence situation statement used as the detail page h1
 *  intro          detail page sub-headline
 *  handover       paragraphs: what was inherited
 *  steps          ordered {title, body}: what changed, in sequence
 *  shippedIntro   paragraph opening the results section
 *  outcomes       {value,label} metrics for the results grid
 *  deliverables   checklist
 *  websiteImages / mobileImages  showcase screenshots with captions
 */
export const projects = [
  {
    id: 'case-easygig',
    name: 'EasyGig',
    logo: '/images/projects/logo-easygig.png',
    liveUrl: 'https://easygigjunk.com/',
    status: 'live',
    tag: 'Rescue',
    role: 'Project Manager',
    roleNote: 'contract, rescue',
    months: 12,
    teamCount: 5,
    team: '2 engineers · 1 UX designer · 1 QA · me',
    client: 'US-based junk removal startup',
    stack: 'GraphQL microservices · React · React Native · CI/CD',
    tools: 'Jira · Confluence · Figma · GitHub',
    summary:
      'Junk-hauling marketplace inherited mid-flight with live bugs driving customers away. Moved the team from loose Kanban to two-week Scrum and stabilised the product.',
    highlights: [
      { value: '85%', label: 'critical bugs cleared in 3 sprints' },
      { value: '40→90%', label: 'sprint completion by sprint 4' },
      { value: '3', label: 'apps shipped: web, iOS, Android' },
    ],
    headline: 'A junk-hauling marketplace that arrived half-built and bleeding customers.',
    intro:
      'Twelve months as the contract project manager for a US client. Inherited mid-flight, stabilised in three sprints, then shipped the web storefront and two mobile apps on a two-week cadence.',
    headerMetrics: [
      { value: '85%', label: 'of critical and high-severity bugs closed within the first 3 sprints' },
      { value: '40 → 90%', label: 'sprint completion rate by sprint 4, after moving from Kanban to Scrum' },
      { value: '60%', label: 'reduction in weekly customer churn after the stabilised release' },
      { value: '3', label: 'apps shipped: web storefront, customer app, hauler app' },
    ],
    handoverTitle: 'Many features started, none finished, and live bugs driving bounce.',
    handover: [
      'EasyGig came to me from a previous team that had opened work on several features in parallel and completed none of them. Customers were hitting scheduling bugs on the live site, bounce rates were high, and the client was watching bookings fall each week.',
      'The work ran on an unstructured Kanban board with no sprint, no definition of done, and no single view of what was actually in progress. The first priority was not new features. It was to stop losing customers, understand the codebase, and give the client a delivery rhythm they could trust.',
    ],
    stepsTitle: 'A rescue protocol, in order.',
    stepsIntro:
      'These ran as a sequence, each one gating the next. Skipping ahead to feature work before the cadence held was the mistake the previous team had made.',
    steps: [
      {
        title: 'Technical audit and triage',
        body: 'Inventoried every in-progress feature and ranked live bugs by customer impact. Engineering focus moved entirely to the scheduling and payment defects that were causing drop-off.',
      },
      {
        title: 'Kanban to Scrum',
        body: 'Rebuilt the Jira backlog from scratch, set two-week sprints with a written definition of done, and ran daily standups. The client got a sprint review every other Friday instead of ad-hoc updates.',
      },
      {
        title: 'Design signed off before development',
        body: 'Logic changes driven by live feedback had to be finalised in Figma before entering a sprint. This closed the scope creep that had kept features perpetually open.',
      },
      {
        title: 'Edge cases mapped with engineering',
        body: 'Sat with the engineers to map haul scheduling, pricing and payout flows end to end, so QA had explicit test cases before each release instead of discovering gaps in production.',
      },
    ],
    shippedTitle: 'A stable platform and a business that could count on it.',
    shippedIntro:
      'Once the cadence held, the platform started producing the numbers the client had been waiting for. Bookings returned to a steady seven to ten hauls a week with a sustainable per-haul revenue floor above $150, and the weekly hauler payroll went from manual processing to fully automated with zero payout errors.',
    outcomes: [
      { value: '7–10', label: 'hauls booked per week once scheduling bugs were resolved' },
      { value: '$150+', label: 'minimum per-haul value after repackaging services and pricing' },
      { value: '100%', label: 'of weekly hauler payroll automated, manual payouts eliminated' },
      { value: '0', label: 'payout errors after automation went live' },
    ],
    deliverables: [
      'Prioritised product backlog in Jira',
      'Sprint cadence: planning, standups, retros, reviews',
      'GraphQL-based microservices layer',
      'Mobile-first responsive storefront',
      'Automated CI/CD pipeline',
      'Customer and hauler mobile apps',
    ],
    websiteImages: [
      { src: '/images/projects/case-easygig-desktop-landing.png', caption: 'Landing page and instant quote flow' },
      { src: '/images/projects/case-easygig-desktop-services.png', caption: 'Service packages and pricing' },
      { src: '/images/projects/case-easygig-desktop-haul-details.png', caption: 'Haul details, the screen where the scheduling bugs used to live' },
      { src: '/images/projects/case-easygig-desktop-haul-items.png', caption: 'Itemised haul contents' },
      { src: '/images/projects/case-easygig-desktop-scheduled.png', caption: 'Scheduled hauls overview' },
    ],
    mobileImages: [
      { src: '/images/projects/case-easygig-mobile-overdue-alert.png', caption: 'Overdue haul alert' },
      { src: '/images/projects/case-easygig-mobile-active-hauls.png', caption: 'Active hauls' },
      { src: '/images/projects/case-easygig-mobile-notifications.png', caption: 'Real-time notifications' },
      { src: '/images/projects/case-easygig-mobile-haul-details.png', caption: 'Haul details' },
      { src: '/images/projects/case-easygig-mobile-incomplete-hauls.png', caption: 'Incomplete hauls' },
    ],
    mobileCaption: 'Hauler app: active hauls, haul details, and the real-time notifications that replaced phone calls.',
  },
  {
    id: 'case-ops4team',
    name: 'Ops4Team',
    logo: '/images/projects/logo-ops4.png',
    liveUrl: 'https://ops4.6sensehq.com/sign-in',
    status: 'live',
    tag: 'Zero to launch · Product Owner',
    role: 'Product Owner',
    roleNote: 'initiation to launch',
    months: 12,
    teamCount: 11,
    team: '2 frontend · 2 backend · 2 QA · 2 UX · 2 coordinators · me',
    client: '6sense (internal)',
    stack: 'React · NestJS · desktop activity tracker · Jira API',
    tools: 'Jira · Confluence · Figma',
    summary:
      'Internal operations platform replacing four paid tools: time tracking, Jira metrics, HR leave and payroll in one executive dashboard. I owned it from SRS to launch.',
    highlights: [
      { value: '40+', label: 'daily users in month one' },
      { value: '4 → 1', label: 'third-party tools consolidated' },
      { value: '6', label: 'modules shipped on plan' },
    ],
    headline: 'Four paid tools, no single source of truth, and an executive team flying blind.',
    intro:
      'Twelve months as product owner on an internal platform built from scratch: time tracking, Jira performance metrics, HR leave and payroll, brought into one dashboard for engineering, HR and leadership.',
    headerMetrics: [
      { value: '40+', label: 'active daily users across engineering, HR and executives in the first month' },
      { value: '4 → 1', label: 'fragmented third-party tools replaced by one proprietary platform' },
      { value: '3×', label: 'faster weekly reporting, from ~3 hours of manual aggregation to instant' },
      { value: '99%+', label: 'accuracy reconciling automated time tracking against payroll' },
    ],
    handoverTitle: 'Management had the data, spread across tools that did not talk to each other.',
    handover: [
      'Employee time tracking, project status and HR leave lived in separate subscriptions with separate logins. Producing a weekly status report meant someone spending an afternoon copying numbers between them.',
      'The brief was to architect a proprietary internal platform from scratch that could handle everything from developer idle-time at the micro level to portfolio health at the executive level, securely and in one place.',
    ],
    stepsTitle: 'From executive discovery to a unified build.',
    stepsIntro:
      'I led the full lifecycle from discovery to deployment. Each stage produced a written artefact the next one depended on.',
    steps: [
      {
        title: 'Executive discovery and SRS',
        body: 'Ran requirements sessions with the CTO and HR leadership and translated them into a developer-ready Software Requirements Specification.',
      },
      {
        title: 'Complex logic facilitation',
        body: 'Facilitated architecture sessions with senior engineers to define how desktop tracker data would merge with Jira performance metrics.',
      },
      {
        title: 'Agile build orchestration',
        body: 'Configured the Jira workspace and ran strict two-week Scrum sprints to keep the React and NestJS teams aligned on one release train.',
      },
      {
        title: 'Feature consolidation',
        body: 'Coordinated the integration of project dashboards, time-tracking APIs and HR modules into a single UI with role-based access control.',
      },
    ],
    shippedTitle: 'One platform, adopted in the first month.',
    shippedIntro:
      'The platform launched on schedule and replaced the paid tools outright. Six core modules shipped within the planned timeline with no scope overrun.',
    outcomes: [
      { value: '6', label: 'core modules shipped within the planned timeline' },
      { value: '0', label: 'scope overruns across the build' },
      { value: '100%', label: 'of operational workflows consolidated into one platform' },
      { value: '1', label: 'executive dashboard with real-time portfolio health and utilisation' },
    ],
    deliverables: [
      'Software Requirements Specification (SRS)',
      'Unified executive dashboard (React + NestJS)',
      'Desktop activity tracker integration layer',
      'Jira performance metrics aggregation engine',
      'HR leave management and payroll module',
      'Role-based access control (RBAC)',
    ],
    websiteImages: [
      { src: '/images/projects/case-ops4team-desktop-1.png', caption: 'Executive dashboard' },
      { src: '/images/projects/case-ops4team-desktop-2.png', caption: 'Team utilisation view' },
      { src: '/images/projects/case-ops4team-desktop-3.png', caption: 'Project status board' },
      { src: '/images/projects/case-ops4team-desktop-4.png', caption: 'Time tracking reconciliation' },
      { src: '/images/projects/case-ops4team-desktop-5.png', caption: 'HR leave management' },
    ],
    mobileImages: [],
  },
  {
    id: 'case-jeter-ai',
    name: 'Jeter AI',
    logo: '/images/projects/logo-jeter-ai.png',
    liveUrl: 'https://jeter.ai/',
    status: 'live',
    tag: 'Zero to launch · Product Owner',
    role: 'Project Coordinator',
    roleNote: 'concept to launch',
    months: 6,
    teamCount: 5,
    team: '1 frontend · 1 backend · 1 QA · 1 UI/UX designer · me',
    client: 'US-based startup',
    stack: 'WebRTC video · microservices backend · AI compatibility engine',
    tools: 'Jira · Figma · GitHub',
    summary:
      'Speed-dating events moved online: compatibility scoring, organiser dashboard and live video with AI conversation prompts. Coordinated a five-person team from concept to launch.',
    highlights: [
      { value: '12', label: 'sprints, no scope overrun' },
      { value: '20–30', label: 'participants per live event' },
      { value: '7', label: 'deliverables, all launched' },
    ],
    headline: 'In-person speed dating, rebuilt as an online product with an AI in the room.',
    intro:
      'Six months coordinating a lean five-person team from the founder’s concept to a launched platform: event management for organisers, compatibility testing for participants, and live video dates with AI-suggested conversation prompts.',
    headerMetrics: [
      { value: '12', label: 'two-week sprints completed with zero scope overruns' },
      { value: '90%+', label: 'sprint completion velocity maintained throughout' },
      { value: '20–30', label: 'participants per virtual event, matching the in-person format' },
      { value: '7', label: 'planned deliverables, all shipped within the 6-month window' },
    ],
    handoverTitle: 'A popular format with a hard ceiling.',
    handover: [
      'In the US, speed dating events put 20 to 30 people through rapid five-minute conversations to find a match. They work, but they are limited by geography and room size, and participants get no data to go on beyond gut instinct in a five-minute window.',
      'Jeter AI set out to bring the whole format online: compatibility analysis before the event, intelligent conversation assistance during it, and scalable event management for organisers across the country.',
    ],
    stepsTitle: 'Mapping a real-world ritual into a product.',
    stepsIntro:
      'I coordinated end-to-end delivery. The sequence mattered because the video module depended on the compatibility engine, which depended on getting the event flow right first.',
    steps: [
      {
        title: 'Requirements discovery and event flow mapping',
        body: 'Worked with the founder to map the physical event into user journeys for organisers (create, schedule, manage) and participants (register, test, join sessions).',
      },
      {
        title: 'Compatibility engine coordination',
        body: 'Facilitated the design of a structured assessment with a shareable link, where the engine cross-analyses two sets of answers into a score with shared traits and values.',
      },
      {
        title: 'AI-assisted video chat integration',
        body: 'Coordinated the WebRTC one-on-one module, where compatibility results drive real-time prompts: questions, topics and icebreakers tailored to the pairing.',
      },
      {
        title: 'Sprint management and QA orchestration',
        body: 'Ran two-week sprints with daily standups and coordinated test cycles across the engine, the video infrastructure and the event flows ahead of launch.',
      },
    ],
    shippedTitle: 'Launched complete, on time, on budget.',
    shippedIntro:
      'The full matchmaking ecosystem shipped inside the six-month timeline: event creation, registration, compatibility testing and live AI-assisted video dating, on an architecture that handles concurrent sessions and real-time inference.',
    outcomes: [
      { value: 'Live', label: 'AI scoring engine producing compatibility percentages with trait breakdowns' },
      { value: 'Live', label: 'in-session AI prompts suggesting context-aware questions during video dates' },
      { value: 'On time', label: 'all planned features across 12 sprints with zero scope overruns' },
      { value: 'Scalable', label: 'WebRTC plus microservices supporting concurrent sessions without degradation' },
    ],
    deliverables: [
      'AI compatibility scoring engine',
      'Event organiser dashboard with scheduling and attendee management',
      'Real-time one-on-one video chat module (WebRTC)',
      'Compatibility test builder with shareable links',
      'AI-driven conversation prompts during video chat',
      'User registration and event discovery portal',
      'Post-event match results and analytics dashboard',
    ],
    websiteImages: [
      { src: '/images/projects/case-jeter-ai-desktop-home.png', caption: 'Home and event discovery' },
      { src: '/images/projects/case-jeter-ai-desktop-match-profile.png', caption: 'Match profile' },
      { src: '/images/projects/case-jeter-ai-desktop-match-result.png', caption: 'Compatibility result with trait breakdown' },
      { src: '/images/projects/case-jeter-ai-desktop-speed-dating.png', caption: 'Live speed-dating session' },
      { src: '/images/projects/case-jeter-ai-desktop-analytics.png', caption: 'Organiser analytics' },
    ],
    mobileImages: [],
  },
  {
    id: 'case-6sense',
    name: '6sense website',
    logo: '/images/projects/logo-6sense.png',
    liveUrl: 'https://www.6sensehq.com/',
    status: 'handed-over',
    tag: 'Marketing site · Product Owner',
    role: 'Product Owner',
    roleNote: 'discovery to handover',
    months: 4,
    teamCount: 7,
    team: '1 remote BA · 1 backend · 1 frontend · 1 QA · 1 UI/UX · 1 SEO · me',
    client: '6sense (internal)',
    stack: 'Next.js · headless CMS · Google Analytics · Hotjar',
    tools: 'Jira · Confluence · Figma',
    summary:
      'A services firm with no web presence. Ran discovery, information architecture and a Next.js plus headless CMS build, then handed the site to marketing with no developer dependency.',
    highlights: [
      { value: '90+', label: 'Lighthouse on core pages' },
      { value: '5+', label: 'keywords on page one in 3 months' },
      { value: '0', label: 'dev tickets needed to publish' },
    ],
    headline: 'A technical services firm with no website, losing bids to firms that had one.',
    intro:
      'Four months as product owner for 6sense’s first digital presence: discovery with leadership, information architecture for lead conversion, a Next.js and headless CMS build, and a handover that left marketing fully independent.',
    headerMetrics: [
      { value: '90+', label: 'Lighthouse scores for performance, accessibility and SEO on all core pages' },
      { value: '5+', label: 'target service keywords on page one of Google within 3 months' },
      { value: '6 wks', label: 'to the first qualified inbound inquiries attributed to organic search' },
      { value: '50%', label: 'less pitch preparation time for sales with a shareable case study portfolio' },
    ],
    handoverTitle: 'No website, no portfolio, no inbound.',
    handover: [
      '6sense had no company website, no digital portfolio and no structured way to show expertise to prospective clients in the US and Europe. The sales team had no collateral for outbound, inbound leads did not exist, and competitive bids were going to firms with stronger visibility.',
      'The goal was a site that worked as both a marketing engine and a credibility anchor for enterprise client acquisition, built from scratch and maintainable without developers.',
    ],
    stepsTitle: 'Discovery, architecture, build, launch.',
    stepsIntro:
      'I owned the end-to-end delivery. Messaging came first, because the information architecture and the SEO plan both depended on it.',
    steps: [
      {
        title: 'Stakeholder discovery and content strategy',
        body: 'Ran workshops with leadership to define the brand narrative, US and European audience personas, and the service differentiators that shaped the messaging architecture.',
      },
      {
        title: 'Information architecture and UX',
        body: 'Worked with the UI/UX designer to map user journeys for lead conversion: service pages, case studies and calls to action structured for engagement.',
      },
      {
        title: 'Agile build management',
        body: 'Ran two-week sprints with a Next.js frontend and headless CMS backend, a prioritised backlog, and weekly stakeholder demos.',
      },
      {
        title: 'SEO and launch optimisation',
        body: 'Partnered with the SEO specialist on technical SEO, schema markup, Core Web Vitals, keyword-targeted content and analytics instrumentation before go-live.',
      },
    ],
    shippedTitle: 'A storefront the business could run on its own.',
    shippedIntro:
      'The site launched on schedule and started driving business development within weeks. Because every page is CMS-managed, marketing publishes without a developer in the loop.',
    outcomes: [
      { value: '1st', label: 'digital storefront for 6sense in the US and European markets' },
      { value: 'Inbound', label: 'qualified inquiries within six weeks, attributed to organic search' },
      { value: '0', label: 'developer involvement needed for marketing to publish content' },
      { value: '90+', label: 'Lighthouse across performance, accessibility and SEO' },
    ],
    deliverables: [
      'Fully responsive corporate website (Next.js + CMS)',
      'SEO strategy and implementation, on-page and technical',
      'Service portfolio pages with case study showcases',
      'Lead capture forms with CRM integration',
      'Blog and thought leadership content hub',
      'Analytics dashboard (Google Analytics + Hotjar)',
    ],
    websiteImages: [
      { src: '/images/projects/case-6sense-desktop-hero.png', caption: 'Homepage hero' },
      { src: '/images/projects/case-6sense-desktop-menu.png', caption: 'Service navigation' },
      { src: '/images/projects/case-6sense-desktop-blog.png', caption: 'Blog and thought leadership hub' },
      { src: '/images/projects/case-6sense-desktop-contact.png', caption: 'Lead capture' },
    ],
    mobileImages: [],
  },
];

export function getProject(id) {
  return projects.find((p) => p.id === id) ?? null;
}

export function getNextProject(id) {
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return null;
  return projects[(index + 1) % projects.length];
}

export function toDisplayDomain(url) {
  if (!url) return '';
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
}
