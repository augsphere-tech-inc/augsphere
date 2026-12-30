export type Block = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Entry = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  lede: string;
  blocks: Block[];
};

export type Article = Entry & {
  date: string;
};

export const services: Entry[] = [
  {
    slug: "ai-strategy",
    kicker: "Services",
    title: "AI strategy",
    summary: "Choose which decisions deserve a model, and which should stay with a person.",
    lede: "A short engagement to rank opportunities, test whether the record can support them, and leave you with a first slice small enough to finish.",
    blocks: [
      {
        heading: "What we examine",
        paragraphs: [
          "We start from a decision the business already makes: who gets the work, which case is reviewed, what gets ordered, what gets escalated. A model is useful only if that decision is frequent, costly when delayed, and backed by a record you can actually reach.",
          "We also name the person who remains accountable when the system is wrong. If that name does not exist, the project is not ready.",
        ],
        bullets: [
          "Volume, latency, and the cost of a bad call",
          "Where the historical record lives, and how clean it is",
          "What must stay manual even if a model is confident",
          "A first slice that can be judged in weeks, not a program",
        ],
      },
      {
        heading: "What you leave with",
        paragraphs: [
          "A written ranking, a data-readiness note, and a build sketch for one candidate. The other candidates stay on a shelf with the reason they waited. That list is the point: it stops a dozen half-started experiments.",
        ],
      },
    ],
  },
  {
    slug: "data-science",
    kicker: "Services",
    title: "Data science",
    summary: "Turn an operational question into a measurement a team can defend.",
    lede: "We frame the question, define the unit of analysis, and separate what the data can support from what people hope it will say.",
    blocks: [
      {
        heading: "The work",
        paragraphs: [
          "Most stalled efforts are not short of algorithms. They are short of a shared definition: what counts as an event, which rows are in scope, and which comparison is fair. We write that down before we reach for a model.",
          "Exploration is part of the job. So is the memo that says the signal is too weak, or that a simpler rule already matches the fancy approach.",
        ],
        bullets: [
          "Question, grain, and success measure agreed up front",
          "Baseline that a skeptical operator can understand",
          "Error analysis on the cases people actually argue about",
          "A recommendation to build, wait, or stop",
        ],
      },
      {
        heading: "How it shows up",
        paragraphs: [
          "Findings land as a notebook plus a short narrative a manager can read without a translator. If the work continues into a product, the same definitions travel with it.",
        ],
      },
    ],
  },
  {
    slug: "machine-learning",
    kicker: "Services",
    title: "Machine learning",
    summary: "Models trained for one decision, with a plan for when they drift.",
    lede: "We train and evaluate models against a baseline, then wrap them so a wrong or uncertain answer has somewhere to go.",
    blocks: [
      {
        heading: "Training with a job in mind",
        paragraphs: [
          "We pick the simplest model that beats the baseline on the metric you agreed to. Complexity has to pay rent. Feature pipelines are versioned with the model, because a clever weight file without its inputs is not a system.",
        ],
        bullets: [
          "Train, validation, and a held-out slice that mimics production",
          "Calibration, not just a leaderboard score",
          "Slices: new regions, rare classes, recent months",
          "A written rule for when the model must defer",
        ],
      },
      {
        heading: "After launch",
        paragraphs: [
          "We define drift checks and a retraining trigger before go-live. Someone on your side owns the review. We do not treat a model as finished because a demo went well.",
        ],
      },
    ],
  },
  {
    slug: "generative-systems",
    kicker: "Services",
    title: "Generative systems",
    summary: "Language models bounded by your sources, your tools, and a person on the hook.",
    lede: "We put generative models to work on documents, support content, and internal search — inside a boundary that records what was used and what was refused.",
    blocks: [
      {
        heading: "A boundary, not a chatbot",
        paragraphs: [
          "Ungrounded generation is a liability in operations. We design retrieval, tool use, and refusal together. The system cites the passage it used, declines when the source is missing, and routes anything consequential to a reviewer.",
          "We choose hosted models or open weights based on data sensitivity, latency, and the cost of a mistake. The choice is documented so you can change it later.",
        ],
        bullets: [
          "Source sets with owners and an expiry",
          "Prompts and policies kept in version control",
          "Evaluation on your real documents, including traps",
          "Logs that show the retrieved context, not only the answer",
        ],
      },
      {
        heading: "Where it fits",
        paragraphs: [
          "Intake, knowledge lookup, drafting that a person edits, and agents that call a small set of approved tools. We do not bolt a general assistant onto a workflow that needed a form and a queue.",
        ],
      },
    ],
  },
  {
    slug: "data-engineering",
    kicker: "Services",
    title: "Data engineering",
    summary: "Pipelines and contracts that later models and reports can trust.",
    lede: "We build the paths data takes from operational systems into a form analysts and models can share, with tests that fail when the shape changes.",
    blocks: [
      {
        heading: "Contracts before dashboards",
        paragraphs: [
          "A column that silently changes meaning will break every model downstream. We write the grain, keys, null policy, and lateness for each important dataset, and we test them in the pipeline.",
        ],
        bullets: [
          "Ingestion from the systems you already run",
          "Modeled tables with a documented grain",
          "Quality checks that page a person, not a forgotten channel",
          "Access that matches how your teams are allowed to see data",
        ],
      },
      {
        heading: "A platform you can change",
        paragraphs: [
          "We use mainstream warehouses, lakes, and orchestrators, and we avoid a private framework you would have to hire us forever to touch. Diagrams and runbooks ship with the code.",
        ],
      },
    ],
  },
  {
    slug: "business-intelligence",
    kicker: "Services",
    title: "Business intelligence",
    summary: "Reporting operators open without booking an analyst to explain it.",
    lede: "We design a small set of decisions the dashboard has to support, then build the model and the views around those decisions.",
    blocks: [
      {
        heading: "Fewer charts, clearer ownership",
        paragraphs: [
          "A wall of charts is not a product. We sit with the people who act on the numbers, name the three questions they ask every week, and cut everything else. Metric definitions are written once and reused.",
        ],
        bullets: [
          "Shared definitions for the numbers people argue about",
          "Row-level access where the data requires it",
          "Refresh that matches the decision, not a vanity schedule",
          "A path from a surprising number back to the underlying rows",
        ],
      },
      {
        heading: "Handoff",
        paragraphs: [
          "Your analysts can add a view without breaking the model. We leave the semantic layer documented, and we train the people who will own it.",
        ],
      },
    ],
  },
  {
    slug: "computer-vision",
    kicker: "Services",
    title: "Computer vision",
    summary: "Sight for work where a person cannot watch every frame.",
    lede: "We help teams use cameras and documents as inputs: defect review, presence, counting, and extraction from scans. The system defers when the image is a bad witness.",
    blocks: [
      {
        heading: "The camera is part of the model",
        paragraphs: [
          "Lighting, angle, and what 'normal' looks like decide accuracy more than the network architecture. We treat capture as a design problem. If the image is ambiguous, the product says so.",
        ],
        bullets: [
          "A label guide written with the people who know the defects",
          "A hold-out from later days, not only a shuffled split",
          "Review tools for the cases the model refuses",
          "Monitoring for drift in the scene, not only in the score",
        ],
      },
      {
        heading: "Limits we will say out loud",
        paragraphs: [
          "We do not present an assistance tool as a certified inspector, a medical device, or a safety system unless that is a separate, explicit scope with the right controls. Most of the value is a shorter queue for specialists.",
        ],
      },
    ],
  },
  {
    slug: "delivery-operations",
    kicker: "Services",
    title: "Delivery and operations",
    summary: "The path from a notebook to a service someone can be on call for.",
    lede: "We productionize models and data jobs: packaging, deployment, secrets, rollback, and the dashboard that tells you it is sick.",
    blocks: [
      {
        heading: "Runnable by your team",
        paragraphs: [
          "A model that only the original author can ship is a prototype. We put training and serving in pipelines you can re-run, with environment parity and a rollback that has been rehearsed.",
        ],
        bullets: [
          "CI for data tests, model tests, and the application",
          "Secrets, network rules, and least-privilege access",
          "Latency, cost, and failure alerts with a named owner",
          "Runbooks written for the person on call at night",
        ],
      },
      {
        heading: "Cloud without a costume",
        paragraphs: [
          "We deploy on the cloud you already pay for. The design prefers managed services where they reduce toil, and plain code where you need to see what happened.",
        ],
      },
    ],
  },
];

