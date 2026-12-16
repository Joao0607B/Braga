/*
 * ===================== PROJECT DATA =====================
 * Each entry becomes a card on the home page AND its own page at
 * project.html?id=<id>. Order here = order on the page.
 *
 *  id       – unique, lowercase-with-hyphens (used in the URL). Don't change it after publishing.
 *  title    – project name
 *  short    – 1–2 sentences shown on the card
 *  summary  – blocks shown on the project page, in order:
 *               "text"                                → a paragraph
 *               { carousel: [{ src, alt }, ...] }     → photo carousel (arrows + dots, swipe on phones)
 *               { videos: [{ src, poster, caption }] } → videos side by side with captions (.mp4)
 *  cover    – { src, alt, position? } image at the top of the page (shown whole), or null.
 *             Also used on the card if there's no thumb; the card crops to 4:3 and
 *             position (e.g. "75% 50%") picks what stays visible.
 *  thumb    – optional { src, alt }: a 4:3 image made for the card (sharper than shrinking the cover).
 *             e.g. 1200×900 px
 *  gallery  – optional list of { src, alt } shown at the bottom of the page (opens in a lightbox)
 *  role     – your role (not shown on the page for now)
 *  period   – e.g. "2024 – 2025" (shown on the card)
 *  results  – optional list of short bullets, ideally with numbers ("1st place of 12 teams")
 *  tags     – short topic labels (green)
 *  skills   – optional tools / skills used, e.g. ["ROS 2", "Gazebo"] (outlined, after the tags)
 *  links    – optional { github, paper, video, website, ... } → buttons on the project page
 *  draft    – true shows a "draft" notice on the project page. Delete it once the text is reviewed.
 *
 * Images: run tools/add-image.sh first, then use paths like "assets/img/my-photo.jpg".
 */
