// Single source of truth for Pitchpath company facts and shared copy.

export const company = {
  name: 'Pitchpath',
  domain: 'pitchpath.space',
  url: 'https://www.pitchpath.space',
  email: 'hameedah@pitchpath.space',
  linkedin: 'https://www.linkedin.com/company/pitch-path',
  foundingYear: 2026,
  tagline: 'Phone-based player development for football academies',
  slogan: 'Train, track and showcase players with just a phone.',
  positioning:
    'Pitchpath helps grassroots football academies in Nigeria train, track and showcase their players with just a phone: AI measures standard drills from video, every player gets a progress profile, and coaches get weekly sessions aimed at their squad’s weakest skills.',
  shortDescription:
    'Pitchpath measures standard football drills from phone video and turns them into player progress profiles and weekly training plans for youth academies.',
  status: 'Pitchpath is in development and accepting pilot academies.',
  statusPill: 'Early access open · Product in development',
}

export const founders = [
  {
    name: 'Hameedah Abdulhakeem',
    title: 'Founder & CEO',
    initials: 'HA',
    email: 'hameedah@pitchpath.space',
    bio: 'Founded Pitchpath in 2026 to give Nigerian youth football academies reliable, phone-based records of how their players develop.',
    owns: ['Product and drill protocol', 'Academy pilots', 'Player safety and consent design'],
  },
]