export const industries: Entry[] = [
  {
    slug: "financial-services",
    kicker: "Industries",
    title: "Financial services",
    summary: "Review queues, document intake, and monitoring where a missed exception is expensive.",
    lede: "We build systems that sort work, surface odd patterns, and keep a record of why something was flagged. A person still owns the decision.",
    blocks: [
      {
        heading: "Where the time goes",
        paragraphs: [
          "Teams in lending, payments, insurance operations, and internal audit often lose hours to documents and to queues that treat every item as equal. The useful system is the one that orders the queue and shows its evidence.",
        ],
        bullets: [
          "Intake that extracts fields and points at the page they came from",
          "Anomaly views for investigators, not a silent block",
          "Features and labels kept with the same definitions as the policy",
          "Access controls that match how sensitive data is already handled",
        ],
      },
      {
        heading: "What we will not pretend",
        paragraphs: [
          "We do not sell a black-box 'risk score' as a substitute for your obligations. If a use needs a formal control, model review, or legal sign-off, that work is named in the plan rather than implied.",
        ],
      },
    ],
  },
  {
    slug: "commerce",
    kicker: "Industries",
    title: "Commerce",
    summary: "Catalog truth, demand, and service volume for teams that have outgrown the spreadsheet.",
    lede: "Retail and commerce operations break when the catalog, the forecast, and the support queue each tell a different story. We connect those records and put a decision on top.",
    blocks: [
      {
        heading: "Typical pressure",
        paragraphs: [
          "Merchandising, planning, and support each keep a private version of the truth. We pick one decision — what to reorder, which ticket to answer first, which listing is wrong — and build the data path for that decision only.",
        ],
        bullets: [
          "Catalog and order data with a tested grain",
          "Forecasts a planner can override without a ticket",
          "Search and support answers limited to approved content",
          "Dashboards that trace a number back to orders",
        ],
      },
      {
        heading: "A first slice",
        paragraphs: [
          "One category, one region, or one queue. If it does not help the person who lives in that slice, we do not widen it.",
        ],
      },
    ],
  },
  {
    slug: "healthcare-operations",
    kicker: "Industries",
    title: "Healthcare operations",
    summary: "Scheduling, intake, and operational reporting. Not a substitute for clinical judgment.",
    lede: "We work on the operational side of care: documents that need routing, capacity that needs a view, and handoffs that currently live in inboxes.",
    blocks: [
      {
        heading: "Scope we will take",
        paragraphs: [
          "Administrative intake, coding support that a specialist reviews, staffing views, and internal search over policy documents. The product shows its source and leaves the clinical decision with the clinician.",
        ],
        bullets: [
          "Routing and extraction with a human check",
          "Operational metrics with agreed definitions",
          "Access limited to the staff who already may see the record",
          "An audit trail of what the system suggested",
        ],
      },
      {
        heading: "Scope we will name and set aside",
        paragraphs: [
          "Diagnostic devices, treatment recommendations, and anything that would be regulated as a medical product are outside a normal software engagement. If that is the ask, we say so at the start.",
        ],
      },
    ],
  },
  {
    slug: "logistics",
    kicker: "Industries",
    title: "Logistics",
    summary: "Documents, status, and planning when the plan changes every hour.",
    lede: "Freight and delivery teams run on messages, PDFs, and a plan that is stale by lunch. We turn that stream into a record operations can query.",
    blocks: [
      {
        heading: "The messy middle",
        paragraphs: [
          "Status lives in inboxes and partner portals. We build ingestion for the documents and events you already receive, a model of the shipment or the stop, and a view that tells a planner what changed.",
        ],
        bullets: [
          "Document extraction with a check against the booking",
          "Exception queues ordered by lateness and impact",
          "Planning aids a dispatcher can override",
          "History kept so a dispute has a timeline",
        ],
      },
      {
        heading: "Fit",
        paragraphs: [
          "This works when you can name the event that matters. 'Visibility' as a slogan is not a requirement. A late pickup, a missing document, or a dock that is overbooked is.",
        ],
      },
    ],
  },
  {
    slug: "product-companies",
    kicker: "Industries",
    title: "Product companies",
    summary: "Intelligence added to a product your customers already use.",
    lede: "Software companies ask us to add ranking, assistance, or automation without freezing the roadmap for a year. We ship inside your stack and your release train.",
    blocks: [
      {
        heading: "Inside the product, not beside it",
        paragraphs: [
          "A sidecar demo that your engineers cannot merge is a dead end. We work in your repository, follow your review bar, and design the feature so it can be turned off.",
        ],
        bullets: [
          "APIs and jobs that match how you already deploy",
          "Evaluation sets built from your own traffic",
          "Fallbacks when the model or the vendor is down",
          "Instrumentation your product manager can read",
        ],
      },
      {
        heading: "Knowledge transfer",
        paragraphs: [
          "Pairing is the default. The goal is a feature your team can change after we leave, including the decision to remove it.",
        ],
      },
    ],
  },
  {
    slug: "manufacturing",
    kicker: "Industries",
    title: "Manufacturing",
    summary: "Inspection assistance, maintenance signals, and production reporting.",
    lede: "Plants do not need another slide about transformation. They need a defect called out sooner, a line that explains its own stoppage, or a report that matches the shift.",
    blocks: [
      {
        heading: "On the floor",
        paragraphs: [
          "We start with one station or one asset class. Vision models are trained on your defects, with your lighting. Maintenance signals are tied to work orders you already trust, not to a parallel database nobody updates.",
        ],
        bullets: [
          "Labeling with the technicians who know a real defect",
          "A refuse path when the image or the sensor is bad",
          "Shift reports tied to the systems production already uses",
          "A rollout that does not stop the line to 'try AI'",
        ],
      },
      {
        heading: "Safety",
        paragraphs: [
          "An assistance tool is not a safety interlock. We will not describe it as one. If a use touches safety systems, it needs your controls and your engineers in the lead.",
        ],
      },
    ],
  },
];

