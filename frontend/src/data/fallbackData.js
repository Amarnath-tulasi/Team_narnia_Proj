// Fallback preview dataset mirroring the existing backend's database/seed_data.py.
// Used ONLY if the Flask API (http://127.0.0.1:5000) is not running during frontend preview.
// Whenever the Flask backend is reachable via Vite proxy /api/*, live API data is always preferred.

export const GAME_CATEGORIES = [
  { id: 1, name: 'Puzzle & Logic', description: 'Brain teasers, number grids, word deduction, and clever mechanics.' },
  { id: 2, name: 'Arcade & Action', description: 'Fast-paced reflexes, classic arcade spins, and multiplayer arenas.' },
  { id: 3, name: 'Word & Trivia', description: 'Geography challenges, language puzzles, and rabbit-hole races.' },
  { id: 4, name: 'Strategy & Sandbox', description: 'Classic board mastery, open-ended crafting, and tactical thinking.' },
  { id: 5, name: 'Relaxing & Creative', description: 'Calm driving, sketching with friends, and playful AI experiments.' },
];

export const FALLBACK_GAMES = [
  { id: 1, name: '2048', url: 'https://play2048.co/', description: 'Slide numbered tiles on a 4x4 grid to combine matching values and reach the legendary 2048 tile.', category_id: 1, category_name: 'Puzzle & Logic', verified: true },
  { id: 2, name: 'Little Alchemy 2', url: 'https://littlealchemy2.com/', description: 'Combine air, earth, fire, and water to discover hundreds of unexpected items, creatures, and concepts.', category_id: 1, category_name: 'Puzzle & Logic', verified: true },
  { id: 3, name: 'Semantle', url: 'https://semantle.com/', description: 'Guess the secret word using semantic similarity scores instead of spelling clues.', category_id: 1, category_name: 'Puzzle & Logic', verified: true },
  { id: 4, name: 'TETR.IO', url: 'https://tetr.io/', description: 'A sleek, blazingly fast modern stacker with crisp controls, solo zen modes, and competitive battles.', category_id: 2, category_name: 'Arcade & Action', verified: true },
  { id: 5, name: 'Slither.io', url: 'https://slither.io/', description: 'Outmaneuver glowing rivals in a giant real-time arena to grow the longest neon serpent.', category_id: 2, category_name: 'Arcade & Action', verified: true },
  { id: 6, name: 'Flappy Bird', url: 'https://flappybird.io/', description: 'The deceptively simple one-button reflex classic that tests timing and patience.', category_id: 2, category_name: 'Arcade & Action', verified: true },
  { id: 7, name: 'Wordle', url: 'https://www.nytimes.com/games/wordle/index.html', description: 'Crack a fresh five-letter word in six tries using color-coded letter feedback.', category_id: 3, category_name: 'Word & Trivia', verified: true },
  { id: 8, name: 'GeoGuessr', url: 'https://www.geoguessr.com/', description: 'Get dropped onto a random Street View road and deduce where on Earth you are from tiny visual clues.', category_id: 3, category_name: 'Word & Trivia', verified: true },
  { id: 9, name: 'The Wiki Game', url: 'https://www.thewikigame.com/', description: 'Race from one random Wikipedia article to another using only in-page hyperlinks.', category_id: 3, category_name: 'Word & Trivia', verified: true },
  { id: 10, name: 'Lichess', url: 'https://lichess.org/', description: 'Free, open-source chess with instant matchmaking, daily puzzles, and zero clutter.', category_id: 4, category_name: 'Strategy & Sandbox', verified: true },
  { id: 11, name: 'Infinite Craft', url: 'https://neal.fun/infinite-craft/', description: 'An AI-powered crafting sandbox where combining elements lets you invent literally anything.', category_id: 4, category_name: 'Strategy & Sandbox', verified: true },
  { id: 12, name: 'Chess.com', url: 'https://www.chess.com/play/online', description: 'Play quick games against bots or players worldwide with interactive lessons and analysis.', category_id: 4, category_name: 'Strategy & Sandbox', verified: true },
  { id: 13, name: 'Slow Roads', url: 'https://slowroads.io/', description: 'An endless, procedurally generated scenic driving experience built purely for unwinding.', category_id: 5, category_name: 'Relaxing & Creative', verified: true },
  { id: 14, name: 'Skribbl.io', url: 'https://skribbl.io/', description: 'Jump into chaotic, hilarious multiplayer drawing-and-guessing rounds right in your browser.', category_id: 5, category_name: 'Relaxing & Creative', verified: true },
  { id: 15, name: 'Quick, Draw!', url: 'https://quickdraw.withgoogle.com/', description: 'Sketch prompts in 20 seconds while a neural network frantically tries to guess what you are drawing.', category_id: 5, category_name: 'Relaxing & Creative', verified: true },
];

