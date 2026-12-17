/* =========================================================
   BABYLIST PAGE: a guide, not a store
   ---------------------------------------------------------
   NEEDS    = the filter chips (what Babylist is hiring for)
   PROJECTS = the cards

   Project fields
     tags      which needs it proves (ids from NEEDS)
     featured  true = shows in the default "Featured" view
     badges    short evidence labels: Shipped, Concept, Research…
     why       one line: why it matters to Babylist
     cover     big word shown when there's no image (Yahoo work is
               confidential, so these stand in for screenshots)
     glance    specs shown in the quick view
     story     problem / did / outcome / ask
     pairs     related project ids ("Pairs well with")
     todo      keys still waiting on Sarah → highlighted yellow.
               Delete a key from the list once it's right.
   ========================================================= */

const CDN = "https://images.squarespace-cdn.com/content/v1/662161562e67f2666f275b64/";

window.NEEDS = [
  { id: "discover", label: "Discovery & evaluation",
    need: "How families discover and evaluate what to buy",
    answer: "Yahoo Search taught me how people look for answers, and when they trust them." },
  { id: "vision", label: "Vision",
    need: "A 12–18 month vision teams can work backward from",
    answer: "One of my visions led another team to ask for theirs. That research set their roadmap." },
  { id: "ai", label: "AI-native",
    need: "A model for AI-first design",
    answer: "I start in Claude Code, and I use AI to take on the busywork so I can spend my time on decisions." },
  { id: "build", label: "Bold bets",
    need: "A builder who pushes past safe, incremental work",
    answer: "Founding designer on four MVPs. When shipping needed a PM, I stepped in." },
  { id: "lead", label: "Raising the bar",
    need: "Someone who sets the quality bar and grows the team",
    answer: "I started a research practice, wrote guidelines for designing AI features that are still in use, and mentor designers." },
];

