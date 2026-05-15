// All sample data lives here. Replace with real API calls later.

export const today = {
  date: new Date("2026-05-14T08:00:00Z"),
  location: "Brooklyn, NY",
  weather: { temp: 68, conditions: "Partly cloudy", icon: "cloud-sun" },
  greeting: "Good morning, Alec",
};

// ---------- MONEY ----------
export const netWorth = {
  total: 487_320,
  delta30d: 0.038,
  series: [
    430_000, 432_500, 435_100, 433_900, 437_200, 441_000, 440_500, 443_800, 446_100, 449_200,
    451_700, 455_000, 458_300, 460_900, 462_400, 465_800, 469_100, 471_300, 474_700, 477_500,
    479_900, 481_200, 482_500, 483_900, 485_100, 486_200, 487_000, 487_320,
  ].map((value, i) => ({
    day: i + 1,
    value,
  })),
};

export const accounts = [
  { id: "1", name: "Chase Checking", type: "checking", balance: 14_230, institution: "Chase" },
  { id: "2", name: "Marcus Savings", type: "savings", balance: 62_400, institution: "Goldman" },
  { id: "3", name: "Fidelity Brokerage", type: "investment", balance: 312_840, institution: "Fidelity" },
  { id: "4", name: "Roth IRA", type: "retirement", balance: 89_650, institution: "Vanguard" },
  { id: "5", name: "Amex Platinum", type: "credit", balance: -3_240, institution: "American Express" },
  { id: "6", name: "Chase Sapphire", type: "credit", balance: -1_820, institution: "Chase" },
];

export const budgets = [
  { name: "Groceries", spent: 412, budget: 600, color: "money" },
  { name: "Dining out", spent: 285, budget: 250, color: "body" },
  { name: "Transportation", spent: 142, budget: 200, color: "doing" },
  { name: "Entertainment", spent: 88, budget: 150, color: "mind" },
  { name: "Shopping", spent: 320, budget: 300, color: "board" },
  { name: "Subscriptions", spent: 156, budget: 160, color: "people" },
];

export const transactions = [
  { id: "t1", date: "2026-05-13", merchant: "Whole Foods", amount: -84.32, category: "Groceries", account: "Amex Platinum" },
  { id: "t2", date: "2026-05-13", merchant: "Lyft", amount: -18.5, category: "Transportation", account: "Chase Sapphire" },
  { id: "t3", date: "2026-05-12", merchant: "Joe's Pizza", amount: -24.7, category: "Dining out", account: "Amex Platinum" },
  { id: "t4", date: "2026-05-12", merchant: "Payroll - Acme Inc.", amount: 6_842.0, category: "Income", account: "Chase Checking" },
  { id: "t5", date: "2026-05-11", merchant: "Netflix", amount: -15.99, category: "Subscriptions", account: "Amex Platinum" },
  { id: "t6", date: "2026-05-11", merchant: "Equinox", amount: -245.0, category: "Subscriptions", account: "Amex Platinum" },
  { id: "t7", date: "2026-05-10", merchant: "Apple Store", amount: -129.0, category: "Shopping", account: "Amex Platinum" },
  { id: "t8", date: "2026-05-09", merchant: "Trader Joe's", amount: -67.21, category: "Groceries", account: "Chase Sapphire" },
  { id: "t9", date: "2026-05-09", merchant: "Spotify", amount: -10.99, category: "Subscriptions", account: "Amex Platinum" },
  { id: "t10", date: "2026-05-08", merchant: "Uber Eats", amount: -32.4, category: "Dining out", account: "Amex Platinum" },
];

export const upcomingBills = [
  { name: "Rent", amount: 3200, due: "2026-06-01" },
  { name: "Equinox", amount: 245, due: "2026-05-22" },
  { name: "Electric (Con Ed)", amount: 88, due: "2026-05-18" },
];

// ---------- BODY ----------
export const sleep = {
  lastNight: { hours: 7.4, quality: 82, deep: 1.6, rem: 2.1 },
  week: [6.8, 7.1, 8.2, 6.4, 7.0, 7.8, 7.4].map((hours, i) => ({ day: i, hours })),
};

export const workouts = {
  thisWeek: 4,
  goal: 5,
  recent: [
    { date: "2026-05-13", type: "Lifting · Push", duration: 62, calories: 410 },
    { date: "2026-05-12", type: "Run · 5k", duration: 28, calories: 380 },
    { date: "2026-05-10", type: "Lifting · Pull", duration: 58, calories: 395 },
    { date: "2026-05-09", type: "Yoga", duration: 45, calories: 180 },
  ],
};

export const weight = {
  current: 178.2,
  goal: 175,
  trend: [180.4, 180.1, 179.8, 179.5, 179.1, 178.9, 178.6, 178.4, 178.2].map((w, i) => ({
    week: i,
    weight: w,
  })),
};

export const mood = {
  today: 7,
  week: [6, 7, 5, 8, 7, 8, 7],
};

// ---------- MIND ----------
export const reading = [
  { title: "The Beginning of Infinity", author: "David Deutsch", progress: 0.62, type: "book" },
  { title: "Tools and Weapons", author: "Brad Smith", progress: 0.18, type: "book" },
];

export const journalToday = {
  prompt: "What's the one thing that would make today a win?",
  hasEntry: false,
};