export const scenarios: Entry[] = [
  {
    slug: "document-intake",
    kicker: "Composite example",
    title: "A desk that reads the same packet all day",
    summary: "Classify, extract, and route long documents, and keep the page number next to every field.",
    lede: "This is a composite of a common assignment, not a report about a named customer. The shape is an intake desk drowning in packets that look similar and are not.",
    blocks: [
      {
        heading: "The situation",
        paragraphs: [
          "A small team opens the same kind of multi-page file dozens of times a day. They retype fields, miss an attachment, and keep the exceptions in a side spreadsheet. The backlog is not a talent problem. The work is shaped so that every file costs the same attention.",
        ],
      },
      {
        heading: "The system",
        paragraphs: [
          "Files land in a queue. A classifier proposes a type. An extractor fills a form and stores the page and the span it used. Low confidence, unknown layouts, and missing pages skip the straight-through path and open on a reviewer's screen with the source beside the form.",
        ],
        bullets: [
          "No field without a pointer back to the page",
          "A sample of 'confident' files still checked each week",
          "New layouts added by updating examples, not by a rewrite",
          "The spreadsheet of exceptions retired on purpose",
        ],
      },
      {
        heading: "What 'done' means",
        paragraphs: [
          "Reviewers spend their time on the odd files. The team can explain, for any record, why a value was accepted. That is the result we design for. We do not publish a borrowed percentage as if it were yours.",
        ],
      },
    ],
  },
  {
    slug: "planning-baseline",
    kicker: "Composite example",
    title: "A forecast that still lives in a workbook",
    summary: "A baseline the planner can beat, override, and argue with.",
    lede: "This is a composite example. Planning teams often have years of history and a workbook that has become the system of record by accident.",
    blocks: [
      {
        heading: "The situation",
        paragraphs: [
          "Demand, staffing, or inventory is forecast by someone who knows the business and dreads vacation. The workbook has hidden sheets, a few heroic formulas, and no history of what was predicted versus what happened.",
        ],
      },
      {
        heading: "The system",
        paragraphs: [
          "History is modeled at a grain the planner recognizes. A simple baseline is scored against the last year before any richer model is trained. The screen shows the suggestion, the override, and the reason code. After the period closes, predicted and actual sit on the same chart.",
        ],
        bullets: [
          "The baseline stays visible even after a fancier model arrives",
          "Overrides are data, not lost keystrokes",
          "One category or region first",
          "A scheduled note when inputs arrive late",
        ],
      },
      {
        heading: "What 'done' means",
        paragraphs: [
          "A second person can run the cycle. The original workbook can be archived without a ceremony. If the simple baseline wins, we keep it and say so.",
        ],
      },
    ],
  },
  {
    slug: "support-answers",
    kicker: "Composite example",
    title: "A support queue with the same questions",
    summary: "Answers drawn only from approved articles, with a clean handoff when the source is thin.",
    lede: "This is a composite example. Support teams want speed without a model inventing policy.",
    blocks: [
      {
        heading: "The situation",
        paragraphs: [
          "Agents search a wiki that has three versions of the same answer. New hires copy whatever they found last. Leadership wants deflection. The agents want to stop being wrong in front of a customer.",
        ],
      },
      {
        heading: "The system",
        paragraphs: [
          "Approved articles are the only source. The draft shows the passages it used. If retrieval is weak, the tool says it does not know and opens the normal ticket path. Agents can mark a draft as wrong, and that mark becomes an evaluation case.",
        ],
        bullets: [
          "One owner for the article set",
          "Refusal is a feature, not a failure message hidden in a log",
          "No customer-facing send without a person, until the review says otherwise",
          "A weekly read of the refusals and the corrections",
        ],
      },
      {
        heading: "What 'done' means",
        paragraphs: [
          "New agents reach the current answer. Old answers stop leaking into replies. Deflection is allowed only for topics the review has signed.",
        ],
      },
    ],
  },
  {
    slug: "line-inspection",
    kicker: "Composite example",
    title: "A line where nobody can watch every unit",
    summary: "Vision that calls out likely defects and stays quiet when the image is a bad witness.",
    lede: "This is a composite example of inspection assistance. It is not a claim about a certified safety system.",
    blocks: [
      {
        heading: "The situation",
        paragraphs: [
          "Inspectors sample because they cannot see every unit. Defects are real, the names for them vary by shift, and the camera that was installed for security is pointed at the ceiling.",
        ],
      },
      {
        heading: "The system",
        paragraphs: [
          "We fix the capture first: angle, light, and what a usable frame looks like. Technicians label a shared guide. The model proposes a defect class or refuses. Refusals and a sample of accepts land in a review tool. Production is not stopped by a demo.",
        ],
        bullets: [
          "A label guide with photos, not a one-word class name",
          "Later-day images held out from training",
          "A refuse path that is cheaper than a silent miss",
          "Shift leads can see what changed in the scene",
        ],
      },
      {
        heading: "What 'done' means",
        paragraphs: [
          "Inspectors look at a shorter, stranger queue. The plant can describe what the model will not decide. Anything that touches a safety stop stays outside this scope.",
        ],
      },
    ],
  },
];