export const FALLBACK_EXPERIMENTS = [
  { id: 1, name: 'Chrome Music Lab', url: 'https://musiclab.chromeexperiments.com/', description: 'Playful hands-on experiments that turn rhythm, harmony, and sound waves into visual toys.', category: 'Creative Tool', verified: true },
  { id: 2, name: 'Sandspiel', url: 'https://sandspiel.club/', description: 'A mesmerizing falling-sand physics canvas where fire, water, plants, and acid react in real time.', category: 'Simulation', verified: true },
  { id: 3, name: 'Weave Silk', url: 'https://weavesilk.com/', description: 'Draw luminous, symmetrical generative art trails with effortless mouse sweeps.', category: 'Creative Tool', verified: true },
  { id: 4, name: 'Patatap', url: 'https://patatap.com/', description: 'Turn your keyboard into an instant audiovisual synthesizer packed with crisp motion graphics.', category: 'Creative Tool', verified: true },
  { id: 5, name: 'WebGL Fluid Simulation', url: 'https://paveldogreat.github.io/WebGL-Fluid-Simulation/', description: 'Swirl hypnotically silky, colorful fluid dynamics directly inside your browser GPU.', category: 'Simulation', verified: true },
  { id: 6, name: 'Teachable Machine', url: 'https://teachablemachine.withgoogle.com/', description: 'Train a real machine learning model in minutes using your webcam, mic, or images—no coding needed.', category: 'Interactive Experiment', verified: true },
  { id: 7, name: 'A Soft Murmur', url: 'https://asoftmurmur.com/', description: 'Blend rain, thunder, coffee shop chatter, and fireplace crackles into your ideal ambient soundscape.', category: 'Creative Tool', verified: true },
  { id: 8, name: 'Asteroid Launcher', url: 'https://neal.fun/asteroid-launcher/', description: 'Pick an asteroid size, angle, and target city to simulate craters, shockwaves, and energy release.', category: 'Simulation', verified: true },
  { id: 9, name: 'Earth Nullschool', url: 'https://earth.nullschool.net/', description: 'Watch live global wind currents, ocean streams, and atmospheric eddies flow across an interactive 3D globe.', category: 'Simulation', verified: true },
  { id: 10, name: 'Incredibox', url: 'https://www.incredibox.com/demo/', description: 'Drop animated beatboxers into a crew to mix surprisingly catchy vocal tracks.', category: 'Interactive Experiment', verified: true },
];

export const FALLBACK_EXPLORE = [
  { id: 11, name: 'The Deep Sea', url: 'https://neal.fun/deep-sea/', description: 'Scroll thousands of meters beneath the ocean surface to meet bizarre creatures living in crushing darkness.', category: 'Space & Nature', verified: true },
  { id: 12, name: 'WindowSwap', url: 'https://www.window-swap.com/', description: 'Peek through real windows recorded by strangers around the world—from rainy Kyoto alleys to alpine villages.', category: 'Visual Art', verified: true },
  { id: 13, name: 'Radio Garden', url: 'https://radio.garden/', description: 'Spin a live 3D Earth and tune instantly into thousands of local radio stations streaming right now.', category: 'Weird Web', verified: true },
  { id: 14, name: 'The True Size Of', url: 'https://www.thetruesize.com/', description: 'Drag countries across the globe to see how dramatically map projections distort their real sizes.', category: 'Information & Maps', verified: true },
  { id: 15, name: 'Scale of the Universe', url: 'https://htwins.net/scale2/', description: 'Zoom smoothly from subatomic Planck lengths all the way out to the observable universe.', category: 'Space & Nature', verified: true },
  { id: 16, name: 'Pointer Pointer', url: 'https://pointerpointer.com/', description: 'Move your cursor anywhere and wait as the site finds a real photo of someone pointing straight at it.', category: 'Weird Web', verified: true },
  { id: 17, name: 'Zoomquilt', url: 'https://zoomquilt.org/', description: 'Fall forever into a hand-illustrated surreal world that endlessly zooms into new hidden scenes.', category: 'Visual Art', verified: true },
  { id: 18, name: 'Chronas', url: 'https://chronas.org/', description: 'Explore an interactive world map and timeline of empires, borders, and civilizations across millennia.', category: 'Information & Maps', verified: true },
  { id: 19, name: 'Paper Toilet', url: 'https://papertoilet.com/', description: 'A gloriously pointless corner of the internet where you can unroll an infinite roll of toilet paper.', category: 'Weird Web', verified: true },
  { id: 20, name: 'Space Elevator', url: 'https://neal.fun/space-elevator/', description: 'Scroll upward from sea level through clouds, jets, auroras, and satellites toward the edge of space.', category: 'Space & Nature', verified: true },
];

