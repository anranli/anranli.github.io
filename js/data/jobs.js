// Work history for the Experience section, newest first.
// `title`, `summary`, and `highlights` may contain HTML, so write & as &amp;.
// `imageShape` is optional: "wide" or "tall".
const COMPANIES = [
  {
    location: 'Los Angeles, CA',
    logo: 'riotgames.svg',
    links: [{ name: 'Riot Games', url: 'https://www.riotgames.com/' }],
    roles: [
      {
        title: 'Senior Engineering Manager',
        dates: 'Mar 2026 to now',
        team: 'Game Lifecycle, Player Platform',
        summary:
          "I lead three teams that build shared services and tools for all of Riot's games, spanning competitive play, game servers and game data, and the developer portal and releases.",
        highlights: [
          'Shipped features for League of Legends, VALORANT, 2XKO, and R&amp;D games, including replays, match history, matchmaking, and season rewards.',
          'Led the migration of VALORANT to our shared matchmaking service, from algorithm design through its dark launch.',
          'Improved reliability for live games by driving architecture improvements and incident response.',
          'Set AI adoption goals for my teams, starting with a gap analysis and AI code review tooling.',
          'Rebuilt the Competitive team through re-chartering, planning, and staffing. Improved team health scores from about 60% to nearly 100% while delivering every quarterly commitment.',
          'Manage engineering managers, engineers up to principal level, and contractors across the West Coast, Central US, Europe, and Brazil. Hired an engineering manager and engineers up to staff level. Lead a management mentorship group.',
        ],
        image: 'work-riot.jpg',
        alt: 'Anran Li beside a golden statue at Riot Games',
      },
      {
        title:
          "Senior Engineering Manager and Product Lead - <a href='https://2xko.riotgames.com/'>2XKO</a>",
        dates: 'Jul 2024 to Mar 2026',
        team: 'Experience Design and Application, 2XKO',
        summary:
          "I led engineering and product for UI/UX, social, engine and console, and end-to-end experiences on <a href='https://2xko.riotgames.com/'>2XKO</a>, Riot's free-to-play fighting game.",
        highlights: [
          'Chartered a new organization, and grew the group from one team of 7 developers to four teams of 40+. Created our roadmap through launch.',
          'Shipped 60+ features, including the main menu, chat, keybinds, peripherals, bot mode, and an offline mode for tournaments.',
          'Took the team through console certification and launch on PlayStation 5 and Xbox Series X/S.',
          "Replaced a patchwork of interfaces with one shared UI foundation, the subject of <a href='#featured'>my GDC talk</a>.",
          'Set up live operations for our public alpha playtest, including load testing, monitoring and alerts, and on-call training.',
          'Managed engineering managers, engineers up to staff level, UX and visual designers, and contractors across the West Coast, East Coast, and Sydney.',
        ],
        image: 'work-2xko.jpg',
        alt: 'Anran Li in front of the 2XKO demo stations at an event',
        imageShape: 'tall',
      },
      {
        title: 'Engineering Manager - Unannounced Multiplayer Action Game',
        dates: 'Jan 2022 to Jul 2024',
        team: 'Around Game, R&amp;D',
        summary:
          'I led engineering for metagame features, content, UI, and online services for a new multiplayer action game.',
        highlights: [
          'Chartered the organization with our lead producer and game designer, and grew the group from one team of 10 developers to three teams of 25+.',
          'Shipped 25+ features for progression, social, competitive, and first-time user experience, iterating from prototype to production-ready.',
          'Developed foundational infrastructure and tools, such as UI framework, HUD, notifications, and feature flags.',
          'Established UI and services tech standards, on-call process, quality bars, and knowledge sharing rituals.',
          'Promoted two engineers to staff level, and grew four technical leads and a new manager.',
        ],
        image: 'work-unannounced.jpg',
        alt: 'Riot Games logo',
      },
    ],
  },
  {
    location: 'Seattle, WA',
    logo: 'twitch.svg',
    links: [{ name: 'Twitch', url: 'https://www.twitch.tv/' }],
    roles: [
      {
        title: 'Engineering Manager',
        dates: 'Jul 2020 to Jan 2022',
        team: 'Commerce',
        summary:
          'I led a team of 12 engineers to innovate new ways to support streamers, including gift subscriptions, Bits, leaderboards, and Hype Trains.',
        highlights: [
          'Launched iOS Subscriptions, increasing subscriber retention by 20% and doubling creator revenue. Worked across multiple teams and with Apple to develop billing capabilities.',
          'Started a Checkout Strike Team that shipped 19 features and increased creator payouts by 10%. Created the model for rapid experimentation across the organization.',
          'Chartered and built a new 5-engineer “Community Builder” team, including defining KPIs and product roadmap.',
          "Co-founded and led the Women in Engineering group. Revamped the organization's hiring pipeline to improve hiring efficiency and source diverse candidates. Hired for the Internship and Apprenticeship programs.",
        ],
        image: 'work-twitch.jpg',
        alt: 'Anran Li sitting on a giant Twitch sign',
        imageShape: 'wide',
      },
      {
        title: 'Senior Software Engineer',
        dates: 'Nov 2017 to Jul 2020',
        team: 'Commerce',
        summary:
          'I built full-stack features for Subscriptions, Bits, Emotes, and esports, using Golang, Amazon Web Services, GraphQL, React, and TypeScript.',
        highlights: [
          'Architected the service behind the Overwatch League All-Access Pass, where fans could watch several streams at once. It later powered Subscriber-Only Streams and Squad Streaming.',
          "Shipped the Overwatch League All-Star Weekend, which raised $34,000 for the charity Child's Play.",
          'Built community leaderboards and reward integrations for watching esports, such as the Overwatch League and Heroes of the Storm Global Championship.',
          'Designed Holiday Cheering, where viewers unlocked exclusive emotes by cheering with Bits. We reused the technology for Pride, New Year, and other events.',
          "Optimized the team's instances across CPU, memory, and network usage. Merged the Amazon and Twitch data lakes by creating an ETL process.",
          'Onboarded and mentored 4 engineers. Designed and mentored an internship project.',
          'Won first place at the company hackathon for /gift, a chat command for gifting subscriptions.',
        ],
        image: 'work-owl.jpg',
        alt: 'Overwatch League and Twitch logos over a cheering esports crowd',
        imageShape: 'wide',
      },
    ],
  },
  {
    location: 'Redmond, WA',
    logo: 'microsoft.svg',
    links: [
      { name: 'Microsoft', url: 'https://www.microsoft.com/' },
      {
        name: '343 Industries (now Halo Studios)',
        url: 'https://www.halowaypoint.com/343-industries',
      },
    ],
    roles: [
      {
        title: "Software Engineer - <a href='https://www.halowaypoint.com/'>Halo</a>",
        dates: 'Jul 2015 to Nov 2017',
        team: 'Online Engagement',
        summary:
          "I shipped matchmaking, progression, profile, and other online services for <a href='https://www.xbox.com/games/halo-5-guardians'>Halo 5</a>, <a href='https://www.xbox.com/games/store/halo-wars-2/9NBLGGH5WMKM'>Halo Wars 2</a>, and <a href='https://www.xbox.com/games/halo-infinite'>Halo Infinite</a>, using C# and Azure.",
        highlights: [
          "Architected the studio's first A/B testing platform, and executed experiments that increased engagement and retention for Halo 5.",
          'Created all the stats, matchmaking, ranked, and XP features and systems for Halo Wars 2, including implementing a real-time stats pipeline and TrueSkill matchmaking algorithms.',
          'Built machine learning matchmaking (TrueSkill 2) for Halo Infinite with Microsoft Research, from model training to the skill and ranking APIs.',
          'Created a test automation framework that simulated streamed game events and API calls.',
          'Updated message processing, retry systems (Azure Queues), and the player appearance, preferences, and profile APIs.',
        ],
        image: 'work-halo.jpg',
        alt: 'Anran Li beside a life-size Master Chief statue',
      },
    ],
  },
];
