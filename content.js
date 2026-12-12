/* Portfolio v3 prototype: all copy lives here. DRAFT copy by Claudius from resume, LinkedIn and wiki notes.
   [square brackets] = a gap only Ming can fill. Keep facts; rewrite the voice freely. */
window.SITE = {
  name: 'Kow Ming Yuan',
  tagline: 'Mechanical engineering · robotics · NUS',
  hello: [
    `Hi! I'm Ming, a penultimate-year Mechanical Engineering student at NUS on the Engineering Scholars Programme. I aspire
    to build scalable, intelligent solutions for complex engineering challenges through robotics, especially where
    engineering meets sustainability and wildlife conservation.`,
    `I'm minoring in the Innovation &amp; Design Programme (iDP) and Computer Science, with specialisations in Robotics and in
    Energy &amp; Sustainability.`,
    `I'm looking for a summer internship from May to August 2027 in robotics and mechanical engineering, energy and
    sustainability, or nature tech and wildlife conservation. Feel free to reach out!`,
    `I also founded MING.PHOTO, a photography and videography business built on 8+ years behind the camera, covering sports,
    events, concerts, street and travel. Running it alongside a demanding degree has sharpened my project management,
    client relations and marketing.`,
  ],
  looking: 'Looking for a robotics or mechatronics internship, May to August 2027.',
  selected: ['beachboy', 'spot', 'amr', 'me3243', 'claudius', 'fkh69'],
  email: 'e1516775@u.nus.edu',
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/mingyk/'],
    ['GitHub', 'https://github.com/Kmyming'],
    ['ming.photo', 'https://www.instagram.com/ming.photo/'],
  ],
  about: [
    `I study Mechanical Engineering at NUS on the Engineering Scholars Programme, with a minor in the Innovation &amp;
    Design Programme, a second minor in Computer Science, and specialisations in Robotics and in Energy &amp; Sustainability.
    I'm on exchange at the University of Waterloo from January to April 2027.`,
    `The thread through my work is systems that have to survive the real world. I care most about where engineering meets
    sustainability and conservation, which is why a beach-cleaning robot was the project I pushed hardest for. [Add one
    line on why conservation matters to you: a trip, a moment, a photo you took.]`,
    `Outside engineering I run MING.PHOTO, a sports and events photography business. Eight years behind a camera taught me
    to plan for the moment you only get once, and that habit carries straight into field testing.`,
  ],
  education: [
    ['National University of Singapore', 'B.Eng. Mechanical Engineering (Hons) · Engineering Scholars Programme · GPA 4.84 / 5.00', '2025 – 2028'],
    ['University of Waterloo', 'Exchange · Feedback control, thermodynamics, mechanics of machines', 'Jan – Apr 2027'],
    ['Hanyang University', 'Winter School · Numerical Analysis (A+)', '2025 – 2026'],
    ['Victoria Junior College', 'GCE A-Levels · Physics, Chemistry, Mathematics, Economics, H3 Physics', '2021 – 2022'],
  ],
  skills: {
    'Mechanical': ['SOLIDWORKS (CSWA)', 'Fusion 360', '3D printing', 'Laser cutting', 'Mechanism design', 'Rapid prototyping'],
    'Robotics': ['ROS 2', 'slam_toolbox', 'Gazebo', 'RViz2', 'Spot SDK', 'Path planning', 'Motion control'],
    'Electronics': ['KiCad (basic)', 'Raspberry Pi', 'Arduino', 'ESP32', 'RS485', 'Li-ion packs', 'Soldering & chip rework'],
    'Software': ['Python', 'JavaScript', 'Bash', 'Linux', 'Docker', 'Git', 'GitHub Actions'],
    'AI & tools': ['Claude Code', 'MCP', 'LLM wiki', 'Gemini API', 'Workflow automation'],
  },
  awards: [
    ['CDE Innovation Challenge, EUREKA Track: Finalist, Top 5', '2026'],
    ['RC4 Pitching Competition: 3rd, $10,000 grant', '2026'],
    ['Certified SOLIDWORKS Associate', '2026'],
    ['NUS Engineering Scholars Programme', '2025'],
    ['Commanding Officer Coin, BMTC School 2', '2024'],
    ['Singapore Science & Engineering Fair: Finalist', '2022'],
    ['Singapore Physics League: Honourable Mention', '2022'],
    ['A*STAR Science Award', '2019'],
  ],
};

