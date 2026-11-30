/**
 * "In simple words" — for someone who has never worked in a distribution
 * firm. Each lesson opens with an everyday picture (a water tank, a piggy
 * bank, a school timetable) and explains every word before using it.
 * Keyed by lesson key; merged into the lessons by the catalog.
 */

export type Simple = { story: string; words: { term: string; meaning: string }[] };

export const SIMPLE: Record<string, Simple> = {
  // ── Start here ───────────────────────────────────────────────────────────
  "start-here.sign-in-and-profile": {
    story:
      "Think of the CRM as a bank locker that holds the details of every client the firm looks after. Your password is the key. **Two-factor** is a second lock that opens only with a code from your own phone — so even if someone steals your key, they still can't open the locker.",
    words: [
      { term: "CRM", meaning: "The software where the firm keeps everything about its clients and its work. Short for Customer Relationship Management." },
      { term: "Two-factor (2FA)", meaning: "Signing in with your password AND a 6-digit code from an app on your phone." },
      { term: "Audit log", meaning: "A diary the CRM writes by itself: who did what, and when." },
    ],
  },
  "start-here.finding-your-way": {
    story:
      "The CRM is like a big shopping mall. The **sidebar** is the mall's floor guide — shops grouped by floor. **Ctrl + K** is like asking the help desk: say a name, and you are taken straight there, no walking around.",
    words: [
      { term: "Sidebar", meaning: "The menu on the left side of the screen with every module, in groups." },
      { term: "Module", meaning: "One part of the CRM that does one job — Leads, Tasks, SIP Book and so on." },
      { term: "Ctrl + K", meaning: "Hold the Ctrl key and press K. A search box opens that finds any client or page." },
      { term: "Notification", meaning: "A small alert (the bell at the top) telling you something needs you." },
    ],
  },
  "start-here.your-dashboard": {
    story:
      "A dashboard is like the dashboard of a car. One look tells you the speed, the fuel and any warning light. You don't open the engine to know you need petrol — the dashboard tells you. Your CRM dashboard does the same for the firm: the big numbers, and the warning lights that need you today.",
    words: [
      { term: "Dashboard", meaning: "The first screen: the most important numbers and today's to-do, on one page." },
      { term: "Balance", meaning: "How much there is right now (like money in your wallet)." },
      { term: "Period", meaning: "The stretch of time a number covers — this month, this financial year, and so on." },
      { term: "— (a dash)", meaning: "The CRM has no data for this yet. It is not the same as zero." },
    ],
  },
  "start-here.tasks": {
    story:
      "Remember writing homework in your school diary so you wouldn't forget it? A **task** is exactly that — one piece of work, who will do it, and by when. If a promise to a client isn't written as a task, it is only in someone's memory, and memories forget.",
    words: [
      { term: "Task", meaning: "A piece of work with an owner and a due date — call a client, collect a form." },
      { term: "Due date", meaning: "The day the task should be done by." },
      { term: "Overdue", meaning: "Past its due date and still not done." },
      { term: "Escalate", meaning: "When work is late, the CRM tells the person's senior automatically." },
    ],
  },
  "start-here.where-data-comes-from": {
    story:
      "When you post a letter, it reaches the other city a few days later — not the same minute. Client investment data works the same way. The fund houses' record-keepers (called **registrars**) send the firm files every day, but each file talks about things that happened one to four days ago. So today's investment shows up in the CRM in a few days, and that is normal.",
    words: [
      { term: "Mutual fund", meaning: "A pool of many people's money, invested together by a fund house (AMC)." },
      { term: "AMC", meaning: "Asset Management Company — the fund house, like HDFC Mutual Fund or SBI Mutual Fund." },
      { term: "Registrar (RTA)", meaning: "The record-keeper for the fund houses. In India these are CAMS and KFintech." },
      { term: "Business entry", meaning: "The firm's own note, made the same day, of the business an RM did." },
    ],
  },

  // ── Run your MFD business ────────────────────────────────────────────────
  "run-your-business.six-numbers": {
    story:
      "Imagine a water tank on the roof. The water in it is **AUM** — all the clients' money the firm looks after. A tap that drips in water every month is the **SIP book**. Buckets you pour in are **new business**; water people take out are **redemptions**. And the firm is paid a small fee every year for every litre in the tank — that fee is **trail**. A fuller tank means a bigger fee.",
    words: [
      { term: "MFD", meaning: "Mutual Fund Distributor — a person or firm that helps people invest in mutual funds." },
      { term: "AUM", meaning: "Assets Under Management: the total value of all clients' investments made through the firm." },
      { term: "SIP", meaning: "Systematic Investment Plan: a fixed amount invested every month, automatically." },
      { term: "SIP book", meaning: "All the clients' running SIPs added up, per month." },
      { term: "Net business", meaning: "Money that came in minus money that went out, in a period." },
      { term: "Trail", meaning: "The yearly commission fund houses pay the firm, a small percentage of AUM." },
    ],
  },
  "run-your-business.aum-vs-net-business": {
    story:
      "Two farmers. It rains a lot this year, so both their fields grow well — that is the **market**, and neither farmer did it. But one farmer also planted new seeds every week — that is **effort**. AUM grows with the rain; net business shows the seeds. Praise people for the seeds they planted, not for the rain.",
    words: [
      { term: "Market", meaning: "The ups and downs of share and bond prices, which change the value of investments every day." },
      { term: "Purchase", meaning: "A client putting money into a fund." },
      { term: "Redemption", meaning: "A client taking money out of a fund." },
      { term: "RM", meaning: "Relationship Manager — the person who looks after a set of clients." },
    ],
  },
  "run-your-business.sip-book": {
    story:
      "A SIP is a piggy bank the client fills every month without thinking. Each coin also grows the firm's water tank (AUM). If one piggy bank stops in its first year, you don't lose one coin — you lose all the coins it would have collected for the next ten years.",
    words: [
      { term: "Active SIP", meaning: "A SIP that is still running every month." },
      { term: "SIP added / stopped", meaning: "New SIPs that started, and SIPs that ended, in a period." },
      { term: "Net SIP", meaning: "SIPs added minus SIPs stopped." },
      { term: "Pause", meaning: "Stopping a SIP for a few months while keeping it alive — unlike stopping it." },
    ],
  },
  "run-your-business.sip-rejections": {
    story:
      "Your mobile auto-pay fails because the account had no money that day. Nothing is lost yet — but if nobody notices and fixes it, next month it fails again, and soon the plan is cancelled. A **SIP rejection** is that failed auto-pay, and a quick phone call usually fixes it.",
    words: [
      { term: "Rejection / bounce", meaning: "A SIP instalment the bank could not pay." },
      { term: "Mandate", meaning: "The client's permission to the bank to pay the SIP automatically every month (also called NACH / auto-debit)." },
      { term: "Insufficient balance", meaning: "Not enough money in the account on the SIP date." },
      { term: "At risk", meaning: "A SIP showing warning signs that it may stop soon." },
    ],
  },
  "run-your-business.concentration": {
    story:
      "Don't keep all your eggs in one basket. If one basket falls, every egg breaks. If a few big clients hold most of the firm's money, the firm is one basket. When one of them leaves, it hurts badly. So look after the big ones extra well — and keep adding many smaller ones too.",
    words: [
      { term: "Concentration", meaning: "How much of the firm's AUM sits with just a few clients." },
      { term: "Family / household", meaning: "Clients who belong to one family and usually decide together." },
      { term: "Top clients", meaning: "The clients with the most money invested through the firm." },
    ],
  },
  "run-your-business.retention": {
    story:
      "A friend who stops replying to messages, skips plans and goes quiet for months is drifting away — long before they say goodbye. Clients are the same. Stopped SIPs, small withdrawals and no contact are the quiet signs. **Retention** means noticing them early and calling, like a good friend would.",
    words: [
      { term: "Retention", meaning: "Keeping the clients you already have." },
      { term: "Churn", meaning: "Clients leaving the firm." },
      { term: "Partial redemption", meaning: "Taking out some of the money, not all of it." },
      { term: "SWP", meaning: "Systematic Withdrawal Plan: taking out a fixed amount every month, instead of all at once." },
    ],
  },
  "run-your-business.lead-funnel": {
    story:
      "Picture a funnel in the kitchen: wide at the top, narrow at the bottom. Many people enquire (top), fewer meet you, fewer still get a proposal, and some become clients (bottom). If lots of water spills out at one point, that is where the funnel leaks — and that is what to fix first.",
    words: [
      { term: "Lead", meaning: "A new person who might become a client." },
      { term: "Stage", meaning: "How far a lead has got: new, contacted, meeting, proposal, won or lost." },
      { term: "Conversion", meaning: "A lead becoming a client." },
      { term: "Source", meaning: "Where the lead came from — a referral, a seminar, a website form." },
      { term: "Opportunity", meaning: "An EXISTING client wanting another product — not a new lead." },
    ],
  },
  "run-your-business.team-performance": {
    story:
      "A cricket coach looks at runs scored (the result) and at net practice (the effort). A batter with runs but no practice is lucky; one with practice but no runs needs coaching. Look at both for every person — business AND the work behind it.",
    words: [
      { term: "Target", meaning: "The business a person is expected to do in the year." },
      { term: "Booked business", meaning: "Business written down the day it was done (a business entry)." },
      { term: "Confirmed business", meaning: "Business the registrar has confirmed really happened." },
      { term: "Incentive", meaning: "Extra pay for business done — paid on confirmed business." },
      { term: "One-on-one", meaning: "A private monthly talk between a manager and one team member." },
    ],
  },
  "run-your-business.revenue-and-costs": {
    story:
      "Running the firm is like running a home: money comes in (salary) and goes out (rent, groceries). For the firm, money comes in mostly as **trail and brokerage** from fund houses, and goes out mostly as **salaries**. If spending grows faster than income, the home runs short — however busy everyone looks.",
    words: [
      { term: "Revenue", meaning: "All the money the firm earns." },
      { term: "Brokerage", meaning: "Commission the fund houses pay the firm (trail is the yearly part)." },
      { term: "Reconciliation", meaning: "Checking two lists against each other to find what is missing or wrong." },
      { term: "Cost per crore", meaning: "What the firm spends for every ₹1 crore of AUM it looks after." },
    ],
  },
  "run-your-business.compliance-health": {
    story:
      "A driving licence lets you drive. Drive without one, or let it expire, and you can be stopped — however good a driver you are. For a mutual fund distributor, the **ARN** is that licence, and the rules (KYC, nominees, risk profiles, complaints) are the traffic rules. Following them every day keeps the licence safe.",
    words: [
      { term: "ARN", meaning: "AMFI Registration Number — the firm's licence to distribute mutual funds." },
      { term: "EUIN", meaning: "Each employee's own code that is attached to the business they do." },
      { term: "KYC", meaning: "Know Your Client — the identity check every investor must complete." },
      { term: "Nominee", meaning: "The person who receives the investments if the investor passes away." },
      { term: "Risk profile", meaning: "A short questionnaire showing how much risk the client can take." },
      { term: "SEBI / AMFI", meaning: "SEBI is the market regulator; AMFI is the mutual fund industry body." },
    ],
  },
  "run-your-business.review-ritual": {
    story:
      "Brushing your teeth two minutes every day is easy; fixing a cavity is painful. A short weekly look at the numbers is the brushing — it catches small problems before they turn into big ones. Same day, same screens, same questions, every week.",
    words: [
      { term: "Ritual", meaning: "Something you do at the same time, the same way, every time." },
      { term: "Needs attention", meaning: "The dashboard card listing what is overdue or due today." },
      { term: "Complaint", meaning: "A client telling the firm something went wrong — it must be resolved within a set time." },
    ],
  },
};
