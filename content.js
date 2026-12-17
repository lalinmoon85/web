window.PORTFOLIO = {
  site: {
    name: "Xinyun Luan",
    role: "Game Design / Interaction / Visual",
    resume: "assets/pdf/english-resume-placeholder.pdf",
    intro: "A game and interaction designer with a background in architecture, focused on spatial experience, gameplay systems, narrative pacing, and player feedback.",
    statement: "I translate architectural thinking—space, systems, behavior, and visual communication—into experiences that can be played, felt, and remembered."
  },

  about: {
    lead: "I am an Architecture undergraduate at Southeast University, working across game design, level experience, interactive installations, and visual storytelling.",
    body: [
      "Architecture trained me to understand experience through spatial structure, behavioral paths, and atmosphere. In games and interactive projects, I apply the same methods to level pacing, rules, information guidance, and player feedback.",
      "I work with UE5, TouchDesigner, Arduino, Photoshop, Maya, Procreate, and Python across concept development, prototyping, production, and presentation. Playtesting and iteration are central to how I refine an experience.",
      "I received a National Second Prize in the China Undergraduate Mathematical Contest in Modeling and a Silver Medal in the Kaggle RSNA competition. I also completed an AI data-training internship for a mobile game project."
    ],
    facts: [
      ["Education", "B.Arch., Southeast University · 2022–2027"],
      ["Focus", "Game Design · Level Experience · Interactive Narrative · Systems"],
      ["Tools", "UE5 · TouchDesigner · Arduino · Photoshop · Maya · Python"],
      ["Awards", "CUMCM National Second Prize · Kaggle RSNA Silver Medal"]
    ]
  },

  projects: [
    {
      id: "whispering-motion",
      title: "Whispering Motion",
      subtitle: "A Meditative Interface Guided by Gesture and Heartbeat",
      year: "2025",
      category: "Interactive Installation",
      role: "Concept / Interaction / Visual / Fabrication",
      tools: ["TouchDesigner", "Leap Motion", "Arduino", "Heart Rate Sensor", "3D Printing"],
      cover: "assets/images/whispering-motion/hero.webp",
      coverWidth: 2048,
      coverHeight: 1440,
      pageUrl: "projects/whispering-motion.html",
      video: "",
      summary: "A meditative installation that translates heartbeat and hand movement into color, geometry, motion, and spatial atmosphere.",
      overview: "Whispering Motion explores the mapping from gesture to emotion. One hand connects to a heart-rate sensor while the other moves in front of the screen. The system transforms internal physiological signals and external movement into the color, scale, position, and motion of polygonal lines.",
      challenge: "The central challenge was to move beyond a technical demonstration and create a coherent experience with emotional warmth, ritual, and value for self-awareness.",
      approach: "Heart rate drives a red-to-blue color gradient, while Leap Motion captures hand position and gesture. These inputs control polygon structure, scale, rotation, and screen position. A custom frame, textured glass, soft lighting, and a dark environment complete the meditative setting.",
      result: "The final installation combines physical fabrication, real-time sensing, and ambient light as one system. The visuals shift from warm red toward calm blue with the user's pulse and reshape through gesture, creating an interactive mirror for reflection and self-regulation.",
      sections: [
        ["Conceptual Interpretation", "The project began with research into emotional visualization, mindfulness, and biofeedback, translating an invisible internal state into a visual language that can be directly perceived."],
        ["System & Visual Control", "Arduino sends heart-rate data to TouchDesigner through serial communication, while Leap Motion tracks the right hand. Heart rate controls color; gesture controls polygon structure and motion."],
        ["Installation Process", "A 3D-printed frame, prepared materials, textured glass, visual testing, cable management, and signal calibration were developed step by step into a unified physical installation."],
        ["Final Experience", "A dark, isolated, low-distraction space turns the installation into a ritual focal point. As users feel their pulse and guide the visuals, they naturally slow down and enter a more focused and balanced state."]
      ],
      gallery: [
        ["assets/images/whispering-motion/board-02.webp", "Conceptual interpretation and emotional mapping"],
        ["assets/images/whispering-motion/board-03.webp", "Inspiration and research into mindfulness and visualization"],
        ["assets/images/whispering-motion/board-04.webp", "Materials, structure, and installation process"],
        ["assets/images/whispering-motion/board-05.webp", "System architecture and technical testing"],
        ["assets/images/whispering-motion/board-06.webp", "Visual mapping for heartbeat and gesture"],
        ["assets/images/whispering-motion/board-07.webp", "Final installation and spatial experience"]
      ]
    },

    {
      id: "timeless-puzzle",
      title: "Timeless Puzzle",
      subtitle: "Time Travel Puzzle Game",
      year: "2025",
      category: "Narrative Puzzle Game",
      role: "Concept / Puzzle / Level / UE5 Prototype",
      tools: ["UE5", "Blueprint", "Puzzle Design", "Narrative", "Level Design"],
      cover: "assets/images/timeless-puzzle/hero.webp",
      coverWidth: 1672,
      coverHeight: 941,
      pageUrl: "projects/timeless-puzzle.html",
      video: "https://youtu.be/soznIlsbx_E",
      summary: "A two-timeline puzzle game about reclaiming a passion that everyday responsibilities have pushed aside.",
      overview: "The story revolves around an unfinished puzzle and a silent music box. Players explore forgotten corners of a home and use a mysterious device to move between past and present, recover missing pieces, repair a melody, and understand how personal time quietly disappeared.",
      challenge: "The design goal was to make time travel more than a visual transition, allowing it to shape spatial understanding, clue discovery, puzzle progression, and emotional meaning.",
      approach: "Past and present are designed as corresponding versions of the same space. Players discover a problem in the present, return to the past to alter an object's condition or recover a clue, and create a chain of consequences across both timelines.",
      result: "The project developed a clear theme, a dual-scene structure, a complete puzzle flow, core-mechanic documentation, and a playable UE5 prototype presented through a video demo.",
      sections: [
        ["Inspiration", "The project reflects a common modern regret: work, study, and family responsibilities gradually crowd out personal interests such as painting, music, reading, or puzzles."],
        ["Core Mechanism", "A mysterious board connects past and present. Players carry clues across time and solve puzzles by comparing how the same object changes between the two periods."],
        ["Puzzle & Scene Plan", "The puzzle chain centers on the unfinished jigsaw and music box. Notes, objects, and changes in lighting guide the player, while the two scenes share a layout but differ in material, state, and available interactions."],
        ["Prototype", "UE5 and Blueprint were used to validate timeline switching, item pickup, scene-state changes, and the complete puzzle sequence."]
      ],
      gallery: [
        ["assets/images/timeless-puzzle/board-01.webp", "Project overview, narrative setting, and key environments"],
        ["assets/images/timeless-puzzle/board-02.webp", "Research, core mechanics, puzzle flow, and scene planning"]
      ]
    },

    {
      id: "cities",
      title: "Cities",
      subtitle: "Design. Build. Thrive.",
      year: "2025",
      category: "Board Game / System Design",
      role: "Game System / Rules / Visual / Prototype",
      tools: ["Board Game Design", "System Design", "Urban Planning", "3D Printing", "Playtesting"],
      cover: "assets/images/cities/hero.webp",
      coverWidth: 1893,
      coverHeight: 1331,
      pageUrl: "projects/cities.html",
      video: "https://youtu.be/m2nBM3pzqeA",
      summary: "A 2–4 player city-building strategy game that turns zoning, plots, objectives, and sustainability into a playable rule system.",
      overview: "Players act as urban planners, draw City Cards, and use Plot Cards to develop residential, commercial, and green areas. Resource management, objectives, and landmark construction create a balance between growth, planning efficiency, and sustainability.",
      challenge: "The project asked how abstract ideas from urban planning could become an accessible tabletop system with meaningful strategic depth.",
      approach: "City Cards express different planning patterns, while Plot Cards, Task Cards, and Landmark Tokens structure each turn. Physical playtests were used to adjust card quantity, numerical balance, board information, and rule clarity.",
      result: "The final outcome includes a playable 2–4 player prototype, rules, board, cards, and 3D-printed pieces. Face-to-face testing revealed numerical imbalance and insufficient card variety, leading to a revised and more stable version.",
      sections: [
        ["Inspiration", "The project grew from urban-planning coursework and an interest in city-building games, focusing on the relationship between housing, commerce, green space, density, and land use."],
        ["Game System", "City Cards set the planning direction, Plot Cards represent individual sites, Task Cards introduce goals, and Landmark Tokens and upgraded areas add further decisions."],
        ["Production", "Cards, boards, rule sheets, and 3D-printed tokens translate classroom knowledge into a system that can be touched, tested, and played."],
        ["Iteration", "The first version contained too few cards and several unstable values. Playtesting led to a larger card pool and revised structures and numbers, improving strategic variety and pacing."]
      ],
      gallery: [
        ["assets/images/cities/board-01.webp", "Key visual, physical components, and gameplay introduction"],
        ["assets/images/cities/board-02.webp", "Urban-planning research, inspiration, and system design"],
        ["assets/images/cities/board-03.webp", "3D printing, playtesting, interviews, and rule iteration"]
      ]
    },

    {
      id: "echoes-of-ruins",
      title: "Echoes of Ruins",
      subtitle: "A VR Escape Adventure",
      year: "2025",
      category: "VR Puzzle / Level Design",
      role: "Level / Puzzle / Blueprint / Playtesting",
      tools: ["VR", "Level Design", "Puzzle Design", "Blueprint", "Interaction", "Playtesting"],
      cover: "assets/images/echoes-of-ruins/hero.webp",
      coverWidth: 1672,
      coverHeight: 941,
      pageUrl: "projects/echoes-of-ruins.html",
      video: "https://youtu.be/PSNrgQ39Ep0",
      summary: "A VR escape experience set beneath desert ruins, combining maze exploration, clues, physical interaction, and environmental puzzles.",
      overview: "The player awakens without memory inside an underground ruin. Endless tunnels, abandoned structures, hidden mechanisms, and forgotten routes form a dangerous maze in which every corridor may lead toward freedom—or deeper into the unknown.",
      challenge: "The central challenge was to create a maze-like VR level with pressure and uncertainty without leaving players completely disoriented, while keeping puzzles, route unlocking, and spatial storytelling connected.",
      approach: "The level draws on the underground exploration and maze atmosphere of the Island Cave in Resident Evil 4. Multiple map iterations organize a lockbox, fuse, pull ring, weapon, shooting target, and barrier gate into a continuous progression.",
      result: "The project produced a VR level demo, several map iterations, a complete puzzle sequence, hand interaction, shooting logic, door animation, and documented user testing as a coherent escape prototype.",
      sections: [
        ["Concept", "Surrounded by weathered stone walls and buried structures, the player explores winding routes, uncovers hidden mechanisms, and searches for the only way out."],
        ["Level Inspiration", "Underground caves, narrow corridors, and layered paths build pressure and curiosity through lighting, materials, occlusion, and controlled sightlines."],
        ["Design Iteration", "The map began from a reference layout and evolved through multiple revisions that improved navigation, loops, route recognition, and the placement of puzzle nodes."],
        ["Gameplay & Tech", "The player places a lockbox, retrieves a fuse and pull ring, obtains a weapon, and shoots a target to lower the final barrier. The prototype implements hand interaction, projectiles, lockbox logic, and gate animation."]
      ],
      gallery: [
        ["assets/images/echoes-of-ruins/board-01.webp", "Concept, level inspiration, and map iteration"],
        ["assets/images/echoes-of-ruins/board-02.webp", "Gameplay sequence, technical development, and user testing"]
      ]
    }
  ]
};
