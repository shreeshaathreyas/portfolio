export const profileData = {
  name: 'SHREESHA ATHREYAS M',
  title: 'Software Engineer',
  tagline: 'Building industrial automation, embedded systems, and real-time C++ solutions.',
  email: 'Shreeshaathreyas204@gmail.com',
  phone: '9611473526 / 7975272400',
  location: 'Bengaluru, India',
  github: 'https://github.com/shreeshaathreyas',
  linkedin: 'https://www.linkedin.com/in/shreesha204/',
  summary: 'I build high-performance software for semiconductor automation, real-time visualization, and embedded systems. My work combines C++, multithreading, protocol engineering, and production-level deployment across global teams.',
  experienceYears: '4+ Years',
  jobs: [
    {
      company: 'Nidec Advance Technology India Pvt. Ltd.',
      role: 'Software Engineer',
      period: 'April 2025 – Present',
      location: 'Bangalore, India / Kyoto, Japan',
      highlight: 'Onsite assignment in Kyoto, Japan (NATC) for RSH & RWI systems with production development and testing.',
      projects: [
        {
          id: 'rsh',
          title: 'RSH',
          technologies: ['C++', 'STL', 'SECS/GEM', 'HSMS', 'TCP/IP', 'SQLite', 'C++ Builder', 'Visual Studio'],
          bullets: [
            'Engineered and maintained C++ industrial automation applications for semiconductor equipment, handling both frontend and backend workflows.',
            'Developed SECS/GEM communication modules over HSMS, enabling reliable host-equipment interaction, message handling, and event reporting.',
            'Implemented multithreaded components for concurrent communication and data processing, improving system responsiveness and reducing latency.',
            'Designed and optimized SQLite queries for efficient data retrieval and storage, enhancing application performance.',
            'Built and enhanced C++ Builder UI modules to support dynamic equipment status visualization and log monitoring.',
            'Delivered production-grade solutions during onsite Kyoto deployment, gaining end-to-end lifecycle expertise.'
          ]
        },
        {
          id: 'rwi',
          title: 'RWI',
          technologies: ['C++', 'STL', 'SECS/GEM', 'Multithreading', 'TCP/IP', 'SQLite', 'C++ Builder', 'Visual Studio', 'XML'],
          bullets: [
            'Built and enhanced client-server architecture for wafer inspection using SECS/GEM over HSMS (TCP/IP).',
            'Implemented XML generation modules for inspection workflows and structured result exchange.',
            'Developed core C++ modules and algorithms for inspection data processing with accuracy and scalability.',
            'Debugged and resolved critical production defects with edge-case testing for stability.',
            'Collaborated with cross-functional teams to integrate protocol-level communication, backend logic, and UI components.'
          ]
        }
      ]
    },
    {
      company: 'Parachute Technologies Pvt. Ltd.',
      role: 'Software Engineer',
      period: 'Nov 2021 – March 2025',
      location: 'Bangalore, India',
      highlight: 'Delivered embedded visualization and GNSS-based navigation systems for aerospace and defense applications.',
      projects: [
        {
          id: 'svs',
          title: 'SVS (Synthetic Vision System)',
          technologies: ['C++', 'NanoVG', 'STL', 'Multithreading', 'OpenGL', 'CMake', 'Jetson Nano'],
          bullets: [
            'Developed GUI and backend for SVS in a small team, delivering real-time visualization on Jetson Nano hardware.',
            'Utilized NanoVG for 2D graphics rendering and maintained smooth frame performance.',
            'Implemented multithreading to optimize execution and responsiveness.',
            'Applied STL containers such as vectors, maps, and queues for efficient data management.',
            'Successfully deployed the system at a client site and supported integration and validation.'
          ]
        },
        {
          id: 'hla',
          title: 'GNSS-based HLA (Landing Aid for Choppers on Ships)',
          technologies: ['C++', 'UDP', 'STL', 'Multithreading', 'Network Programming', 'OpenGL', 'CMake'],
          bullets: [
            'Designed and developed 2D/3D graphics components for landing guidance visualization.',
            'Implemented UDP networking for real-time GNSS communication between devices.',
            'Used multithreading to maintain performance and reduce latency under load.',
            'Participated in integration and field trials for ruggedized maritime hardware.',
            'Integrated with ruggedized tablets, L-band transceivers, and GNSS receiver modules.'
          ]
        }
      ]
    }
  ],
  skills: ['C/C++', 'Multithreading', 'Real-Time Systems', 'SECS/GEM', 'TCP/IP', 'SQLite', 'C++ Builder', 'OpenGL', 'NanoVG', 'Qt', 'Linux', 'Embedded Systems'],
  projects: [
    {
      id: 'cpp-kv-store',
      title: 'CPP KV Store',
      description: 'A production-minded, thread-safe C++ key-value store exposing a concurrent TCP server API. Supports TTL, basic persistence, and high-throughput concurrent access patterns.',
      technologies: ['C++', 'std::thread', 'mutex', 'TCP', 'STL', 'Unit Tests'],
      bullets: [
        'Implemented a lock-minimizing concurrent hash table and sharding strategy to allow high parallel throughput.',
        'Built a lightweight TCP protocol and server to accept get/set/delete operations with optional TTL for entries.',
        'Added an async persistence layer to periodically snapshot state and restore on startup to prevent data loss.',
        'Designed and executed unit and stress tests demonstrating stable performance under thousands of concurrent clients.',
        'Documented the protocol and provided example client code for easy integration.'
      ],
      link: 'https://github.com/shreeshaathreyas/cpp-kv-store'
    },
    {
      id: 'location-tracker',
      title: 'Location Tracker',
      description: 'GNSS-based tracking system that collects position updates from devices, stores them on a lightweight server, and provides visualization and historical playback.',
      technologies: ['C++', 'UDP', 'GNSS parsing', 'SQLite', 'Web UI'],
      bullets: [
        'Parsed NMEA/GNSS messages on embedded devices and forwarded compact telemetry to a central server.',
        'Built a server ingest pipeline with efficient storage (SQLite) and APIs for querying recent and historical positions.',
        'Implemented map-based visualization and playback to analyze movement patterns and geofencing events.',
        'Optimized battery/network usage by batching updates and using compact binary messages for transport.'
      ],
      link: 'https://github.com/shreeshaathreyas/Location_Tracker'
    },
    {
      id: 'daily-expenses',
      title: 'Daily Expenses',
      description: 'Personal expense-tracking application to capture transactions, categorize spending, and show simple analytics like daily/weekly totals and category breakdowns.',
      technologies: ['JavaScript', 'React', 'LocalStorage', 'Chart.js'],
      bullets: [
        'Created intuitive transaction entry and categorization UX for quick data capture.',
        'Implemented summaries and charts for quick insights into spending trends.',
        'Persisted data locally with an export/import option for backups and portability.'
      ],
      link: 'https://github.com/shreeshaathreyas/Daily-_Expense'
    },
    {
      id: 'tic-tac-toe',
      title: 'Tic-Tac-Toe',
      description: 'Classic command-line Tic-Tac-Toe game implemented in C++.',
      link: 'https://github.com/shreeshaathreyas/tic-tac-toe'
    }
  ]
};

export default profileData;