window.PROJECTS = [
  /* ---------------- Yahoo ---------------- */
  { id: "yt", name: "Trending searches", featured: true, tags: ["discover", "vision"], color: "sky",
    company: "Yahoo", year: "2025", cover: "+73%",
    badges: ["Shipped"],
    title: "Trending searches: a vision, a first step, and 73% more clicks on the module",
    why: "I redesigned Yahoo’s trending searches as the first step of a larger vision for trending news, and clicks on the module rose 73%.",
    img: "img/yahoo-trending-page.webp", stage: { hold: 0.45, frames: [
      { img: "img/yahoo-trending-vision.webp", chrome: true, fade: [0, 0, 0, 0], size: [1200, 806], crop: [0, 0, 1, 1], hold: 0.5, front: [0.4, 0.37, 0.84], past: [0.4, 0.37, 0.84, 0], tag: "The vision", label: "The vision: a full-width answer to why a topic is trending",
        alt: "Vision concept for a Justin Trudeau search: why it’s trending, what five sources are saying, and coverage from the left, center and right, above top stories" },
      { img: "img/yahoo-trending-page.webp", size: [1440, 1096], crop: [0.5715, 0.174, 0.306, 0.5915], hold: 0.7, front: [0.845, 0.29, 0.62], past: [0.845, 0.29, 0.62, 0], rows: [[0.5840, 0.2293, 0.2820, 0.0788], [0.5840, 0.3173, 0.2820, 0.0782], [0.5840, 0.4047, 0.2820, 0.0782], [0.5840, 0.4928, 0.2820, 0.0782], [0.5840, 0.5802, 0.2820, 0.0782], [0.5840, 0.6675, 0.2820, 0.0782]], tag: "Step 1 · Updated visuals", label: "Step 1, launched: updated visuals for the trending module",
        alt: "The launched “Today’s trending searches” module: six numbered topics, each with a photo, a headline and a one-line summary" },
      { img: "img/yahoo-trending-srp2.webp", fade: [0, 0, 24, 0], size: [1440, 854], crop: [0.0833, 0.1639, 0.4583, 0.3864], tagAt: "below", front: [0.72, 0.58, 0.52], past: [0.72, 0.58, 0.52, 0], tag: "Step 2 · AI summarization", label: "Step 2, launched next: AI summarization of why a topic is trending",
        alt: "The launched Trending Now header on a Taylor Swift search: a one-line summary of why she’s trending, above related top stories" },
    ] }, thumb: "img/yahoo-trending-crop.webp",
    alt: "A Yahoo Search results page for Taylor Swift. The view zooms in on the redesigned “Today’s trending searches” module: six numbered topics, each with a photo, a headline and a one-line summary, and a “Gaining Attention” label on a rising topic",
    glance: { role: "Principal Product Designer", platform: "Web and mobile web", when: "Early 2025" },
    story: {
      problem: "Yahoo’s head of product asked us to redesign trending searches, which hadn’t been redesigned in years. Before changing the module, we needed a direction: why trending matters to people, and what they want when a topic is trending.",
      did: "In my first project at Yahoo, I quickly put together a product vision: a full-width summary at the top of the results page that explains why a topic is trending, with the most relevant information to dig into. I got buy-in from the head of product by sharing the vision alongside the incremental steps to get there, starting with a redesign of the trending module.",
      outcome: "The redesign increased clicks on the module by 73%. The overall volume was still small, so instead of investing more in the module, we chose to focus on improving news searches as a whole. The vision lived on: other designers built on the full-width “why it’s trending” summary in later projects.",
      ask: "How pairing a vision with a first step won buy-in",
    },
    pairs: ["ys", "yj"],
    todo: [] },

  { id: "ys", name: "Top-of-page answers", featured: true, tags: ["discover", "vision", "build"], color: "lav",
    company: "Yahoo", year: "2026", cover: "7 in a month",
    badges: ["Shipped"],
    title: "Seven new search features launched in one month, as acting PM",
    why: "One of Yahoo Search’s top priorities for 2026 had no product manager. I stepped in to fill the role and helped define the metrics. Together with engineering and design (and Claude), we launched seven features in a month.",
    img: "img/yahoo-super-top.webp", fit: "screen", thumb: "img/yahoo-st-finance.webp",
    alt: "A full-width Yahoo Search section for a trending news topic: why it’s trending, what five sources are saying, coverage from the left, center and right, top stories and related topics, above the regular results",
    stage: { wall: [[0, 2], [1, 4], [3, 5]], wallAr: 2000 / 1120, hold: 0.55, frames: [
      { img: "img/yahoo-st-finance.webp", bare: true, size: [2000, 1575], crop: [0, 0, 1, 1], front: [0.3700, 0.2899, 0.8424], past: [0.3700, 0.2899, 0.8424, 0],
        tag: "Finance", label: "Launched: finance", alt: "Launched finance answer for a Tesla stock search: price chart, key stats, earnings, related stocks and news, above analyst views and quarterly financials" },
      { img: "img/yahoo-st-sports.webp", bare: true, size: [2000, 1292], crop: [0, 0, 1, 1], front: [0.4200, 0.2782, 0.7674], past: [0.4200, 0.2782, 0.7674, 0],
        tag: "Sports", label: "Launched: sports", alt: "Launched sports answer for an NFL search: this week’s schedule, passing leaders and a news story, above the regular results" },
      { img: "img/yahoo-st-people.webp", bare: true, size: [2000, 1515], crop: [0, 0, 1, 1], front: [0.4700, 0.3500, 0.8103], past: [0.4700, 0.3500, 0.8103, 0],
        tag: "People", label: "Launched: people", alt: "Launched people answer for a LeBron James search: photos, age, net worth, team and stats, above AI takeaways, top stories and an overview" },
      { img: "img/yahoo-st-movie.webp", bare: true, size: [2000, 1577], crop: [0, 0, 1, 1], front: [0.5200, 0.3952, 0.8435], past: [0.5200, 0.3952, 0.8435, 0],
        tag: "Movies", label: "Launched: movies", alt: "Launched movie answer for an Avengers: Doomsday search: trailer, release date, director, news and cast, above AI takeaways and an overview" },
      { img: "img/yahoo-st-tv.webp", bare: true, size: [2000, 1511], crop: [0, 0, 1, 1], front: [0.5700, 0.4193, 0.8082], past: [0.5700, 0.4193, 0.8082, 0],
        tag: "TV shows", label: "Launched: tv shows", alt: "Launched TV answer for a search for The Office: ratings, where to watch, news and cast, above an episode guide and an about section" },
      { img: "img/yahoo-st-weather.webp", bare: true, size: [2000, 1462], crop: [0, 0, 1, 1], front: [0.6200, 0.4462, 0.7819], past: [0.6200, 0.4462, 0.7819, 0],
        tag: "Weather", label: "Launched: weather", alt: "Launched weather answer for a New York weather search: hourly temperature, upcoming rain, UV index, air quality and conditions, above the regular results" },
    ] },
    glance: { role: "Designer and acting PM", platform: "Web and mobile web", when: "September–October 2026" },
    story: {
      problem: "Yahoo Search was adding full-width sections at the top of the results page that surface what you’re most likely looking for (internally, we called them SuperTops). They were one of the features Yahoo Search considered most important for 2026, with a set date to launch many at once, and the squad no longer had a product manager.",
      did: "The idea began in my trending news vision, and another designer later turned it into a modular system and sold it. When the squad lost its PM, I stepped into the role and kept designing on the side. With the engineering lead, our technical project manager, the squad’s designer and engineers (and Claude), we built and launched them quickly, from complex ones like sports to simpler ones like finance.",
      decisions: [
        ["How to measure success.", "Click-through didn’t fit, since a good answer means people may not need to click. We watched abandonment and reformulation (searching again to clarify) instead."],
        ["Launch on time.", "To hit the launch date, we shipped once we saw our metrics weren’t hurt, rather than waiting on long-term measures that take time to read."],
        ["Ads come first.", "No top-of-page answers when ads appeared at the top of the page, because showing both hurt the business."],
      ],
      outcome: "Seven of these features launched in one month, covering Yahoo Search’s most important searches: finance, sports (NFL, NBA, MLB and NHL), people (actors, musicians, athletes and politicians), movies, TV shows, local and weather. They launched without hurting our metrics. What we ultimately wanted to move was long-term search engagement, which is hard to measure quickly.",
      ask: "Stepping in as PM and helping define how to measure success",
    },
    pairs: ["yv", "yt", "yp"],
    todo: [] },

  { id: "yv", name: "Top-of-page answers vision", featured: true, tags: ["vision", "discover"], color: "cream",
    company: "Yahoo", year: "", cover: "the pitch",
    badges: ["Vision", "Journey map"],
    title: "The vision behind Yahoo Search’s top-of-page answers",
    why: "I pitched Yahoo Search leaders a new kind of answer at the top of results, and they backed it.",
    glance: { role: "Originated the concept", platform: "Web and mobile web", when: "Add dates" },
    story: {
      problem: "People had to dig through results to understand a topic.",
      did: "Mapped how people follow a news topic and presented a vision to Yahoo Search leaders: a modular answer at the top of the page that adapts, with more news when someone is in the news and less when they aren’t.",
      outcome: "Leaders backed it, and it became the program of top-of-page answers (SuperTops).",
      ask: "Selling a big idea to leadership",
    },
    pairs: ["ys", "yt"],
    todo: ["when"] },

  { id: "yr", hide: true, featured: false, tags: ["discover"], color: "sky",
    company: "Yahoo", year: "", cover: "top 100",
    badges: ["Redesign"],
    title: "Redesigning the top of Yahoo Search",
    why: "The area above the fold, rebuilt for the top 100 searches.",
    glance: { role: "Principal Product Designer", platform: "Web and mobile web", when: "Add dates" },
    story: {
      problem: "The top 100 searches deserved better than a list of links.",
      did: "Redesigned what appears above the fold for news, people, sports, companies, photos and local.",
      outcome: "Add what shipped, or what you can share.",
      ask: "Getting people to their next good decision",
    },
    pairs: ["ys", "yp"],
    todo: ["when", "outcome"] },

  { id: "yp", name: "Personalization", featured: true, tags: ["ai", "discover"], color: "cream",
    company: "Yahoo", year: "", cover: "for you",
    badges: ["Prototyped in code"],
    title: "Personalization people can feel, without a label on everything",
    why: "I made Yahoo Search results feel personal without labeling them, and prototyped it in Claude Code.",
    img: "img/yahoo-personalization.webp", fit: "screen", thumb: "img/yahoo-personalization-crop.webp",
    alt: "Yahoo Search results for “nfl” with a “Teams you follow” line for the Pittsburgh Steelers and Cleveland Browns, a Steelers game highlighted in the schedule, Aaron Rodgers called out under the passing leaders, and a “News about teams you follow” section",
    glance: { role: "Principal Product Designer", platform: "Web", when: "Add dates" },
    story: {
      problem: "We wanted people to know the page was personalized, but labeling everything would make it meaningless.",
      did: "Worked out how the signal works across the whole page and every module, and prototyped it in Claude Code.",
      outcome: "Add the result, or what you can share.",
      ask: "How personalization earns trust",
    },
    pairs: ["l1", "v2", "ys"],
    todo: ["when", "outcome"] },

  { id: "yj", name: "AI summaries research", featured: true, tags: ["ai", "discover"], color: "sky",
    company: "Yahoo", year: "2026", cover: "text > slides",
    badges: ["Research"],
    title: "The research that proved my own idea wrong",
    why: "People still expect AI summaries as text. My slideshow version didn’t land.",
    glance: { role: "Vision lead", platform: "Search", when: "January 2026" },
    story: {
      problem: "What should an AI summary look like in search?",
      did: "Ran vision research on several formats, including a slideshow I designed.",
      outcome: "People wanted text. I changed course.",
      ask: "What it changed about my expectations",
    },
    pairs: ["yp", "ya"],
    todo: [] },

  { id: "ya", name: "Agentic concepts", featured: false, tags: ["ai", "vision"], color: "lav",
    company: "Yahoo", year: "", cover: "plan it",
    badges: ["Concept"],
    title: "Agentic concepts: plan a trip, a workout, a week of meals",
    why: "I designed Yahoo concepts where AI plans a trip, a workout or a week of meals for you.",
    img: "img/yahoo-agentic.webp", fit: "screen", thumb: "img/yahoo-agentic-crop.webp",
    alt: "Yahoo Search results for “mediterranean diet” with an AI summary and “4 days of eating planned by Scout”: meals for each day with photos, “Refine with Scout” chips like “Make it more budget-friendly” and “Add a grocery list,” and a box to ask for something else",
    glance: { role: "Concept lead", platform: "Search", when: "Add dates" },
    story: {
      problem: "Most people don’t know what AI can do for them yet.",
      did: "Spec’d growth concepts where AI plans something on your behalf.",
      outcome: "Concepts only; not built.",
      ask: "Where agentic help earns its place",
    },
    pairs: ["yj", "v2"],
    todo: ["when"] },

  /* ---------------- Hinge Health ---------------- */
  { id: "ho", name: "Onboarding", featured: true, tags: ["discover", "lead"], color: "cream",
    company: "Hinge Health", year: "2019–2020", cover: "onboarding",
    img: "img/hinge-onb-signup.webp", stage: { wall: [], wallClass: "paperwall collage solo",
      /* [frame, left, top, width] in fractions of the stage: the blueprint wide, then the sign-up and the coach screen arrive on top of it */
      collage: [[0, 0.04, 0.05, 0.92], [1, 0.13, 0.33, 0.46], [2, 0.64, 0.33, 0.23]], frames: [
      { img: "img/hinge-blueprint.webp", cls: "bp", size: [2140, 1403], ar: 2.294, label: "Hinge Health’s first service blueprint",
        alt: "Hinge Health’s first service blueprint of onboarding, week by week from sign-up to after activation: what members receive by app, kit, text, email and web, what they do, and what each team does behind the scenes" },
      { img: "img/onb-signup-tile.webp", cls: "screen", size: [760, 802], label: "A new web sign-up page explaining the program",
        alt: "New web sign-up page in a browser: “You’ve come to the right place,” explaining the program’s three parts: a personalized care plan with a health coach and physical therapist, 15-minute exercise sessions, and education" },
      { img: "img/onb-coach-tile.webp", cls: "screen", size: [636, 1334], label: "In-app “Meet your coach” screen, so members could see their coach was a real person",
        alt: "In-app “Meet your coach” screen on a phone: the coach’s photo and name, certification, location and expertise, call and text options, and a short personal introduction" },
    ] },
    thumb: "img/onb-signup-tile.webp",
    badges: ["Shipped"],
    title: "Asked to fix coaching. The real problem was onboarding.",
    why: "My new squad at Hinge Health was asked to improve the member–coach relationship. Our research showed the real problem started earlier: members didn’t understand what they’d signed up for. The PM and I convinced leadership to refocus our roadmap on onboarding.",
    glance: { role: "Lead designer, new squad", platform: "Web sign-up, iOS and Android", when: "2019–2020" },
    story: {
      problem: "My first project at Hinge Health, a virtual physical therapy company that started by treating chronic pain with exercises and health coaching to build lasting habits. Coaches were central to the experience, and the head of product asked our squad to improve the member–coach relationship.",
      did: "We talked to members and coaches and mapped the member journey. Coaches told us they spent most of the first 30-minute call explaining the program, because members had signed up for a free benefit from their employer without knowing what it was. That left no time to build a relationship. Members also didn’t believe their coach was a human being. So I redesigned onboarding to make it clear what members had signed up for: new pages in the sign-up flow explaining the steps and what the coach was for, my own product photography so members could see what they’d get, and a clearer first-time app experience, including an in-app coach bio and a simpler, more member-focused assessment. I also created Hinge Health’s first service blueprint, to show how the experience should be restructured overall.",
      decisions: [
        ["Fix onboarding before coaching.", "Rather than work on coaching directly, we showed leadership the research and a journey map of where members dropped off. They agreed and changed our squad’s remit."],
        ["Start before the app.", "We treated onboarding as everything from sign-up to the kit arriving to the first time in the app, not just the first screens."],
      ],
      outcome: "We built our roadmap around onboarding, and the improvements launched. Others later built on the service blueprint.",
      ask: "Finding the problem behind the problem",
    },
    pairs: ["hx", "l3"],
    todo: [] },

  { id: "hx", featured: false, tags: ["build", "discover", "ai"], color: "lav",
    company: "Hinge Health", year: "2022", cover: "swap",
    badges: ["Bold bet"],
    title: "Asked for a swap button. Proposed a personalization system.",
    why: "“No floor exercises” works a lot like “only items under $50.”",
    glance: { role: "Lead designer", platform: "iOS and Android", when: "2022" },
    story: {
      problem: "Members wanted to switch out exercises that didn’t work for them.",
      did: "Designed a larger vision and concept-tested it: program-wide preferences (“I prefer not to get on the floor”), light/medium/high sessions, and easier, harder or different swaps. Then turned the feedback into the MVP design for exercise substitutions.",
      outcome: "Concept testing shaped the MVP for exercise substitutions.",
      ask: "Filters built on people’s real constraints",
    },
    pairs: ["v2", "ho"],
    todo: [] },

  { id: "hp", fill: ["Add the result: what changed for new members?"], name: "Packaging", featured: true, tags: ["build", "discover"], color: "sky",
    company: "Hinge Health", year: "", cover: "unboxing",
    badges: ["Physical product", "Research"],
    title: "Packaging for our physical exercise tools",
    why: "It started as a hackathon project. Then I worked with marketing and brand design to design and test the onboarding experience when members’ exercise kits arrive.",
    img: "img/hinge-kit-card.webp", fit: "insert",
    alt: "The kit’s insert card, titled “What’s in your shoulder care kit,” with line drawings of the tablet, chargers, motion sensors, tablet stand and resistance bands",
    glance: { role: "Designer, with a PM, marketing and brand design", platform: "Physical packaging and onboarding", when: "Add dates" },
    story: {
      problem: "The unboxing was a member’s first physical moment with us.",
      did: "It started as a hackathon project. Then I partnered with marketing and brand design to design, redesign and test the onboarding experience in the box: prototyped new packaging and ran one of my first in-person studies.",
      outcome: "I also produced the kit’s product photography, and designed Hinge Health’s first app store images, which are still in use with updated photos.",
      ask: "Designing the moment the box arrives",
    },
    pairs: ["ho", "l3"],
    todo: ["when", "outcome"] },

  { id: "hm", name: "Cohesion across conditions", featured: false, tags: ["lead"],
    company: "Hinge Health", year: "",
    badges: ["Horizontal", "Guidelines"],
    title: "Keeping one experience as Hinge Health expanded to more conditions",
    why: "As Hinge Health expanded to more conditions, I kept the member experience cohesive across teams with shared guidelines and components.",
    glance: { role: "Horizontal design lead", platform: "iOS and Android", when: "Add dates" },
    story: {
      problem: "Several teams were each extending their part of the app to new conditions.",
      did: "Led the multi-condition work across exercise therapy, check-ins and exercise feedback. As teams finished their parts, I kept design cohesive across groups: guidelines and components for assessments, first-time use, ratings, check-ins and editing conditions, plus rules for mapping activities to body parts with consistent language, visuals and story.",
      outcome: "Add the result.",
      ask: "Leading design across teams you don’t manage",
    },
    pairs: ["hu", "l1"],
    todo: ["when", "outcome"] },

  { id: "hu", name: "Unification", featured: false, tags: ["lead", "vision"],
    company: "Hinge Health", year: "2022",
    badges: ["Horizontal", "Workshop"],
    title: "Unifying Hinge Health’s member experience",
    why: "I led the exercise part of unifying Hinge Health’s member experience, co-ran the 2-day kickoff, and drove kit and hardware decisions, mostly without a PM.",
    glance: { role: "Exercise therapy design lead", platform: "iOS and Android", when: "2022" },
    story: {
      problem: "Separate experiences needed to become one.",
      did: "Planned and facilitated a 2-day kickoff workshop with product leaders. Worked across groups to define the short- and long-term unified exercise experience, and drove conversations about the kit and hardware, largely without product support. Wrote research goals and built prototypes, turned a written narrative into concept-test storyboards in 3 days, and helped a newly joined designer fold exercise therapy into one cohesive experience.",
      outcome: "Add the result.",
      ask: "Getting many teams to one experience",
    },
    pairs: ["hm", "v1"],
    todo: ["outcome"] },

  { id: "l3", name: "Research practice", featured: false, tags: ["lead"],
    company: "Hinge Health", year: "2020",
    badges: ["Launched"],
    title: "Starting Hinge Health’s UX research practice",
    why: "Hinge Health had no research team when I joined. I built its research practice from the ground up, working for months with security and legal so PMs, designers and engineers could talk to members and stay HIPAA compliant.",
    img: "img/hinge-uxr-handbook.webp", alt: "The first page of the Hinge Health User Research Handbook",
    stage: { short: true, fan: true, frames: [
      { img: "img/hinge-uxr-handbook.webp", flat: true, paper: true, notag: true, size: [900, 1117], crop: [0, 0, 1, 1], front: [0.53, 0.38, 0.85], past: [0.53, 0.38, 0.85, 0],
        label: "The research handbook, written around HIPAA and PHI", alt: "First page of the Hinge Health User Research Handbook: how to recruit and hold interviews with Hinge Health members and with people recruited through UserInterviews.com, a highlighted yellow note that special care is needed so no questions lead to storing PHI on that platform, and a table of contents covering research plans, surveys, recruiting members and non-members, and mandatory consent forms and screener approval" },
    ] },
    glance: { role: "Staff Product Designer", platform: "Practice and process", when: "2020" },
    story: {
      problem: "Hinge Health had no user research practice. PMs called a regular group of members with questions, which wasn’t unbiased and didn’t bring new ideas, and we couldn’t show anyone visuals or test new concepts. The blocker: no research tool like UserTesting was HIPAA compliant at the time, and security was rightly concerned about member data.",
      did: "I brought the idea to the head of design and didn’t wait to be asked; I just started. I talked to the research tool vendors and worked with security and legal for months to understand our restrictions. Then I built the budget, got the contract signed, wrote the handbook and trained designers and PMs to use it safely. Engineers joined the research sessions too. One of the first studies brought participants into the office for the first time.",
      decisions: [
        ["Work with security, not around them.", "Instead of pushing a tool through, I learned the restrictions from security and legal first, so I could recommend an approach they were comfortable with."],
      ],
      outcome: "Hinge Health had its first research tool and practice, and I helped hire its first user research manager.",
      ask: "Research with sensitive data",
    },
    pairs: ["l1", "ho"],
    todo: [] },

  { id: "l1", name: "AI guidelines", featured: true, tags: ["ai", "lead"],
    company: "Hinge Health", year: "2024",
    badges: ["Still in use"],
    title: "Company-wide guidelines for designing AI and personalization",
    why: "AI features were new, and about to spread across every team. I wrote Hinge Health’s guidelines for designing AI features members can trust, and teams still use them.",
    img: CDN + "810f5379-cbfa-4fce-8ac3-7cbae3824009/P3-1.png", alt: "Pages from company-wide guidelines for AI and personalization",
    glance: { role: "Author", platform: "All product teams", when: "2024" },
    story: {
      problem: "Every team was inventing its own rules for AI-powered features.",
      did: "Wrote shared guidelines for designing AI and personalization experiences for members, including how to expose what the AI is doing, and “don’t reveal our confidence level.”",
      outcome: "Still in use today.",
      ask: "Turning standards into AI checks before launch",
    },
    pairs: ["yp", "l3"],
    todo: [] },

  { id: "v2", name: "AI personalization vision", featured: false, tags: ["vision", "ai", "discover"],
    company: "Hinge Health", year: "2024",
    badges: ["Vision"],
    title: "A vision for AI-powered personalization",
    why: "As Hinge Health set out to bring AI into the member experience, the personalization team asked me to help craft a vision. With a growing designer, we created AI guidelines and concepts and user-tested them. The ideas went straight onto their roadmap, and teams across the company still use the guidelines to design AI features members can trust.",
    stage: { hold: 0.75, drift: true, frames: [
      { img: "img/hinge-ai-home.webp", mframe: true, notag: true, size: [398, 852], crop: [0.0101, 0.0023, 0.9799, 0.9906], front: [0.5, 0.375, 1.12], past: [0.5, 0.375, 1.12, 0],
        tag: "A home built around you", label: "A home screen built around each member’s goals and interests", alt: "Concept home screen: “Morning, Rowan,” a weather-based suggestion to walk outside, Rowan’s program for shoulder and back, and “For you” stretches chosen because of an interest in tennis" },
      { img: "img/hinge-ai-plan.webp", flat: true, notag: true, size: [383, 414], crop: [0.0104, 0.0048, 0.9791, 0.9807], front: [0.2, 0.26, 0.544], past: [0.2, 0.26, 0.544, 0],
        tag: "Explain the why", label: "A plan update that explains why it changed", alt: "Concept card: “Your updated plan is ready” for the goal of playing tennis without pain, explaining why the member’s knee hurts" },
      { img: "img/hinge-ai-insight.webp", flat: true, notag: true, size: [358, 72], crop: [0, 0, 1, 1], front: [0.815, 0.2, 0.395], past: [0.815, 0.2, 0.395, 0],
        tag: "Learn from habits", label: "An insight from when the member exercises most", alt: "Concept card: “You are most consistent when you exercise between 10AM and 12PM”" },
      { img: "img/hinge-ai-match.webp", flat: true, notag: true, size: [358, 145], crop: [0, 0, 1, 1], front: [0.185, 0.57, 0.395], past: [0.185, 0.57, 0.395, 0],
        tag: "Show the match", label: "An exercise scored by how well it fits the member", alt: "Concept card: Standing hip hinge, 60% match" },
      { img: "img/hinge-ai-sheet.webp", flat: true, notag: true, size: [390, 304], crop: [0, 0.1447, 1, 0.8026], front: [0.815, 0.5, 0.419], past: [0.815, 0.5, 0.419, 0],
        tag: "Adapt to feedback", label: "Member feedback shapes the next session", alt: "Concept sheet: Rate this exercise. “Thanks! Your next session will increase the challenge,” with a Dismiss button" },
    ] },
    img: "img/hinge-ai-plan.webp", thumb: "img/hinge-ai-plan.webp", alt: "“Your updated plan is ready” card: a tennis player’s goal, and why they have knee pain",
    glance: { role: "Vision lead", platform: "iOS and Android", when: "2024" },
    story: {
      problem: "The company had goals to bring AI into members’ experiences, and the personalization team, growing fast, needed a vision it could act on.",
      did: "After my daily-experience vision, the team asked for their own. I gauged what kind of vision a team in a rapid growth period would actually use, and with a growing designer, created a set of AI guidelines with concepts behind them. We user-tested the ideas, and I helped decide what to tackle first.",
      outcome: "Ideas from the guidelines went directly onto the personalization team’s roadmap, and teams across Hinge Health still use the guidelines to design AI features members can trust.",
      ask: "From health recommendations to shopping",
    },
    pairs: ["yp", "hx"],
    todo: [] },

  { id: "v1", name: "Daily experience", featured: false, tags: ["vision"],
    company: "Hinge Health", year: "2023–2024",
    badges: [],
    title: "Vision: 3-year vision for the daily member experience",
    why: "As lead designer across 5 squads and their designers, I kept Hinge Health’s daily exercise experience consistent, from its language to a shared visual style, and set where it goes next.",
    img: "img/hinge-vision-01.webp", alt: "Storyboard scenes from the 3-year vision: people fitting exercise, coaching and goals into daily life",
    stage: { wall: [[8, 0, 4, 9], [1, 5, 10, 2], [6, 3, 7, 11]], wallAr: 2000 / 1125, wallClass: "scenewall", frames: [
      { img: "img/hinge-vision-01.webp", size: [1100, 619], alt: "A virtual assistant offers to check whether her shoes support fallen arches, next to a physical therapist she can book" },
      { img: "img/hinge-vision-02.webp", size: [1100, 619], alt: "A range-of-motion arc shows her target for a hip flexor stretch" },
      { img: "img/hinge-vision-03.webp", size: [1100, 619], alt: "A slider from stretching to strength picks a quad, cross arm and hamstring stretch" },
      { img: "img/hinge-vision-04.webp", size: [1100, 619], alt: "A class on the TV shows Warrior 1 for 30 seconds, with 25 people taking it right now" },
      { img: "img/hinge-vision-05.webp", size: [1100, 619], alt: "A custom session of floor marches, rotating planks and side wall plank, with Send to mom" },
      { img: "img/hinge-vision-06.webp", size: [1100, 619], alt: "A Focus breathing exercise on the phone with a timer" },
      { img: "img/hinge-vision-07.webp", size: [1100, 619], alt: "Hello Jay: daily exercise complete because of his yoga class, and a mindful breathing suggestion" },
      { img: "img/hinge-vision-08.webp", size: [1100, 619], alt: "Camera tracking shows a 34 degree range of motion" },
      { img: "img/hinge-vision-09.webp", size: [1100, 619], alt: "A goal to dance at David’s wedding, 156 days to go, with muscles to strengthen and balance exercises" },
      { img: "img/hinge-vision-10.webp", size: [1100, 619], alt: "An exercise video with a rep counter and timer beside her as she squats" },
      { img: "img/hinge-vision-11.webp", size: [1100, 619], alt: "You reached your goal: Coach Dan and 5 others cheered you on, with Set a new goal" },
      { img: "img/hinge-vision-12.webp", size: [1100, 619], alt: "Jay stretches at his office desk, wearing his watch" },
    ] },
    glance: { role: "Lead designer, daily member experience", platform: "iOS, Android, wearables", when: "2023–2024" },
    story: {
      problem: "Hinge Health’s daily member experience was built by a neighborhood of pods: five squads, each with its own designer. Without someone looking across them, the experience could drift apart, from the language we used to how it looked.",
      did: "As lead designer across the neighborhood, I ran a biweekly cross-pod meeting on top of our regular critiques, where we looked more broadly at what was coming so we could stay ahead of the work. Over the years I also led visions and design tenets for the neighborhood, including exercise therapy, the overall daily experience and personalization. For the 3-year vision, I created a visual story of how members would benefit from a deeply personalized, social and integrated care experience.",
      decisions: [
        ["Inspire, don’t prescribe.", "The 3-year vision wasn’t a roadmap or feature spec for the pods. It was meant to push the team beyond what we thought was possible, so I kept the features low-fidelity but polished, leaving each team the autonomy to decide how to build them."],
      ],
      outcome: "The personalization squad saw the 3-year vision and asked for one of their own. That work led to the personalization-specific AI guidelines I developed.",
      ask: "Leading designers who don’t report to you",
    },
    pairs: ["v2", "z1"],
    todo: [] },

  { id: "v3", featured: false, tags: ["vision", "ai"],
    company: "Hinge Health", year: "2023",
    badges: ["Vision"],
    title: "An 18-month vision for camera-guided exercise",
    why: "Told through storyboards, before AI tools made that easy.",
    img: CDN + "c63181d5-509d-4754-b71d-0b6eb396cb74/P1-3+%283%29.png", alt: "Laptop showing a person doing an exercise guided by augmented reality",
    glance: { role: "Vision lead", platform: "iOS and Android", when: "2023" },
    story: {
      problem: "What camera-guided exercise could become in 18 months.",
      did: "Led a 3-day ideation workshop on what computer vision could do in the next 18 months. With product partners, I narrowed it to 2 focus areas and ideas we could build, refined them with R&D leadership, and storyboarded the experience so people understood it fast.",
      outcome: "Several ideas went onto the computer-vision team’s roadmap and were built, including setup improvements, real-time visual feedback, and a range-of-motion indicator in the sales demo.",
      ask: "Why 18 months is the right horizon",
    },
    pairs: ["z1", "v1"],
    todo: [] },

  { id: "z1", name: "Form coach", featured: true, tags: ["build", "vision"],
    company: "Hinge Health", year: "2021–2022",
    badges: ["Beta"],
    title: "Your phone as a form coach: I designed the MVP, then handed it off",
    why: "Hinge Health wanted to launch a new experience using computer vision. The PM and I set the strategy, and I concept-tested it, designed the MVP, then helped hire the designer who took over the squad.",
    stage: { wall: [[2, 6, 0], [5, 1, 4], [0, 3, 2], [4, 7, 5]], wallAr: 0.4621, wallW: 96, wallOff: [-30, -6, -22, -2], wallClass: "phonewall", frames: [
      { img: "img/hinge-cv-floor.webp", size: [924, 2000], crop: [0, 0, 1, 1], alt: "Setup: place your phone on the floor, 5 to 7 feet away" },
      { img: "img/hinge-fc-14-turn-sideways.webp", size: [414, 896], crop: [0, 0, 1, 1], alt: "“Turn sideways”: the camera tracks the member’s joints in red while they face the phone" },
      { img: "img/hinge-fc-15-sideways-complete.webp", size: [414, 896], crop: [0, 0, 1, 1], alt: "A green checkmark once the member has turned sideways, with joints now tracked in green" },
      { img: "img/hinge-fc-19-rep-counting.webp", size: [414, 891], crop: [0, 0, 1, 1], alt: "Rep counting during a squat: 9 reps, 29 seconds left, joints tracked in green" },
      { img: "img/hinge-fc-20-exercise-complete.webp", size: [422, 904], crop: [0.0071, 0, 0.9858, 0.9967], alt: "Exercise complete: “14 repetitions” with a checkmark over the dimmed camera view" },
      { img: "img/hinge-fc-48-summary.webp", size: [414, 896], crop: [0, 0, 1, 1], alt: "Challenge complete summary with confetti: squats 14 reps, lunges 15 reps, right and left core balance 24 and 22 seconds, and a Done button" },
      { img: "img/hinge-fc-volume.webp", size: [414, 896], crop: [0, 0, 1, 1], alt: "Setup: turn up the volume so you can hear the voice instructions and form feedback" },
      { img: "img/hinge-fc-lower-body.webp", size: [924, 2000], crop: [0, 0, 1, 1], alt: "Lower body challenge: camera-guided feedback, 30 seconds per exercise, starting with squats" },
    ] },
    img: "img/hinge-formcoach.webp", alt: "Three phone screens from the form coach: “Turn sideways” with a person’s joints tracked in red, a squat tracked in green with a 9-rep count and a 29-second timer, and “14 repetitions detected”",
    glance: { role: "Founding designer", platform: "iOS and Android", when: "2021–2022" },
    story: {
      problem: "Hinge Health, a virtual physical therapy company, had acquired a company with computer vision technology. The technology was there; the question was how to use it. Members exercising at home could wear sensors that checked their form, but they were cumbersome, had to be charged and were easy to fake. Computer vision could replace them with just a phone camera.",
      did: "With my product manager, I came up with four directions for the first MVP. It was hard to prototype, so I built a prototype in Keynote and ran the user study myself, faking the computer vision with manual cues, all before any code. Then I designed the MVP’s UX and UI, worked with the creative team on video and photography, and got it ready for beta. While handing off the MVP, I helped hire the designer who would take over the squad permanently, so I could move on to the next big thing.",
      decisions: [
        ["Choose the direction that teaches us fastest.", "The MVP’s purpose was learning, so we recommended a guided exercise session, like a regular session, because it let us learn the most, most quickly."],
        ["Design for five feet away.", "To see your whole body, the camera has to be at least five feet away, and people turn away from it mid-exercise. So we leaned on audio and large cues visible from across the room, new patterns with few examples to follow."],
      ],
      outcome: "The MVP launched to a beta group and gave us many sessions to learn from. That beta ultimately influenced the experience in the app today.",
      ask: "Prototyping before the tech was ready, and how I handed it off",
    },
    pairs: ["v3"],
    todo: [] },

  { id: "z3", featured: false, tags: ["build"],
    company: "Hinge Health", year: "2020",
    badges: ["Shipped", "Founding designer"],
    title: "Video visits MVP",
    why: "Knowing when not to invent: everyone already knows video calls.",
    img: CDN + "cf8ef7fd-6ea8-44d9-8d58-06fb3c9a9839/P2-3.png", alt: "Phone screen of a video visit with a clinician",
    glance: { role: "Founding designer", platform: "iOS and Android", when: "2020" },
    story: {
      problem: "Live video visits inside the app.",
      did: "Designed Hinge Health’s first video visits platform, for both members and physical therapists, matching the patterns people knew from Zoom and Google Meet.",
      outcome: "Add the result.",
      ask: "When to borrow a pattern and when to break it",
    },
    pairs: ["z1"],
    todo: ["outcome"] },

  { id: "z4", name: "Event tickets", featured: true, tags: ["discover", "build", "vision"],
    company: "OpenTable", year: "2017",
    badges: ["Shipped"],
    title: "Tickets for restaurant special events",
    why: "OpenTable had always been free for diners, and ticketed events were the first time they’d prepay for a table. Together with a consumer-side designer, we built the first beta, which sold 563 tickets across 31 events and brought in $65K.",
    img: "img/opentable-tickets-tablet.webp", stage: { hold: 0.35, gentle: true, frames: [
      { img: "img/opentable-tickets-tablet.webp", bare: true, shine: true, notag: true, size: [2000, 1410], crop: [0, 0, 1, 1], front: [0.4, 0.42, 0.86], past: [0.4, 0.42, 0.86, 0],
        tag: "Restaurant tablet", label: "Restaurant hosts selling event tickets on the tablet", alt: "Restaurant tablet, Add Payment Method step: Mother’s Day Brunch tickets, 2 at $75 for $150, a ticket-cost-waived toggle, credit card fields, and a note that the guest’s card is charged immediately" },
      { img: "img/opentable-tickets-phone.webp", bare: true, shine: true, notag: true, size: [982, 2000], crop: [0, 0, 1, 1], front: [0.845, 0.486, 0.66], past: [0.845, 0.486, 0.66, 0],
        tag: "Diner app", label: "Diners reviewing their tickets in the app", alt: "Diner app, review your selection: a wine dinner on Wednesday, July 18 at $275 per person, 2 tickets for 6:30 PM, a note that tickets are non-refundable, and Continue, 2 tickets" },
    ] },
    alt: "Tablet and phone screens for booking restaurant event tickets",
    glance: { role: "Lead Product Designer", platform: "iOS, Android, web", when: "2017" },
    story: {
      problem: "OpenTable had always been free for diners. Competitors offered prepaid tickets for special events, and we didn’t. Tickets could bring restaurants new customers and make a special menu less risky, since diners paid ahead. It would be the first time people prepaid for a table.",
      did: "We did user research, and worked with marketing and product to understand the product fit and which size of restaurants it suited. I paired with a designer on the consumer side to design the MVP for both diners and restaurants: how diners discover events, and the purchase and checkout flow. During the beta, we watched closely to make sure events were set up correctly, and to see how tickets were sold and marketed.",
      decisions: [
        ["Set clear expectations for diners.", "Diners needed to know exactly what they had prepaid for, and to arrive at the time on their ticket."],
        ["Protect restaurants.", "Anyone booked for an event without paying was flagged, so restaurants didn’t lose money. And hosts taking reservations by phone needed to know it was a special event so they could explain it."],
      ],
      outcome: "We launched the beta with 26 restaurants in 4 cities. 15 restaurants hosted 31 events, with $65K in ticket purchases.",
      ask: "Designing the first prepaid experience",
    },
    pairs: ["ys"],
    todo: [] },

  { id: "ot", featured: false, tags: ["discover", "build"], color: "cream",
    company: "OpenTable", year: "", cover: "drag & drop",
    badges: ["Shipped", "Design lead"],
    title: "Room setup and seating: OpenTable’s most complex restaurant tools",
    why: "How a restaurant sets up its room, down to dragging guests onto tables.",
    glance: { role: "Design lead, restaurant growth", platform: "iPad and web", when: "Add the year (2016–2018)" },
    story: {
      problem: "Every restaurant’s floor is different, and hosts seat guests under pressure.",
      did: "Designed how restaurants set up their rooms in the app, including the finer interaction details of assigning guests to tables with drag and drop. Led design for growth features like non-standard tables.",
      outcome: "Non-standard tables were adopted by 8% of restaurant customers in two months.",
      ask: "Designing for busy hosts under pressure",
    },
    pairs: ["z4"],
    todo: ["when"] },

  { id: "z2", name: "Rider and driver support", featured: false, tags: ["build"],
    company: "Lyft", year: "2018–19",
    badges: ["Design lead", "Vision to MVP"],
    title: "In-app chat support, and Lyft’s Help Centers",
    why: "I owned Lyft’s rider and driver Help Centers, and designed in-app chat support from vision through MVP, so people could get help fast in stressful moments.",
    img: CDN + "e3b4db0a-617f-4fb1-a1a3-c2112df9f5f9/P2-1.png", alt: "Phone screen of an in-app support chat",
    glance: { role: "Product Design Lead; owner of the rider and driver Help Centers", platform: "iOS and Android", when: "2018–2019" },
    story: {
      problem: "Getting help meant leaving the app, at moments of high emotion.",
      did: "Owned the rider and driver Help Centers. Built in-app chat support, from product vision to MVP, to resolve issues faster and reduce support costs.",
      outcome: "I left Lyft before the MVP launched, so I don’t have launch numbers to share.",
      ask: "When customers need a human",
    },
    pairs: ["z3"],
    todo: [] },
];