export const insights: Article[] = [
  {
    slug: "pilots-that-stall",
    kicker: "Notes",
    title: "Why the pilot looked finished and the work was not",
    summary: "A demo optimizes for a happy path. A system has to survive a normal Tuesday.",
    date: "12 March 2026",
    lede: "Teams show us pilots that impressed a room and then stopped. The pattern is boring, which is good. Boring problems can be designed out.",
    blocks: [
      {
        heading: "The demo had a friend in the data",
        paragraphs: [
          "Someone cleaned the file by hand, dropped the awkward rows, and picked examples that photographed well. The model learned that world. Production sends the other world: late files, new layouts, half-filled forms, a region that was not in the extract.",
          "If the first evaluation set is not drawn from the live path, the pilot has not started. It is a slide.",
        ],
      },
      {
        heading: "Nobody owns the decision",
        paragraphs: [
          "A pilot sponsored by 'innovation' often has no operator who will be graded on the outcome. When the model is unsure, there is no queue for it to join. The work boomerangs into the old process, and the old process never left.",
          "Name the decision, the person who makes it today, and the screen they will look at on Tuesday. If that screen does not change, you do not have a pilot.",
        ],
      },
      {
        heading: "A smaller definition of done",
        paragraphs: [
          "Pick one decision, one metric, one operator, and two weeks of uncleaned inputs. Ship the refuse path before you ship the confident path. Write down what would make you stop.",
          "That is less exciting than a tour of possibilities. It is also how a second team, in a second quarter, can extend the work without hiring the original room back.",
        ],
      },
    ],
  },
  {
    slug: "data-contracts",
    kicker: "Notes",
    title: "Write the data contract before the model",
    summary: "A model is a fussy client of a pipeline. Treat it that way.",
    date: "2 June 2026",
    lede: "Feature code is where teams like to start, because it feels like progress. The failures we get called about later are almost always upstream of the model.",
    blocks: [
      {
        heading: "Columns change their minds",
        paragraphs: [
          "A status flag gains a value. A timestamp moves from local to UTC. A join key becomes optional after a product change. Nothing in the model file knows. Scores drift, or they do not, and the business metric moves anyway.",
          "The people who changed the source did nothing wrong. Nobody had written down what the downstream job was allowed to assume.",
        ],
      },
      {
        heading: "What belongs in the contract",
        paragraphs: [
          "Grain: one row is one what. Keys. Which fields may be null. How late a record may arrive and still count. The owner who gets the page. The test that fails the build when a new category appears.",
          "This is a page, not a platform. If it needs a committee to edit, it will not be edited, and then it is fiction.",
        ],
      },
      {
        heading: "Order of operations",
        paragraphs: [
          "Contract, baseline, then model. The baseline is a query a skeptical teammate can read. If you cannot write the contract, you are not ready to train, and that is a useful result rather than a delay.",
        ],
      },
    ],
  },
  {
    slug: "judging-a-live-model",
    kicker: "Notes",
    title: "How to judge a model that is already in use",
    summary: "Offline scores are a clue. The business sees a different test.",
    date: "18 September 2026",
    lede: "Once a model is in a workflow, the question changes. Not 'is the score high?' but 'what happens to the cases it touches, and to the cases it refuses?'",
    blocks: [
      {
        heading: "Read the refusals",
        paragraphs: [
          "Teams review the successes because they are pleasant. The refusals are the product. They tell you where the source is thin, where the label guide is ambiguous, and where the workflow still depends on a person. If refusals are not sampled, you are not operating the system.",
        ],
      },
      {
        heading: "Keep the baseline in the room",
        paragraphs: [
          "The comparison is the previous way of working: the rule, the sample audit, the senior agent. If the model does not beat that baseline on the measure you wrote down, it should lose the argument. A lower log-loss is not a business result.",
          "Slice the comparison. A model can win on average and lose on the segment you cannot afford to get wrong.",
        ],
      },
      {
        heading: "Put the review on a calendar",
        paragraphs: [
          "Drift checks that nobody reads are decor. Name an owner, a cadence, and the condition that triggers a rollback or a retrain. Retire the model when the baseline wins for long enough. Shipping includes the right to turn it off.",
        ],
      },
    ],
  },
];

