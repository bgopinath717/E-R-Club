/**
 * Embedded & Robotics Club Portal - Initial Data Definitions
 * SRM IST Ramapuram Campus - Department of ECE
 */

const initialLeadership = [
  {
    id: 'lead-1',
    name: 'Dr. Shree Rathna Lakshmi',
    position: 'Head of the Department',
    photoUrl: null,
    classYear: 'Department Leadership',
    department: 'Electronics & Communication Engineering',
    email: 'hod.ece@srmist.edu.in',
    phone: '+91 98840 00001',
    bio: 'Head of the Department of Electronics and Communication Engineering at SRM IST Ramapuram, guiding and patronizing the Embedded & Robotics Club.',
    order: 1
  },
  {
    id: 'lead-2',
    name: 'Ribitha Elizabeth',
    position: 'Faculty Coordinator',
    photoUrl: null,
    classYear: 'Faculty Coordinator',
    department: 'Electronics & Communication Engineering',
    email: 'ribitha.e@srmist.edu.in',
    phone: '+91 98840 00002',
    bio: 'Faculty Coordinator for Embedded & Robotics Club, facilitating technical workshops, mentorship, and institutional operations.',
    order: 2
  },
  {
    id: 'lead-3',
    name: 'Sushmitha',
    position: 'Faculty Coordinator',
    photoUrl: null,
    classYear: 'Faculty Coordinator',
    department: 'Electronics & Communication Engineering',
    email: 'sushmitha@srmist.edu.in',
    phone: '+91 98840 00003',
    bio: 'Faculty Coordinator for Embedded & Robotics Club, guiding student hardware projects, event execution, and skill development.',
    order: 3
  },
  {
    id: 'lead-4',
    name: 'Salai Nartrunai',
    position: 'President',
    photoUrl: null,
    classYear: 'Final Year',
    department: 'Electronics & Communication Engineering',
    email: 'president.er@srmist.edu.in',
    phone: '+91 98765 43210',
    bio: 'President of Embedded & Robotics Club, leading overall strategic direction, technical innovation, and inter-collegiate events.',
    order: 4
  },
  {
    id: 'lead-5',
    name: 'Sujitkanth',
    position: 'Vice President',
    photoUrl: null,
    classYear: 'Third Year',
    department: 'Electronics & Communication Engineering',
    email: 'vp.er@srmist.edu.in',
    phone: '+91 98765 43211',
    bio: 'Vice President of Embedded & Robotics Club, managing inter-team operations, hardware development, and competitive robotics activities.',
    order: 5
  },
  {
    id: 'lead-6',
    name: 'Acelin Devota',
    position: 'Secretary',
    photoUrl: null,
    classYear: 'Academic 2026',
    department: 'Electronics & Communication Engineering',
    email: 'secretary.er@srmist.edu.in',
    phone: '+91 98765 43212',
    bio: 'Secretary of Embedded & Robotics Club, overseeing documentation, official communications, and administrative execution.',
    order: 6
  }
];

const initialTeams = [
  {
    id: 'team-embedded',
    name: 'EMBEDDED TEAM',
    description: 'Specializes in microcontroller programming, sensors, circuit design, Embedded C, IoT systems, and firmware engineering.',
    responsibilities: [
      'Conducting embedded systems workshops & coding bootcamps',
      'Designing hardware prototypes & PCB layouts',
      'Guiding students in microcontroller & IoT projects',
      'Organizing technical hardware hackathons & competitions'
    ],
    order: 1
  },
  {
    id: 'team-robotics',
    name: 'ROBOTICS TEAM',
    description: 'Focuses on autonomous & semi-autonomous robots, kinematics, sensor integration, actuator control, and AI robotics.',
    responsibilities: [
      'Robotics workshops & hands-on robot building',
      'Preparing students for national robotics competitions',
      'Guidance on motor drivers, ROS, and sensor fusion',
      'Building innovative automation projects'
    ],
    order: 2
  },
  {
    id: 'team-operations',
    name: 'OPERATIONS & EVENTS TEAM',
    description: 'Handles event planning, registrations, venue management, volunteer coordination, scheduling, and smooth execution.',
    responsibilities: [
      'Seamless event logistics & venue setup',
      'Participant registration & attendee coordination',
      'Weekly Wednesday session scheduling & workflow',
      'Inter-departmental approvals & volunteer support'
    ],
    order: 3
  },
  {
    id: 'team-media',
    name: 'MEDIA TEAM',
    description: 'Responsible for editing, PR, social media management, graphic design, content creation, and event coverage.',
    responsibilities: [
      'Designing official event posters, banners & digital flyers',
      'Official Instagram & social media updates',
      'Photography & videography during club activities',
      'Publishing press releases & event highlights'
    ],
    order: 4
  },
  {
    id: 'team-sponsorship',
    name: 'SPONSORSHIP & TREASURY TEAM',
    description: 'Manages club finances, treasury records, industry sponsorships, budget allocation, and resource funding.',
    responsibilities: [
      'Sponsorship proposals & corporate outreach',
      'Managing event budgets & hardware component funding',
      'Financial record-keeping & treasury audits',
      'Securing prize pools & workshop support'
    ],
    order: 5
  }
];

