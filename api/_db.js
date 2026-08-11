/**
 * Embedded & Robotics Club - Central Database Adapter
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Single central source of truth for:
 * - Leadership Roster & Photo Management
 * - Functional Divisions & Teams
 * - Team Members Roster
 * - Roadmap Sessions & Events
 * - Vision & Mission Directives
 * - Media Gallery
 * - Website Settings
 * - Governance Audit Logs
 * - Registered Members
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { broadcastRealtimeEvent } from './_realtime.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INITIAL_AUTHORITY_DATA = [
  {
    id: 'lead-1',
    name: 'Dr. Shree Rathna Lakshmi',
    position: 'Head of the Department',
    department: 'Electronics & Communication Engineering',
    classYear: 'Department Leadership',
    email: 'hod.ece@srmist.edu.in',
    phone: '+91 98840 00001',
    bio: 'Head of the Department of Electronics and Communication Engineering at SRM IST Ramapuram, guiding and patronizing the Embedded & Robotics Club.',
    photoUrl: null,
    order: 1,
    updatedAt: '2026-08-11T22:50:00.000Z'
  },
  {
    id: 'lead-2',
    name: 'Ribitha Elizabeth',
    position: 'Faculty Coordinator',
    department: 'Electronics & Communication Engineering',
    classYear: 'Faculty Coordinator',
    email: 'ribitha.e@srmist.edu.in',
    phone: '+91 98840 00002',
    bio: 'Faculty Coordinator for Embedded & Robotics Club, facilitating technical workshops, mentorship, and institutional operations.',
    photoUrl: null,
    order: 2,
    updatedAt: '2026-08-11T22:50:00.000Z'
  },
  {
    id: 'lead-3',
    name: 'Sushmitha',
    position: 'Faculty Coordinator',
    department: 'Electronics & Communication Engineering',
    classYear: 'Faculty Coordinator',
    email: 'sushmitha@srmist.edu.in',
    phone: '+91 98840 00003',
    bio: 'Faculty Coordinator for Embedded & Robotics Club, guiding student hardware projects, event execution, and skill development.',
    photoUrl: null,
    order: 3,
    updatedAt: '2026-08-11T22:50:00.000Z'
  },
  {
    id: 'lead-4',
    name: 'Salai Nartrunai',
    position: 'President',
    department: 'Electronics & Communication Engineering',
    classYear: 'Final Year',
    email: 'president.er@srmist.edu.in',
    phone: '+91 98765 43210',
    bio: 'President of Embedded & Robotics Club, leading overall strategic direction, technical innovation, and inter-collegiate events.',
    photoUrl: null,
    order: 4,
    updatedAt: '2026-08-11T22:50:00.000Z'
  },
  {
    id: 'lead-5',
    name: 'Sujitkanth',
    position: 'Vice President',
    department: 'Electronics & Communication Engineering',
    classYear: 'Third Year',
    email: 'vp.er@srmist.edu.in',
    phone: '+91 98765 43211',
    bio: 'Vice President of Embedded & Robotics Club, managing inter-team operations, hardware development, and competitive robotics activities.',
    photoUrl: null,
    order: 5,
    updatedAt: '2026-08-11T22:50:00.000Z'
  },
  {
    id: 'lead-6',
    name: 'Acelin Devota',
    position: 'Secretary',
    department: 'Electronics & Communication Engineering',
    classYear: 'Academic 2026',
    email: 'secretary.er@srmist.edu.in',
    phone: '+91 98765 43212',
    bio: 'Secretary of Embedded & Robotics Club, overseeing documentation, official communications, and administrative execution.',
    photoUrl: null,
    order: 6,
    updatedAt: '2026-08-11T22:50:00.000Z'
  }
];

const INITIAL_TEAMS = [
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

const INITIAL_TEAM_MEMBERS = [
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

const INITIAL_EVENTS = [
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

const INITIAL_VISION_MISSION = {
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

const INITIAL_MEDIA = [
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

const INITIAL_SETTINGS = {
  weeklyScheduleNote: 'The E&R Club conducts its technical activities every Wednesday during official club hours. Upcoming activity schedules are released every Sunday.',
  releaseDay: 'Sunday',
  activityDay: 'Wednesday',
  instagramUrl: 'https://www.instagram.com/embeded_and_robotics_club/',
  whatsappUrl: 'https://chat.whatsapp.com/BdAXC6cTRpx8wJKeJfcMcb',
  initialSetupDone: true
};

const INITIAL_AUDIT_LOGS = [
  {
    id: 'log-1',
    action: 'System Initialization',
    affectedItem: 'E&R Club Central Database',
    timestamp: new Date().toISOString(),
    authorityEmail: 'system@srmist.edu.in',
    details: 'Initial setup of SRM Ramapuram Embedded & Robotics Club central database.'
  }
];

// In-memory global store
let memoryDatabase = null;

// Local file paths (resolved relative to api/ folder)
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const CLUB_DB_FILE = path.join(DATA_DIR, 'club_db.json');
const AUTHORITY_FILE = path.join(DATA_DIR, 'authority.json');

function ensureLocalDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch (err) {
    console.warn('Could not create data dir:', err?.message);
  }
}

// Global Cloud KV / Upstash Redis support
const CLOUD_SYNC_KEY = 'srm_er_club_full_db_v3';
const CLOUD_SYNC_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.CENTRAL_DB_URL || null;
const CLOUD_SYNC_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.CENTRAL_DB_TOKEN || null;

function getCloudBaseUrl() {
  if (!CLOUD_SYNC_URL) return null;
  return CLOUD_SYNC_URL.trim().replace(/\/+$/, '');
}

async function fetchFromCloudKV() {
  const baseUrl = getCloudBaseUrl();
  if (!baseUrl || !CLOUD_SYNC_TOKEN) {
    console.warn('[Cloud KV] No URL or Token configured in environment');
    return null;
  }

  const token = CLOUD_SYNC_TOKEN.trim();

  // Method 1: Standard POST command format: ["GET", key] to baseUrl/
  try {
    const res1 = await fetch(`${baseUrl}/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
      },
      body: JSON.stringify(['GET', CLOUD_SYNC_KEY]),
      cache: 'no-store'
    });

    if (res1.ok) {
      const json = await res1.json();
      if (json && json.result !== null && json.result !== undefined) {
        const parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    }
  } catch (err1) {
    console.warn('[Cloud KV] Method 1 (POST GET command) error:', err1.message);
  }

  // Method 2: GET /get/key format
  try {
    const res2 = await fetch(`${baseUrl}/get/${encodeURIComponent(CLOUD_SYNC_KEY)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Cache-Control': 'no-cache'
      },
      cache: 'no-store'
    });

    if (res2.ok) {
      const json = await res2.json();
      if (json && json.result !== null && json.result !== undefined) {
        const parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    }
  } catch (err2) {
    console.warn('[Cloud KV] Method 2 (GET /get/key) error:', err2.message);
  }

  return null;
}

async function saveToCloudKV(data) {
  const baseUrl = getCloudBaseUrl();
  if (!baseUrl || !CLOUD_SYNC_TOKEN) {
    console.warn('[Cloud KV] Cannot save: No URL or Token configured in environment');
    return false;
  }

  const token = CLOUD_SYNC_TOKEN.trim();
  const payloadStr = typeof data === 'string' ? data : JSON.stringify(data);

  // Method 1: Standard POST command format: ["SET", key, value] to baseUrl/
  try {
    const res1 = await fetch(`${baseUrl}/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(['SET', CLOUD_SYNC_KEY, payloadStr])
    });

    if (res1.ok) {
      const json = await res1.json();
      if (json && (json.result === 'OK' || json.result === true || json.result === null)) {
        return true;
      }
    }
  } catch (err1) {
    console.warn('[Cloud KV] Method 1 save error:', err1.message);
  }

  // Method 2: POST /set/key format
  try {
    const res2 = await fetch(`${baseUrl}/set/${encodeURIComponent(CLOUD_SYNC_KEY)}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ value: payloadStr })
    });

    if (res2.ok) return true;
  } catch (err2) {
    console.warn('[Cloud KV] Method 2 save error:', err2.message);
  }

  return false;
}

function getDefaultDatabase() {
  return {
    leadership: [...INITIAL_AUTHORITY_DATA],
    teams: [...INITIAL_TEAMS],
    teamMembers: [...INITIAL_TEAM_MEMBERS],
    events: [...INITIAL_EVENTS],
    visionMission: { ...INITIAL_VISION_MISSION },
    media: [...INITIAL_MEDIA],
    settings: { ...INITIAL_SETTINGS },
    auditLogs: [...INITIAL_AUDIT_LOGS],
    users: [],
    updatedAt: '2026-08-01T00:00:00.000Z' // Static base timestamp so user local edits are never overwritten
  };
}

export const DatabaseService = {
  /**
   * Get the complete Central Database
   */
  async getDatabase() {
    if (memoryDatabase) return memoryDatabase;

    // 1. Try Cloud KV
    const cloudDb = await fetchFromCloudKV();
    if (cloudDb && cloudDb.leadership) {
      memoryDatabase = cloudDb;
      return memoryDatabase;
    }

    // 2. Try local club_db.json
    try {
      if (fs.existsSync(CLUB_DB_FILE)) {
        const raw = fs.readFileSync(CLUB_DB_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.leadership)) {
          memoryDatabase = parsed;
          return memoryDatabase;
        }
      }
    } catch {
      // ignore
    }

    // 3. Fallback: check legacy authority.json
    let legacyAuthority = null;
    try {
      if (fs.existsSync(AUTHORITY_FILE)) {
        const raw = fs.readFileSync(AUTHORITY_FILE, 'utf8');
        legacyAuthority = JSON.parse(raw);
      }
    } catch {
      // ignore
    }

    const defaultDb = getDefaultDatabase();
    if (legacyAuthority && Array.isArray(legacyAuthority) && legacyAuthority.length > 0) {
      defaultDb.leadership = legacyAuthority;
    }

    memoryDatabase = defaultDb;
    await this.persistDatabase(memoryDatabase);
    return memoryDatabase;
  },

  /**
   * Persist full database to disk / cloud
   */
  async persistDatabase(db) {
    db.updatedAt = new Date().toISOString();
    memoryDatabase = db;

    // Save full database to Cloud KV
    await saveToCloudKV(db);

    // Save full database to local file
    try {
      ensureLocalDir();
      fs.writeFileSync(CLUB_DB_FILE, JSON.stringify(db, null, 2), 'utf8');
      // Also update authority.json for legacy backwards compatibility
      fs.writeFileSync(AUTHORITY_FILE, JSON.stringify(db.leadership, null, 2), 'utf8');
    } catch (err) {
      console.warn('Local file write skipped (serverless or read-only):', err?.message);
    }

    return memoryDatabase;
  },

  // ==========================================
  // --- LEADERSHIP & AUTHORITY ---
  // ==========================================
  async getAuthorityProfiles() {
    const db = await this.getDatabase();
    return db.leadership || [];
  },

  async saveAuthorityProfiles(profiles, meta = {}) {
    if (!Array.isArray(profiles)) throw new Error('Profiles must be an array');
    const db = await this.getDatabase();
    db.leadership = profiles;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('leadership:updated', db.leadership, meta);
    return db.leadership;
  },

  async updateAuthorityProfile(id, updates, meta = {}) {
    const db = await this.getDatabase();
    const list = db.leadership || [];
    const index = list.findIndex(item => item.id === id);
    const now = new Date().toISOString();

    if (index >= 0) {
      list[index] = {
        ...list[index],
        ...updates,
        id,
        updatedAt: now
      };
    } else {
      list.push({
        id,
        name: updates.name || 'New Officer',
        position: updates.position || 'Executive Officer',
        department: updates.department || 'Electronics & Communication Engineering',
        classYear: updates.classYear || 'Final Year',
        email: updates.email || 'leader@srmist.edu.in',
        phone: updates.phone || '+91 98765 43210',
        bio: updates.bio || '',
        photoUrl: updates.photoUrl || null,
        order: updates.order !== undefined ? updates.order : list.length + 1,
        updatedAt: now
      });
    }

    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    db.leadership = list;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('leadership:updated', db.leadership, meta);
    return db.leadership;
  },

  async deleteAuthorityProfile(id, meta = {}) {
    const db = await this.getDatabase();
    db.leadership = (db.leadership || []).filter(item => item.id !== id);
    await this.persistDatabase(db);
    broadcastRealtimeEvent('leadership:updated', db.leadership, meta);
    return db.leadership;
  },

  async updateAuthorityPhoto(id, photoUrl, meta = {}) {
    return await this.updateAuthorityProfile(id, { photoUrl }, meta);
  },

  async removeAuthorityPhoto(id, meta = {}) {
    return await this.updateAuthorityProfile(id, { photoUrl: null }, meta);
  },

  // ==========================================
  // --- TEAMS / DIVISIONS ---
  // ==========================================
  async getTeams() {
    const db = await this.getDatabase();
    return (db.teams || []).sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  async saveTeam(team, meta = {}) {
    const db = await this.getDatabase();
    const list = db.teams || [];
    const idx = list.findIndex(t => t.id === team.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...team };
    } else {
      list.push(team);
    }
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    db.teams = list;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('teams:updated', db.teams, meta);
    return db.teams;
  },

  async deleteTeam(id, meta = {}) {
    const db = await this.getDatabase();
    db.teams = (db.teams || []).filter(t => t.id !== id);
    await this.persistDatabase(db);
    broadcastRealtimeEvent('teams:updated', db.teams, meta);
    return db.teams;
  },

  // ==========================================
  // --- TEAM MEMBERS ---
  // ==========================================
  async getTeamMembers() {
    const db = await this.getDatabase();
    return db.teamMembers || [];
  },

  async saveTeamMember(member, meta = {}) {
    const db = await this.getDatabase();
    const list = db.teamMembers || [];
    const idx = list.findIndex(m => m.id === member.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...member };
    } else {
      list.push(member);
    }
    db.teamMembers = list;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('members:updated', db.teamMembers, meta);
    return db.teamMembers;
  },

  async deleteTeamMember(id, meta = {}) {
    const db = await this.getDatabase();
    db.teamMembers = (db.teamMembers || []).filter(m => m.id !== id);
    await this.persistDatabase(db);
    broadcastRealtimeEvent('members:updated', db.teamMembers, meta);
    return db.teamMembers;
  },

  // ==========================================
  // --- EVENTS & SESSIONS ---
  // ==========================================
  async getEvents() {
    const db = await this.getDatabase();
    return db.events || [];
  },

  async saveEvent(event, meta = {}) {
    const db = await this.getDatabase();
    const list = db.events || [];
    const idx = list.findIndex(e => e.id === event.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...event };
    } else {
      list.push(event);
    }
    db.events = list;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('events:updated', db.events, meta);
    return db.events;
  },

  async deleteEvent(id, meta = {}) {
    const db = await this.getDatabase();
    db.events = (db.events || []).filter(e => e.id !== id);
    await this.persistDatabase(db);
    broadcastRealtimeEvent('events:updated', db.events, meta);
    return db.events;
  },

  // ==========================================
  // --- VISION & MISSION ---
  // ==========================================
  async getVisionMission() {
    const db = await this.getDatabase();
    return db.visionMission || INITIAL_VISION_MISSION;
  },

  async saveVisionMission(visionMissionData, meta = {}) {
    const db = await this.getDatabase();
    db.visionMission = { ...db.visionMission, ...visionMissionData };
    await this.persistDatabase(db);
    broadcastRealtimeEvent('visionMission:updated', db.visionMission, meta);
    return db.visionMission;
  },

  // ==========================================
  // --- MEDIA GALLERY ---
  // ==========================================
  async getMedia() {
    const db = await this.getDatabase();
    return db.media || [];
  },

  async saveMedia(item, meta = {}) {
    const db = await this.getDatabase();
    const list = db.media || [];
    const idx = list.findIndex(m => m.id === item.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...item };
    } else {
      list.unshift(item);
    }
    db.media = list;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('media:updated', db.media, meta);
    return db.media;
  },

  async deleteMedia(id, meta = {}) {
    const db = await this.getDatabase();
    db.media = (db.media || []).filter(m => m.id !== id);
    await this.persistDatabase(db);
    broadcastRealtimeEvent('media:updated', db.media, meta);
    return db.media;
  },

  // ==========================================
  // --- SETTINGS ---
  // ==========================================
  async getSettings() {
    const db = await this.getDatabase();
    return db.settings || INITIAL_SETTINGS;
  },

  async saveSettings(settingsData, meta = {}) {
    const db = await this.getDatabase();
    db.settings = { ...db.settings, ...settingsData };
    await this.persistDatabase(db);
    broadcastRealtimeEvent('settings:updated', db.settings, meta);
    return db.settings;
  },

  // ==========================================
  // --- AUDIT LOGS ---
  // ==========================================
  async getAuditLogs() {
    const db = await this.getDatabase();
    return db.auditLogs || [];
  },

  async addAuditLog(action, affectedItem, authorityEmail, details = '') {
    const db = await this.getDatabase();
    const logs = db.auditLogs || [];
    const newLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      action,
      affectedItem,
      timestamp: new Date().toISOString(),
      authorityEmail: authorityEmail || 'admin@srmist.edu.in',
      details: details || ''
    };
    logs.unshift(newLog);
    if (logs.length > 200) logs.pop();
    db.auditLogs = logs;
    await this.persistDatabase(db);
    broadcastRealtimeEvent('audit:updated', db.auditLogs);
    return db.auditLogs;
  },

  async clearAuditLogs(authorityEmail) {
    const db = await this.getDatabase();
    db.auditLogs = [];
    await this.persistDatabase(db);
    await this.addAuditLog('Audit Log Purge', 'System Logs', authorityEmail, 'Authority purged history logs.');
    return db.auditLogs;
  }
};