export const steps = [
  {
    n: "01",
    title: "Name the decision",
    text: "We write the decision, the person who owns it, the inputs they trust, and the mistake that would be expensive. If those four lines are fuzzy, we stay here.",
  },
  {
    n: "02",
    title: "Cut a thin slice",
    text: "One segment, live inputs, a baseline, and a refuse path. The slice is finished when an operator has used it on a normal day, not when a notebook looks clever.",
  },
  {
    n: "03",
    title: "Build the system around it",
    text: "Pipelines, the application surface, access, tests, and the log that explains a single prediction. This is ordinary software work, and it is most of the effort.",
  },
  {
    n: "04",
    title: "Leave it runnable",
    text: "Your team can deploy, roll back, and tell when the data went strange. We stay for a defined handover, then the repository is yours without a tax.",
  },
];

export const engagements = [
  {
    title: "Direction setting",
    text: "A few weeks to rank decisions, check the record, and recommend one first slice. You can stop after this. Many teams should.",
  },
  {
    title: "A working slice",
    text: "The thin version in the real workflow: baseline, model or rules, review screen, and a measure you agreed before the build.",
  },
  {
    title: "Product build",
    text: "The application around the model. We work in your stack and your review process when the software is yours to keep shipping.",
  },
  {
    title: "Model work on your data",
    text: "Training, evaluation, and the deferral rule. Open or hosted components, chosen for the sensitivity of the data and written down.",
  },
  {
    title: "Platform and operations",
    text: "Warehouses, pipelines, serving, and the on-call path. Useful when several teams will share the same definitions.",
  },
  {
    title: "Embedded advisory",
    text: "A senior engineer or scientist in your rituals for a season: design reviews, hiring support, and the occasional veto.",
  },
];