const initialTeamMembers = [
  {
    id: 'tm-1',
    teamId: 'team-embedded',
    name: 'Sai Teja',
    position: 'Team Head',
    photoUrl: null,
    classYear: 'Final Year',
    department: 'ECE',
    email: 'saiteja.embedded@srmist.edu.in',
    phone: '+91 98765 11001',
    isHead: true
  },
  {
    id: 'tm-2',
    teamId: 'team-robotics',
    name: 'Girishalli',
    position: 'Team Head',
    photoUrl: null,
    classYear: 'Final Year',
    department: 'ECE',
    email: 'girishalli.robotics@srmist.edu.in',
    phone: '+91 98765 11002',
    isHead: true
  },
  {
    id: 'tm-3',
    teamId: 'team-operations',
    name: 'Manvitha',
    position: 'Team Head',
    photoUrl: null,
    classYear: 'Third Year',
    department: 'ECE',
    email: 'manvitha.operations@srmist.edu.in',
    phone: '+91 98765 11003',
    isHead: true
  },
  {
    id: 'tm-4',
    teamId: 'team-media',
    name: 'Jeevanandham',
    position: 'Team Head',
    photoUrl: null,
    classYear: 'Third Year',
    department: 'ECE',
    email: 'jeevanandham.media@srmist.edu.in',
    phone: '+91 98765 11004',
    isHead: true
  },
  {
    id: 'tm-5',
    teamId: 'team-sponsorship',
    name: 'Jayanth',
    position: 'Team Head',
    photoUrl: null,
    classYear: 'Final Year',
    department: 'ECE',
    email: 'jayanth.treasury@srmist.edu.in',
    phone: '+91 98765 11005',
    isHead: true
  }
];

