import type { NovaTemplate } from "./templateTypes";

export const defaultTemplates: NovaTemplate[] = [
  {
    id: "blank-document",
    title: "Blank document",
    description: "A distraction-free starting point for notes, drafts, and long-form writing.",
    category: "writing",
    useCase: "General writing",
    difficulty: "Beginner",
    estimatedMinutes: 5,
    icon: "FileText",
    tags: ["blank", "notes", "draft"],
    content: "<h1>Untitled document</h1><p>Start writing...</p>"
  },
  {
    id: "blog-post",
    title: "Blog post",
    description: "A polished editorial outline with sections for argument, examples, and a CTA.",
    category: "writing",
    useCase: "Content marketing",
    difficulty: "Intermediate",
    estimatedMinutes: 45,
    icon: "Newspaper",
    tags: ["blog", "article", "medium"],
    content:
      "<h1>How to solve a meaningful problem</h1><p><em>A short subtitle that frames the promise of the article.</em></p><h2>Introduction</h2><p>Open with the reader's current situation and the tension they already feel.</p><h2>The problem</h2><p>Explain why the common approach breaks down, using one concrete example.</p><h2>Main points</h2><ul><li><p>Point one with a practical takeaway.</p></li><li><p>Point two with a supporting example.</p></li><li><p>Point three with a simple next step.</p></li></ul><h2>Summary</h2><p>Restate the core idea in plain language.</p><aside data-type='callout' data-kind='success'><p><strong>CTA:</strong> Invite the reader to try the product, subscribe, or share the post.</p></aside>"
  },
  {
    id: "technical-docs",
    title: "Technical documentation",
    description: "A complete developer documentation starter with API, examples, and troubleshooting.",
    category: "developer",
    useCase: "Developer docs",
    difficulty: "Advanced",
    estimatedMinutes: 60,
    icon: "Code2",
    tags: ["docs", "api", "developer"],
    content:
      "<h1>Technical documentation</h1><h2>Overview</h2><p>Describe what the package does and when to use it.</p><h2>Installation</h2><pre><code>npm install your-package</code></pre><h2>Usage</h2><p>Show the smallest working example.</p><h2>API reference</h2><table><tbody><tr><th>Prop</th><th>Type</th><th>Description</th></tr><tr><td>value</td><td>string</td><td>Controlled content value.</td></tr></tbody></table><h2>Configuration</h2><p>Document common options and defaults.</p><h2>Troubleshooting</h2><p>List common issues and fixes.</p><h2>FAQ</h2><p>Answer developer questions before they open an issue.</p>"
  },
  {
    id: "prd",
    title: "Product requirements document",
    description: "A production-ready PRD with goals, personas, user stories, metrics, risks, and timeline.",
    category: "business",
    useCase: "Product planning",
    difficulty: "Advanced",
    estimatedMinutes: 75,
    icon: "ClipboardList",
    tags: ["prd", "product", "planning"],
    content:
      "<h1>Product requirements document</h1><h2>Product overview</h2><p>Summarize the feature and the customer problem.</p><h2>Problem statement</h2><p>What pain exists today, who feels it, and why now?</p><h2>Goals</h2><ul><li><p>Improve activation by 15%.</p></li><li><p>Reduce support tickets for this workflow.</p></li></ul><h2>Non-goals</h2><p>Clarify what is intentionally out of scope.</p><h2>User personas</h2><p>Primary and secondary users.</p><h2>Core features</h2><p>Describe must-have capabilities.</p><h2>User stories</h2><ul><li><p>As an admin, I can configure the workflow without engineering help.</p></li></ul><h2>Success metrics</h2><p>Activation, retention, conversion, and qualitative feedback.</p><h2>Timeline</h2><p>Discovery, design, build, beta, launch.</p><h2>Risks</h2><aside data-type='callout' data-kind='warning'><p>Identify dependencies, edge cases, and rollout risk.</p></aside>"
  },
  {
    id: "meeting-notes",
    title: "Meeting notes",
    description: "Structured notes with agenda, decisions, action items, and next steps.",
    category: "business",
    useCase: "Team meetings",
    difficulty: "Beginner",
    estimatedMinutes: 20,
    icon: "CalendarDays",
    tags: ["meeting", "notes", "actions"],
    content:
      "<h1>Meeting title</h1><p><strong>Date:</strong> Today</p><p><strong>Attendees:</strong> Name, Name, Name</p><h2>Agenda</h2><ol><li><p>Review context</p></li><li><p>Discuss options</p></li><li><p>Decide next steps</p></li></ol><h2>Discussion notes</h2><p>Capture key points and tradeoffs.</p><h2>Decisions</h2><ul><li><p>Decision and owner.</p></li></ul><h2>Action items</h2><ul data-type='taskList'><li data-type='taskItem' data-checked='false'><label><input type='checkbox'><span></span></label><div><p>Follow up with stakeholder.</p></div></li></ul><h2>Next steps</h2><p>What happens after this meeting?</p>"
  },
  {
    id: "readme",
    title: "README file",
    description: "A strong open-source README with installation, usage, API, contribution, and license sections.",
    category: "developer",
    useCase: "Open source",
    difficulty: "Intermediate",
    estimatedMinutes: 35,
    icon: "BookOpen",
    tags: ["readme", "oss", "github"],
    content:
      "<h1>Project name</h1><p>A concise description of what this project does and why it exists.</p><h2>Features</h2><ul><li><p>Feature one</p></li><li><p>Feature two</p></li></ul><h2>Installation</h2><pre><code>npm install project-name</code></pre><h2>Usage</h2><pre><code>import { Example } from 'project-name';</code></pre><h2>API</h2><p>Document the main functions and props.</p><h2>Examples</h2><p>Link to demos or paste practical snippets.</p><h2>Contributing</h2><p>Explain local setup and pull request guidelines.</p><h2>License</h2><p>MIT</p>"
  },
  {
    id: "weekly-update",
    title: "Weekly update",
    description: "A crisp status update for teams, leadership, and client reporting.",
    category: "team",
    useCase: "Async updates",
    difficulty: "Beginner",
    estimatedMinutes: 25,
    icon: "TrendingUp",
    tags: ["weekly", "status", "team"],
    content:
      "<h1>Weekly update</h1><h2>Highlights</h2><ul><li><p>What moved forward this week.</p></li></ul><h2>Metrics</h2><table><tbody><tr><th>Metric</th><th>Current</th><th>Change</th></tr><tr><td>Activation</td><td>42%</td><td>+4%</td></tr></tbody></table><h2>Risks</h2><aside data-type='callout' data-kind='warning'><p>Call out blockers early.</p></aside><h2>Next week</h2><ul><li><p>Priority one</p></li></ul>"
  },
  {
    id: "case-study",
    title: "Customer case study",
    description: "A marketing story structure for problem, solution, implementation, and measurable results.",
    category: "marketing",
    useCase: "Customer proof",
    difficulty: "Intermediate",
    estimatedMinutes: 50,
    icon: "BadgeCheck",
    tags: ["case study", "marketing", "sales"],
    content:
      "<h1>Customer story</h1><p><em>How Company X achieved a measurable outcome with your product.</em></p><h2>Customer profile</h2><p>Who they are, team size, industry, and context.</p><h2>The challenge</h2><p>Describe the before state.</p><h2>The solution</h2><p>Explain the workflow and why it fit.</p><h2>Implementation</h2><p>Timeline, adoption, and support.</p><h2>Results</h2><ul><li><p>Reduced time by 32%.</p></li><li><p>Improved conversion by 18%.</p></li></ul><h2>Quote</h2><blockquote><p>Use a specific customer quote here.</p></blockquote>"
  },
  {
    id: "study-notes",
    title: "Study notes",
    description: "A focused learning template with summary, key concepts, examples, and review prompts.",
    category: "education",
    useCase: "Learning",
    difficulty: "Beginner",
    estimatedMinutes: 30,
    icon: "GraduationCap",
    tags: ["study", "learning", "notes"],
    content:
      "<h1>Study notes</h1><h2>Topic summary</h2><p>Explain the concept in your own words.</p><h2>Key concepts</h2><ul><li><p>Concept and definition.</p></li></ul><h2>Examples</h2><p>Work through a practical example.</p><h2>Questions</h2><ul><li><p>What do I still not understand?</p></li></ul><h2>Review checklist</h2><ul data-type='taskList'><li data-type='taskItem' data-checked='false'><label><input type='checkbox'><span></span></label><div><p>Explain the topic without notes.</p></div></li></ul>"
  }
];
