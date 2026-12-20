// 69 CTO360 frameworks — diagram type + data for each

export const CATEGORIES = [
  { id: 'all',          label: 'All (69)',              color: '#0B1F44' },
  { id: 'strategy',     label: 'Strategy',              color: '#1e3a5f' },
  { id: 'growth',       label: 'Growth & Portfolio',    color: '#0ea5e9' },
  { id: 'execution',    label: 'Execution',             color: '#059669' },
  { id: 'innovation',   label: 'Innovation & Customer', color: '#8b5cf6' },
  { id: 'platforms',    label: 'Platforms',             color: '#6366f1' },
  { id: 'organisation', label: 'Organisation & Change', color: '#f59e0b' },
  { id: 'decisions',    label: 'Decision-Making',       color: '#0ea5e9' },
  { id: 'risk',         label: 'Risk & Governance',     color: '#e11d48' },
  { id: 'finance',      label: 'Finance & Investment',  color: '#d97706' },
  { id: 'operations',   label: 'Operations',            color: '#7c3aed' },
  { id: 'analytics',    label: 'Analytics Technique',   color: '#0891b2' },
];

export const FRAMEWORKS = [
  // ── STRATEGY ─────────────────────────────────────────────────────────────
  {
    id:'swot', name:'SWOT', cat:'strategy', applied:null,
    desc:'Lists internal Strengths and Weaknesses next to external Opportunities and Threats, so strategy builds on strengths and guards against threats.',
    q:'Where are we today?',
    d:{ t:'matrix', q:['Strengths','Weaknesses','Opportunities','Threats'], c:['#dcfce7','#fee2e2','#dbeafe','#fef9c3'] }
  },
  {
    id:'pestle', name:'PESTLE', cat:'strategy', applied:null,
    desc:'Scans six outside forces — Political, Economic, Social, Technological, Legal, Environmental — that can change the business no matter what we do internally.',
    q:"What's happening outside?",
    d:{ t:'hub', center:'PESTLE', items:['Political','Economic','Social','Tech','Legal','Enviro'], color:'#1e3a5f' }
  },
  {
    id:'porter5', name:'Porter Five Forces', cat:'strategy', applied:null,
    desc:'Industry profit depends on five pressures: rivalry, threat of new entrants, buyer power, supplier power and substitutes. Strong forces squeeze margins.',
    q:'How attractive is this industry?',
    d:{ t:'porter5' }
  },
  {
    id:'porter-generic', name:'Porter Generic Strategies', cat:'strategy', applied:null,
    desc:'Win either by lowest cost or by being different, across the broad market or a narrow focus. Being "stuck in the middle" rarely works.',
    q:'How will we compete?',
    d:{ t:'matrix', q:['Cost Leadership','Differentiation','Cost Focus','Diff. Focus'], c:['#dbeafe','#ede9fe','#dcfce7','#fef3c7'] }
  },
  {
    id:'value-chain', name:'Porter Value Chain', cat:'strategy', applied:'Process Intelligence',
    desc:'Breaks the business into primary activities (from inbound to service) and support activities, to see where technology adds value or cost.',
    q:'Where does technology create value?',
    d:{ t:'valuechain' }
  },
  {
    id:'vrio', name:'VRIO', cat:'strategy', applied:null,
    desc:'A capability gives lasting advantage only if it is Valuable, Rare, hard to Imitate and the firm is Organised to exploit it.',
    q:'Which capabilities really give us an edge?',
    d:{ t:'flow', steps:['Valuable?','Rare?','Inimitable?','Organised?','Advantage'], cycle:false, color:'#1e3a5f' }
  },
  {
    id:'mintzberg', name:'Mintzberg 5Ps', cat:'strategy', applied:null,
    desc:"Strategy is more than a plan: it is also a ploy, a pattern of actual behaviour, a market position and a shared perspective.",
    q:'Is our stated strategy what we actually do?',
    d:{ t:'hub', center:'Strategy', items:['Plan','Ploy','Pattern','Position','Perspective'], color:'#1e3a5f' }
  },
  {
    id:'rumelt', name:'Rumelt Strategy Tests', cat:'strategy', applied:null,
    desc:'A good strategy is consistent with itself, consonant with the environment, creates advantage, and is feasible with the resources available.',
    q:'Is this strategy any good?',
    d:{ t:'hub', center:'Good Strategy', items:['Consistency','Consonance','Advantage','Feasibility'], color:'#1e3a5f' }
  },

  // ── GROWTH & PORTFOLIO ───────────────────────────────────────────────────
  {
    id:'ansoff', name:'Ansoff Matrix', cat:'growth', applied:null,
    desc:'Four growth routes: sell more of the same (penetration), new products, new markets, or both (diversification — highest risk).',
    q:'Where should we grow?',
    d:{ t:'matrix', q:['Market Penetration','Product Development','Market Development','Diversification'], c:['#dcfce7','#dbeafe','#fef9c3','#fee2e2'] }
  },
  {
    id:'bcg', name:'BCG Growth-Share Matrix', cat:'growth', applied:null,
    desc:'Sorts products by market growth and share: invest in Stars, milk Cash cows, decide on Question marks, exit Dogs.',
    q:'Where should money go across the portfolio?',
    d:{ t:'matrix', q:['Stars','Question Marks','Cash Cows','Dogs'], c:['#fef9c3','#dbeafe','#dcfce7','#f1f5f9'] }
  },
  {
    id:'blue-ocean', name:'Blue Ocean Strategy', cat:'growth', applied:null,
    desc:'Create uncontested market space by Eliminating, Reducing, Raising and Creating factors instead of fighting rivals on the same terms.',
    q:'Can we stop competing head-on?',
    d:{ t:'matrix', q:['Eliminate','Raise','Reduce','Create'], c:['#fee2e2','#dcfce7','#fef9c3','#dbeafe'] }
  },
  {
    id:'three-horizons', name:'Three Horizons', cat:'growth', applied:'Portfolio Planning',
    desc:'Balance investment across today\'s core (H1), emerging businesses (H2) and future options (H3) — a common guide is 70 / 20 / 10.',
    q:'Are we investing for today and tomorrow?',
    d:{ t:'threehorizons' }
  },
  {
    id:'rgt', name:'Run-Grow-Transform', cat:'growth', applied:'Portfolio Analysis',
    desc:'Splits technology spend into running the business, growing it and transforming it; too much "run" starves change.',
    q:'Is spend balanced between keeping the lights on and change?',
    d:{ t:'donut', segs:[{l:'Run 60%',v:60,c:'#0B1F44'},{l:'Grow 25%',v:25,c:'#0ea5e9'},{l:'Transform 15%',v:15,c:'#D4AF37'}] }
  },
  {
    id:'value-effort', name:'Value vs Effort Matrix', cat:'growth', applied:'Backlog Prioritisation',
    desc:'Plots initiatives by value and effort: do quick wins first, plan big bets, fill gaps with fill-ins, avoid money pits.',
    q:'What should we do first?',
    d:{ t:'matrix', q:['Quick Wins','Big Bets','Fill-ins','Money Pits'], c:['#dcfce7','#dbeafe','#fef9c3','#fee2e2'] }
  },

  // ── EXECUTION ────────────────────────────────────────────────────────────
  {
    id:'bsc', name:'Balanced Scorecard', cat:'execution', applied:'Ram',
    desc:'Tracks strategy through four perspectives — financial, customer, internal process, learning & growth — so money is not the only measure.',
    q:'Are we executing in a balanced way?',
    d:{ t:'hub', center:'Vision & Strategy', items:['Financial','Customer','Internal Process','Learning & Growth'], color:'#059669' }
  },
  {
    id:'okrs', name:'OKRs', cat:'execution', applied:'Transformation tabs',
    desc:'An inspiring Objective with 2–5 measurable Key Results; progress is scored, not assumed.',
    q:'How do we turn goals into measurable results?',
    d:{ t:'okr' }
  },
  {
    id:'strategy-maps', name:'Strategy Maps', cat:'execution', applied:null,
    desc:'Draws cause-and-effect: capabilities enable processes, processes delight customers, customers drive financial results.',
    q:'How do our actions add up to outcomes?',
    d:{ t:'layers', rows:['Financial Results','Customer Value','Internal Processes','People & Capabilities'], colors:['#D4AF37','#0ea5e9','#6366f1','#059669'] }
  },
  {
    id:'stage-gate', name:'Stage-Gate', cat:'execution', applied:'Project Governance',
    desc:'Work moves through stages; at each gate a named person decides go, hold or stop based on evidence.',
    q:'How do we control progress from idea to scale?',
    d:{ t:'flow', steps:['Idea','PoC','Pilot','Production','Scale'], cycle:false, color:'#059669' }
  },

  // ── INNOVATION & CUSTOMER ────────────────────────────────────────────────
  {
    id:'lean-startup', name:'Lean Startup', cat:'innovation', applied:null,
    desc:'Build the smallest test, measure real behaviour, learn — then pivot or persevere. Speed of learning beats perfect plans.',
    q:'How do we test an idea cheaply?',
    d:{ t:'flow', steps:['Build','Measure','Learn'], cycle:true, color:'#8b5cf6' }
  },
  {
    id:'design-thinking', name:'Design Thinking', cat:'innovation', applied:null,
    desc:'Start from people: understand them, define the real problem, generate ideas, prototype quickly and test with users.',
    q:'What problem are we really solving?',
    d:{ t:'flow', steps:['Empathise','Define','Ideate','Prototype','Test'], cycle:false, color:'#8b5cf6' }
  },
  {
    id:'jtbd', name:'Jobs-to-be-Done', cat:'innovation', applied:null,
    desc:'Customers "hire" a product to get a job done in a situation; design for the job and the outcome, not the feature.',
    q:'What outcome does the customer actually want?',
    d:{ t:'flow', steps:['Situation','Job to Do','Outcome'], cycle:false, color:'#8b5cf6' }
  },
  {
    id:'vpc', name:'Value Proposition Canvas', cat:'innovation', applied:null,
    desc:'Matches customer jobs, pains and gains with your products, pain relievers and gain creators — fit means they line up.',
    q:'Does our offer fit what customers need?',
    d:{ t:'vpc' }
  },
  {
    id:'bmc', name:'Business Model Canvas', cat:'innovation', applied:'Business Onboarding',
    desc:'One page with nine blocks showing how an organisation creates, delivers and captures value.',
    q:'How will this make (or save) money?',
    d:{ t:'bmc' }
  },
  {
    id:'diffusion', name:'Diffusion of Innovations', cat:'innovation', applied:'Adoption Planning',
    desc:'People adopt in waves — innovators, early adopters, early majority, late majority, laggards.',
    q:'Who will adopt, and what slows them?',
    d:{ t:'curve', kind:'bell' }
  },
  {
    id:'chasm', name:'Crossing the Chasm', cat:'innovation', applied:'Scaling Pilots',
    desc:'There is a gap between enthusiastic early adopters and the pragmatic majority; cross it with a reference customer and a complete solution.',
    q:'Why do pilots not scale?',
    d:{ t:'curve', kind:'chasm' }
  },

  // ── PLATFORMS ────────────────────────────────────────────────────────────
  {
    id:'pipeline-platform', name:'Pipeline vs Platform', cat:'platforms', applied:null,
    desc:'A pipeline creates value step by step inside the firm; a platform connects producers and consumers and lets them create value with each other.',
    q:'Should this be a workflow or a reusable capability?',
    d:{ t:'layers', rows:['Pipeline: Make → Sell → Deliver','Platform: Producers ⇄ Consumers'], colors:['#6366f1','#D4AF37'] }
  },
  {
    id:'network-effects', name:'Network Effects', cat:'platforms', applied:null,
    desc:'Each new user (or data point, or partner) makes the product more valuable for everyone, so value grows faster than size.',
    q:'Will growth compound?',
    d:{ t:'curve', kind:'network' }
  },
  {
    id:'winner-take-all', name:'Winner-Take-All', cat:'platforms', applied:null,
    desc:'Strong network effects, high switching costs and little differentiation push markets towards one dominant player.',
    q:'Will this market concentrate?',
    d:{ t:'bar', items:[{l:'Leader',v:70,c:'#0B1F44'},{l:'#2 Player',v:20,c:'#0ea5e9'},{l:'Rest',v:10,c:'#9ca3af'}] }
  },
  {
    id:'open-closed', name:'Open vs Closed Architecture', cat:'platforms', applied:null,
    desc:'Closed: provider-managed models and services (fast, less control). Open: open-weight or self-hosted (control, more effort).',
    q:'Do we buy the AI as a service or run our own?',
    d:{ t:'layers', rows:['Closed: Speed, Vendor-Managed','Open: Control, Self-Hosted'], colors:['#6366f1','#059669'] }
  },
  {
    id:'modularity', name:'Modularity × Coordination', cat:'platforms', applied:null,
    desc:'How much the parts can be separated vs how much they must be coordinated decides platform, ecosystem or vertical integration.',
    q:'Should we integrate or orchestrate?',
    d:{ t:'matrix', q:['Ecosystem','Platform','Market','Vertical Integr.'], c:['#dbeafe','#ede9fe','#dcfce7','#fef9c3'] }
  },
  {
    id:'xaas', name:'XaaS (Anything as a Service)', cat:'platforms', applied:null,
    desc:'Consume capabilities as services — infrastructure, platform, software, AI — paying for use instead of owning; shifts CAPEX to OPEX.',
    q:'Buy, build or subscribe?',
    d:{ t:'layers', rows:['AI as a Service','SaaS','PaaS','IaaS'], colors:['#D4AF37','#6366f1','#0ea5e9','#1e3a5f'] }
  },

  // ── ORGANISATION & CHANGE ─────────────────────────────────────────────────
  {
    id:'mckinsey7s', name:'McKinsey 7S', cat:'organisation', applied:null,
    desc:'Seven elements must fit together: strategy, structure, systems (hard) and shared values, style, staff, skills (soft).',
    q:'Is the organisation aligned to the strategy?',
    d:{ t:'hub', center:'Shared Values', items:['Strategy','Structure','Systems','Style','Staff','Skills'], color:'#f59e0b' }
  },
  {
    id:'galbraith', name:'Galbraith Star Model', cat:'organisation', applied:null,
    desc:'Organisation design has five levers — strategy, structure, processes, rewards and people — that must point the same way.',
    q:'How should we organise?',
    d:{ t:'hub', center:'Design', items:['Strategy','Structure','Processes','Rewards','People'], color:'#f59e0b' }
  },
  {
    id:'omc', name:'Operating Model Canvas', cat:'organisation', applied:'Operating model page',
    desc:'Shows how strategy becomes daily work: value chain, organisation, locations, information, suppliers and management system.',
    q:'What operating capabilities do we need?',
    d:{ t:'layers', rows:['Value Chain','Organisation','Information','Suppliers','Management'], colors:['#0B1F44','#1e3a5f','#0ea5e9','#38bdf8','#7dd3fc'] }
  },
  {
    id:'kotter', name:'Kotter 8 Steps', cat:'organisation', applied:'Team page',
    desc:'Large change needs urgency, a coalition, a vision, broad buy-in, removed barriers, quick wins, sustained momentum and anchoring in culture.',
    q:'How do we lead organisation-wide change?',
    d:{ t:'flow8', steps:['Urgency','Coalition','Vision','Volunteers','Barriers','Wins','Accelerate','Anchor'], color:'#f59e0b' }
  },
  {
    id:'adkar', name:'ADKAR', cat:'organisation', applied:'Team page',
    desc:'Individuals change in order: Awareness, Desire, Knowledge, Ability, Reinforcement. They stall at the first missing step.',
    q:'Why are people not adopting?',
    d:{ t:'flow', steps:['Awareness','Desire','Knowledge','Ability','Reinforce'], cycle:false, color:'#f59e0b' }
  },
  {
    id:'lewin', name:'Lewin Change Model', cat:'organisation', applied:'Head of Operations',
    desc:'Unfreeze the old way, make the change, then refreeze so the new way sticks.',
    q:'Where are we in the change?',
    d:{ t:'flow', steps:['Unfreeze','Change','Refreeze'], cycle:false, color:'#f59e0b' }
  },
  {
    id:'theory-eo', name:'Theory E vs Theory O', cat:'organisation', applied:null,
    desc:'E = change for economic value (cost, restructuring, top-down); O = change by building capability and culture (participative). Lasting change combines both.',
    q:'Are we balancing value and capability?',
    d:{ t:'layers', rows:['Theory E: Economic Value','Theory O: Organisational Capability'], colors:['#e11d48','#059669'] }
  },

  // ── DECISION-MAKING ───────────────────────────────────────────────────────
  {
    id:'cynefin', name:'Cynefin', cat:'decisions', applied:'Ram',
    desc:'Match the approach to the problem: Clear (best practice), Complicated (expert analysis), Complex (experiment), Chaotic (act first).',
    q:'How should we decide on this problem?',
    d:{ t:'cynefin' }
  },
  {
    id:'rapid', name:'RAPID', cat:'decisions', applied:'Ram',
    desc:'Names decision roles: Recommend, Agree, Perform, Input and the one person who Decides.',
    q:'Who decides?',
    d:{ t:'hub', center:'Decide (D)', items:['Recommend (R)','Agree (A)','Perform (P)','Input (I)'], color:'#0ea5e9' }
  },
  {
    id:'ooda', name:'OODA Loop', cat:'decisions', applied:'Ram',
    desc:'Observe → Orient → Decide → Act, repeated faster than the situation changes.',
    q:'How do we decide quickly?',
    d:{ t:'flow', steps:['Observe','Orient','Decide','Act'], cycle:true, color:'#0ea5e9' }
  },
  {
    id:'raci', name:'RACI', cat:'decisions', applied:'Team page',
    desc:'For each task: who is Responsible (does it), Accountable (owns it), Consulted and Informed.',
    q:'Who owns what?',
    d:{ t:'hub', center:'Task', items:['Responsible','Accountable','Consulted','Informed'], color:'#0ea5e9' }
  },
  {
    id:'tedif', name:'TEDIF', cat:'decisions', applied:'Decision Center',
    desc:"The project's framework: AI gathers signals and recommends; a named person decides at a gate; every step is audited.",
    q:'How do we use AI safely in decisions?',
    d:{ t:'flow', steps:['Signals','AI Recommends','Human Decides','Audit Trail'], cycle:false, color:'#D4AF37' }
  },

  // ── RISK & GOVERNANCE ─────────────────────────────────────────────────────
  {
    id:'three-lines', name:'Three Lines Model', cat:'risk', applied:'CISO',
    desc:'Risk is owned by management (1st line), overseen by risk and compliance (2nd), and independently assured by internal audit (3rd).',
    q:'Who owns, oversees and assures risk?',
    d:{ t:'layers', rows:['Governing Body','3rd Line: Internal Audit','2nd Line: Risk & Compliance','1st Line: Management'], colors:['#0B1F44','#e11d48','#f59e0b','#059669'] }
  },
  {
    id:'risk-matrix', name:'Risk Matrix / Heat Map', cat:'risk', applied:'Vanta page',
    desc:'Scores each risk by likelihood × impact so the few severe ones get attention first.',
    q:'Which risks matter most?',
    d:{ t:'heatmap' }
  },
  {
    id:'risk-process', name:'Risk Process', cat:'risk', applied:'CISO',
    desc:'A continuous loop: identify risks, assess them, intervene with controls, and govern (monitor and report).',
    q:'How do we manage AI and tech risk continuously?',
    d:{ t:'flow', steps:['Identify','Assess','Intervene','Govern'], cycle:true, color:'#e11d48' }
  },
  {
    id:'nist-ai-rmf', name:'NIST AI RMF / ISO 42001', cat:'risk', applied:'Model register',
    desc:'AI risk frameworks: govern, map the context, measure risks (bias, drift, robustness) and manage them.',
    q:'Is our AI trustworthy?',
    d:{ t:'hub', center:'AI Trust', items:['Govern','Map','Measure','Manage'], color:'#e11d48' }
  },
  {
    id:'esg', name:'ESG', cat:'risk', applied:null,
    desc:'Environmental, Social and Governance performance — for technology: energy and carbon, responsible AI and data, and governance.',
    q:'Is our technology sustainable and responsible?',
    d:{ t:'hub', center:'ESG', items:['Environmental','Social','Governance'], color:'#059669' }
  },
  {
    id:'maturity', name:'Maturity Model (L1-L5)', cat:'risk', applied:'Maturity view',
    desc:'Capability grows in levels — from visible, to managed, standardised, measured and continuously optimised.',
    q:'How mature are we, and what is next?',
    d:{ t:'flow', steps:['L1','L2','L3','L4','L5'], cycle:false, color:'#e11d48' }
  },

  // ── FINANCE & INVESTMENT ──────────────────────────────────────────────────
  {
    id:'npv-irr', name:'NPV · IRR · Payback', cat:'finance', applied:'Investment Analysis',
    desc:"NPV = today's value of future cash flows minus the cost; IRR = the return that makes NPV zero; payback = time to earn the money back.",
    q:'Is this investment worth it?',
    d:{ t:'curve', kind:'cashflow' }
  },
  {
    id:'tco', name:'TCO (Total Cost of Ownership)', cat:'finance', applied:'Build vs Buy',
    desc:'The full cost over the life of a system — build or buy, plus years of running, support and upgrades — not just the purchase price.',
    q:'What does it really cost?',
    d:{ t:'donut', segs:[{l:'Build 67%',v:67,c:'#0B1F44'},{l:'5-yr Run 33%',v:33,c:'#D4AF37'}] }
  },
  {
    id:'sensitivity', name:'Sensitivity Analysis (Tornado)', cat:'finance', applied:'Scenario Modelling',
    desc:'Change one assumption at a time and see how far the result moves; the widest bar is the assumption to watch.',
    q:'Which assumption matters most?',
    d:{ t:'tornado' }
  },
  {
    id:'dupont', name:'DuPont · ROIC', cat:'finance', applied:null,
    desc:'DuPont splits return on equity into profit margin × asset turnover × leverage; ROIC shows the return on all capital invested.',
    q:'Where do returns come from?',
    d:{ t:'flow', steps:['ROE =','Margin ×','Turnover ×','Leverage'], cycle:false, color:'#d97706' }
  },
  {
    id:'cvp', name:'Cost-Volume-Profit (CVP)', cat:'finance', applied:null,
    desc:'Break-even is where revenue covers fixed plus variable costs; operating leverage shows how fast profit grows after that.',
    q:'How much volume do we need?',
    d:{ t:'curve', kind:'breakeven' }
  },
  {
    id:'tbm', name:'TBM (Technology Business Management)', cat:'finance', applied:'Cost Allocation',
    desc:'Allocates technology costs from cost pools to IT towers to services and business units, so everyone sees what technology costs.',
    q:'Where does technology money go?',
    d:{ t:'layers', rows:['Business Units','Services','IT Towers','Cost Pools'], colors:['#D4AF37','#f59e0b','#0ea5e9','#1e3a5f'] }
  },
  {
    id:'finops', name:'FinOps', cat:'finance', applied:'Cloud Cost Management',
    desc:'Cloud financial management as a loop: inform (see costs), optimise (rightsize, remove waste), operate (budgets and alerts).',
    q:'Is our cloud spend under control?',
    d:{ t:'flow', steps:['Inform','Optimise','Operate'], cycle:true, color:'#d97706' }
  },

  // ── OPERATIONS ────────────────────────────────────────────────────────────
  {
    id:'toc', name:'Theory of Constraints', cat:'operations', applied:'Head of Operations',
    desc:'A system is limited by one bottleneck. Identify it, exploit it, subordinate everything else to it, elevate it — then find the next one.',
    q:'What really limits us?',
    d:{ t:'flow', steps:['Identify','Exploit','Subordinate','Elevate','Repeat'], cycle:true, color:'#7c3aed' }
  },
  {
    id:'itil', name:'ITIL Problem Management', cat:'operations', applied:'Head of Operations',
    desc:'Incidents are restored fast; repeated incidents become a problem, the cause becomes a known error, and a change fixes it for good.',
    q:'How do we stop repeat incidents?',
    d:{ t:'flow', steps:['Incident','Problem','Known Error','Change'], cycle:false, color:'#7c3aed' }
  },
  {
    id:'five-whys', name:'5 Whys', cat:'operations', applied:'Head of Operations',
    desc:'Ask "why?" about five times to move from the symptom to the root cause.',
    q:'What is the real cause?',
    d:{ t:'flow', steps:['Why? #1','Why? #2','Why? #3','Why? #4','Root Cause'], cycle:false, color:'#7c3aed' }
  },
  {
    id:'sre-budget', name:'SRE Error Budget', cat:'operations', applied:'Head of Operations',
    desc:"An SLO of 99.95% allows 0.05% downtime — the budget. While budget remains, ship changes; when it is spent, fix reliability first.",
    q:'How reliable is reliable enough?',
    d:{ t:'donut', segs:[{l:'Used 40%',v:40,c:'#e11d48'},{l:'Remaining 60%',v:60,c:'#059669'}] }
  },
  {
    id:'queueing', name:"Queueing (M/M/1, Little's Law)", cat:'operations', applied:'Head of Operations',
    desc:"Response time = service time ÷ (1 − utilisation). Above about 80% busy, waiting time explodes — add capacity before the peak.",
    q:'Why do systems slow down at peak?',
    d:{ t:'curve', kind:'queue' }
  },

  // ── ANALYTICS TECHNIQUE ───────────────────────────────────────────────────
  {
    id:'pareto', name:'Pareto (80/20)', cat:'analytics', applied:'Head of Operations',
    desc:'A few causes create most of the effect. Sort causes by size and fix the top few first.',
    q:'Which few causes matter most?',
    d:{ t:'bar', items:[{l:'Top 20% causes',v:80,c:'#0B1F44'},{l:'Rest 80% causes',v:20,c:'#9ca3af'}] }
  },
  {
    id:'monte-carlo', name:'Monte Carlo Simulation', cat:'analytics', applied:'Risk Simulation',
    desc:'Run thousands of what-if trials with uncertain inputs to get a range of outcomes — downside (P10), likely (P50), upside (P90).',
    q:'How confident are we in the number?',
    d:{ t:'curve', kind:'bell' }
  },
  {
    id:'holt-winters', name:'Holt / Holt-Winters Forecasting', cat:'analytics', applied:'Operations · capacity',
    desc:'Exponential smoothing that tracks level and trend (and seasonality) to project the next months.',
    q:'Where is this metric heading?',
    d:{ t:'curve', kind:'forecast' }
  },
  {
    id:'ewma', name:'EWMA Anomaly Detection', cat:'analytics', applied:'Cloud Monitoring',
    desc:'Keeps a smoothed average of recent values and flags points that jump far beyond normal variation (e.g. 3 standard deviations).',
    q:'Is this spike unusual?',
    d:{ t:'curve', kind:'ewma' }
  },
  {
    id:'psi', name:'PSI (Population Stability Index)', cat:'analytics', applied:'CISO',
    desc:"Compares a model's training data distribution with today's; above 0.25 means the world has drifted and the model needs revalidation.",
    q:'Is the AI model still valid?',
    d:{ t:'curve', kind:'psi' }
  },
  {
    id:'s-curve', name:'S-Curve Adoption', cat:'analytics', applied:'Benefit Realisation',
    desc:'Adoption starts slowly, accelerates, then levels off — used to ramp benefits realistically after go-live.',
    q:'When will the value arrive?',
    d:{ t:'curve', kind:'scurve' }
  },
  {
    id:'glide-path', name:'Glide Path · Progress · ETA', cat:'analytics', applied:'Every workspace',
    desc:'Progress = share of the gap from baseline to target already closed; compared with the share of time used, it shows ahead / on track / behind.',
    q:'Are we transforming fast enough?',
    d:{ t:'curve', kind:'glidepath' }
  },
  {
    id:'event-correlation', name:'Event Correlation', cat:'analytics', applied:'Ram',
    desc:'Links signals from different tools through shared record IDs and time windows, so one root issue is seen as one story, not seven alerts.',
    q:'Are these alerts the same problem?',
    d:{ t:'flow', steps:['Signals','Shared IDs','One Story','Decision'], cycle:false, color:'#0891b2' }
  },
];
