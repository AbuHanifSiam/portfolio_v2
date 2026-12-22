/**
 * Project data for the case study grid and detail pages.
 *
 * Shape per project:
 *  id, name, logo, liveUrl, status ('live' | 'handed-over')
 *  tag            short engagement type shown as the card eyebrow
 *  role, period, teamCount, team (string), client, stack, tools
 *  summary        two-sentence card copy
 *  highlights     three {value,label} metrics shown on the card
 *  headerMetrics  four {value,label} metrics shown beside the headline
 *  glance         optional {problem, action, result}: the 30-second version
 *  headline       one-sentence situation statement used as the detail page h1
 *  intro          detail page sub-headline
 *  handover       paragraphs: what was inherited
 *  steps          ordered {title, body}: what changed, in sequence
 *  shippedIntro   paragraph opening the results section
 *  contribution   optional {title, intro, steps: {title, body, images?}}: work that was mine.
 *                 If any step has images, they replace the screenshot gallery, so the page has one set of images.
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
    roleNote: 'client-facing, via 6sense HQ',
    period: 'Dec 2025 → present',
    teamCount: 5,
    team: '2 engineers · 1 UX designer · 1 QA · me',
    client: 'US-based junk removal startup',
    stack: 'GraphQL microservices · React · React Native · CI/CD',
    tools: 'Jira · Confluence · Figma · GitHub · PostHog',
    summary:
      'The client believed this junk-hauling marketplace was about 80% built. My audit found only the main booking flow worked. I paused the backlog and fixed what was live first.',
    highlights: [
      { value: '85%', label: 'critical bugs cleared in 3 sprints' },
      { value: '40→90%', label: 'sprint completion by sprint 4' },
      { value: '3', label: 'apps shipped: web, iOS, Android' },
    ],
    headline: 'A junk-hauling marketplace that arrived half-built and bleeding customers.',
    intro:
      'I took over from another team, stabilised the product in three sprints, and we shipped the web storefront and two mobile apps.',
    glance: {
      problem: 'The client thought the product was 80% built. Only the booking flow worked, and customers were leaving.',
      action: 'Fixed what was live first, moved the team to two-week sprints, then used PostHog to find where bookings were being lost.',
      result: 'Sprint completion rose from 40% to 90%. The revised booking flow is live, and customers are coming back.',
    },
    headerMetrics: [
      { value: '85%', label: 'of critical and high-severity bugs closed within the first 3 sprints' },
      { value: '40 → 90%', label: 'sprint completion rate by sprint 4' },
      { value: '7–10', label: 'hauls booked per week once scheduling bugs were resolved' },
      { value: '100%', label: 'of weekly hauler payroll automated, with zero payout errors' },
    ],
    handoverTitle: 'The client thought it was 80% done. Only booking worked.',
    handover: [
      'EasyGig came to me from another team with many features started. Our audit showed most were frontend only: screens with nothing working behind them. The one exception was the main booking flow, and customers found that hard to use.',
      'Scheduling bugs were live, bookings were falling each week, and no one had a single view of what was in progress. The first priority was to stop losing customers, not to build more.',
    ],
    stepsTitle: 'How we got delivery back on track.',
    stepsIntro: 'In this order, because each step depended on the one before.',
    steps: [
      { title: 'Audit what was really built', body: 'Checked for working functionality, not finished screens, and ranked live bugs by customer impact.' },
      { title: 'Fix what is live before building more', body: 'Held the feature backlog. Visible progress slowed, but customers got a product they could rely on.' },
      { title: 'Move from Kanban to Scrum', body: 'Two-week sprints, a written definition of done, and a client review every other Friday.' },
      { title: 'Sign off design before development', body: 'Changes were finalised in Figma before entering a sprint, which stopped features staying open forever.' },
      { title: 'Map edge cases with engineering', body: 'Worked through scheduling, pricing and payouts together, so QA had test cases before each release.' },
    ],
    shippedTitle: 'A stable platform and a business that could count on it.',
    shippedIntro: 'Bookings returned to a steady weekly rhythm, and each haul now brings in at least $150.',
    contribution: {
      title: 'I found why customers left at the last step, and designed the fix.',
      intro: 'Alongside running delivery, this is one problem I took on hands-on, working with the business, our UX designer and our two engineers.',
      steps: [
        {
          title: 'I found where customers were leaving',
          body: 'Booking conversion had dropped. PostHog showed people reaching the end of the booking flow and turning back. I took this to the business, and we agreed to reorder the flow.',
        },
        {
          title: 'I designed a way to come back',
          body: 'EasyGig had no way to pause a booking, so I designed “Save & finish later” for desktop, tablet and mobile, including what happens when a link expires or the price, items or service area change.',
          images: [
            { src: '/images/projects/case-easygig-design-save-later-modal.png', caption: 'Customers choose email or text, and get a link back to their booking.' },
            { src: '/images/projects/case-easygig-design-save-later-price-change.png', caption: 'If the price changed while they were away, the page says so before they continue.' },
          ],
        },
        {
          title: 'I helped build it',
          body: 'I contributed frontend updates to the production code with our engineers. I have also designed for the admin portal and the hauler app.',
        },
        {
          title: 'Customers are finishing bookings again',
          body: 'The revised flow and “Save & finish later” are both live, and customers are coming back. The business has since approved several more of my proposals, and those are live too.',
        },
      ],
    },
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
      { src: '/images/projects/case-easygig-desktop-services.png', caption: 'Choosing junk removal or donation pickup' },
      { src: '/images/projects/case-easygig-desktop-haul-details.png', caption: 'Haul details, the screen where the scheduling bugs used to live' },
      { src: '/images/projects/case-easygig-desktop-haul-items.png', caption: 'Itemised haul contents' },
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
    tag: 'Internal platform',
    role: 'Product Owner',
    roleNote: 'now guiding the interns who run it',
    period: 'Jun 2025 → present',
    teamCount: 11,
    team: '2 frontend · 2 backend · 2 QA · 2 UX · 2 coordinators · me',
    client: '6sense HQ (internal)',
    stack: 'React · NestJS · desktop time tracker · Jira API',
    tools: 'Jira · Confluence · Figma',
    summary:
      'One internal platform for attendance, leave, time logs, performance and code health. Two of its main features were my idea, and it replaced paid tools that charged per repository.',
    highlights: [
      { value: '40+', label: 'people using it every day' },
      { value: '$100', label: 'a month saved on paid tools' },
      { value: '3 hrs → 0', label: 'to build the weekly report' },
    ],
    headline: 'Paid tools that charged per repository, and no way to see how anyone was performing.',
    intro:
      'I joined 6sense as an intern and became product owner of its internal operations platform. I ran the requirements sessions, took it live, and now guide the interns who build it.',
    glance: {
      problem: 'Company data was split across paid tools. Code checks were charged per repository, and there was no way to track performance.',
      action: 'Proposed bringing code quality and performance tracking in-house, ran the requirements, and took the platform live.',
      result: 'More than 40 people use it every day. Four paid tools, about $100 a month, are no longer needed, and the weekly report no longer takes an afternoon.',
    },
    headerMetrics: [
      { value: '40+', label: 'people across engineering, HR and leadership using it every day' },
      { value: '$100', label: 'a month saved on four paid tools: two replaced, two we no longer need to buy' },
      { value: '3 hrs → 0', label: 'to build the weekly status report, now generated automatically' },
      { value: '5', label: 'live areas: attendance, leave, time logs, performance and code health' },
    ],
    handoverTitle: 'The data existed, but it was scattered and expensive.',
    handover: [
      'Attendance, leave, time logs and code checks lived in separate tools with separate logins. Building the weekly status report meant someone spending about three hours copying numbers between them.',
      'Codacy, our code-quality tool, had to be connected and paid for repository by repository. And there was no reliable way to see how each person was performing.',
    ],
    contribution: {
      title: 'I proposed the two features that made the platform worth building.',
      intro: 'Alongside running delivery, I shaped what we built. These two features started as my proposals, and I researched competing tools to shape them.',
      steps: [
        {
          title: 'I proposed in-house code quality',
          body: 'Codacy charged for each repository we connected. I proposed building repository health into Ops4Team instead: pull requests, security and code quality for every repository, with no per-repository fee.',
        },
        {
          title: 'I proposed performance tracking',
          body: 'We had no way to see how anyone was performing. I proposed scoring each person on the work they complete, so everyone can see their own score and how it is trending.',
        },
        {
          title: 'I studied competing tools',
          body: 'I researched HR and performance-tracking products and used what I learned to shape our requirements.',
        },
        {
          title: 'Both features are live',
          body: 'People check their own performance, and every repository has a health view. We replaced Codacy and our HR tool, avoided buying two more, and save about $100 a month.',
        },
      ],
    },
    stepsTitle: 'From requirements to a live platform.',
    stepsIntro: 'In this order, because each stage produced the document the next one needed.',
    steps: [
      { title: 'Run the requirements sessions', body: 'Worked with the CTO and HR leadership, and wrote it up as a specification developers could build from.' },
      { title: 'Plan how the data fits together', body: 'Worked with senior engineers on combining desktop time-tracker data with Jira work data.' },
      { title: 'Run two-week sprints', body: 'Set up Jira and kept the frontend and backend teams on one release plan.' },
      { title: 'Take it live, then hand it on', body: 'Launched with role-based access. Today I guide the interns on what to build next, the business requirements and the design.' },
    ],
    shippedTitle: 'One platform people use every day.',
    shippedIntro: 'People check in and out, apply for leave, log their time and see their own performance in one place.',
    deliverables: [
      'Software requirements specification',
      'Attendance with daily check-in and check-out',
      'Leave balances and applications',
      'Time logs from our own desktop tracker',
      'Performance scores based on completed work',
      'Repository health: pull requests, security and code quality',
      'Role-based access control',
    ],
    websiteImages: [
      { src: '/images/projects/case-ops4team-leave.png', caption: 'Leave balances, and applying for leave' },
      { src: '/images/projects/case-ops4team-desktop-1.png', caption: 'Projects list with team size and status' },
      { src: '/images/projects/case-ops4team-desktop-2.png', caption: 'Pull request size, benchmarked per project' },
      { src: '/images/projects/case-ops4team-desktop-3.png', caption: 'Code quality overview for a repository' },
      { src: '/images/projects/case-ops4team-desktop-4.png', caption: 'Code quality rules, with the missing ones listed' },
    ],
    mobileImages: [],
  },
  {
    id: 'case-jeter-ai',
    name: 'Jeter AI',
    logo: '/images/projects/logo-jeter-ai.png',
    liveUrl: 'https://jeter.ai/',
    status: 'live',
    tag: 'Zero to launch',
    role: 'Project Manager',
    roleNote: 'client-facing, via 6sense HQ',
    period: 'Jan → Jun 2026',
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
    tag: 'Marketing site',
    role: 'Product Owner',
    roleNote: 'discovery to handover',
    period: 'Jul → Nov 2025',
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
      'Five months as product owner for 6sense’s first digital presence: discovery with leadership, information architecture for lead conversion, a Next.js and headless CMS build, and a handover that left marketing fully independent.',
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

/** Work under way that has no results to publish yet, so no case study page. */
export const currentProject = {
  name: 'Charge On Site',
  role: 'Project Manager',
  period: 'Nov 2026 → present',
  summary:
    'One of the longest-running products at 6sense HQ, about four years old. I joined in November 2026 to get it back on track, keeping security and feature work moving together.',
};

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
