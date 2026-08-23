/**
 * data.js — Robotics Education Platform Content Data
 *
 * Structure:
 *   window.COURSE_CATEGORIES  — category filter list for courses
 *   window.COURSES            — all course entries (~20)
 *   window.EQUIPMENT_CATEGORIES — category filter list for equipment
 *   window.EQUIPMENT          — all equipment entries (~25)
 *   window.TIMELINE           — robotics history milestones
 *   window.TOPICS             — explore topics with SVG icons
 *   window.POSTS              — blog posts with full HTML content
 *   window.HARDWARE_SYSTEMS   — hardware system descriptions
 *   window.SYSTEM_PIPELINES   — visual pipeline diagrams
 *
 * To add content: append a new object to the relevant array.
 * See posts/HOW_TO_ADD_POSTS.md for detailed post instructions.
 */

// ─── COURSES ──────────────────────────────────────────────────────────────────

window.COURSE_CATEGORIES = [
  "All",
  "Robotics Fundamentals",
  "Arduino",
  "ESP32",
  "Raspberry Pi",
  "ROS / ROS 2",
  "Computer Vision",
  "AI & Machine Learning",
  "Sensors & Actuators",
  "Robot Manipulators",
  "Autonomous Robots"
];

window.COURSES = [
  {
    id: "course-01",
    title: "Introduction to Robotics",
    description: "A comprehensive university-level introduction to robotics covering kinematics, dynamics, and control. Taught by Stanford professor Oussama Khatib, this is one of the most thorough free robotics courses available.",
    difficulty: "Beginner",
    category: "Robotics Fundamentals",
    instructor: "Oussama Khatib",
    channel: "Stanford University",
    videoCount: 25,
    duration: "30 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PL65CC0384A1798ADF",
    thumbnail: ""
  },
  {
    id: "course-02",
    title: "Modern Robotics: Mechanics, Planning, and Control",
    description: "Based on the Northwestern University textbook, this course covers the mathematical foundations of robotics including screw theory, motion planning, and robot control. Ideal for learners who want deep theoretical knowledge.",
    difficulty: "Intermediate",
    category: "Robotics Fundamentals",
    instructor: "Kevin Lynch",
    channel: "Northwestern Robotics",
    videoCount: 30,
    duration: "20 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLggLP4f-rq02vX0OQQ31ViWFx9s0kAITS",
    thumbnail: ""
  },
  {
    id: "course-03",
    title: "Arduino for Beginners – Complete Course",
    description: "Start from zero and learn everything you need to build real projects with Arduino. Covers digital/analog I/O, sensors, motors, displays, and serial communication with hands-on projects throughout.",
    difficulty: "Beginner",
    category: "Arduino",
    instructor: "Paul McWhorter",
    channel: "Paul McWhorter",
    videoCount: 70,
    duration: "35 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLGs0VKk2DiYw-L-RibttcvK-WBZm8WLEP",
    thumbnail: ""
  },
  {
    id: "course-04",
    title: "Arduino Robotics – Line Follower to Autonomous Bots",
    description: "Build progressively complex robots with Arduino — from line followers and obstacle avoiders to Bluetooth-controlled vehicles. Each project reinforces key electronics and programming concepts.",
    difficulty: "Beginner",
    category: "Arduino",
    instructor: "Dronebot Workshop",
    channel: "Dronebot Workshop",
    videoCount: 20,
    duration: "15 hours",
    youtubeUrl: "https://www.youtube.com/c/Dronebotworkshop/videos",
    thumbnail: ""
  },
  {
    id: "course-05",
    title: "ESP32 Complete Crash Course",
    description: "A fast-paced, hands-on ESP32 course covering Wi-Fi, Bluetooth, GPIO, timers, deep sleep, and IoT connectivity. Perfect for roboticists who want wireless capabilities in their projects.",
    difficulty: "Beginner",
    category: "ESP32",
    instructor: "Andreas Spiess",
    channel: "Andreas Spiess",
    videoCount: 40,
    duration: "22 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PL3XBzmAj53Rkkogh-lti58h_GkhzU1n7U",
    thumbnail: ""
  },
  {
    id: "course-06",
    title: "ESP32 for Robotics & IoT Projects",
    description: "Learn to use the ESP32 microcontroller in real robotics applications including motor control over Wi-Fi, OTA updates, sensor data logging, and MQTT communication for distributed robot systems.",
    difficulty: "Intermediate",
    category: "ESP32",
    instructor: "Random Nerd Tutorials",
    channel: "Random Nerd Tutorials",
    videoCount: 35,
    duration: "18 hours",
    youtubeUrl: "https://www.youtube.com/c/RandomNerdTutorials/videos",
    thumbnail: ""
  },
  {
    id: "course-07",
    title: "Raspberry Pi for Beginners",
    description: "Get started with the Raspberry Pi — setup, Linux basics, GPIO programming in Python, and your first robotics interface. No prior experience needed; this course takes you from unboxing to running your first robot script.",
    difficulty: "Beginner",
    category: "Raspberry Pi",
    instructor: "Jeff Geerling",
    channel: "Jeff Geerling",
    videoCount: 30,
    duration: "14 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PL2_OBreMn7Frk57NLmLheAaSSpnLx3_Zh",
    thumbnail: ""
  },
  {
    id: "course-08",
    title: "Raspberry Pi Robotics with Python",
    description: "Build real robots using the Raspberry Pi and Python. Topics include camera vision with OpenCV, motor HATs, sensor integration, and deploying autonomous behavior — all explained step by step with full source code.",
    difficulty: "Intermediate",
    category: "Raspberry Pi",
    instructor: "Kevin McAleer",
    channel: "Kevin McAleer",
    videoCount: 45,
    duration: "25 hours",
    youtubeUrl: "https://www.youtube.com/c/KevinMcAleer/videos",
    thumbnail: ""
  },
  {
    id: "course-09",
    title: "ROS 2 for Beginners",
    description: "The most popular beginner course for Robot Operating System 2 (ROS 2). Learn nodes, topics, services, actions, launch files, and TF2 transforms. Built on the Humble Hawksbill LTS release.",
    difficulty: "Beginner",
    category: "ROS / ROS 2",
    instructor: "Edouard Renard",
    channel: "Robotics Back-End",
    videoCount: 55,
    duration: "28 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLLSegLrePWgJudpPUof4-nkCYBHcDjp-E",
    thumbnail: ""
  },
  {
    id: "course-10",
    title: "ROS 2 Nav2 – Autonomous Navigation",
    description: "Master autonomous navigation using ROS 2 and the Nav2 stack. Covers costmaps, planners, controllers, AMCL localization, and lifecycle management for real mobile robot deployment.",
    difficulty: "Advanced",
    category: "ROS / ROS 2",
    instructor: "Arturo Bajo",
    channel: "The Construct",
    videoCount: 40,
    duration: "22 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLK0b4e05LnzZWg_7QrIQWyvSPX2WN2ncc",
    thumbnail: ""
  },
  {
    id: "course-11",
    title: "Computer Vision with OpenCV and Python",
    description: "A practical computer vision course using Python and OpenCV. Learn image processing, feature detection, object tracking, camera calibration, and how to apply these techniques in robotics applications.",
    difficulty: "Intermediate",
    category: "Computer Vision",
    instructor: "Murtaza Hassan",
    channel: "Murtaza's Workshop",
    videoCount: 50,
    duration: "20 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLMoSUbG1Q_r8jFS04rot-3NzidnV54Z2q",
    thumbnail: ""
  },
  {
    id: "course-12",
    title: "Deep Learning for Computer Vision",
    description: "Apply convolutional neural networks and modern deep learning frameworks to robotics vision tasks. Covers YOLO object detection, semantic segmentation, depth estimation, and real-time inference on edge devices.",
    difficulty: "Advanced",
    category: "Computer Vision",
    instructor: "Andrej Karpathy",
    channel: "Andrej Karpathy",
    videoCount: 15,
    duration: "18 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLkt2uSq6rBVctENoVBg1TpCC7OQi31AlC",
    thumbnail: ""
  },
  {
    id: "course-13",
    title: "Machine Learning for Robotics",
    description: "Understand how machine learning techniques apply to robotics — reinforcement learning for control, supervised learning for perception, and imitation learning for manipulation. Theory and practical Python implementations included.",
    difficulty: "Advanced",
    category: "AI & Machine Learning",
    instructor: "Pieter Abbeel",
    channel: "Berkeley AI Research",
    videoCount: 20,
    duration: "24 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PL_iWQOsE6TfURIIhCrlt-wj9ByIVpbfGc",
    thumbnail: ""
  },
  {
    id: "course-14",
    title: "Reinforcement Learning in Robotics",
    description: "Learn how reinforcement learning enables robots to acquire complex behaviors through trial and error. Covers Q-learning, policy gradients, actor-critic methods, and sim-to-real transfer using PyBullet and Isaac Gym.",
    difficulty: "Advanced",
    category: "AI & Machine Learning",
    instructor: "David Silver",
    channel: "DeepMind",
    videoCount: 12,
    duration: "16 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLqYmG7hTraZBiG_XpjnPrSNw-1XQaM_gB",
    thumbnail: ""
  },
  {
    id: "course-15",
    title: "Sensors & Actuators for Robotics",
    description: "A thorough guide to the sensors and actuators used in modern robotics. Covers ultrasonic, infrared, IMU, LiDAR, encoders, servos, stepper motors, and DC motors with practical wiring and coding examples.",
    difficulty: "Beginner",
    category: "Sensors & Actuators",
    instructor: "Dronebot Workshop",
    channel: "Dronebot Workshop",
    videoCount: 35,
    duration: "18 hours",
    youtubeUrl: "https://www.youtube.com/c/Dronebotworkshop/videos",
    thumbnail: ""
  },
  {
    id: "course-16",
    title: "Sensor Fusion for Robotics",
    description: "Learn how to combine data from multiple sensors (IMU, GPS, LiDAR, camera) using Kalman filters, particle filters, and extended Kalman filters. Essential for building reliable autonomous robots.",
    difficulty: "Intermediate",
    category: "Sensors & Actuators",
    instructor: "Cyrill Stachniss",
    channel: "Cyrill Stachniss",
    videoCount: 35,
    duration: "20 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLgnQpQtFTOGQrZ4O5QzbIHgl3b1JHimN_",
    thumbnail: ""
  },
  {
    id: "course-17",
    title: "Robot Manipulators & Kinematics",
    description: "Deep dive into robot arm kinematics, dynamics, and trajectory planning. Covers forward and inverse kinematics, Jacobians, workspace analysis, and practical implementation in ROS 2 with MoveIt.",
    difficulty: "Advanced",
    category: "Robot Manipulators",
    instructor: "Peter Corke",
    channel: "Peter Corke",
    videoCount: 28,
    duration: "22 hours",
    youtubeUrl: "https://www.youtube.com/channel/UC1US338NygYFmxL_K0Ya3TA/videos",
    thumbnail: ""
  },
  {
    id: "course-18",
    title: "MoveIt 2 – Robot Arm Motion Planning",
    description: "Learn to use MoveIt 2, the leading motion planning framework for ROS 2. Set up robot URDF models, configure planners (OMPL, PILZ), and execute collision-free trajectories on real and simulated arms.",
    difficulty: "Advanced",
    category: "Robot Manipulators",
    instructor: "Andy Zelenak",
    channel: "PickNik Robotics",
    videoCount: 20,
    duration: "15 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLCmhKPW0yGScUpgNwmqh2-v70FMIX4IAL",
    thumbnail: ""
  },
  {
    id: "course-19",
    title: "SLAM – Simultaneous Localization and Mapping",
    description: "Understand SLAM from first principles and implement it using ROS 2. Covers occupancy grid maps, EKF-SLAM, graph-based SLAM, and popular packages like Cartographer and SLAM Toolbox for 2D and 3D mapping.",
    difficulty: "Advanced",
    category: "Autonomous Robots",
    instructor: "Cyrill Stachniss",
    channel: "Cyrill Stachniss",
    videoCount: 40,
    duration: "30 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLgnQpQtFTOGQrZ4O5QzbIHgl3b1JHimN_",
    thumbnail: ""
  },
  {
    id: "course-20",
    title: "Build an Autonomous Mobile Robot with ROS 2",
    description: "A hands-on end-to-end project course: design a mobile robot from scratch, simulate it in Gazebo, add LiDAR and camera, implement SLAM for mapping, and use Nav2 for autonomous point-to-point navigation.",
    difficulty: "Intermediate",
    category: "Autonomous Robots",
    instructor: "Josh Newans",
    channel: "Articulated Robotics",
    videoCount: 30,
    duration: "20 hours",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLunhqkrRNRhYYCaSTVP-qJnyUPkTxJnBt",
    thumbnail: ""
  }
];

