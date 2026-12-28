// Talks shown in the Speaking section of the home page, newest first.
// The All Talks page keeps its own table in speaking.html, so add new talks in both places.
// `description` may contain HTML. `tag` is optional.
const TALKS = [
  {
    title: 'Putting Data and AI to Work in Your Game',
    event: 'ThinkingData Summit',
    eventUrl:
      'https://www.pocketgamer.biz/thinkingdata-summit-global-studios-coming-together-to-rethink-liveops-and-data-during-gdc/',
    location: 'San Francisco, USA',
    date: 'Mar 2026',
    image: 'talk-thinkingdata.jpg',
    alt: 'Anran Li speaking at ThinkingData Summit 2026, beside a slide that reads Track, Design, Improve',
    description:
      "Every match, click, and quit tells you something about your players. In this talk, I share how data and AI have shaped the games and products I've worked on, and how you can put them to work in your own game. We'll cover three areas: tracking what your players are doing, designing more engaging experiences, and running experiments to make your game better. I'll walk through real examples, like mapping new players' first actions and onboarding them with bots in 2XKO, and experimenting with skill and matchmaking in Halo 5. You'll leave with practical ideas to try in your own game.",
    url: 'https://www.pocketgamer.biz/thinkingdata-summit-global-studios-coming-together-to-rethink-liveops-and-data-during-gdc/',
    linkText: 'Event info',
  },
  {
    title: 'Menus to Metagame: Building Features Beyond Core Gameplay',
    event: 'Game Industry Conference',
    eventUrl: 'https://gic.gd/',
    location: 'Poznań, Poland',
    date: 'Oct 2025',
    image: 'talk-gic.jpg',
    alt: 'Anran Li and Victoria Caña talking on stage at Game Industry Conference in Poznań',
    description:
      "The player experience doesn't start when the match begins or end when it's over. Game features and around game systems, like UI, cosmetics, social, and progression, are core to how players engage, express themselves, and stay connected over time. In this talk, we'll explore what it takes to design and ship game features at scale: the creative prototyping process that keeps player experience at the core, how cross-functional teams can bring these features to life, what a full feature development cycle looks like, and some first-hand examples from our experience at Riot Games, Pokémon, and Halo. <small class='credit'>Photo: Oskar Speruda</small>",
    url: 'https://x.com/anranli_/status/1981857317667967010',
    linkText: 'See the post',
  },
  {
    title: 'Career Paths into the Video Game Industry',
    event: 'PAX West',
    eventUrl: 'https://west.paxsite.com/',
    location: 'Seattle, USA',
    date: 'Sep 2024 and Sep 2025',
    image: 'talk-pax.jpg',
    alt: 'Anran Li laughing with two panelists on stage at PAX West 2024',
    description:
      "The video game industry is mysterious and competitive to get into. We're here to help demystify the process! Come learn how we got started in the games industry, and we'll share some tips on how you can as well. We'll discuss the interview process and how to improve your chances, as well as a few less conventional ways to break into the industry.",
    url: 'https://www.youtube.com/watch?v=fcrYw-fk1Zg',
    linkText: 'Watch the 2024 panel',
  },
  {
    title: 'Lessons from Building My Dream Career as an Engineer in Video Games',
    event: 'SINFO',
    eventUrl: 'https://sinfo.org/',
    location: 'Lisbon, Portugal',
    date: 'Feb 2025',
    image: 'talk-sinfo.jpg',
    alt: 'Anran Li speaking on stage to a full audience at SINFO in Lisbon',
    description:
      "Anran has a dream career as an engineer on video games, with roles at Halo, Twitch, and Riot Games. She will share her inspiration that drew her to the industry, insights into how it's really like working on games, and tips on navigating career decisions. Anran will also share some general career advice such as how to land that next position, finding mentors, sponsors, and allies at your workplace, and how to level up for promotions.",
    url: 'https://www.youtube.com/watch?v=03m8UZt0Bjs',
    linkText: 'Watch the talk',
    tag: 'Keynote',
  },
  {
    title: 'Women in Games: Past, Present, and Future',
    event: 'PAX West',
    eventUrl: 'https://west.paxsite.com/',
    location: 'Seattle, USA',
    date: 'Sep 2024',
    image: 'talk-pax-women.jpg',
    alt: 'PAX West banner: August 30 to September 2, 2024, Seattle, WA',
    description:
      "How has female representation in video games and the studios behind them evolved over time? Through a blend of personal experiences, industry analysis, and cultural observations, this panel will explore the changing landscape of gender diversity within games and discuss the collective steps needed for women to achieve greater representation and empowerment. <small class='credit'>Image: <a href='https://store.steampowered.com/sale/paxwest24'>PAX West 2024 on Steam</a></small>",
  },
  {
    title: "How to Land a Job in Games, from a Hiring Manager's Perspective",
    event: 'Game Access',
    eventUrl: 'https://game-access.com/',
    location: 'Brno, Czech Republic',
    date: 'May 2024',
    image: 'talk-gameaccess.jpg',
    alt: 'Game Access 2024 speaker card for Anran Li, Engineering Manager at Riot Games',
    description:
      "Interested in starting a career in games? Or improving your chances for your next job search? Come learn from a technical hiring manager on what they look for when evaluating candidates. We'll cover topics such as making your application stand out, networking, resume tips, behavioral interviews, technical interviews, and more!",
    url: 'https://24.game-access.com/conference/speakers/anran-li/',
    linkText: 'Event info',
  },
  {
    title: 'Strategic Storytelling Using Data',
    event: 'Girl Geek X Elevate',
    eventUrl: 'https://elevate.girlgeek.io/',
    location: 'Virtual',
    date: 'Mar 2024',
    image: 'talk-girlgeek.jpg',
    alt: 'Video panel with Anran Li, Jessica Burns, and Brenda Garcia Lemus',
    description:
      "Having mastered the art of understanding and leveraging data to enhance their roles and projects, this fireside chat session kicks off with personal stories of their career journeys, revealing the paths that led them to their current positions. Panelists will share how they strategically harnessed data in their roles, recounting anecdotes of how they turned insights into impactful results. As the conversation unfolds, expect to hear captivating stories of innovation, from hackathons to projects (and side projects!), that have left a lasting mark on the companies they've contributed to. Fueled by the energy of collaborative conversation, dive into the world of data-driven strategic storytelling with a unique twist to spark insightful discussions.",
    url: 'https://www.youtube.com/watch?v=DMo7duQ4Roo',
    linkText: 'Watch the panel',
  },
  {
    title: 'Career Paths into Game Development',
    event: 'San Diego Comic-Con',
    eventUrl: 'https://www.comic-con.org/cc/',
    location: 'San Diego, USA',
    date: 'Jul 2023',
    image: 'talk-comiccon.jpg',
    alt: 'Anran Li at the panel table at San Diego Comic-Con',
    description:
      'As the business of video games now surpasses the annual revenues of both film and music combined, public interest in pursuing a career in the game industry has increased in recent years. This has spawned a wide variety of educational and vocational options for individuals to pursue game development, but how exactly does one get the knowledge they need and then find a job in this very competitive industry? Learn from veteran game industry professionals about what it takes to launch a game development career and how there are many paths into the industry.',
    url: 'https://comiccon2023.sched.com/event/1OX7W/career-paths-into-game-development',
    linkText: 'Panel info',
  },
];