export const LEARNING_CATEGORIES = [
  { id: 6, name: 'Mysteries', sigil: '🕯', description: 'Unsolved enigmas, vanished expeditions, and baffling historical puzzles.' },
  { id: 7, name: 'Conspiracy Theories', sigil: '◈', description: 'Internet folklore, alternative narratives, and why people believe them.' },
  { id: 8, name: 'Technology', sigil: '⟁', description: 'Breakthrough computing, quirky internet history, and future engineering.' },
  { id: 9, name: 'Science', sigil: '⚛', description: 'Mind-bending physics, biology frontiers, and weird natural phenomena.' },
  { id: 10, name: 'History', sigil: '♛', description: 'Forgotten civilizations, bizarre turning points, and ancient ingenuity.' },
  { id: 11, name: 'Psychology', sigil: '◎', description: 'Cognitive biases, memory quirks, and the hidden wiring of human behavior.' },
  { id: 12, name: 'Space & Cosmos', sigil: '✦', description: 'Black holes, cosmic paradoxes, and the staggering scale of the universe.' },
];

export const FALLBACK_TOPICS = [
  { id: 1, title: 'The Voynich Manuscript', description: 'A 15th-century illustrated codex written in an unknown script that cryptographers and linguists still cannot decode.', category_id: 6, category_name: 'Mysteries' },
  { id: 2, title: 'The Dyatlov Pass Incident', description: 'Why nine experienced hikers fled their tent into subzero Ural Mountain darkness in 1959 under baffling circumstances.', category_id: 6, category_name: 'Mysteries' },
  { id: 3, title: 'The Dead Internet Theory', description: 'The unsettling idea that a growing fraction of online activity is now driven by bots rather than human beings.', category_id: 7, category_name: 'Conspiracy Theories' },
  { id: 4, title: 'The Simulation Hypothesis', description: 'Arguments from philosophers and physicists over whether our reality could be an extraordinarily detailed computation.', category_id: 7, category_name: 'Conspiracy Theories' },
  { id: 5, title: 'The First Computer Bug', description: "How a real moth trapped inside a Harvard Mark II relay in 1947 cemented the word 'debugging' in computing history.", category_id: 8, category_name: 'Technology' },
  { id: 6, title: 'Zero-Knowledge Proofs', description: 'How cryptography lets you prove you know a secret without ever revealing a single clue about the secret itself.', category_id: 8, category_name: 'Technology' },
  { id: 7, title: 'The Immortal Jellyfish', description: 'Turritopsis dohrnii can revert its adult cells back to an earlier polyp stage, effectively resetting its biological clock.', category_id: 9, category_name: 'Science' },
  { id: 8, title: 'Quantum Entanglement', description: 'Two particles separated by vast distances can share correlated states in ways that baffled even Albert Einstein.', category_id: 9, category_name: 'Science' },
  { id: 9, title: 'The Antikythera Mechanism', description: 'A 2,000-year-old bronze gearwork device pulled from a shipwreck that predicted eclipses and planetary motions.', category_id: 10, category_name: 'History' },
  { id: 10, title: 'The Great Emu War', description: 'In 1932, Australia deployed soldiers with machine guns to curb emu crop damage—and the emus famously came out ahead.', category_id: 10, category_name: 'History' },
  { id: 11, title: 'The Baader-Meinhof Phenomenon', description: 'Why a brand-new word or car model suddenly seems to appear everywhere the moment you first notice it.', category_id: 11, category_name: 'Psychology' },
  { id: 12, title: 'The Mandela Effect', description: 'How large groups of unrelated people can vividly share identical false memories of famous events and logos.', category_id: 11, category_name: 'Psychology' },
  { id: 13, title: 'The Fermi Paradox', description: 'If the galaxy has billions of habitable planets, why have we not spotted a single unmistakable sign of alien life?', category_id: 12, category_name: 'Space & Cosmos' },
  { id: 14, title: 'The Great Attractor', description: 'A mysterious gravitational anomaly pulling the Milky Way and thousands of nearby galaxies toward an obscured patch of space.', category_id: 12, category_name: 'Space & Cosmos' },
];