// ─── EQUIPMENT ─────────────────────────────────────────────────────────────────

window.EQUIPMENT_CATEGORIES = [
  "All",
  "Microcontrollers",
  "Single-Board Computers",
  "Motors",
  "Motor Drivers",
  "Sensors",
  "Cameras",
  "Batteries",
  "Servo Motors",
  "Actuators",
  "Communication Modules",
  "Robot Frames",
  "Tools",
  "3D Printers"
];

window.EQUIPMENT = [
  {
    id: "equip-01",
    name: "Arduino Uno R3",
    category: "Microcontrollers",
    description: "The most popular microcontroller for beginners and educators. The Arduino Uno R3 features the ATmega328P processor and is the standard starting point for robotics, electronics, and physical computing projects.",
    specs: ["ATmega328P @ 16 MHz", "14 Digital I/O pins (6 PWM)", "6 Analog Input pins", "32 KB Flash, 2 KB SRAM", "5V operating voltage"],
    applications: ["Line-following robots", "Sensor-based systems", "LED/motor control", "Learning embedded programming"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-02",
    name: "Arduino Mega 2560",
    category: "Microcontrollers",
    description: "An extended-capability Arduino with far more I/O pins and memory. The Mega 2560 is ideal for complex robotics projects requiring many sensors, servos, or serial devices connected simultaneously.",
    specs: ["ATmega2560 @ 16 MHz", "54 Digital I/O pins (15 PWM)", "16 Analog Input pins", "256 KB Flash, 8 KB SRAM", "4 Hardware Serial ports"],
    applications: ["Multi-servo robots", "CNC machines", "Large sensor arrays", "3D printer control"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-03",
    name: "ESP32 DevKit V1",
    category: "Microcontrollers",
    description: "A powerful Wi-Fi and Bluetooth microcontroller with dual-core processing. The ESP32 is ideal for IoT-connected robots, wireless sensor networks, and any project needing wireless communication.",
    specs: ["Dual-core Xtensa LX6 @ 240 MHz", "Wi-Fi 802.11 b/g/n + Bluetooth 4.2", "34 GPIO pins, 12-bit ADC", "4 MB Flash (typical)", "3.3V operating voltage"],
    applications: ["Wi-Fi controlled robots", "IoT sensor nodes", "OTA firmware updates", "MQTT-based robot systems"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-04",
    name: "Raspberry Pi 4 Model B",
    category: "Single-Board Computers",
    description: "A full Linux single-board computer capable of running ROS 2, OpenCV, and complex AI workloads. The Raspberry Pi 4 is the go-to brain for intermediate and advanced robotics projects.",
    specs: ["Quad-core ARM Cortex-A72 @ 1.8 GHz", "Available in 2GB / 4GB / 8GB RAM", "2× USB 3.0, 2× USB 2.0, Gigabit Ethernet", "Wi-Fi 5 + Bluetooth 5.0", "40-pin GPIO header"],
    applications: ["ROS 2 robot controller", "Computer vision processing", "Autonomous navigation", "Remote-controlled robots"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-05",
    name: "NVIDIA Jetson Nano Developer Kit",
    category: "Single-Board Computers",
    description: "A compact AI computing platform capable of running deep learning inference at the edge. The Jetson Nano is designed for robotics applications requiring real-time object detection, SLAM, and visual AI.",
    specs: ["Quad-core ARM Cortex-A57 @ 1.43 GHz", "128-core Maxwell GPU", "4 GB LPDDR4 RAM", "4K video encode/decode", "MicroSD + M.2 storage"],
    applications: ["Real-time object detection", "SLAM with visual odometry", "Autonomous drone vision", "AI-powered manipulation"],
    difficulty: "Advanced",
    image: ""
  },
  {
    id: "equip-06",
    name: "DC Geared Motor with Encoder",
    category: "Motors",
    description: "A small DC motor with an integrated gearbox for torque reduction and a magnetic encoder for precise speed and position feedback. Essential for wheeled robot drive systems.",
    specs: ["6V–12V operating voltage", "Gear ratio options: 30:1 to 150:1", "Quadrature encoder (360–480 PPR)", "Stall torque: 0.6–2.0 kg·cm", "Compact form factor (GA25 / GA37)"],
    applications: ["Wheeled mobile robots", "Robotic gripper actuation", "Conveyor mechanisms", "Differential drive systems"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-07",
    name: "Stepper Motor NEMA 17",
    category: "Motors",
    description: "A precision stepper motor that moves in discrete angular steps. NEMA 17 steppers are widely used in 3D printers, CNC machines, and any application requiring accurate open-loop position control.",
    specs: ["Step angle: 1.8° (200 steps/rev)", "Holding torque: 40–60 N·cm", "Rated current: 1.5–2.0 A/phase", "4-wire bipolar configuration", "NEMA 17 (42mm × 42mm) frame"],
    applications: ["3D printer axes", "CNC router positioning", "Camera pan-tilt systems", "Linear actuator control"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-08",
    name: "L298N Dual Motor Driver",
    category: "Motor Drivers",
    description: "A dual H-bridge motor driver module capable of driving two DC motors or one stepper motor bidirectionally. The L298N is the classic beginner choice for robot drive systems.",
    specs: ["Drives 2 DC motors (or 1 stepper)", "Max output current: 2A per channel", "Input voltage: 5V–35V", "Logic voltage: 5V (3.3V compatible with jumper)", "PWM speed control support"],
    applications: ["2WD/4WD robot drive", "Conveyor belt control", "Bipolar stepper control", "Beginner robotics projects"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-09",
    name: "HC-SR04 Ultrasonic Sensor",
    category: "Sensors",
    description: "The most popular distance sensor for beginner robotics. The HC-SR04 uses ultrasonic sound to measure distances from 2 cm to 4 m, ideal for obstacle detection and avoidance.",
    specs: ["Measurement range: 2 cm – 400 cm", "Accuracy: ±3 mm", "Operating voltage: 5V", "Frequency: 40 kHz", "Beam angle: ~15°"],
    applications: ["Obstacle avoidance robots", "Distance alarms", "Liquid level sensing", "People detection"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-10",
    name: "MPU-6050 IMU (6-DOF)",
    category: "Sensors",
    description: "A 6-axis inertial measurement unit combining a 3-axis accelerometer and 3-axis gyroscope on one chip. The MPU-6050 is widely used for orientation sensing, balancing robots, and drone stabilization.",
    specs: ["3-axis gyroscope (±250–2000 °/s)", "3-axis accelerometer (±2g–±16g)", "I2C interface (400 kHz)", "Built-in Digital Motion Processor (DMP)", "Operating voltage: 3.3V / 5V tolerant"],
    applications: ["Self-balancing robots", "Drone flight controllers", "Robot orientation tracking", "Gesture recognition"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-11",
    name: "RPLiDAR A1M8",
    category: "Sensors",
    description: "A 360° 2D LiDAR scanner that generates a full planar map of surroundings at 8,000 samples per second. Essential for SLAM, autonomous navigation, and obstacle mapping in mobile robots.",
    specs: ["360° scanning range", "Max range: 12 meters", "Sample rate: 8,000 per second", "Angular resolution: 1°", "USB interface (serial port)"],
    applications: ["2D SLAM mapping", "Obstacle avoidance", "Area coverage robots", "Warehouse AMRs"],
    difficulty: "Advanced",
    image: ""
  },
  {
    id: "equip-12",
    name: "Raspberry Pi Camera Module v2",
    category: "Cameras",
    description: "An 8 MP camera module designed for the Raspberry Pi, using the Sony IMX219 sensor. Supports 1080p30 video and integrates with OpenCV, ROS 2, and Python for computer vision applications.",
    specs: ["8 MP Sony IMX219 sensor", "1080p @ 30 fps, 720p @ 60 fps", "CSI interface (Pi Camera port)", "Fixed focus (adjustable)", "75° field of view"],
    applications: ["Object detection & tracking", "Line-following with vision", "Face recognition robots", "Visual odometry"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-13",
    name: "Intel RealSense D435",
    category: "Cameras",
    description: "A stereo depth camera providing high-quality RGB + depth data up to 10 meters. The RealSense D435 enables 3D perception for robot manipulation, SLAM, and human-robot interaction.",
    specs: ["Stereo depth + RGB camera", "Depth range: 0.2m – 10m", "RGB: 1920×1080 @ 30 fps", "Depth resolution: 1280×720", "USB 3.0 Type-C interface"],
    applications: ["3D object detection", "Point cloud generation", "Depth-aware grasping", "Indoor 3D SLAM"],
    difficulty: "Advanced",
    image: ""
  },
  {
    id: "equip-14",
    name: "SG90 Micro Servo",
    category: "Servo Motors",
    description: "A tiny, lightweight servo motor ideal for small robotic mechanisms. The SG90 responds to PWM signals and can rotate approximately 180°, making it perfect for pan-tilt mounts, robot fingers, and small arms.",
    specs: ["Operating voltage: 4.8V – 6V", "Torque: 1.8 kg·cm (at 5V)", "Speed: 0.1 s/60° (at 5V)", "Rotation: ~180°", "Weight: 9g"],
    applications: ["Pan-tilt camera mounts", "Small robot grippers", "Steering mechanisms", "Animatronic faces"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-15",
    name: "MG996R High-Torque Servo",
    category: "Servo Motors",
    description: "A metal-geared high-torque servo suitable for robot arms and heavier mechanisms. The MG996R can handle 9–11 kg·cm of torque, making it a popular choice for 4–6 DOF robotic arms.",
    specs: ["Operating voltage: 4.8V – 7.2V", "Torque: 9.4 kg·cm (at 6V)", "Speed: 0.15 s/60° (at 6V)", "Rotation: ~180°", "Metal gear train"],
    applications: ["Robot arm joints", "Legged robot legs", "Heavy steering mechanisms", "Animatronic puppets"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-16",
    name: "18650 Li-ion Battery Cell",
    category: "Batteries",
    description: "The standard rechargeable lithium-ion cell used in robotics power packs. 18650 cells provide high energy density, reliable capacity, and can be arranged in series/parallel to achieve the required voltage and capacity.",
    specs: ["Nominal voltage: 3.6V – 3.7V", "Capacity: 2500–3500 mAh (typical)", "Max discharge: 5–20A", "Dimensions: 18mm × 65mm", "Rechargeable (500+ cycles)"],
    applications: ["Mobile robot power packs", "Drone battery packs", "Portable electronics power", "Custom LiPo replacements"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-17",
    name: "Linear Actuator (12V DC)",
    category: "Actuators",
    description: "An electric linear actuator that converts rotary motor motion into linear push/pull force. Used in robotics for lifting mechanisms, adjustable platforms, and any application requiring controlled linear displacement.",
    specs: ["Input voltage: 12V DC", "Stroke: 50mm – 300mm options", "Force: 100N – 1000N options", "Speed: 5–40 mm/s", "Limit switches built-in"],
    applications: ["Robot lifting arms", "Height-adjustable platforms", "Gripper finger actuation", "Ramp mechanisms"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-18",
    name: "HC-05 Bluetooth Module",
    category: "Communication Modules",
    description: "A classic Bluetooth 2.0 serial module that adds wireless communication to any microcontroller project. The HC-05 creates a transparent serial link, allowing phone or computer control of robots over Bluetooth.",
    specs: ["Bluetooth 2.0 + EDR", "Range: up to 10m (Class 2)", "UART interface (TTL level)", "Baud rate: 1200–1382400", "AT command configuration"],
    applications: ["Phone-controlled robots", "Wireless sensor data logging", "Bluetooth joystick control", "Serial debug wirelessly"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-19",
    name: "nRF24L01+ Wireless Transceiver",
    category: "Communication Modules",
    description: "A 2.4 GHz ISM band radio transceiver that provides bidirectional, low-latency wireless communication between multiple devices. Used for multi-robot communication and remote control systems.",
    specs: ["Frequency: 2.4 GHz ISM band", "Data rate: 250 Kbps – 2 Mbps", "Range: up to 100m (PA+LNA version 1 km)", "SPI interface", "125 selectable channels"],
    applications: ["Robot swarm communication", "Multi-axis RC systems", "Wireless sensor networks", "Remote teleoperation"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-20",
    name: "2WD Robot Chassis Kit",
    category: "Robot Frames",
    description: "A beginner-friendly two-wheel-drive acrylic chassis with motors, wheels, and battery holder included. The standard platform for building line-following, obstacle-avoidance, and Bluetooth-controlled robots.",
    specs: ["Material: acrylic + aluminum", "2× DC motors included", "Wheel diameter: 65mm", "Caster ball wheel", "Battery holder included"],
    applications: ["First robot build", "Line-following projects", "Obstacle avoidance robots", "Programming education"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-21",
    name: "6-DOF Robotic Arm Kit",
    category: "Robot Frames",
    description: "A desktop robotic arm with six degrees of freedom driven by servo motors. Designed for learning inverse kinematics, arm programming, and pick-and-place automation at a hobbyist level.",
    specs: ["6 degrees of freedom", "6× servo motors (MG996R class)", "Aluminum alloy frame", "Reach: ~350mm", "Load capacity: ~500g"],
    applications: ["Inverse kinematics learning", "Pick-and-place automation", "Robot arm programming", "Tabletop manipulation"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-22",
    name: "Soldering Station (Temperature Controlled)",
    category: "Tools",
    description: "A professional temperature-controlled soldering station essential for assembling electronics, connecting sensors, and building custom PCBs for robotics projects.",
    specs: ["Temperature range: 200°C – 480°C", "Power: 60W", "Digital temperature display", "ESD-safe design", "Interchangeable tips"],
    applications: ["PCB soldering", "Sensor wiring", "Custom electronics assembly", "Repair and rework"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-23",
    name: "Digital Multimeter",
    category: "Tools",
    description: "An indispensable electronic measurement tool for checking voltage, current, resistance, and continuity. Every robotics builder needs a multimeter for debugging circuits and verifying connections.",
    specs: ["DC/AC voltage measurement", "Resistance & capacitance", "Continuity buzzer", "Diode/transistor test", "True-RMS (advanced models)"],
    applications: ["Battery voltage checking", "Circuit debugging", "Continuity testing", "Component testing"],
    difficulty: "Beginner",
    image: ""
  },
  {
    id: "equip-24",
    name: "Creality Ender 3 V2",
    category: "3D Printers",
    description: "The most popular entry-level FDM 3D printer for robotics makers. The Ender 3 V2 prints strong PLA and PETG parts for robot chassis, brackets, mounts, and custom components.",
    specs: ["Build volume: 220×220×250mm", "Layer resolution: 0.1–0.4mm", "Filament: PLA, PETG, TPU", "Silent Creality board", "Carborundum glass bed"],
    applications: ["Robot chassis fabrication", "Custom sensor mounts", "Gripper finger printing", "Enclosure manufacturing"],
    difficulty: "Intermediate",
    image: ""
  },
  {
    id: "equip-25",
    name: "USB Logic Analyzer (8-Channel)",
    category: "Tools",
    description: "A USB logic analyzer captures and displays digital signals for debugging SPI, I2C, UART, and PWM communication between microcontrollers and peripherals. Essential for diagnosing communication problems.",
    specs: ["8 channels", "Sample rate: up to 24 MHz", "USB 2.0 interface", "Compatible with PulseView/Sigrok", "Works at 3.3V and 5V logic"],
    applications: ["I2C/SPI protocol debugging", "UART communication analysis", "PWM signal verification", "Sensor protocol reverse engineering"],
    difficulty: "Intermediate",
    image: ""
  }
];

// ─── TIMELINE ──────────────────────────────────────────────────────────────────

window.TIMELINE = [
  {
    year: "1495",
    title: "Leonardo da Vinci's Mechanical Knight",
    description: "Renaissance polymath Leonardo da Vinci designed a humanoid automaton capable of sitting, standing, and moving its arms. Though likely never built during his lifetime, modern reconstructions confirm it was mechanically feasible."
  },
  {
    year: "1920",
    title: "The Word 'Robot' is Born",
    description: "Czech playwright Karel Čapek introduced the word 'robot' (from Czech robota, meaning forced labor) in his play R.U.R. (Rossum's Universal Robots), depicting artificial humans created to serve mankind."
  },
  {
    year: "1954",
    title: "First Programmable Robot Patent",
    description: "George Devol filed the first patent for a programmable robotic device — a digitally controlled mechanical arm. This invention would become the foundation of industrial robotics and lead directly to the Unimate."
  },
  {
    year: "1961",
    title: "Unimate: The First Industrial Robot",
    description: "The Unimate robot, co-invented by George Devol and Joseph Engelberger, was installed at a General Motors plant in New Jersey. It performed welding and die-casting operations, marking the dawn of industrial automation."
  },
  {
    year: "1966",
    title: "Shakey — The First AI Mobile Robot",
    description: "Stanford Research Institute developed Shakey, the first mobile robot capable of reasoning about its own actions. Shakey combined computer vision, natural language processing, and path planning — concepts foundational to modern autonomous robots."
  },
  {
    year: "1969",
    title: "Stanford Arm",
    description: "Victor Scheinman at Stanford University created the Stanford Arm — the first electrically driven robotic arm controlled by a computer. Its clean design influenced nearly all subsequent robot arm development."
  },
  {
    year: "1973",
    title: "WABOT-1: World's First Full-Scale Humanoid",
    description: "Japan's Waseda University unveiled WABOT-1, the world's first anthropomorphic robot capable of walking on two legs, grasping objects, and communicating in Japanese — a milestone in humanoid robotics."
  },
  {
    year: "1986",
    title: "Honda Begins Humanoid Research",
    description: "Honda secretly initiated its humanoid robot research program with the E0, a bipedal walking robot. This 15-year research effort would eventually lead to ASIMO — inspiring robot engineers worldwide."
  },
  {
    year: "1997",
    title: "Mars Pathfinder & Sojourner Rover",
    description: "NASA landed the Mars Pathfinder spacecraft on Mars, deploying Sojourner — the first wheeled robotic rover to operate on another planet. Sojourner demonstrated autonomous hazard avoidance in an alien environment."
  },
  {
    year: "2000",
    title: "Honda ASIMO",
    description: "Honda unveiled ASIMO, a sophisticated humanoid robot capable of walking at 1.6 km/h, climbing stairs, recognizing faces, and responding to voice commands. ASIMO became a global symbol of what robotics could achieve."
  },
  {
    year: "2005",
    title: "DARPA Grand Challenge — Self-Driving Cars",
    description: "Stanford's Stanley autonomous vehicle won the DARPA Grand Challenge, completing a 212 km desert course. This competition ignited the self-driving car industry and demonstrated that autonomous ground vehicles were possible."
  },
  {
    year: "2013",
    title: "Boston Dynamics Goes Viral",
    description: "Boston Dynamics' Atlas humanoid and BigDog quadruped robots captured global attention, demonstrating extraordinary balance and agility. Their videos reshaped public perception of what robots could physically do."
  },
  {
    year: "2015",
    title: "ROS Becomes the Standard",
    description: "The Robot Operating System (ROS) reached widespread industry and academic adoption, with thousands of packages available. ROS became the de facto standard middleware for research and commercial robot development."
  },
  {
    year: "2020",
    title: "Spot by Boston Dynamics Goes Commercial",
    description: "Boston Dynamics began selling Spot, a four-legged agile robot, to commercial customers. Spot is now deployed in construction sites, factories, and inspection missions worldwide — the first commercially successful legged robot."
  },
  {
    year: "2023",
    title: "LLMs Transform Robot Intelligence",
    description: "Large language models (ChatGPT, GPT-4, PaLM 2) were integrated with robotic systems, enabling robots to understand natural language commands, reason about tasks, and generalize to novel situations with unprecedented flexibility."
  },
  {
    year: "2025",
    title: "Humanoid Robotics Renaissance",
    description: "A wave of commercial humanoid robots entered the market and workforce: Tesla Optimus, Figure 01, Agility Robotics Digit, and Unitree H1. Humanoid robotics transitioned from research to deployable automation at scale."
  }
];

// ─── TOPICS ────────────────────────────────────────────────────────────────────

window.TOPICS = [
  {
    id: "topic-01",
    title: "Robot Operating System",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><path d="M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M5.64 18.36l2.12-2.12M16.24 7.76l2.12-2.12"/></svg>`,
    description: "The standard middleware for building complex robot systems. ROS 2 provides hardware abstraction, message passing, and tools for developing scalable robot applications.",
    details: "ROS (Robot Operating System) is an open-source robotics middleware that provides a communication layer between components of a robotic system. ROS 2 is the modern version, built on DDS for real-time performance."
  },
  {
    id: "topic-02",
    title: "Computer Vision",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    description: "Enabling robots to interpret and understand the visual world. Computer vision powers object detection, pose estimation, lane tracking, and visual SLAM.",
    details: "Computer vision algorithms process images and video to extract meaningful information. Libraries like OpenCV and frameworks like PyTorch enable robots to see and interpret their environment."
  },
  {
    id: "topic-03",
    title: "Artificial Intelligence",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/><line x1="10" y1="22" x2="14" y2="22"/><line x1="12" y1="17" x2="12" y2="22"/></svg>`,
    description: "Intelligent decision-making for autonomous systems. AI enables robots to plan, reason, learn from experience, and adapt to novel environments without explicit programming.",
    details: "Artificial intelligence in robotics spans planning algorithms, knowledge representation, natural language processing, and reasoning systems that allow robots to operate autonomously in complex environments."
  },
  {
    id: "topic-04",
    title: "Machine Learning",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    description: "Training robots to improve through data and experience. ML techniques power perception, motion planning, reinforcement learning, and imitation learning.",
    details: "Machine learning allows robotic systems to learn behaviors from data rather than explicit rules. Applications include neural networks for vision, reinforcement learning for control, and generative models for robot skill acquisition."
  },
  {
    id: "topic-05",
    title: "Embedded Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="2" x2="9" y2="4"/><line x1="15" y1="2" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="22"/><line x1="15" y1="20" x2="15" y2="22"/><line x1="20" y1="9" x2="22" y2="9"/><line x1="20" y1="14" x2="22" y2="14"/><line x1="2" y1="9" x2="4" y2="9"/><line x1="2" y1="14" x2="4" y2="14"/></svg>`,
    description: "The low-level computing layer of every robot. Embedded systems handle real-time control, sensor reading, and actuator output on microcontrollers and FPGAs.",
    details: "Embedded systems are specialized computing systems designed for real-time control tasks. In robotics, they handle the low-level motor control loops, sensor data acquisition, and timing-critical operations."
  },
  {
    id: "topic-06",
    title: "Autonomous Navigation",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
    description: "Enabling robots to move safely and efficiently through environments without human guidance. Combines localization, mapping, path planning, and obstacle avoidance.",
    details: "Autonomous navigation encompasses the algorithms and systems that allow a robot to travel from point A to point B safely. This includes localization (knowing where you are), mapping (building a model of the environment), and planning (deciding how to get there)."
  },
  {
    id: "topic-07",
    title: "SLAM",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    description: "Simultaneous Localization and Mapping — building a map of an unknown environment while tracking the robot's position within it. The cornerstone of autonomous robotics.",
    details: "SLAM solves the chicken-and-egg problem: you need a map to localize, but you need localization to build the map. Modern SLAM systems (Cartographer, ORB-SLAM3, LIO-SAM) solve this in real-time using probabilistic inference."
  },
  {
    id: "topic-08",
    title: "Path Planning",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M12 3v18"/><path d="M7 7l5 5 5-5"/></svg>`,
    description: "Algorithms for computing collision-free, optimal paths for robots to follow. From A* on grid maps to RRT in high-dimensional configuration spaces.",
    details: "Path planning algorithms compute the trajectory a robot should follow to reach a goal. Global planners (A*, Dijkstra, D*) find routes in known maps, while local planners (DWA, TEB) handle real-time obstacle avoidance."
  },
  {
    id: "topic-09",
    title: "Control Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`,
    description: "The mathematics and engineering of making robots follow desired trajectories. PID controllers, state-space control, model predictive control, and adaptive control.",
    details: "Control theory provides the mathematical foundation for making robotic actuators follow desired commands precisely. From simple PID loops in motor drivers to model predictive control in advanced manipulators, control systems ensure robot stability and accuracy."
  },
  {
    id: "topic-10",
    title: "Manipulation",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
    description: "Giving robots the ability to grasp, move, and interact with objects in the physical world. Covers kinematics, grasping algorithms, force control, and dexterous manipulation.",
    details: "Robotic manipulation involves planning and executing motions for robot arms and grippers to interact with objects. This includes inverse kinematics, grasp planning, force/torque control, and learning from demonstrations."
  },
  {
    id: "topic-11",
    title: "Humanoid Robotics",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v6l-3 4M12 13l3 4"/><path d="M9 11h6"/></svg>`,
    description: "Building robots that resemble and move like humans. Humanoids tackle bipedal locomotion, whole-body control, and operating in spaces designed for people.",
    details: "Humanoid robotics is among the most challenging fields, requiring mastery of bipedal balance, multi-contact motion planning, whole-body control, and human-robot interaction. Systems like Atlas, ASIMO, and Optimus represent the state of the art."
  },
  {
    id: "topic-12",
    title: "Drones / UAVs",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/><path d="M4.5 4.5l3 3M16.5 4.5l-3 3M4.5 19.5l3-3M16.5 19.5l-3-3"/><circle cx="4" cy="4" r="1.5"/><circle cx="20" cy="4" r="1.5"/><circle cx="4" cy="20" r="1.5"/><circle cx="20" cy="20" r="1.5"/></svg>`,
    description: "Unmanned aerial vehicles powered by flight controllers, IMUs, and autonomous navigation algorithms. From racing quads to GPS-guided survey drones.",
    details: "UAVs (drones) combine embedded flight control, sensor fusion, and wireless communication to achieve autonomous flight. Applications range from aerial photography and surveying to search & rescue and package delivery."
  },
  {
    id: "topic-13",
    title: "Industrial Robotics",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    description: "Large-scale automation in manufacturing and logistics. Covers robotic arms, AMRs, collaborative robots (cobots), welding systems, and Industry 4.0 integration.",
    details: "Industrial robotics focuses on automating repetitive, precise, or hazardous manufacturing tasks. Modern industrial robots range from traditional six-axis arms to collaborative robots (cobots) that safely work alongside humans."
  }
];

// ─── POSTS ─────────────────────────────────────────────────────────────────────

window.POSTS = [
  {
    slug: "getting-started-with-ros2",
    title: "Getting Started with ROS 2",
    excerpt: "ROS 2 is the industry-standard framework for building robot software. This guide walks you through installation, core concepts, and your first working node.",
    category: "ROS",
    author: "Robotics Team",
    date: "2026-08-10",
    readingTime: "10 min read",
    coverImage: "",
    tags: ["ROS 2", "Tutorial", "Beginner", "Linux"],
    content: `
      <h2>What is ROS 2?</h2>
      <p>ROS 2 (Robot Operating System 2) is an open-source middleware framework designed to help developers build complex, distributed robotic applications. Despite its name, it is not an operating system — it is a collection of libraries, tools, and conventions that sit on top of a real OS (typically Ubuntu Linux).</p>
      <p>ROS 2 was built to address limitations of the original ROS 1: it supports real-time communication, has no single master node, runs natively on Windows and macOS, and uses the industry-standard DDS (Data Distribution Service) as its transport layer.</p>

      <h2>Why Learn ROS 2?</h2>
      <p>ROS 2 is used by research labs, startups, and major robotics companies worldwide. Learning it opens doors to working with autonomous vehicles, robotic arms, mobile robots, drones, and more. Major packages available in ROS 2 include:</p>
      <ul>
        <li><strong>Nav2</strong> — autonomous navigation stack for mobile robots</li>
        <li><strong>MoveIt 2</strong> — motion planning for robotic arms</li>
        <li><strong>SLAM Toolbox</strong> — simultaneous localization and mapping</li>
        <li><strong>Gazebo / Ignition</strong> — physics-based robot simulation</li>
        <li><strong>ros2_control</strong> — hardware abstraction for actuators</li>
      </ul>

      <h2>Installation</h2>
      <p>The recommended distribution as of 2026 is <strong>ROS 2 Jazzy Jalisco</strong> (LTS) running on Ubuntu 24.04. Install it with:</p>
      <pre><code>sudo apt update && sudo apt install ros-jazzy-desktop
echo "source /opt/ros/jazzy/setup.bash" >> ~/.bashrc
source ~/.bashrc</code></pre>

      <h2>Core Concepts</h2>
      <h3>Nodes</h3>
      <p>A node is an executable process that performs computation. Robots are made up of many nodes — one for reading a laser scanner, another for path planning, another for controlling motors. Nodes communicate by passing messages.</p>

      <h3>Topics</h3>
      <p>Topics are named channels over which nodes exchange messages asynchronously. A LiDAR node might publish sensor data to <code>/scan</code>, which a navigation node subscribes to. Topics are many-to-many — any number of publishers and subscribers.</p>

      <h3>Services</h3>
      <p>Services are synchronous request-response interactions between nodes. Use services when you need a guaranteed reply — for example, asking a map server for the current map.</p>

      <h3>Actions</h3>
      <p>Actions are for long-running tasks that need feedback and can be cancelled. Navigating to a goal or executing a trajectory are typical action use cases.</p>

      <h2>Your First Node</h2>
      <p>Create a minimal Python node that publishes a message every second:</p>
      <pre><code>import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class HelloRobot(Node):
    def __init__(self):
        super().__init__('hello_robot')
        self.pub = self.create_publisher(String, 'greetings', 10)
        self.timer = self.create_timer(1.0, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello from ROS 2!'
        self.pub.publish(msg)
        self.get_logger().info(msg.data)

def main():
    rclpy.init()
    node = HelloRobot()
    rclpy.spin(node)
    rclpy.shutdown()</code></pre>

      <h2>Next Steps</h2>
      <p>Once you have your first node running, explore these topics in order:</p>
      <ul>
        <li>Creating ROS 2 packages with <code>colcon</code></li>
        <li>Writing custom message types</li>
        <li>Using launch files to start multiple nodes</li>
        <li>Visualizing data with RViz2</li>
        <li>Simulating robots in Gazebo</li>
      </ul>
      <blockquote>The best way to learn ROS 2 is by building something real. Start with a simple publisher-subscriber pair and gradually add complexity as you get comfortable with the architecture.</blockquote>
    `
  },
  {
    slug: "how-does-a-robot-see",
    title: "How Does a Robot See? Computer Vision Explained",
    excerpt: "Cameras are a robot's most information-rich sensor. Here's how computer vision algorithms transform raw pixel data into meaningful understanding of the world.",
    category: "Computer Vision",
    author: "Robotics Team",
    date: "2026-07-28",
    readingTime: "9 min read",
    coverImage: "",
    tags: ["Computer Vision", "OpenCV", "Python", "Perception"],
    content: `
      <h2>The Challenge of Robot Vision</h2>
      <p>Humans process visual information effortlessly — recognizing faces, reading text, catching a ball. For robots, vision requires explicit algorithms to extract meaningful information from arrays of pixel values. This field is called <strong>computer vision</strong>, and it is one of the most active areas of robotics research.</p>

      <h2>How a Camera Works</h2>
      <p>A digital camera captures light through a lens onto an image sensor (CMOS or CCD). The sensor measures light intensity at each pixel location, producing a 2D array of numbers. For a color camera, three channels are captured — Red, Green, and Blue — giving each pixel a three-dimensional value.</p>
      <p>A 1920×1080 color image contains over 6 million pixel values (1920 × 1080 × 3 = 6,220,800). Processing this data in real-time is computationally intensive, which is why efficient algorithms and hardware acceleration matter enormously in robotics.</p>

      <h2>Classical Computer Vision with OpenCV</h2>
      <p>OpenCV (Open Source Computer Vision Library) is the standard toolkit for classical computer vision. Written in C++ with Python bindings, it provides hundreds of algorithms for image processing, feature detection, and camera calibration.</p>

      <h3>Key Operations</h3>
      <ul>
        <li><strong>Color space conversion</strong> — converting BGR to HSV makes color-based detection more robust to lighting changes</li>
        <li><strong>Thresholding</strong> — separating objects from background based on pixel values</li>
        <li><strong>Edge detection</strong> — Canny algorithm finds object boundaries</li>
        <li><strong>Contour detection</strong> — identifies and measures the shape of objects</li>
        <li><strong>Feature matching</strong> — SIFT/ORB features track objects across frames</li>
      </ul>

      <pre><code>import cv2
import numpy as np

# Detect a red object using HSV thresholding
cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)

    # Define red color range in HSV
    lower_red = np.array([0, 120, 70])
    upper_red = np.array([10, 255, 255])
    mask = cv2.inRange(hsv, lower_red, upper_red)

    # Find contours
    contours, _ = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

    for cnt in contours:
        area = cv2.contourArea(cnt)
        if area > 500:
            x, y, w, h = cv2.boundingRect(cnt)
            cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)

    cv2.imshow('Detection', frame)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break</code></pre>

      <h2>Deep Learning for Vision</h2>
      <p>While classical computer vision excels at well-defined tasks, it struggles with complex real-world scenes. Deep learning — specifically convolutional neural networks (CNNs) — has revolutionized computer vision by learning features directly from data.</p>

      <h3>Object Detection with YOLO</h3>
      <p>YOLO (You Only Look Once) is a real-time object detection framework that can identify and locate multiple objects in a single forward pass through a neural network. YOLOv8 and YOLO11 run at 30–100+ FPS on modern GPUs, making them suitable for robotic applications.</p>

      <h2>3D Vision and Depth Estimation</h2>
      <p>2D images lose depth information. To perceive the 3D world, robots use:</p>
      <ul>
        <li><strong>Stereo cameras</strong> — two cameras separated by a known distance; disparity between images encodes depth</li>
        <li><strong>Structured light</strong> — projecting a known pattern and measuring distortion</li>
        <li><strong>Time-of-Flight cameras</strong> — measuring the round-trip time of light pulses</li>
        <li><strong>LiDAR</strong> — laser-based point cloud generation</li>
        <li><strong>Monocular depth estimation</strong> — neural networks predicting depth from a single image</li>
      </ul>

      <blockquote>Computer vision is the bridge between the physical world and robot intelligence. The better a robot can see, the better it can reason, plan, and act.</blockquote>
    `
  },
  {
    slug: "esp32-cam-for-robotics",
    title: "ESP32-CAM for Robotics Projects",
    excerpt: "The ESP32-CAM combines a powerful microcontroller, Wi-Fi, and a camera in one tiny module costing under $10. Here's how to use it in your robotics projects.",
    category: "ESP32",
    author: "Robotics Team",
    date: "2026-07-15",
    readingTime: "8 min read",
    coverImage: "",
    tags: ["ESP32", "Camera", "Wi-Fi", "Beginner"],
    content: `
      <h2>What is the ESP32-CAM?</h2>
      <p>The ESP32-CAM is a compact development board that integrates an ESP32-S chip (Wi-Fi + Bluetooth), an OV2640 2MP camera, a microSD card slot, and several GPIO pins — all for under $10. It is one of the most cost-effective platforms for adding vision and wireless connectivity to robotics projects.</p>

      <h2>Hardware Overview</h2>
      <ul>
        <li><strong>Processor:</strong> ESP32-S, dual-core 240 MHz</li>
        <li><strong>Camera:</strong> OV2640 (2MP, up to 1600×1200)</li>
        <li><strong>RAM:</strong> 520 KB internal + 4 MB PSRAM</li>
        <li><strong>Storage:</strong> 4 MB Flash + microSD slot</li>
        <li><strong>Wireless:</strong> Wi-Fi 802.11 b/g/n + Bluetooth 4.2</li>
        <li><strong>Power:</strong> 5V (consume 200–260 mA during Wi-Fi streaming)</li>
      </ul>

      <h2>Programming the ESP32-CAM</h2>
      <p>The ESP32-CAM is programmed using the Arduino IDE with the ESP32 board package. You'll need a USB-to-TTL adapter since the board has no built-in USB programmer.</p>

      <h3>Wiring for Programming</h3>
      <pre><code>USB-to-TTL    ESP32-CAM
  TX    -->    U0R (GPIO 3)
  RX    -->    U0T (GPIO 1)
  GND   -->    GND
  3.3V  -->    3.3V
  GND   -->    IO0 (hold LOW during upload)</code></pre>

      <h2>Project 1: Wi-Fi Camera Stream</h2>
      <p>The most popular ESP32-CAM project is a real-time video stream accessible from any browser on your local network. This is built into the Arduino example <code>CameraWebServer</code>.</p>

      <pre><code>#include "esp_camera.h"
#include &lt;WiFi.h&gt;

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// AI-Thinker ESP32-CAM pin definition
#define PWDN_GPIO_NUM     32
#define RESET_GPIO_NUM    -1
#define XCLK_GPIO_NUM      0
#define SIOD_GPIO_NUM     26
#define SIOC_GPIO_NUM     27
#define Y9_GPIO_NUM       35
#define Y8_GPIO_NUM       34
#define Y7_GPIO_NUM       39
#define Y6_GPIO_NUM       36
#define Y5_GPIO_NUM       21
#define Y4_GPIO_NUM       19
#define Y3_GPIO_NUM       18
#define Y2_GPIO_NUM        5
#define VSYNC_GPIO_NUM    25
#define HREF_GPIO_NUM     23
#define PCLK_GPIO_NUM     22</code></pre>

      <h2>Project 2: Surveillance Robot</h2>
      <p>Mount the ESP32-CAM on a 2WD robot chassis and stream live video while controlling the motors via a web interface. This creates a simple telepresence robot controllable from any device on your Wi-Fi network.</p>
      <ul>
        <li>ESP32-CAM handles video streaming and web server</li>
        <li>L298N motor driver controls the wheels</li>
        <li>Simple HTML/JS web interface with arrow controls</li>
        <li>Camera stream embedded alongside the controls</li>
      </ul>

      <h2>Project 3: Face Detection</h2>
      <p>The ESP32-CAM includes a built-in face detection library using Viola-Jones Haar cascades, capable of running at several FPS directly on the chip. This enables face-following robots and door security systems without any external processor.</p>

      <h2>Tips and Gotchas</h2>
      <ul>
        <li>Always power from 5V, not 3.3V — camera module is power-hungry</li>
        <li>Use a stable power supply; cheap USB cables cause brownouts during streaming</li>
        <li>The GPIO pins are limited — plan your I/O carefully</li>
        <li>Flash LED (GPIO 4) is very bright; control it carefully</li>
        <li>The board runs hot during continuous streaming — add ventilation</li>
      </ul>

      <blockquote>The ESP32-CAM is proof that powerful robotics hardware doesn't have to be expensive. For under $10 you get Wi-Fi, Bluetooth, a camera, and enough processing power to run basic vision tasks.</blockquote>
    `
  },
  {
    slug: "understanding-robot-sensors",
    title: "Understanding Robot Sensors",
    excerpt: "Sensors are how robots perceive the world. This guide covers the most important sensor types used in robotics, what they measure, and how to choose the right one for your project.",
    category: "Hardware",
    author: "Robotics Team",
    date: "2026-06-30",
    readingTime: "11 min read",
    coverImage: "",
    tags: ["Sensors", "Hardware", "IMU", "LiDAR", "Beginner"],
    content: `
      <h2>Why Sensors Matter</h2>
      <p>A robot without sensors is blind. Sensors are the interface between a robot and its environment — they transform physical phenomena (distance, temperature, orientation, force) into electrical signals that a processor can interpret. The quality and variety of a robot's sensors fundamentally determines its capability.</p>

      <h2>Distance and Proximity Sensors</h2>
      <h3>Ultrasonic Sensors (HC-SR04)</h3>
      <p>Ultrasonic sensors emit a 40 kHz sound pulse and measure the time it takes to return after bouncing off an object. With basic trigonometry, distance is calculated. Range: 2 cm – 4 m. Accuracy: ~3 mm. Best for: obstacle avoidance, wall-following robots.</p>
      <p>Limitation: ultrasonic sensors struggle with soft, angled, or sound-absorbing surfaces. They also have a fairly wide beam angle (~15°), which reduces precision.</p>

      <h3>Infrared Sensors</h3>
      <p>IR sensors measure the intensity of reflected infrared light. They come in two types:</p>
      <ul>
        <li><strong>Analog IR</strong> — output voltage proportional to distance (Sharp GP2Y series)</li>
        <li><strong>Digital IR</strong> — simple on/off for line detection (QTR sensors for line-following)</li>
      </ul>

      <h3>LiDAR</h3>
      <p>Light Detection And Ranging uses laser pulses to measure distance with high accuracy over large ranges. 2D LiDAR (like RPLiDAR A1) produces a 360° planar map — essential for SLAM. 3D LiDAR (Velodyne, Ouster) captures full point clouds — used in autonomous vehicles.</p>

      <h2>Inertial Measurement Units (IMUs)</h2>
      <p>An IMU measures the forces and rotational rates acting on a robot. A 6-DOF IMU (like the MPU-6050) combines:</p>
      <ul>
        <li><strong>Accelerometer (3-axis)</strong> — measures linear acceleration and gravity direction</li>
        <li><strong>Gyroscope (3-axis)</strong> — measures angular velocity (rotation rate)</li>
      </ul>
      <p>By integrating gyroscope data over time, you can estimate orientation. By fusing accelerometer and gyroscope data with a Kalman or Madgwick filter, you get stable orientation estimates. 9-DOF IMUs add a magnetometer for absolute heading (compass).</p>

      <pre><code>// Read MPU-6050 via I2C on Arduino
#include &lt;Wire.h&gt;
#include &lt;MPU6050.h&gt;

MPU6050 imu;

void setup() {
    Wire.begin();
    imu.initialize();
}

void loop() {
    int16_t ax, ay, az, gx, gy, gz;
    imu.getMotion6(&ax, &ay, &az, &gx, &gy, &gz);

    float accel_x = ax / 16384.0;  // Convert to g
    float gyro_z  = gz / 131.0;    // Convert to deg/s
}</code></pre>

      <h2>Encoders</h2>
      <p>Encoders measure the rotation of a motor shaft, allowing precise speed and position control. Quadrature encoders use two out-of-phase signals to detect direction. A motor with 360 CPR (counts per revolution) and a 30:1 gearbox gives 10,800 counts per wheel revolution — sufficient for accurate odometry.</p>

      <h2>Force and Torque Sensors</h2>
      <p>Force/torque (F/T) sensors measure the forces and torques applied to a robot's end-effector. They are essential for compliant manipulation — allowing a robot arm to grip objects without crushing them, detect contact, and respond to unexpected forces safely.</p>

      <h2>Camera and Vision Sensors</h2>
      <p>Cameras provide rich, high-bandwidth information about the environment. Key variants for robotics:</p>
      <ul>
        <li><strong>RGB cameras</strong> — standard color cameras for computer vision</li>
        <li><strong>Depth cameras</strong> — stereo (RealSense) or ToF (Azure Kinect) for 3D data</li>
        <li><strong>Event cameras</strong> — novel sensors that output pixel-level changes asynchronously, excellent for high-speed tracking</li>
        <li><strong>Thermal cameras</strong> — detect heat signatures; used for search & rescue and inspection robots</li>
      </ul>

      <h2>Choosing the Right Sensor</h2>
      <p>Key considerations when selecting sensors for your robot:</p>
      <ul>
        <li><strong>Range vs. accuracy</strong> — LiDAR for long-range mapping, encoders for precise position</li>
        <li><strong>Environment</strong> — ultrasonic fails outdoors in wind; GPS fails indoors</li>
        <li><strong>Processing requirements</strong> — cameras need more compute than simple distance sensors</li>
        <li><strong>Cost</strong> — balance performance with budget; a $5 HC-SR04 suits many beginner projects</li>
        <li><strong>Interface</strong> — match sensor output (I2C, SPI, UART, analog) to your controller</li>
      </ul>

      <blockquote>A well-chosen sensor stack is the foundation of robot intelligence. More data isn't always better — the right sensors, properly calibrated and fused, are what make robots capable.</blockquote>
    `
  },
  {
    slug: "building-first-autonomous-robot",
    title: "Building Your First Autonomous Robot",
    excerpt: "Step-by-step guide to building a small autonomous robot from scratch — chassis, electronics, programming, and behavior. A complete beginner project you can complete in a weekend.",
    category: "Projects",
    author: "Robotics Team",
    date: "2026-06-15",
    readingTime: "12 min read",
    coverImage: "",
    tags: ["Arduino", "Autonomous", "Beginner", "Project", "Sensors"],
    content: `
      <h2>Project Overview</h2>
      <p>In this guide, you will build a small two-wheeled autonomous robot that can navigate a room while avoiding obstacles. No prior robotics experience is required. The robot uses an ultrasonic sensor to detect objects ahead and steers around them — simple but effective, and a perfect foundation for more complex behaviors.</p>

      <h2>Parts List</h2>
      <ul>
        <li>2WD robot chassis kit (with motors, wheels, battery holder)</li>
        <li>Arduino Uno R3</li>
        <li>L298N motor driver module</li>
        <li>HC-SR04 ultrasonic sensor + servo motor (SG90)</li>
        <li>4× AA batteries (6V) or 2× 18650 Li-ion cells</li>
        <li>Jumper wires, breadboard</li>
        <li>USB cable for programming</li>
      </ul>
      <p><strong>Total estimated cost: $20–$35 USD</strong></p>

      <h2>Step 1: Assemble the Chassis</h2>
      <p>Follow the instructions included with your chassis kit. Attach the motors to the frame, press the wheels onto the motor shafts, and secure the caster ball at the front. The battery holder goes on the bottom; the electronics mount on top.</p>

      <h2>Step 2: Wire the Electronics</h2>
      <h3>Motor Driver (L298N) Connections</h3>
      <pre><code>Arduino    L298N
  D5   -->  ENA (PWM speed for motor A)
  D3   -->  ENB (PWM speed for motor B)
  D6   -->  IN1 (motor A direction)
  D7   -->  IN2 (motor A direction)
  D8   -->  IN3 (motor B direction)
  D9   -->  IN4 (motor B direction)
  GND  -->  GND (shared ground)</code></pre>

      <h3>Ultrasonic Sensor (HC-SR04)</h3>
      <pre><code>Arduino    HC-SR04
  5V   -->  VCC
  GND  -->  GND
  D10  -->  TRIG
  D11  -->  ECHO</code></pre>

      <h3>Servo Motor (for sensor scanning)</h3>
      <pre><code>Arduino    SG90 Servo
  5V   -->  Red wire
  GND  -->  Brown wire
  D12  -->  Orange (signal) wire</code></pre>

      <h2>Step 3: Write the Code</h2>
      <pre><code>#include &lt;Servo.h&gt;

// Motor pins
const int ENA = 5, IN1 = 6, IN2 = 7;
const int ENB = 3, IN3 = 8, IN4 = 9;

// Ultrasonic pins
const int TRIG = 10, ECHO = 11;

// Servo
Servo scanServo;
const int SERVO_PIN = 12;

const int SPEED = 180;
const int OBSTACLE_DIST = 25; // cm

long measureDistance() {
    digitalWrite(TRIG, LOW);
    delayMicroseconds(2);
    digitalWrite(TRIG, HIGH);
    delayMicroseconds(10);
    digitalWrite(TRIG, LOW);
    long duration = pulseIn(ECHO, HIGH);
    return duration * 0.034 / 2;
}

void moveForward() {
    analogWrite(ENA, SPEED); analogWrite(ENB, SPEED);
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
}

void turnRight(int ms) {
    analogWrite(ENA, SPEED); analogWrite(ENB, SPEED);
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, LOW);  digitalWrite(IN4, HIGH);
    delay(ms);
}

void stopMotors() {
    analogWrite(ENA, 0); analogWrite(ENB, 0);
}

void setup() {
    pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
    pinMode(ENB, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
    pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
    scanServo.attach(SERVO_PIN);
    scanServo.write(90); // Look forward
    delay(500);
}

void loop() {
    long dist = measureDistance();

    if (dist &lt; OBSTACLE_DIST && dist &gt; 0) {
        stopMotors();
        delay(300);
        turnRight(500); // Turn right for 500ms
    } else {
        moveForward();
    }
    delay(50);
}</code></pre>

      <h2>Step 4: Test and Tune</h2>
      <p>Upload the code and power the robot. Place it on the floor and observe its behavior. Common tuning parameters:</p>
      <ul>
        <li><strong>OBSTACLE_DIST</strong> — increase if robot collides, decrease if too cautious</li>
        <li><strong>SPEED</strong> — reduce on smooth floors, increase for carpet</li>
        <li>Turn duration (500ms) — adjust so robot clears obstacles reliably</li>
      </ul>

      <h2>Next Enhancements</h2>
      <p>Once your basic robot is working, extend it with:</p>
      <ul>
        <li>Servo sweeping the sensor to find the clearest direction before turning</li>
        <li>Adding a second ultrasonic sensor for left/right awareness</li>
        <li>Bluetooth control to override autonomous mode from your phone</li>
        <li>IR line sensors for line-following behavior</li>
        <li>Replacing the Uno with a Raspberry Pi for ROS 2 integration</li>
      </ul>

      <blockquote>Building your first autonomous robot is a rite of passage in robotics. The concepts you learn — sensor reading, decision-making, motor control — are the same ones used in sophisticated autonomous systems. Start simple, iterate fast.</blockquote>
    `
  }
];

// ─── HARDWARE SYSTEMS ──────────────────────────────────────────────────────────

window.HARDWARE_SYSTEMS = [
  {
    id: "sys-01",
    title: "Microcontroller Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="2" x2="9" y2="4"/><line x1="15" y1="2" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="22"/><line x1="15" y1="20" x2="15" y2="22"/><line x1="20" y1="9" x2="22" y2="9"/><line x1="20" y1="14" x2="22" y2="14"/><line x1="2" y1="9" x2="4" y2="9"/><line x1="2" y1="14" x2="4" y2="14"/></svg>`,
    description: "Microcontrollers are the low-level brain of a robot, executing code in real-time to read sensors and drive actuators. They operate on bare-metal firmware or lightweight RTOS.",
    components: ["Arduino (Uno, Mega, Nano)", "ESP32 / ESP8266", "STM32 ARM Cortex-M", "Teensy (high-speed)", "RP2040 (Raspberry Pi Pico)"]
  },
  {
    id: "sys-02",
    title: "Embedded Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    description: "Embedded systems bridge hardware and software, running specialized firmware for real-time control loops, motor PID, and sensor fusion at microsecond timescales.",
    components: ["FreeRTOS / Zephyr RTOS", "HAL libraries (STM32)", "ros2_control hardware interface", "micro-ROS for microcontrollers", "CAN bus / EtherCAT protocols"]
  },
  {
    id: "sys-03",
    title: "Sensor Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
    description: "Robots perceive their environment through a diverse array of sensors. A well-designed sensor system fuses multiple modalities for reliable, redundant environmental awareness.",
    components: ["Ultrasonic / IR distance sensors", "LiDAR (2D/3D)", "IMU (accelerometer + gyroscope)", "Encoders (wheel odometry)", "GPS / RTK positioning"]
  },
  {
    id: "sys-04",
    title: "Motor Control",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M5.64 18.36l2.12-2.12M16.24 7.76l2.12-2.12"/></svg>`,
    description: "Motor control systems translate high-level velocity commands into precise motor voltages using PID controllers and encoder feedback for closed-loop control.",
    components: ["H-bridge drivers (L298N, DRV8833)", "Brushless ESCs", "Servo controllers (PCA9685)", "Stepper drivers (A4988, TMC2209)", "CAN-bus motor controllers"]
  },
  {
    id: "sys-05",
    title: "Power Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    description: "Reliable power delivery is critical for robot operation. Power systems manage battery chemistry, voltage regulation, current protection, and energy budgeting across all subsystems.",
    components: ["Li-ion / LiPo battery packs", "BMS (Battery Management System)", "DC-DC buck/boost converters", "Linear regulators (7805, LM317)", "Power distribution boards"]
  },
  {
    id: "sys-06",
    title: "Communication Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>`,
    description: "Robot components communicate via wired and wireless protocols. Choosing the right communication system affects latency, bandwidth, range, and reliability.",
    components: ["I2C, SPI, UART (wired)", "Wi-Fi / Ethernet (LAN)", "Bluetooth / BLE", "ROS 2 DDS middleware", "MQTT for IoT robots"]
  },
  {
    id: "sys-07",
    title: "Computer Vision Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    description: "Vision systems give robots the ability to perceive, recognize, and reason about the visual world using cameras, depth sensors, and image processing algorithms.",
    components: ["OpenCV (image processing)", "YOLOv8 / YOLO11 (object detection)", "Intel RealSense (depth sensing)", "ROS 2 image_transport", "CUDA / TensorRT (GPU inference)"]
  },
  {
    id: "sys-08",
    title: "AI / ML Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/><line x1="10" y1="22" x2="14" y2="22"/><line x1="12" y1="17" x2="12" y2="22"/></svg>`,
    description: "AI and machine learning systems enable robots to learn from experience, generalize across environments, and execute complex behaviors learned from data rather than explicit programming.",
    components: ["PyTorch / TensorFlow", "Reinforcement Learning (Stable-Baselines3)", "Isaac Gym / Isaac Lab (simulation)", "NVIDIA Jetson (edge AI)", "Large Language Models (LLM + robotics)"]
  },
  {
    id: "sys-09",
    title: "ROS 2 Architecture",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="3" cy="5" r="2"/><circle cx="21" cy="5" r="2"/><circle cx="3" cy="19" r="2"/><circle cx="21" cy="19" r="2"/><line x1="5" y1="5" x2="10" y2="10"/><line x1="19" y1="5" x2="14" y2="10"/><line x1="5" y1="19" x2="10" y2="14"/><line x1="19" y1="19" x2="14" y2="14"/></svg>`,
    description: "ROS 2 provides a standardized software architecture for robotics: distributed nodes communicate via DDS, enabling modular, scalable, and real-time robot software development.",
    components: ["Nodes (executable processes)", "Topics (async publish/subscribe)", "Services (sync request/response)", "Actions (long-running with feedback)", "Launch files and parameter servers"]
  },
  {
    id: "sys-10",
    title: "Robot Control Architecture",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>`,
    description: "A robot control architecture defines how perception, planning, and control layers interact. Modern architectures use a hierarchical structure with fast reactive control at the bottom and deliberative planning at the top.",
    components: ["Sense-Plan-Act (deliberative)", "Behavior-based / Subsumption", "Hybrid architectures", "Behavior Trees (BehaviorTree.CPP)", "State machines (SMACH, FlexBE)"]
  }
];

// ─── SYSTEM PIPELINES ──────────────────────────────────────────────────────────

window.SYSTEM_PIPELINES = [
  {
    id: "pipeline-01",
    title: "Robot Control Pipeline",
    steps: ["Sensors", "Processing", "Decision Making", "Motor Control", "Actuators"]
  },
  {
    id: "pipeline-02",
    title: "Computer Vision Pipeline",
    steps: ["Camera", "Image Processing", "AI / CV Model", "Robot Controller", "Motors"]
  }
];