/* =========================================================
   SECTIONS: big claims in your own voice, one per top need,
   each followed by the work that proves it (as on sarahgholliday.com).
   "work" = project ids above. "points" = short text lines instead.
   Anything not used here appears under "More work".
   ========================================================= */
/* FEATURED: the one or two projects shown as large pictures in the introduction. */
window.FEATURED = ["yt", "ys"];

window.SECTIONS = [
  { id: "own", label: "Owning the experience",
    claim: "I own the experience, and the outcome",
    work: ["yt", "ys", "z2", "v1"] },

  { id: "people", label: "Growing designers",
    claim: "I grow designers",
    sub: "As an IC, I’ve been hiring and developing designers for years. Next, I want a team of my own.",
    points: [
      "Top 1% of mentors on ADPList (July 2024)",
      "Google Launchpad Accelerator mentor, 2017–2019",
      "Wrote interview guidelines at Lyft and Hinge Health, including two on-site design exercises",
      "Helped grow Hinge Health’s design team from 4 to 32, interviewing 130+ candidates and stepping into recruiting when my team had no manager",
      "Stood up new pods, then handed them to designers I mentored",
    ] },

  { id: "vision", label: "Vision and bold bets",
    claim: "I make bold bets, and get teams behind them",
    sub: "I jump in wherever I’m needed: founding designer on an MVP, acting PM when there’s no PM, or my own researcher when there’s no researcher. I’ve designed MVPs for Lyft chat support, OpenTable event tickets, Hinge Health video visits, computer vision and personalization. Then I hand the work to others to grow.",
    work: ["v2", "z1", "z4"] },

  { id: "ai", label: "AI-native",
    claim: "I build with AI every day",
    sub: "AI is my partner. It helps me move faster, and show a concept instead of describing it. I start in Claude Code, and I use AI for the busywork (tickets, synthesis, first drafts) so I can spend my time on decisions. I built this site with Claude.",
    work: ["ya", "l1"] },

  { id: "scale", label: "Beyond the design team",
    claim: "I bring good design to every team",
    work: ["l3", "hm", "hu"] },

];