export const nav = [
  { label: 'Product', to: '/product' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Technology', to: '/technology' },
  { label: 'Safety', to: '/security' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Team', to: '/about#team' },
]

export const footerColumns = [
  { title: 'Product', links: [
    { label: 'Platform overview', to: '/product' },
    { label: 'How it works', to: '/how-it-works' },
    { label: 'Live demo', to: '/demo' },
    { label: 'Pricing', to: '/pricing' },
  ] },
  { title: 'Solutions', links: [
    { label: 'Football academies', to: '/solutions#academies' },
    { label: 'Schools', to: '/solutions#schools' },
    { label: 'Leagues & tournaments', to: '/solutions#leagues' },
    { label: 'Clubs & scouts (later)', to: '/solutions#scouts' },
  ] },
  { title: 'Company', links: [
    { label: 'About', to: '/about' },
    { label: 'Team', to: '/about#team' },
    { label: 'Technology', to: '/technology' },
    { label: 'Safety & privacy', to: '/security' },
    { label: 'Contact', to: '/contact' },
  ] },
  { title: 'Legal', links: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
  ] },
]

export const audiences = ['Private football academies', 'Schools with football programmes', 'Youth leagues', 'Tournament organisers', 'Coaches of players aged 10–18', 'Lagos · Abuja · South-West']

export const modules = [
  {
    id: 'drill-capture',
    name: 'Drill Capture',
    stage: 'In development',
    icon: 'Video',
    short: 'Film standard drills on a phone; AI measures times, touches and accuracy.',
    what: 'Guides the coach through six standard drills: 10 m and 30 m sprint, slalom dribble, passing at a target, juggling and first touch. AI measures time, touches and accuracy from phone video and flags clips it isn’t confident about.',
    benefit: 'Objective numbers from a testing day, with no cameras, tags or wearables to buy.',
    who: 'Coaches',
    step: 'Set up, record and measure steps.',
  },
  {
    id: 'player-progress',
    name: 'Player Progress',
    stage: 'In development',
    icon: 'TrendingUp',
    short: 'A profile per player with skill scores over time, compared within their age group.',
    what: 'A profile for each player with drill results and skill scores over time, compared with the academy’s own age group, plus the coach’s notes. Parents can see their own child’s progress if the academy turns this on.',
    benefit: 'Academies can show parents and partners real progress instead of impressions.',
    who: 'Coaches, academy directors, parents',
    step: 'Profiles update step.',
  },
  {
    id: 'session-planner',
    name: 'Session Planner',
    stage: 'In development',
    icon: 'CalendarCheck',
    short: 'Each week, 2 or 3 suggested sessions aimed at the squad’s weakest skills.',
    what: 'Each week, suggests 2 or 3 training sessions aimed at the squad’s weakest measured skills, for example “U13 first touch below last month: try these 3 drills”. The coach accepts, edits or ignores them.',
    benefit: 'Testing feeds training, so measurement improves players instead of only grading them.',
    who: 'Coaches',
    step: 'Plan training step.',
  },
  {
    id: 'verified-showcase',
    name: 'Verified Showcase',
    stage: 'Roadmap',
    icon: 'BadgeCheck',
    short: 'Consented profiles shared with a named club or scout by expiring link.',
    what: 'A shareable profile with measured scores, linked clips and coach comments, released only with both academy and parent consent, to a named club or scout, by a private link that expires.',
    benefit: 'Scouts see results they can check against the clip, and families stay in control.',
    who: 'Academies, scouts, clubs',
    step: 'Showcase step (optional).',
  },
]

export const steps = [
  { n: 1, name: 'Set up', icon: 'Smartphone', text: 'The coach places 4 cones using the app’s layout guide and props the phone on a tripod or a water bottle. The app checks the framing before recording.' },
  { n: 2, name: 'Record the drills', icon: 'Video', text: 'Players do each drill one at a time. The coach taps the player’s name, then records. No tags or wearables are needed.' },
  { n: 3, name: 'AI measures', icon: 'Timer', text: 'Pitchpath tracks the player and the ball, then records sprint times, dribble time, touches and passes on target. Low-confidence clips are flagged for the coach to check or re-record.' },
  { n: 4, name: 'Profiles update', icon: 'TrendingUp', text: 'Each player’s scores are added to their history and compared with the academy’s own age group. Parents can see their child’s progress if the academy turns this on.' },
  { n: 5, name: 'Plan training', icon: 'CalendarCheck', text: 'The coach gets 2 or 3 suggested sessions aimed at the squad’s weakest areas, and accepts, edits or ignores them.' },
  { n: 6, name: 'Showcase (optional)', icon: 'BadgeCheck', text: 'When the academy and a parent both agree, a player’s verified profile can be shared by private link with a named club or scout. The link expires.' },
]

export const segments = [
  {
    id: 'academies', name: 'Private football academies', sub: 'The first customers, in Lagos, Abuja and the South-West', icon: 'Trophy',
    who: 'Academies working with players aged 10 to 18 that charge families fees and want players to progress and be seen.',
    problem: 'Coaches judge progress by eye and keep few records, so academies can’t show parents or partners real progress.',
    use: 'Run a monthly testing day on a phone, follow every player’s profile, and use the weekly Session Planner to target squad weaknesses.',
    benefit: 'Better coaching decisions and a credible record of development to share with parents.',
  },
  {
    id: 'schools', name: 'Schools with football programmes', sub: 'Secondary schools and sports-focused schools', icon: 'School',
    who: 'Schools that run football teams and want structured development for their students.',
    problem: 'There is no consistent record of a student’s football development to support sports scholarship applications.',
    use: 'Test each term, keep profiles per student, and share progress with parents.',
    benefit: 'Structured development and records that support scholarship conversations.',
  },
  {
    id: 'leagues', name: 'Youth leagues & tournament organisers', sub: 'Events that bring many academies together', icon: 'Users',
    who: 'Organisers of youth leagues and tournaments.',
    problem: 'Talent at events is seen once, by whoever happens to be watching, and then lost.',
    use: 'Run standard testing days at events so every participant leaves with a measured profile (League plan).',
    benefit: 'A reason for academies to attend, and a fairer view of every participant.',
  },
  {
    id: 'scouts', name: 'Clubs & scouts (later)', sub: 'Viewing consented profiles', icon: 'Search',
    who: 'Clubs and scouts looking for verified information on young players.',
    problem: 'Highlight videos from players and agents are edited and can’t be verified or compared.',
    use: 'At first, view profiles shared with them by private link at no cost. A paid tier to search consented profiles across academies comes later.',
    benefit: 'Scores they can check against the clip they came from.',
  },
]

export const sources = [
  {
    figure: '2 World Cups',
    label: 'Nigeria missed the 2022 and 2026 FIFA World Cups. A FIFA assessment called for sustained investment in grassroots football, including academies and youth development programmes.',
    source: 'Legit.ng, July 2026',
    url: 'https://www.legit.ng/sports/football/1721777-fifa-sends-message-nff-lists-4-nigeria-achieve-qualify-2030-world-cup/',
  },
  {
    figure: 'Data & verification',
    label: 'An NFF fact-finding committee urged the federation to deploy modern data and verification technology to fix discrepancies in player records and age verification.',
    source: 'AllAfrica, 26 August 2026',
    url: 'https://allafrica.com/stories/202608260475.html',
  },
  {
    figure: 'Parent consent',
    label: 'Under Nigeria’s data protection rules (NDPA and GAID 2025), express consent from a parent or legal guardian is required before processing a child’s data.',
    source: 'Mondaq, “GAID 2025 Unpacked: Series II”',
    url: 'https://www.mondaq.com/nigeria/privacy-protection/1700306/gaid-2025-unpacked-series-ii-data-protection-officers-mandatory-consents-and-emerging-technologies',
  },
]

export const sourcesNote = 'These sources describe Nigerian football and data rules, not Pitchpath’s results.'

export const problem = {
  title: 'Nigeria has the talent. It doesn’t have the data.',
  paras: [
    'There are many football academies in Nigeria, but little reliable information on how their players develop. Scouting still depends on who happens to be watching on the day.',
    'Coaches judge progress by eye and keep few records. Players and agents send highlight videos that scouts can’t verify. Video-analysis tools built for richer markets need costly cameras and monthly fees, and focus on matches rather than individual skills.',
    'So good players are missed, coaching can’t target what a squad actually lacks, and academies can’t show parents or partners real progress.',
  ],
}

export const todayVs = [
  ['Progress judged by eye, with few written records', 'Six standard drills measured from phone video every month'],
  ['Highlight videos that are edited and can’t be checked', 'Every score links to the clip it came from'],
  ['Expensive cameras and subscriptions built for richer markets', 'A phone, four cones and a squad price set for Nigerian academies'],
  ['Training plans based on general impressions', 'Weekly sessions aimed at the squad’s weakest measured skills'],
  ['A badly filmed drill still produces a guess', 'A bad clip shows “unavailable” and asks for a re-record'],
  ['Children’s footage shared freely on social media', 'Private by default; sharing needs academy and parent consent'],
]

export const comparison = {
  methods: ['Coach’s eye & notebook', 'Highlight videos', 'AI match cameras', 'Player-led scouting apps', 'Pitchpath'],
  rows: [
    ['Needs only a phone', 'yes', 'yes', 'no', 'yes', 'yes'],
    ['Consistent, repeatable skill tests', 'no', 'no', 'partial', 'yes', 'yes'],
    ['Tracks a whole squad over time', 'partial', 'no', 'partial', 'no', 'yes'],
    ['Results checkable against the source clip', 'no', 'no', 'yes', 'partial', 'yes'],
    ['Feeds weekly training plans', 'partial', 'no', 'no', 'no', 'yes'],
    ['Consent controls for under-18s', 'no', 'no', 'partial', 'partial', 'yes'],
    ['Priced for Nigerian academies', 'yes', 'yes', 'no', 'partial', 'yes'],
  ],
  note: 'A general comparison of approaches, not of specific products. “Partial” means it depends on the product and setup.',
}

export const aiDoes = [
  'Finds the player and the ball in a drill video',
  'Measures sprint times, dribble time, touches and passes on target',
  'Flags clips where it isn’t confident, so the coach can check or re-record',
  'Suggests weekly sessions from the squad’s measured results',
]

export const aiDoesNot = [
  'Never rates a player’s overall talent or predicts a career',
  'Never ranks children publicly: comparisons stay inside the academy',
  'Never invents a score: a badly filmed drill shows “unavailable”',
  'Never shares a profile without recorded academy and parent consent',
]

export const safeguards = [
  { icon: 'UserCheck', title: 'Parent consent first', text: 'Academies record a parent’s or guardian’s express consent before a minor’s first recording.' },
  { icon: 'EyeOff', title: 'Private by default', text: 'Profiles are visible only to the academy and the player’s parent.' },
  { icon: 'Link2', title: 'Dual consent, expiring links', text: 'Sharing needs academy and parent approval, goes to a named club or scout, and expires.' },
  { icon: 'ShieldCheck', title: 'No public rankings', text: 'Children aren’t ranked on public leaderboards. Comparisons stay inside the academy.' },
  { icon: 'Trash2', title: 'Minimal data', text: 'Raw training video is deleted after measurement unless the academy saves a clip.' },
  { icon: 'Ban', title: 'No transfers or deals', text: 'Pitchpath doesn’t broker trials, transfers or agent contracts, or promise trials abroad.' },
]

export const roadmap = [
  { col: 'Now', items: ['Concept and drill protocol for 6 standard tests', 'Safety and consent design', 'Architecture design and the in-browser demo'] },
  { col: 'Next', items: ['Pilots with 3 Lagos academies', 'Testing video measurement against stopwatch times'] },
  { col: 'Then', items: ['General availability of Drill Capture, Player Progress and Session Planner', 'Verified Showcase once consent flows are proven'] },
  { col: 'Later', items: ['Match-clip analysis', 'Girls’ and women’s academies', 'Other West African markets'] },
]

export const pricing = {
  note: 'Proposed prices in USD, excluding taxes. Not yet confirmed.',
  tiers: [
    { id: 'squad', name: 'Squad', price: '$29', period: 'per month', desc: 'For a coach running one squad.', features: ['1 squad of up to 30 players', 'Unlimited drill tests', 'Player Progress profiles', 'Session Planner'], cta: 'Join the Squad pilot' },
    { id: 'academy', name: 'Academy', price: '$99', period: 'per month', desc: 'For an academy with several age groups.', features: ['Up to 6 squads', 'Parent view', 'Verified Showcase (when available)', 'Exports'], cta: 'Join the Academy pilot', featured: true },
    { id: 'league', name: 'League', price: 'Custom', period: '', desc: 'For leagues and tournament organisers.', features: ['Testing days at events', 'Multi-academy dashboards', 'Profiles for every participant'], cta: 'Talk to us' },
  ],
  compare: [
    ['Squads', '1 (up to 30 players)', 'Up to 6', 'Custom'],
    ['Drill tests', 'Unlimited', 'Unlimited', 'Unlimited'],
    ['Player Progress profiles', 'yes', 'yes', 'yes'],
    ['Session Planner', 'yes', 'yes', 'yes'],
    ['Parent view', 'no', 'yes', 'yes'],
    ['Verified Showcase (roadmap)', 'no', 'yes', 'yes'],
    ['Exports', 'no', 'yes', 'yes'],
    ['Testing days at events', 'no', 'no', 'yes'],
    ['Multi-academy dashboards', 'no', 'no', 'yes'],
  ],
}

export const faq = [
  { q: 'Is Pitchpath available today?', a: 'Not yet. Pitchpath is in development. You can try the workflow in our live demo on fictional sample data, and we are looking for pilot academies in Lagos to test it with real squads first.' },
  { q: 'What equipment do we need?', a: 'A smartphone, four cones and something to prop the phone on, such as a tripod or a water bottle. No special cameras, tags or wearables.' },
  { q: 'What does the AI do?', a: 'It finds the player and ball in a drill video, measures times, touches and passes on target, flags clips it isn’t confident about, and suggests weekly sessions from the squad’s results. It never rates overall talent, predicts careers, ranks children publicly or invents a score.' },
  { q: 'How accurate are the measurements?', a: 'That is exactly what our pilots will test, by comparing video measurements with stopwatch times. The app uses a framing guide and confidence scores, flags uncertain clips, and coaches can review and correct any measurement.' },
  { q: 'How much does it cost?', a: 'Proposed launch prices are $29 per month for one squad, $99 per month for an academy with up to 6 squads, and custom pricing for leagues. Prices are in USD, exclude taxes and are not yet confirmed.' },
  { q: 'Who can see a player’s profile?', a: 'Only the academy and the player’s parent or guardian. A profile can be shared with a named club or scout only when both the academy and the parent agree, by a private link that expires.' },
  { q: 'Who can change what?', a: 'Coaches record drills and can correct measurements and add notes. Academy directors manage squads and consent settings. Parents can view their own child’s profile. Invited scouts can only view what was shared with them.' },
  { q: 'Do you arrange trials or transfers?', a: 'No. Pitchpath doesn’t broker trials, transfers or agent contracts, and makes no promises of trials abroad. FIFA’s regulations strictly limit international transfers of players under 18.' },
  { q: 'What does a pilot involve?', a: 'The founder arranges a call, we agree which squads to include, collect parent consent, then run monthly testing days and compare video measurements with stopwatch times.' },
]

export const aws = {
  intro:
    'Pitchpath is designed to run on Amazon Web Services, using 8 services across 5 stages. Drill videos and consent records arrive through an API, are stored encrypted, and are measured by a player and ball tracking model; scores and consent live in a database, and a foundation model drafts session plans and progress notes from measured results only. These services are our proposed architecture and are not yet deployed.',
  status: 'These AWS services are our proposed architecture and are not yet deployed.',
  pipeline: [
    { stage: 'Data Collection', service: 'Amazon API Gateway', job: 'Receives drill videos, notes and consent records', icon: 'Inbox' },
    { stage: 'Secure Storage', service: 'Amazon S3 + Amazon DynamoDB', job: 'Videos and saved clips; players, scores, consents', icon: 'Database' },
    { stage: 'Processing', service: 'AWS Lambda', job: 'Queues videos, saves scores, deletes raw video, checks consent', icon: 'Cpu' },
    { stage: 'AI Intelligence', service: 'Amazon SageMaker AI + Amazon Bedrock', job: 'Measures drills; drafts session plans', icon: 'Sparkles' },
    { stage: 'Application Experience', service: 'Amazon CloudFront + Amazon Cognito', job: 'Dashboard delivery; sign-in and roles', icon: 'LayoutDashboard' },
  ],
  services: [
    { name: 'Amazon API Gateway', purpose: 'Receives drill videos, coach notes and consent records from the coach app.' },
    { name: 'Amazon S3', purpose: 'Stores uploaded drill videos until they are measured, and the clips the academy chooses to keep, encrypted at rest.' },
    { name: 'Amazon DynamoDB', purpose: 'Holds players, drill scores, consent records and sharing links.' },
    { name: 'AWS Lambda', purpose: 'Queues videos for measurement, saves scores, deletes raw video after measurement and checks consent before any profile is shared.' },
    { name: 'Amazon SageMaker AI', purpose: 'Hosts the player and ball tracking model that measures times, touches and accuracy from drill video.' },
    { name: 'Amazon Bedrock', purpose: 'Drafts weekly session suggestions and plain-language progress notes from measured scores.' },
    { name: 'Amazon Cognito', purpose: 'Handles sign-in and roles for coaches, academy directors, parents and invited scouts.' },
    { name: 'Amazon CloudFront', purpose: 'Serves the coach dashboard and saved clips over HTTPS.' },
  ],
}