/* kind: project | experience. model: beachboy | launcher | null. Order = newest first. */
window.ENTRIES = [
  {
    slug: 'beachboy', thumb: 'img/beachboy.png', main: ['Fusion 360', 'Mechanism design', 'Raspberry Pi 5', 'Test & evaluation'], kind: 'project', cats: ['Robotics', 'Mechanical'],
    title: 'BeachBoy', year: '2026',
    short: 'A beach-cleaning attachment for a robot base that picks litter out of wet and dry sand.',
    meta: [['Role', 'Mechanical lead, separator & storage'], ['Period', 'Jan – Nov 2026'], ['Team', '5 · CDE3301'], ['Partner', 'ReSustainability Pte Ltd']],
    model: 'beachboy',
    metrics: [['>80%', 'collection rate on the bench'], ['76 / 96', 'runs sand-to-bin at build 4, up from 5'], ['Top 5', 'CDE Innovation Challenge']],
    links: [['Project site', 'https://jeonwonje.github.io/beachboys/']],
    sections: [
      ['The problem', `Beach cleaners clear the wet band by the waterline by hand, because most machines are built for dry sand.
        We found our industry partner, ReSustainability, ourselves. [Add: what you heard from their workers that
        changed the brief.] The brief we ended with was narrow on purpose: a module on an existing robot base that lifts debris out of
        wet sand and drops the sand back.`],
      ['What I built', `I owned the part in the middle, the separator that shakes sand away from litter, and the bin it
        empties into. It started as a full trommel drum, a rotating mesh cylinder like the ones in a quarry. It ended as a
        half-drum that rocks back and forth on a friction drive held in place by springs.
        <br><br>Before any of that, the robot base itself was dead. Its onboard computer had failed, so I replaced it with a
        Raspberry Pi 5, cut the STM32 out of the loop and drove both motor drivers directly over RS485.`],
      ['What went wrong', `Almost everything, once. The first rim was 3D printed and too small. The bicycle rim that
        replaced it worked until we halved the drum to save space, and then the capstan drive that rocked it died halfway
        through a test day. Wet sand clumped on the plate meant to funnel it away.
        <br><br>The lesson I keep coming back to is from build 3. We changed four things at once, the numbers moved, and we
        could not say which change did it. Build 4 changed one problem at a time, and 76 of 96 runs carried debris all
        the way to the bin, against 5 the build before.`],
      ['What the beach taught me', `On the bench, intake was 92% in dry sand. On Palawan Beach it was closer to a third.
        Nothing was broken; the bench just wasn't the beach. I designed the test programme, including the NASA-TLX and
        System Usability Scale for the user side, and the field day was the test that mattered most.
        [Add your own take: what would you change first for build 6?]`],
    ],
    skills: {
      used: ['Fusion 360', '3D printing', 'Laser cutting', 'Raspberry Pi 5', 'Python'],
      gained: ['Mechanism design', 'RS485 motor control', 'Test & evaluation design', 'NASA-TLX & SUS', 'Systems design', 'Working with an industry partner'],
    },
  },
  {
    slug: 'spot', thumb: 'img/spot.png', main: ['Fault diagnosis', 'ROS 2', 'Spot SDK', 'KiCad'], kind: 'experience', cats: ['Robotics', 'Research'],
    title: 'Reviving a robot dog', year: '2026', org: 'Engineering Design & Innovation Centre, NUS',
    short: 'UROP: diagnosing and repairing a Boston Dynamics Spot without vendor parts or joint-level access.',
    meta: [['Role', 'Robotics Research Intern (UROP)'], ['Period', 'May – Jul 2026'], ['Team', 'With Yi Zhang · supervised by Nicholas Chew'], ['Press', 'CDE News feature']],
    model: 'spot', media: 'PHOTO · Spot walking the E2A stairs after the repair',
    metrics: [['2', 'battery packs rebuilt from cells'], ['3', 'autonomous missions passed'], ['0', 'vendor parts used']],
    links: [['CDE News', 'https://cde.nus.edu.sg/news/operation-spot-bringing-a-robot-dog-back-to-life/'], ['Repo', 'https://github.com/eggsacc/spot-rehab']],
    sections: [
      ['How it arrived', `Dead. Both batteries flat beyond saving and one hind leg that froze on every boot. Boston Dynamics
        doesn't sell parts to people like us, and the API stops above the joints, so everything we learnt had to come from
        the signals the robot already exposed.`],
      ['What I did', `I rebuilt both battery packs from Samsung 30Q cells, with ABS-GF brackets and laser-cut nickel strips.
        I wrote <code>spot_diagnostics</code>, a ROS 2 package that plots every joint per leg, so a frozen joint shows up as a
        flat line. Then we took the robot apart, mapped its electronics, designed a breakout board in KiCad and compared the
        encoder EEPROM dumps byte by byte.`],
      ['Being wrong, twice', `Our first root cause was a bad encoder chip, and the evidence looked clean: the fault followed
        the chip when we swapped legs. We replaced it and both hind legs flagged. The breakout board I designed turned out to
        probe the wrong connector. The real cause was quieter. Every teardown had worn the magnet discs the encoders read,
        and filing a spacer to bring the air gap down to 0.15 mm brought the left leg back.
        <br><br>That changed how I debug. Write everything down with a date, because the log is what caught our wrong
        assumptions. And check whether your own testing is changing the thing you measure.`],
      ['Proof of repair', `Spot stood, walked, climbed stairs and ran three Autowalk missions around E2A with a behaviour
        tree we built on the Spot SDK. We also brought the rear camera back by moving firmware over from a working one.`],
    ],
    skills: {
      used: ['ROS 2', 'Python', 'Linux', 'Docker', 'Soldering'],
      gained: ['Fault diagnosis', 'Spot SDK & Autowalk', 'KiCad (basic)', 'Li-ion pack building', 'Chip rework', 'EEPROM analysis', 'Engineering logbooks'],
    },
  },
  {
    slug: 'me3243', thumb: 'img/me3243.svg', main: ['ROS 2', 'Path planning', 'Motion control', 'Python'], kind: 'project', cats: ['Robotics', 'Software'],
    title: 'Path planning & motion control', year: '2026', org: 'ME3243 Robotic System Design',
    short: 'Upgrading a simulated TurtleBot3 from Dijkstra and Pure Pursuit to Theta* and Regulated Pure Pursuit.',
    meta: [['Role', 'Planner, controller & evaluation'], ['Period', 'Oct – Nov 2026'], ['Stack', 'ROS 2 · Gazebo · Python'], ['Module', 'ME3243']],
    model: null, media: 'GIF · planned vs driven path, before and after',
    metrics: [['−76%', 'RMS tracking error'], ['−10%', 'driven path length'], ['180 → 1', 'plans per run']],
    links: [],
    sections: [
      ['Measure first', `Before changing anything I wrote an evaluation node that logged every run and a Bash script that
        re-ran the course on its own. It felt slow at the time. It meant every change after that came with a number
        instead of a feeling.`],
      ['What changed', `Dijkstra became Theta*, which cuts corners on the grid, with Savitzky–Golay smoothing on top. Pure
        Pursuit became Regulated Pure Pursuit with a rotate-to-heading step, so the robot slows into curves instead of
        swinging wide. Driven paths got up to 10% shorter and RMS tracking error fell by up to 76%.`],
      ['The surprise', `The robot was replanning 180 times per run. A small finite state machine for multi-goal missions
        cut that to one, with almost no change to time-to-goal. On a real robot that is compute you get back.
        [Add: what would you try next on hardware?]`],
    ],
    skills: {
      used: ['ROS 2', 'Python', 'Gazebo'],
      gained: ['Path planning (Theta*)', 'Regulated Pure Pursuit', 'State machines', 'Matplotlib', 'Bash automation', 'Experiment design'],
    },
  },
  {
    slug: 'amr', thumb: 'img/amr.png', main: ['SOLIDWORKS', 'ROS 2', '3D printing', 'System integration'], kind: 'project', cats: ['Robotics', 'Mechanical'],
    title: 'Warehouse AMR', year: '2026', org: 'CDE2310 Fundamentals of System Design',
    short: 'A TurtleBot3 that maps a warehouse, finds its docking markers and launches payloads.',
    meta: [['Role', 'Payload mechanism & integration'], ['Period', 'Jan – Apr 2026'], ['Team', 'Group 10'], ['Stack', 'ROS 2 Humble · SOLIDWORKS']],
    model: 'turtlebot',
    metrics: [['4', 'launcher body iterations'], ['1', 'ROS 2 package for the whole stack']],
    links: [['Project site', 'https://kmyming.github.io/CDE2310_G10_2526/']],
    sections: [
      ['The mission', `Explore an unknown warehouse, find ArUco markers at the stations and deliver ping-pong balls to each
        one. The team stack was slam_toolbox for mapping, frontier exploration, A* and Pure Pursuit.`],
      ['The launcher', `My part was the payload. I designed a servo-driven rack-and-pinion launcher with a spring, fed by a
        helix magazine, in SOLIDWORKS. It went through four main bodies and two pushers on the printer before it fed
        reliably. Then I wrote its ROS 2 node.`],
      ['Where it broke', `The mechanism was the easy part. Integration was hard. I pulled everyone's nodes into one package, and
        on the real robot it kept losing itself. The cause was TF frames dropping, so the robot's idea of where it was
        broke apart. Fixing that closed most of our sim-to-real gap, and taught me that systems tend to fail at the
        joins between parts.`],
      ['A side quest', `I also set up a GitHub Actions pipeline that used Gemini 2.5 Flash-Lite to write our changelog and
        pull-request notes, so nobody had to.`],
    ],
    skills: {
      used: ['SOLIDWORKS', '3D printing', 'Python', 'Git'],
      gained: ['ROS 2 Humble', 'slam_toolbox', 'Gazebo', 'TF debugging', 'System integration', 'CONOPS', 'GitHub Actions', 'Gemini API'],
    },
  },
  {
    slug: 'claudius', thumb: 'img/claudius.svg', main: ['Claude Code', 'MCP', 'Python', 'Automation'], kind: 'project', cats: ['Software'],
    title: 'Claudius, my AI agent', year: '2026',
    short: 'A personal AI agent with a long-term memory, reachable from Telegram.',
    meta: [['Role', 'Solo build'], ['Period', 'Jul 2026 – now'], ['Stack', 'Claude Code · MCP · Python · systemd']],
    model: null, media: 'SCREEN · a Telegram thread with the daily internship digest',
    metrics: [],
    links: [],
    sections: [
      ['Why', `I kept losing context between tools: project notes in one place, tasks in another, half-finished ideas
        everywhere. So I built an agent that keeps its memory in a plain Markdown wiki and talks to me over Telegram.`],
      ['What it does', `It tracks tasks across my projects, syncs deadlines to my calendar, keeps a log of what it did, and
        runs skills I wrote for it. The newest one scans internship boards every day at noon and sends me a short digest.`],
      ['What I learnt', `The hard part was not the model. It was memory and boundaries: what the agent should remember, where
        it writes, and what it must never do without asking. Read-only by default turned out to be the most useful rule I set.`],
    ],
    skills: {
      used: ['Python', 'Linux', 'Git'],
      gained: ['Claude Code', 'MCP', 'Agent skills', 'Context engineering', 'systemd', 'Workflow automation'],
    },
  },
  {
    slug: 'ming-photo', kind: 'experience', cats: ['Business'],
    title: 'MING.PHOTO', year: '2025 –', org: 'Founder and lead photographer',
    short: 'Turning eight years of photography into a sports and events business.',
    meta: [['Role', 'Founder'], ['Period', 'Jan 2025 – now'], ['Clients', 'HYROX Singapore, Singapore Floorball League, SIA']],
    model: null, media: 'PHOTO · your best sports frame',
    metrics: [['300K+', 'likes across platforms'], ['8+', 'years shooting']],
    links: [['Instagram', 'https://www.instagram.com/ming.photo/']],
    sections: [
      ['What it is', `A photography and videography business for sports, corporate work and events, from HYROX Singapore and
        the Singapore Floorball League to the SIA Cabin Crew Games.`],
      ['What it taught me', `Running it next to a degree forced me to build systems: how I quote, how I hand over, how I keep
        three clients on schedule in the same week. A lot of the automation habits in my engineering work started here.
        [Add a moment: a shoot that went wrong and how you saved it.]`],
    ],
    skills: { used: ['Lightroom', 'Photoshop', 'DaVinci Resolve'], gained: ['Client management', 'Pricing', 'Content distribution', 'AI workflow automation'] },
  },
  {
    slug: 'teaching', kind: 'experience', cats: ['Teaching'],
    title: 'Teaching & facilitation', year: '2023 – 25', org: 'TinkerTanker · Acorn Training',
    short: 'Building classroom tools, then teaching Swift, micro:bit and Figma in schools.',
    meta: [['Roles', 'Software intern, then trainer'], ['Period', 'Feb 2023 · Feb – Jul 2025']],
    model: null, media: 'PHOTO · a micro:bit class',
    metrics: [],
    links: [],
    sections: [
      ['Building', `As a software intern in 2023 I automated proposal writing with Google Workspace add-ons, and built a class
        submission tracker on the Mastodon API with Discord bots.`],
      ['Teaching', `In 2025 I went back as a trainer and taught Swift, micro:bit and Figma across schools, while facilitating
        youth leadership programmes with Acorn Training. Explaining something to a twelve-year-old is the fastest way to find
        out you only half understand it. [Add: the question from a student you still remember.]`],
    ],
    skills: { used: ['JavaScript', 'Apps Script'], gained: ['API integration', 'Discord bots', 'Classroom instruction', 'Public speaking', 'Facilitation'] },
  },
  {
    slug: 'saf', kind: 'experience', cats: ['Leadership'],
    title: 'Training coordinator', year: '2023 – 25', org: 'Singapore Army · HQ BMTC',
    short: 'Planning training and resources for School 2 companies.',
    meta: [['Role', '3SG, Training Coordination & Resource Supervisor'], ['Period', 'Dec 2023 – Jan 2025']],
    model: null, media: null,
    metrics: [],
    links: [],
    sections: [
      ['The job', `I planned training and managed resources for School 2's companies, coordinated with outside partners like
        Singapore Discovery Centre and SingLife, and helped run visits by the Prime Minister and the Chief of Defence Force.
        I received the Commanding Officer Coin for it.`],
      ['What stuck', `Plans meet reality every morning at 0600. [Add one line on what logistics taught you about engineering.]`],
    ],
    skills: { used: [], gained: ['Planning', 'Stakeholder coordination', 'Team leadership'] },
  },
  {
    slug: 'fkh69', thumb: 'img/fkh69.jpg', main: ['Team lead', 'Electronics', 'Flight testing'], kind: 'project', cats: ['Mechanical'],
    title: 'FKH-69 MK II', year: '2022', org: 'SAFMC 2022 · Victoria Junior College',
    short: 'A fixed-wing RC aircraft for the Singapore Amazing Flying Machine Competition.',
    meta: [['Role', 'Team lead'], ['Period', 'Jan – Mar 2022'], ['Category', 'C1 fixed wing']],
    model: null, media: 'PHOTO · the plane, or a launch frame',
    metrics: [],
    links: [],
    sections: [
      ['What we built', `I led the team and built the fuselage, then brought the electrical and mechanical parts together,
        trimmed weight and cost, and ran the flight tests.`],
      ['Looking back', `My first time leading a build. [Add: what crashed, what you changed after, and what you'd do now.]`],
    ],
    skills: { used: [], gained: ['Electronics', 'SWaP-C trade-offs', 'Flight testing', 'Project management'] },
  },
  {
    slug: 'mars', kind: 'project', cats: ['Research'],
    title: 'Mars 2026', year: '2022', org: 'VJC Science Research Programme · SSEF finalist',
    short: 'Simulating future Mars missions to find energetically feasible transfers.',
    meta: [['Role', 'Researcher'], ['Period', 'Dec 2021 – Mar 2022']],
    model: null, media: 'FIGURE · a transfer orbit plot',
    metrics: [],
    links: [],
    sections: [
      ['The question', `Which launch windows to Mars are cheap enough in energy to be worth flying? We simulated transfers and
        wrote it up for the Singapore Science & Engineering Fair, where it reached the final round.
        [Check: tool used, e.g. FreeFlyer, and one result worth quoting.]`],
    ],
    skills: { used: [], gained: ['Orbital mechanics', 'Mission simulation', 'Research writing'] },
  },
  {
    slug: 'realtek', kind: 'experience', cats: ['Electronics'],
    title: 'IC design intern', year: '2022', org: 'Realtek Semiconductor',
    short: 'A Verilog project on a BASYS3 FPGA, through the MOE STEM Talent Internship.',
    meta: [['Period', 'Dec 2022']],
    model: null, media: null, metrics: [], links: [],
    sections: [['What I did', `Worked on a Verilog project on the BASYS3 FPGA. [Add what it did and one thing that surprised you.]`]],
    skills: { used: [], gained: ['Verilog', 'FPGA basics'] },
  },
];