const initialEvents = [
  {
    id: 'event-1',
    name: 'IDEA SPRINT',
    type: 'IDEATHON',
    date: '29 July 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'LH Block, Room 35',
    status: 'COMPLETED',
    description: 'An interactive ideation activity organized by the Embedded & Robotics Club where participants were given a common real-world problem and challenged to develop, explain and pitch innovative solutions.',
    problemStatement: 'Huge traffic during peak hours on the roads leading to college.',
    objectives: [
      'Understand real-world urban traffic constraints',
      'Brainstorm engineering & smart IoT traffic management solutions',
      'Identify sensor technologies & microcontrollers needed for implementation',
      'Pitch ideas and justify technical feasibility & community impact'
    ],
    highlights: [
      'Active student participation from across departments',
      'Engaging 50-minute fast-paced solution pitching',
      'Focus on embedded smart traffic signals & automated congestion detection',
      'Certificate distribution and mentor guidance for winning concepts'
    ],
    photos: []
  },
  {
    id: 'event-2',
    name: 'UI/UX DESIGN WEBINAR',
    type: 'WEBINAR',
    date: '5 August 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'LH 34',
    topic: 'UI/UX Design and Design Thinking',
    status: 'COMPLETED',
    description: 'An interactive webinar introducing students to UI/UX design principles and design thinking, with focus on understanding users, developing ideas and creating effective digital experiences.',
    objectives: [
      'Introduce Design Thinking methodology (Empathize, Define, Ideate, Prototype, Test)',
      'Explore interface design fundamentals for embedded control panels & dashboards',
      'Demonstrate rapid wireframing and interactive prototyping tools',
      'Connect user research to practical product development'
    ],
    highlights: [
      'Live demonstration of user flow mapping and wireframing',
      'Q&A session addressing hardware UI integration',
      'Comprehensive study materials and design kit links shared with attendees'
    ],
    photos: []
  },
  {
    id: 'event-3',
    name: 'CLUB INAUGURAL CEREMONY',
    type: 'CEREMONY',
    date: '19 August 2026',
    time: '10:00 AM – 12:30 PM',
    venue: 'Auditorium Hall',
    status: 'UPCOMING',
    description: 'Official grand inauguration ceremony of the Embedded & Robotics Club for academic year 2026, unveiling the annual roadmap and technical divisions.',
    objectives: [
      'Official release of the club charter and executive board introduction',
      'Keynote address on modern embedded systems and robotics innovation',
      'Unveiling of the year-long technical roadmap and competition schedule'
    ],
    highlights: [
      'Presence of Department Head, Faculty Coordinators, and Distinguished Guests',
      'Overview of hands-on project cohorts and hackathon incubation support'
    ],
    photos: []
  },
  {
    id: 'event-4',
    name: 'EMBEDDED SYSTEMS: FROM BASICS TO BUILD',
    type: 'WORKSHOP',
    date: '26 August 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'ECE Embedded Systems Lab',
    status: 'UPCOMING',
    description: 'Foundational workshop exploring microcontroller architectures, registers, GPIO configuration, and bare-metal Embedded C programming.',
    objectives: [
      'Understand ARM & AVR microcontroller architectures',
      'Write bare-metal Embedded C programs for GPIO and timers',
      'Hands-on debugging and breadboard circuit prototyping'
    ],
    highlights: [
      'Live hardware kit demonstrations',
      'Code templates provided for hands-on practice'
    ],
    photos: []
  },
  {
    id: 'event-5',
    name: 'ARDUINO & SENSOR INTERFACING WORKSHOP',
    type: 'HANDS-ON WORKSHOP',
    date: '09 September 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'ECE Hardware Lab',
    status: 'UPCOMING',
    description: 'Practical session interfacing ultrasonic, IR, DHT11 temperature/humidity sensors, and analog sensors with Arduino microcontrollers.',
    objectives: [
      'Master analog and digital sensor reading protocols (ADC, I2C, SPI)',
      'Construct automated sensing circuits and calibrate thresholds',
      'Implement real-time sensor data visualization'
    ],
    highlights: [
      'Step-by-step breadboard interfacing with live sensor readouts'
    ],
    photos: []
  },
  {
    id: 'event-6',
    name: 'ROBOTICS FUNDAMENTALS & BOT BUILDING',
    type: 'HANDS-ON WORKSHOP',
    date: '23 September 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'Robotics Lab',
    status: 'UPCOMING',
    description: 'Comprehensive hands-on training on motor drivers (L298N/L293D), chassis assembly, differential drive kinematics, and robot building.',
    objectives: [
      'Assemble 2WD/4WD robotic chassis with DC geared motors',
      'Control motor speed and direction using PWM and H-bridges',
      'Program basic obstacle avoidance and line following logic'
    ],
    highlights: [
      'Live bot testing on arena tracks'
    ],
    photos: []
  },
  {
    id: 'event-7',
    name: 'PCB DESIGN & CIRCUIT SIMULATION WORKSHOP',
    type: 'WORKSHOP',
    date: '07 October 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'CAD / Simulation Lab',
    status: 'UPCOMING',
    description: 'Schematic capture, component footprint assignment, PCB layout routing using KiCad/EasyEDA, and circuit simulation fundamentals.',
    objectives: [
      'Design clean electronic schematics and custom symbols',
      'Route single and double-layer printed circuit boards',
      'Generate Gerber files for industrial board fabrication'
    ],
    highlights: [
      'Complete end-to-end walkthrough from schematic to manufactured PCB'
    ],
    photos: []
  },
  {
    id: 'event-8',
    name: 'AI MEETS EMBEDDED SYSTEMS',
    type: 'SEMINAR & DEMO',
    date: '21 October 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'Seminar Hall',
    status: 'UPCOMING',
    description: 'Introduction to TinyML, edge computing, computer vision with ESP32-CAM, and deploying lightweight AI models on microcontrollers.',
    objectives: [
      'Understand constraints of running machine learning models on microcontrollers',
      'Deploy image classification and gesture recognition on ESP32-CAM',
      'Explore real-world industrial Edge AI use cases'
    ],
    highlights: [
      'Live computer vision edge inference demo'
    ],
    photos: []
  },
  {
    id: 'event-9',
    name: 'CIRCUIT DEBUGGING CHALLENGE',
    type: 'COMPETITION',
    date: '04 November 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'Circuits Lab',
    status: 'UPCOMING',
    description: 'Fast-paced technical troubleshooting challenge to diagnose, rectify faulty circuits, analyze oscilloscope waveforms, and fix breadboard bugs.',
    objectives: [
      'Test circuit analysis speed and multimeter/oscilloscope diagnostic skills',
      'Identify short circuits, bad solder joints, and incorrect logic levels',
      'Compete against time in multi-round elimination stages'
    ],
    highlights: [
      'Exciting cash prizes and recognition certificates for winners'
    ],
    photos: []
  },
  {
    id: 'event-10',
    name: 'ROBO RACE – BUILD, CODE & COMPETE',
    type: 'ARENA COMPETITION',
    date: '18 November 2026',
    time: '11:00 AM – 2:00 PM',
    venue: 'SRM Ramapuram Sports Arena',
    status: 'UPCOMING',
    description: 'High-octane autonomous and manual bot race through obstacle tracks, elevation ramps, sharp chicanes, and speed zones.',
    objectives: [
      'Test agility, motor torque tuning, and responsive control systems',
      'Navigate intricate obstacle courses in minimum recorded lap time',
      'Foster competitive spirit and team engineering excellence'
    ],
    highlights: [
      'Custom championship arena track with automated lap timing'
    ],
    photos: []
  },
  {
    id: 'event-11',
    name: 'EMBEDDED CODING CHALLENGE',
    type: 'HACKATHON',
    date: '02 December 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'Computing Lab',
    status: 'UPCOMING',
    description: 'Time-bounded coding competition focusing on Embedded C algorithms, register bit-manipulation, interrupt handling, and real-time optimization.',
    objectives: [
      'Solve algorithmic challenges tailored for memory-constrained microcontrollers',
      'Optimize execution cycles, timer interrupts, and state machine transitions',
      'Benchmark code efficiency against automated test benches'
    ],
    highlights: [
      'Leaderboard rankings and prizes for top coders'
    ],
    photos: []
  },
  {
    id: 'event-12',
    name: 'TECH TALK: CAREERS IN EMBEDDED & ROBOTICS',
    type: 'GUEST LECTURE',
    date: '16 December 2026',
    time: '12:40 PM – 1:30 PM',
    venue: 'Seminar Hall',
    status: 'UPCOMING',
    description: 'Industry expert session covering career pathways, interview preparation, core company expectations (Qualcomm, TI, Bosch, Intel), and research.',
    objectives: [
      'Understand core company recruiting patterns and skill benchmarks',
      'Learn resume-building strategies for hardware engineering roles',
      'Live Q&A with experienced industry leaders'
    ],
    highlights: [
      'Career roadmap and recommended technical certifications shared'
    ],
    photos: []
  },
  {
    id: 'event-13',
    name: 'PAPER PRESENTATION',
    type: 'SYMPOSIUM',
    date: '06 January 2027',
    time: '10:00 AM – 1:00 PM',
    venue: 'Conference Hall',
    status: 'UPCOMING',
    description: 'Technical research paper presentation symposium on modern advancements in IoT, Automation, Embedded Systems, and Robotics.',
    objectives: [
      'Encourage technical writing, IEEE paper formatting, and research methodology',
      'Present original research findings before an expert review panel',
      'Receive constructive feedback for journal and conference publications'
    ],
    highlights: [
      'Best paper awards and guidance for patent applications'
    ],
    photos: []
  },
  {
    id: 'event-14',
    name: 'MINI PROJECT EXPO',
    type: 'EXHIBITION',
    date: '20 January 2027',
    time: '10:00 AM – 3:00 PM',
    venue: 'ECE Department Foyer',
    status: 'UPCOMING',
    description: 'Grand showcase exhibition of student hardware prototypes, autonomous bots, IoT systems, and innovative capstone projects.',
    objectives: [
      'Display working hardware models built by club cohorts and student teams',
      'Demonstrate practical real-world applications to faculty, peers, and industry guests',
      'Evaluate projects based on innovation, design complexity, and execution'
    ],
    highlights: [
      'Interactive project stalls and campus-wide voting for best project'
    ],
    photos: []
  },
  {
    id: 'event-15',
    name: 'E&R INNOVATION CHALLENGE',
    type: 'GRAND FINALE HACKATHON',
    date: '10 February 2027',
    time: '9:00 AM – 4:00 PM',
    venue: 'Auditorium Hall',
    status: 'UPCOMING',
    description: 'Flagship annual hardware hackathon solving real-world industrial and campus automation problem statements with awards and incubation support.',
    objectives: [
      '24-hour intense prototype building and hardware engineering marathon',
      'Mentorship from faculty, startup founders, and senior club alumni',
      'Grand finale pitch before eminent industrial judging panel'
    ],
    highlights: [
      'Prestigious trophy, certificate distribution, and seed funding support for top innovations'
    ],
    photos: []
  }
];