export const principles = [
  {
    title: "You own the repository",
    text: "Code, model artifacts, and infrastructure definitions are yours. We do not hide the work in a tool you would have to rent from us.",
  },
  {
    title: "Unsure is an answer",
    text: "Systems we ship can refuse. A confident wrong answer is worse than a queue. The refuse path is designed, not hoped for.",
  },
  {
    title: "The metric is agreed first",
    text: "We write the comparison, usually against the way you work today. A private score that the operator does not feel is not the measure.",
  },
  {
    title: "Access is a design choice",
    text: "Secrets, network boundaries, and who may see a row are part of the first diagram. They are not a checklist the week before launch.",
  },
];

export const faqs = [
  {
    q: "How does a project start?",
    a: "With a conversation about the decision you want to change. If it is a fit, we propose a short direction-setting piece or a thin slice, with a written stop condition. You do not need a finished specification.",
  },
  {
    q: "Who owns the code and the models?",
    a: "You do. Repositories, pipelines, and artifacts are delivered into accounts you control. Licensed components stay under their own terms, and we list them.",
  },
  {
    q: "What do you need from our data?",
    a: "Access sized to the slice, a person who knows the quirks, and permission to keep secrets out of notebooks. We would rather see a messy real extract than a polished sample.",
  },
  {
    q: "Can you work with a system we already run?",
    a: "Yes. Most assignments sit beside a warehouse, a queue, or a product codebase. Replacing a core system on the way to a model is a different project, and we will say if that is what you are actually asking for.",
  },
  {
    q: "Where do you work?",
    a: "With teams across regions. Collaboration is remote by default, on your issue tracker and your hours for the rituals that need to be shared. Write to info@augsphere.io.",
  },
  {
    q: "How do you charge?",
    a: "Fixed scope for a slice with a clear edge, and time-based for open-ended advisory. We price after we understand the decision. A number before that conversation would be theater.",
  },
];