window.PROJECTS = [
  {
    id: "avant-sae-drone",
    title: "AVANT · Eletroquad SAE Brasil 2025",
    short:
      "Autonomous multirotor built by UFMG's AVANT team. I led systems integration, and we won the competition's first edition.",
    summary: [
      { carousel: [
        { src: "assets/img/avant-sae-2.jpg", alt: "The AVANT drone on the grass at dusk" },
        { src: "assets/img/avant-sae-3.jpg", alt: "Holding the 1st place award of Eletroquad SAE Brasil" },
      ] },
      "Eletroquad is SAE Brasil's national competition for autonomous drones. Its first edition took place in June 2025 at Univap, in São José dos Campos (SP), with 28 university teams from across Brazil. Inside a netted arena, each drone has to fly the missions on its own, with no pilot input, across three mission phases, shown below.",
      { videos: [
        // TODO: confirm the phase names (captions were guessed from what each video shows)
        { src: "assets/img/AVANT_SAE/VIdeos/WhatsApp Video 2026-12-05 at 12.53.06.mp4", poster: "assets/img/avant-sae-video-1.jpg", caption: "Phase 1 · Autonomous flight over the arena" },
        { src: "assets/img/AVANT_SAE/VIdeos/WhatsApp Video 2026-12-05 at 12.53.15(1).mp4", poster: "assets/img/avant-sae-video-2.jpg", caption: "Phase 2 · Target detection and landing" },
        { src: "assets/img/AVANT_SAE/VIdeos/WhatsApp Video 2026-12-05 at 12.53.16.mp4", poster: "assets/img/avant-sae-video-3.jpg", caption: "Phase 3 · Navigation between poles" },
      ] },
      "AVANT UFMG took 1st place and became the first Eletroquad champion. As technical lead for systems integration, I was responsible for bringing the drone's subsystems together (power and wiring, flight controller, onboard computer and sensors) and for the bench and field tests before the competition. I also developed the simulation used to test the drone in a controlled computational environment before flying it, and led the team's migration from ROS 1 to ROS 2.",
    ],
    cover: { src: "assets/img/avant-sae-cover.jpg", alt: "The AVANT drone next to the Eletroquad 1st place award and trophy" },
    thumb: { src: "assets/img/avant-sae-card.jpg", alt: "The AVANT drone next to the Eletroquad 1st place award" },
    gallery: [],
    role: "Systems Integration Lead",
    period: "2025",
    results: [],
    tags: ["UAV", "Autonomy", "Systems Integration"],
    skills: ["ROS 2", "Gazebo", "Docker", "Soldering", "Field Testing"], // TODO: confirm
    links: {
      // github: "https://github.com/...",
      // video: "https://youtube.com/...",
    },
  },

  {
    id: "avant-cbr",
    title: "AVANT · Brazilian Robotics Competition 2024",
    short:
      "My first competition: as a member of AVANT's integration team, I assembled, soldered and integrated the competition quadrotor.",
    summary: [
      { carousel: [
        { src: "assets/img/avant-cbr-2.jpg", alt: "Robots competing in the arena at CBR 2024" },
        { src: "assets/img/avant-cbr-3.jpg", alt: "At the Robótica 2024 event in Goiânia" },
      ] },
      "The Brazilian Robotics Competition (CBR) is one of the largest robotics events in Latin America. The 2024 edition took place from November 11 to 17 at the Centro de Convenções de Goiânia (GO), bringing together university and school teams from across the country, and AVANT UFMG competed with an autonomous quadrotor.",
      "This was my first competition. I was a member of the team's integration area, responsible for integrating the drone's components: soldering, assembly and wiring of the frame, motors and ESCs, power distribution, flight controller and onboard computer, getting the vehicle ready for the test flights and the competition.",
    ],
    cover: { src: "assets/img/avant-cbr-cover.jpg", alt: "AVANT's competition quadrotor on the team's bench at CBR 2024" },
    thumb: { src: "assets/img/avant-cbr-card.jpg", alt: "AVANT's competition quadrotor" },
    gallery: [],
    role: "Integration team member",
    period: "2024",
    results: [],
    tags: ["UAV", "Integration"],
    skills: ["Soldering", "Assembly", "Flight Controller", "Python", "Gazebo", "Docker"], // TODO: confirm
    links: {},
  },

  {
    id: "uav-inspection-simulation",
    title: "UAV · Aircraft Inspection in Simulation",
    short:
      "My undergraduate research: a simulation study of a methodology for drones to inspect aircraft surfaces.",
    summary: [
      { carousel: [
        { src: "assets/img/uav-sim-2.png", alt: "Candidate camera viewpoints and paths covering a large airliner in simulation" },
        { src: "assets/img/uav-sim-3.png", alt: "Simulated camera views of the aircraft surface, frontal and nadir" },
      ] },
      "This is my undergraduate research project. Its goal is to develop a methodology for inspecting aircraft surfaces with drones: the UAV should cover the whole fuselage, wings, engines and tail, collecting close-up images of the surface in a safe and repeatable way.",
      "This stage of the project is a simulation study only. The method generates camera viewpoints around the aircraft, plans a flight path that visits them and records the images the drone's camera would capture, frontal and from above, so coverage and image quality can be evaluated. The next step, in future work, is to test the methodology on a real aircraft.",
      { figure: { src: "assets/img/UAV-Simulação/inspecao_voo.gif", alt: "Simulated drone flying an inspection path around an aircraft", caption: "Simulated inspection flight around the aircraft" } },
    ],
    cover: { src: "assets/img/uav-sim-cover.png", alt: "Planned inspection path around a business jet inside a hangar, in simulation" },
    thumb: { src: "assets/img/uav-sim-card.png", alt: "Planned inspection path around a business jet in simulation" },
    gallery: [],
    role: "Undergraduate Researcher",
    period: "2025", // TODO: review
    results: [],
    tags: ["UAV", "Aircraft Inspection", "Path Planning"],
    skills: ["ROS 2", "Gazebo", "Python", "Docker"], // TODO: confirm
    links: {},
  },

  {
    id: "uav-build-ctm",
    title: "UAV · Drone Build for the CTM Lab",
    short:
      "Built and flight-tested a research quadrotor for UFMG's CTM lab, a base for future aircraft inspection and other projects.",
    summary: [
      { carousel: [
        { src: "assets/img/uav-build-2.jpg", alt: "The assembled quadrotor with its depth camera and onboard computer" },
        { src: "assets/img/uav-build-3.jpg", alt: "Cube autopilot and wiring on top of the frame" },
      ] },
      "This project prepared a drone for the CTM laboratory at UFMG. The goal was a reliable platform for future work, such as inspecting aircraft, and for the lab's other projects that need a flying vehicle carrying sensors and onboard computing.",
      "I assembled and integrated the quadrotor: carbon-fiber frame, motors and ESCs, power distribution, Cube autopilot, depth camera and onboard computer, including the soldering and wiring, the setup and the flight tests. One of the test flights is below.",
      { videos: [
        { src: "assets/img/uav-build-flight.mp4", poster: "assets/img/uav-build-flight.jpg", caption: "Flight test" },
      ] },
    ],
    cover: { src: "assets/img/uav-build-cover.jpg", alt: "Carbon-fiber frame with the power distribution board and ESC wiring" },
    thumb: { src: "assets/img/uav-build-card.jpg", alt: "Carbon-fiber frame with the power distribution board" },
    gallery: [],
    role: "Drone assembly and integration",
    period: "2025",
    results: [],
    tags: ["UAV", "Integration", "Flight Tests"],
    skills: ["Cube Autopilot", "Depth Camera", "Soldering"], // TODO: confirm
    links: {},
  },

  {
    id: "val-spin-2025",
    title: "VAL · Autonomous Car (Spin 2025)",
    short:
      "VAL's autonomous driving stack deployed on a real car, a Chevrolet Spin 2025. I integrated and adapted the sensors.",
    summary: [
      { carousel: [
        { src: "assets/img/val-spin-2.jpg", alt: "The Spin 2025 with the sensor rig on the roof, at night" },
        { src: "assets/img/val-spin-3.jpg", alt: "Onboard screen showing the LiDAR point cloud and camera images" },
        { src: "assets/img/val-spin-4.jpg", alt: "Adjusting the roof-mounted LiDAR and cameras" },
      ] },
      "The goal of this VAL project was to develop a software stack for autonomous cars. After being tested on a Jackal robot, the stack was deployed on a real car, a Chevrolet Spin 2025, with a LiDAR and cameras mounted on the roof.",
      "I collaborated by integrating and adapting the sensors on the car, from 3D printing the mounting parts to wiring and integrating the sensors themselves.",
    ],
    cover: { src: "assets/img/val-cover.jpg", alt: "LiDAR and cameras mounted on the roof of the Spin 2025, at night" },
    thumb: { src: "assets/img/val-card.jpg", alt: "The Spin 2025 with the sensor rig on the roof" },
    gallery: [],
    role: "Sensor integration",
    period: "2025", // TODO: review
    results: [],
    tags: ["Autonomous Driving", "Sensor Integration"],
    skills: ["ROS 2", "LiDAR", "Cameras", "3D Printing"], // TODO: confirm
    links: {},
  },

  {
    id: "val-jackal",
    title: "VAL · Autonomous Stack on the Jackal",
    short:
      "The first platform for VAL's autonomous driving stack: a Clearpath Jackal robot. I integrated and adapted its sensors.",
    summary: [
      "Before going to a real car, VAL's autonomous driving stack was first tested on a Clearpath Jackal, a small ground robot, in indoor and outdoor runs.",
      { videos: [
        { src: "assets/img/VAL/WhatsApp Video 2026-12-15 at 23.17.34(1).mp4", poster: "assets/img/val-video-1.jpg", ratio: 478 / 850, caption: "Indoor test" },
        { src: "assets/img/VAL/WhatsApp Video 2026-12-15 at 23.17.34.mp4", poster: "assets/img/val-video-2.jpg", ratio: 848 / 478, caption: "Outdoor test" },
      ] },
      "I collaborated by integrating and adapting the sensors on the robot, from 3D printing the mounting parts to wiring and integrating the LiDARs and cameras. I also helped with the robot's communication and networking setup.",
    ],
    cover: { src: "assets/img/val-jackal.jpg", alt: "The Jackal robot with LiDARs and cameras" },
    thumb: { src: "assets/img/val-jackal-card.jpg", alt: "The Jackal robot with LiDARs and cameras" },
    gallery: [],
    role: "Sensor integration",
    period: "2025", // TODO: review
    results: [],
    tags: ["Mobile Robots", "Sensor Integration"],
    skills: ["ROS 2", "Clearpath Jackal", "LiDAR", "3D Printing", "Networking"], // TODO: confirm
    links: {},
  },

  {
    id: "embraer-visit",
    title: "Embraer · Technical Visit",
    short:
      "Visit to Embraer in São José dos Campos with the Flight Simulation Lab at CTM-UFMG, where I helped present the lab's work.",
    summary: [
      { carousel: [
        { src: "assets/img/embraer-2.jpg", alt: "Our group in front of the mural of Embraer's founder Ozires Silva and the Bandeirante aircraft" },
      ] },
      "Embraer is one of Brazil's greatest engineering success stories. Founded in 1969 in São José dos Campos (SP), it has grown into one of the world's largest manufacturers of commercial jets, and it also builds executive jets and defense aircraft such as the E-Jets, the Phenom and Praetor families and the KC-390 Millennium.",
      "In June 2025 I visited Embraer together with the Flight Simulation Laboratory, located at CTM-UFMG. I went to help present the lab and its work, and the visit was a chance to see aircraft engineering and manufacturing up close and to talk with the people who make it happen.",
    ],
    cover: { src: "assets/img/embraer-cover.jpg", alt: "Embraer hangar in São José dos Campos" },
    thumb: { src: "assets/img/embraer-card.jpg", alt: "Embraer hangar in São José dos Campos" },
    gallery: [],
    role: "Helped present the Flight Simulation Lab",
    period: "2025",
    results: [],
    tags: ["Aerospace", "Industry", "Flight Simulation"],
    links: {},
  },

  {
    id: "axia-summer-job",
    title: "Summer Job · AXIA Energia",
    short:
      "Summer internship at AXIA Energia (formerly Eletrobras), awarded for AVANT's national title. I was technical lead of the transmission tower inspection challenge.",
    summary: [
      { carousel: [
        { src: "assets/img/summerjob-dock.mp4", poster: "assets/img/summerjob-dock-poster.jpg", alt: "Drone taking off from the DJI Dock" },
        { src: "assets/img/summerjob-dock3.jpg", alt: "The DJI Dock 3 installed on site" },
      ] },
      "This summer job was the award for AVANT's national title at Eletroquad SAE Brasil 2025: a summer internship at AXIA Energia, formerly Eletrobras, one of the largest power generation and transmission companies in Latin America, with hydroelectric plants, substations and thousands of kilometers of transmission lines across Brazil.",
      "The internship had two challenges: automating drone inspections of substations and of transmission tower structures. We used a DJI Dock 3 with a Matrice 4T drone and a Matrice 4E drone, and developed software that generates automatic routes, so the operator only has to launch and follow the mission. I was the technical lead of the transmission tower inspection challenge.",
      { images: [
        { src: "assets/img/summerjob-substation.jpg", alt: "High-voltage substation", caption: "Challenge 1 · Substation inspection", ratio: 900 / 1600 },
        { src: "assets/img/summerjob-tower.jpg", alt: "Transmission tower", caption: "Challenge 2 · Transmission tower inspection", ratio: 1200 / 1600 },
      ] },
    ],
    cover: { src: "assets/img/summerjob-cover.jpg", alt: "Hydroelectric plant with its penstocks, river and substation" },
    thumb: { src: "assets/img/summerjob-card.jpg", alt: "Hydroelectric plant with its penstocks and substation" },
    gallery: [],
    role: "Summer intern · Technical lead, tower inspection",
    period: "2026",
    results: [],
    tags: ["Drones", "Power Systems", "Inspection"],
    skills: ["DJI Dock 3", "DJI Matrice 4T / 4E", "Route Planning", "Docker", "Technical Leadership"], // TODO: confirm
    links: {},
  },
];