/* =========================================================
   V2: the restructured page (switch V1 / V2 in the header).
   Three sections with projects, plus the designers list.
   ========================================================= */
window.HERO_V2 = {
  lede: "Principal Product Designer, mom of two and obsessive baby-product researcher.",
  pitch: "I’ve built a reputation for taking on ambiguous, company-changing problems. I jump in wherever I’m needed: as founding designer, acting PM or my own researcher. Then I hand the work off so others can grow it.",
  note: "", /* removed Dec 15; earlier text is in the backup */
  /* replaces the row of logos in V2: what I did at each place, and when */
  timeline: [
    { co: "Yahoo", logo: "yahoo.svg", h: "1.15rem", what: "Leading news design for Yahoo Search", when: "2024–2026" },
    { co: "Hinge Health", logo: "hinge-health.png", h: "1.55rem", what: "Leading the daily experience for virtual physical therapy patients", when: "2019–2024" },
    { co: "Lyft", logo: "lyft.png", h: "1.6rem", what: "Leading rider and driver support", when: "2018–2019" },
    { co: "OpenTable", logo: "opentable.png", h: "1.85rem", what: "Designing the most complex restaurant product experiences", when: "2014–2018" },
    { co: "Carnegie Mellon University", logo: "cmu.png", h: "1.85rem", what: "Master of Human-Computer Interaction", when: "" },
  ],
};
window.SECTIONS_V2 = [
  { id: "own", label: "Own the outcome", over: "You need someone accountable for results",
    claim: "I own the experience, and the outcome",
    work: ["yt", "ys", "ho"],
    names: { yt: "Start with the vision, begin with the first step", ys: "Do whatever it takes to get things done", ho: "Identify the right problem to solve" } },

  { id: "start", label: "Start new things", over: "You need a builder who pushes past safe, incremental work",
    claim: "I start new things, then hand them off to grow",
    work: ["z1", "v2", "z4"],
    names: { z1: "Lay the groundwork for others to succeed", v2: "Set a strategy that aligns with company goals", z4: "Break new ground for the business" } },

  { id: "lead", label: "Lead across teams", over: "You need someone who raises the bar across teams",
    claim: "I lead across teams",
    work: ["l3", "v1"],
    names: { l3: "Advocate for the user’s voice", v1: "Keep 5 squads consistent" } },

  { id: "people", label: "Grow designers", over: "You need someone to build and grow the team",
    claim: "I grow designers",
    sub: "Even as an IC, I’ve spent years hiring and developing designers.",
    points: [
      /* two columns that read down: the first three on the left, the last three on the right */
      "Helped grow Hinge Health’s design team from 4 to 32, interviewing 130+ candidates",
      "When my team had no manager, I sourced and contacted candidates and partnered with the people manager to bring them on",
      "Top 1% of mentors on ADPList (July 2024)",
      "Wrote the design interview process every interviewer used at Lyft and Hinge Health",
      "Advised startups as a UX mentor in Google’s Launchpad Accelerator, 2017–2019",
      "Mentor in Yahoo’s mentorship program",
    ] },
];
/* only these appear under "More work" in V2, in this order */
window.MORE_V2 = [];
window.WHY_OVER_V2 = "Why I’m excited about Babylist"; /* More work is hidden in V2 */