export const focusAreas = [
  "Decisions, not demos",
  "Documents and language",
  "Vision and inspection",
  "Data platforms",
  "Product engineering",
  "Handover your team can run",
];

export const contactInterests = [
  "Not sure yet",
  "AI strategy",
  "Data science",
  "Machine learning",
  "Generative systems",
  "Data engineering",
  "Business intelligence",
  "Computer vision",
  "Delivery and operations",
  "Careers",
  "Something else",
];

export function getBySlug<T extends { slug: string }>(items: T[], slug: string) {
  return items.find((item) => item.slug === slug);
}

export function others<T extends { slug: string; title: string; summary: string }>(
  items: T[],
  slug: string,
  base: string,
  count = 3,
) {
  return items
    .filter((item) => item.slug !== slug)
    .slice(0, count)
    .map((item) => ({
      href: `${base}/${item.slug}`,
      title: item.title,
      summary: item.summary,
    }));
}

export const primaryNav = [
  {
    href: "/services",
    label: "Services",
    children: services.map((item) => ({ href: `/services/${item.slug}`, label: item.title })),
  },
  {
    href: "/industries",
    label: "Industries",
    children: industries.map((item) => ({ href: `/industries/${item.slug}`, label: item.title })),
  },
  { href: "/scenarios", label: "Scenarios" },
  { href: "/approach", label: "Approach" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
];