const initialVisionMission = {
  about: 'The Embedded & Robotics Club is a student-driven technical community under the Department of Electronics and Communication Engineering at SRM Institute of Science and Technology, Ramapuram Campus, Chennai. The club provides students with opportunities to learn, experiment, collaborate and build practical engineering solutions.',
  purpose: 'To bridge the gap between theoretical classroom learning and real-world industrial hardware applications by providing hands-on project experience, peer mentoring, and competitive hackathon exposure.',
  vision: 'To build a strong student community that transforms engineering knowledge into innovative embedded and robotic solutions for real-world challenges.',
  mission: [
    'Promote hands-on technical learning through hardware experimentation.',
    'Encourage innovation and practical problem solving across disciplines.',
    'Develop practical skills in Embedded Systems, Robotics, IoT, and Automation.',
    'Conduct high-impact workshops, webinars, ideathons, and technical competitions.',
    'Promote project-based learning and peer-to-peer technical mentorship.',
    'Provide industry and expert exposure through guest lectures and industrial interactions.',
    'Support participation in national hackathons and Smart India Hackathon (SIH).',
    'Develop leadership, communication, treasury, and project management skills.',
    'Encourage research, patent development, and technical startup innovation.'
  ],
  motto: 'INNOVATE • DESIGN • AUTOMATE',
  objectives: [
    'Empower students with microcontroller programming (Arduino, ESP32, STM32, Raspberry Pi).',
    'Train students in PCB design, schematic capture, and hardware soldering.',
    'Master sensor integration, motor controls, wireless communication (BLE, Wi-Fi, LoRa).',
    'Host weekly Wednesday technical sessions during official club hours.',
    'Nurture interdisciplinary teamwork between ECE, CSE, IT, Mechanical, and Mechatronics students.'
  ],
  benefits: [
    'Hands-on technical experience with real hardware components',
    'Project-based learning and portfolio development',
    'Interactive workshops, webinars, and technical bootcamps',
    'Participation in high-level hackathons and robotics competitions',
    'Embedded C, Python, and ROS programming mentorship',
    'Direct industry expert exposure and guidance',
    'Networking with passionate technical peers and alumni',
    'Leadership, operations, and event management opportunities',
    'Internship guidance and career readiness in hardware engineering'
  ],
  whatStudentsLearn: [
    'Embedded Systems & Microcontroller Architectures',
    'Robotics Kinematics & Motor Control Drivers',
    'Internet of Things (IoT) Protocols & Cloud Dashboards',
    'PCB Design & Circuit Fabrication Fundamentals',
    'Sensor Fusion & Automation Control Logic',
    'Design Thinking & Rapid Solution Ideation',
    'Team Coordination, Sponsorship & Technical Event Operations'
  ],
  futureScope: [
    'Embedded Systems Bootcamps & Microcontroller Deep Dives',
    'Robotics Arenas & Autonomous Vehicle Challenges',
    'IoT Smart Campus Projects & Environmental Sensing',
    'PCB Design & Fabrication Workshops',
    'Embedded C & Real-Time Operating Systems (RTOS)',
    'AI & Computer Vision on Edge Devices (Edge AI)',
    'Smart India Hackathon (SIH) Guidance & Incubation',
    'Industry Expert Guest Sessions & Industrial Visits',
    'Research Paper Publication & Patent/Product Development Support'
  ]
};

const initialMedia = [
  {
    id: 'media-1',
    title: 'Idea Sprint Ideathon Session',
    category: 'Competitions',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80',
    date: '29 July 2026',
    description: 'Students brainstorming traffic management solutions during Idea Sprint.'
  },
  {
    id: 'media-2',
    title: 'UI/UX Design Webinar Presentation',
    category: 'Webinars',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
    date: '5 August 2026',
    description: 'Interactive webinar on design thinking principles.'
  },
  {
    id: 'media-3',
    title: 'Microcontroller Circuit Prototyping',
    category: 'Workshops',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    date: '12 August 2026',
    description: 'Hands-on breadboard and sensor testing during club activity hour.'
  }
];

const initialSettings = {
  weeklyScheduleNote: 'The E&R Club conducts its technical activities every Wednesday during official club hours. Upcoming activity schedules are released every Sunday.',
  releaseDay: 'Sunday',
  activityDay: 'Wednesday',
  instagramUrl: 'https://www.instagram.com/embeded_and_robotics_club/',
  whatsappUrl: 'https://chat.whatsapp.com/BdAXC6cTRpx8wJKeJfcMcb',
  initialSetupDone: true
};