// ---------- DOING ----------
export const habits = [
  { name: "Workout", streak: 12, target: 5, completed: 4, color: "body" },
  { name: "Read 30m", streak: 23, target: 7, completed: 6, color: "mind" },
  { name: "Journal", streak: 8, target: 7, completed: 5, color: "mind" },
  { name: "No phone in bed", streak: 5, target: 7, completed: 5, color: "doing" },
  { name: "Meditate", streak: 0, target: 7, completed: 2, color: "mind" },
  { name: "Call a friend", streak: 2, target: 3, completed: 2, color: "people" },
];

export const topTasks = [
  { id: "1", title: "Finalize Q3 OKRs draft", project: "Work", due: "today" },
  { id: "2", title: "Schedule dentist appointment", project: "Personal", due: "today" },
  { id: "3", title: "Reply to mom's text", project: "Personal", due: "overdue" },
];

// ---------- BOARD ----------
export type BoardCard = {
  id: string;
  title: string;
  description?: string;
  labels: { name: string; color: string }[];
  assignee?: string;
  dueDate?: string;
  agentRuns?: number;
  attachments?: number;
  comments?: number;
  estimate?: string;
};

export const board: { name: string; columns: { id: string; name: string; cards: BoardCard[] }[] } = {
  name: "Life OS",
  columns: [
    {
      id: "backlog",
      name: "Backlog",
      cards: [
        {
          id: "c1",
          title: "Research Roth conversion strategy",
          labels: [{ name: "Money", color: "money" }],
          estimate: "2h",
        },
        {
          id: "c2",
          title: "Plan Sept hiking trip to Glacier",
          labels: [{ name: "Travel", color: "travel" }],
          dueDate: "2026-08-01",
        },
        {
          id: "c3",
          title: "Try new bouldering gym in Bushwick",
          labels: [{ name: "Body", color: "body" }],
        },
        {
          id: "c4",
          title: "Set up MCP server for dashboard",
          description: "Expose REST endpoints as MCP tools so agents can read/write",
          labels: [
            { name: "Doing", color: "doing" },
            { name: "Agents", color: "accent" },
          ],
          estimate: "1d",
          agentRuns: 0,
        },
      ],
    },
    {
      id: "doing",
      name: "In Progress",
      cards: [
        {
          id: "c5",
          title: "Refactor portfolio allocation model",
          description: "Migrate to risk-parity weights, run backtest",
          labels: [{ name: "Money", color: "money" }],
          assignee: "agent: PortfolioBot",
          dueDate: "2026-05-16",
          agentRuns: 3,
          comments: 2,
        },
        {
          id: "c6",
          title: "Draft Q3 personal OKRs",
          labels: [{ name: "Doing", color: "doing" }],
          dueDate: "2026-05-14",
          estimate: "1h",
          comments: 1,
        },
        {
          id: "c7",
          title: "Read 'Beginning of Infinity' ch.7-9",
          labels: [{ name: "Mind", color: "mind" }],
          estimate: "3h",
        },
      ],
    },
    {
      id: "review",
      name: "Review",
      cards: [
        {
          id: "c8",
          title: "Review monthly budget vs actual",
          description: "Agent prepared variance report",
          labels: [{ name: "Money", color: "money" }],
          assignee: "agent: BudgetBot",
          agentRuns: 1,
          attachments: 1,
        },
        {
          id: "c9",
          title: "Confirm flight booking — DEN",
          labels: [{ name: "Travel", color: "travel" }],
          dueDate: "2026-05-15",
        },
      ],
    },
    {
      id: "done",
      name: "Done",
      cards: [
        {
          id: "c10",
          title: "Tax docs to accountant",
          labels: [{ name: "Money", color: "money" }],
        },
        {
          id: "c11",
          title: "Birthday gift for Sarah",
          labels: [{ name: "People", color: "people" }],
        },
        {
          id: "c12",
          title: "Annual physical scheduled",
          labels: [{ name: "Body", color: "body" }],
        },
      ],
    },
  ],
};

export const agentRunsExample = [
  {
    id: "r1",
    agent: "PortfolioBot",
    timestamp: "2026-05-13T14:22:00Z",
    action: "Ran backtest with risk-parity weights over 2018-2025",
    result: "Sharpe 1.42 vs current 1.18. Recommends 38% equities / 32% bonds / 18% commodities / 12% cash.",
    status: "success",
  },
  {
    id: "r2",
    agent: "PortfolioBot",
    timestamp: "2026-05-13T09:10:00Z",
    action: "Pulled current allocation from Fidelity + Vanguard",
    result: "Current: 72% equities, 18% bonds, 10% cash. Drift from target: 8%.",
    status: "success",
  },
  {
    id: "r3",
    agent: "PortfolioBot",
    timestamp: "2026-05-12T20:45:00Z",
    action: "Reviewed allocation model assumptions",
    result: "Flagged stale correlation matrix. Suggesting refresh from 2024-2025 data.",
    status: "info",
  },
];

// ---------- PEOPLE ----------
export const birthdays = [
  { name: "Sarah Chen", date: "2026-05-18", days: 4 },
  { name: "Marcus Reid", date: "2026-05-22", days: 8 },
  { name: "Eli Bauer", date: "2026-05-30", days: 16 },
];

// ---------- TRAVEL ----------
export const nextTrip = {
  destination: "Denver, CO",
  dates: "May 24 — May 29",
  daysAway: 10,
};

// ---------- AGENT ACTIVITY (homepage feed) ----------
export const agentFeed = [
  { agent: "BudgetBot", action: "Posted May variance report to Board · Review", time: "2h ago" },
  { agent: "PortfolioBot", action: "Completed risk-parity backtest", time: "5h ago" },
  { agent: "CalendarBot", action: "Scheduled 3 focus blocks for Thu", time: "1d ago" },
];
