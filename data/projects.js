/*
 * ===================== PROJECT DATA =====================
 * Each entry becomes a card on the home page AND its own page at
 * project.html?id=<id>. Order here = order on the page.
 *
 *  id       – unique, lowercase-with-hyphens (used in the URL). Don't change it after publishing.
 *  title    – project name
 *  short    – 1–2 sentences shown on the card
 *  summary  – list of paragraphs for the project page (problem → what I did → results)
 *  cover    – { src, alt } large image on the card and at the top of the page, or null
 *  gallery  – optional list of { src, alt } shown at the bottom of the page (opens in a lightbox)
 *  role     – your role
 *  period   – e.g. "2025" or "2024 – 2025"
 *  tags     – short labels
 *  links    – optional { github, paper, video, website, ... } → buttons on the project page
 *  draft    – true shows a "draft" notice on the project page. Delete it once the text is reviewed.
 *
 * Images: run tools/add-image.sh first, then use paths like "assets/img/my-photo.jpg".
 */
window.PROJECTS = [
  // TODO: review — all texts, period, role and tags
  {
    id: "avant-sae-drone",
    title: "AVANT · SAE Brasil Drone Competition",
    short:
      "Autonomous multirotor built by UFMG's AVANT team. I led systems integration, and the team won 1st place.",
    summary: [
      "TODO: review — The SAE Brasil Drone Competition challenges university teams to design and fly autonomous multirotors through mission tasks such as autonomous navigation, target detection and precision landing.",
      "TODO: review — As technical lead for systems integration at AVANT, I was responsible for bringing the vehicle's subsystems together: power distribution and wiring, the flight controller, the companion computer and its sensors, and the communication links. I also coordinated bench and field tests to validate the integrated system before the competition.",
      "TODO: review — The team took 1st place overall. Add specific results here: missions completed, scores, flight time, lessons learned.",
    ],
    cover: null, // e.g. { src: "assets/img/avant-sae-flight.jpg", alt: "AVANT drone flying inside the competition safety net" }
    gallery: [],
    role: "Systems Integration Lead", // TODO: review
    period: "2025", // TODO: review
    tags: ["UAV", "Autonomy", "Systems Integration", "Embedded"],
    links: {
      // github: "https://github.com/...",
      // video: "https://youtube.com/...",
    },
    draft: true,
  },

  // TODO: review — all texts, period, role and tags
  {
    id: "avant-cbr",
    title: "AVANT · Brazilian Robotics Competition (CBR)",
    short:
      "Built and integrated the team's competition quadrotor, from frame and power wiring to flight-controller setup.",
    summary: [
      "TODO: review — The Brazilian Robotics Competition (CBR) is one of the country's largest robotics events. AVANT competed in the aerial robotics category, where drones must complete autonomous missions.",
      "TODO: review — I worked on assembling and integrating the competition quadrotor: frame, motors and ESCs, power distribution, the flight controller and the onboard computer. I also set up and tuned the vehicle for the team's test flights.",
      "TODO: review — Describe the outcome: placement, what worked, what you improved for the next competition.",
    ],
    cover: null,
    gallery: [],
    role: "Systems Integration", // TODO: review
    period: "2024", // TODO: review — folder says CBR-2025, photos say 2024
    tags: ["UAV", "Power Electronics", "Flight Controller"],
    links: {},
    draft: true,
  },

  // TODO: review — all texts, period, role and tags
  {
    id: "verlab-uav",
    title: "VERLAB · Autonomous UAV Research Platform",
    short:
      "Research quadrotor with a depth camera, Cube autopilot and onboard computer for 3D perception and autonomous navigation.",
    summary: [
      "TODO: review — Running perception research on aerial robots needs a reliable platform that carries sensors and enough onboard compute while staying light and safe to fly.",
      "TODO: review — At VERLAB I built a quadrotor research platform: carbon-fiber frame, power distribution, Cube autopilot, a depth camera and an onboard computer, integrated with ROS 2. I handled the wiring, mounting, software setup and test flights.",
      "TODO: review — Results: what the platform enables (e.g. mapping, obstacle avoidance experiments), datasets collected, papers it supports.",
    ],
    cover: null,
    gallery: [],
    role: "Undergraduate Researcher",
    period: "2025", // TODO: review
    tags: ["ROS 2", "Depth Camera", "3D Perception", "PX4 / ArduPilot"],
    links: {},
    draft: true,
  },

  // TODO: review — all texts, period, role and tags
  {
    id: "autonomous-vehicle",
    title: "Autonomous Vehicle Sensor Platform",
    short:
      "Roof-mounted LiDAR and sensor rig on a test car, plus a mobile ground robot, for autonomous-driving perception research.",
    summary: [
      "TODO: review — Autonomous-driving research depends on well-calibrated, synchronized sensor data collected in real traffic conditions.",
      "TODO: review — I helped instrument a test vehicle with a roof-mounted LiDAR and supporting sensors, set up power and data acquisition inside the car, and worked with a mobile ground robot used for related experiments.",
      "TODO: review — Results: datasets recorded, algorithms tested, what you learned.",
    ],
    cover: null,
    gallery: [],
    role: "Undergraduate Researcher", // TODO: review
    period: "2025", // TODO: review
    tags: ["LiDAR", "ROS 2", "Sensor Fusion", "Mobile Robots"],
    links: {},
    draft: true,
  },

  // TODO: review — all texts, period, role and tags (no photo folder yet)
  {
    id: "lidar-camera-scanner",
    title: "Handheld LiDAR–Camera 3D Scanner",
    short:
      "Portable scanner that combines a LiDAR and a camera to build colored 3D reconstructions of environments.",
    summary: [
      "TODO: review — Producing colored 3D models of real environments usually requires expensive, bulky equipment.",
      "TODO: review — I worked on a handheld device that pairs a LiDAR with a camera: hardware integration, sensor synchronization, extrinsic calibration and the processing pipeline that fuses both into colored point clouds.",
      "TODO: review — Results: accuracy, example scans, publications.",
    ],
    cover: null,
    gallery: [],
    role: "Undergraduate Researcher", // TODO: review
    period: "", // TODO: fill in
    tags: ["LiDAR", "Camera Calibration", "3D Mapping", "Embedded"],
    links: {},
    draft: true,
  },

  // TODO: review — is this a project? Keep or delete this block.
  {
    id: "embraer-visit",
    title: "Embraer · Technical Visit",
    short: "Visit to Embraer's facilities to see aircraft engineering and manufacturing up close.",
    summary: [
      "TODO: review — Explain the context of the visit (e.g. part of the SAE competition award) and what you saw and learned.",
    ],
    cover: null,
    gallery: [],
    role: "Participant", // TODO: review
    period: "2025", // TODO: review
    tags: ["Aerospace", "Industry"],
    links: {},
    draft: true,
  },

  // TODO: review — all texts, period, role and tags
  {
    id: "furnas-summer-job",
    title: "Summer Job · Furnas Hydroelectric Plant",
    short:
      "Summer program at Eletrobras Furnas covering hydroelectric generation, control rooms, HV substations and transmission.",
    summary: [
      "TODO: review — Large hydroelectric plants combine civil, mechanical and electrical engineering at a scale that's hard to see in a classroom.",
      "TODO: review — During the summer program at Eletrobras Furnas I worked with/visited the generation control room, the high-voltage substation and test yard, and transmission infrastructure. Describe your actual tasks here.",
      "TODO: review — What you delivered and learned.",
    ],
    cover: null,
    gallery: [],
    role: "Summer Intern", // TODO: review
    period: "2026", // TODO: review
    tags: ["Power Systems", "High Voltage", "Industry"],
    links: {},
    draft: true,
  },
];
