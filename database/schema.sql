-- ============================================================
-- Digital Discovery Platform — MySQL Schema & Seed Data
-- Run with:
--   mysql -u root -p < database/schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS curiosity_machine
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE curiosity_machine;

-- Table 1: Categories
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_type VARCHAR(50) NOT NULL,
    description TEXT
);

-- Table 2: Games
CREATE TABLE IF NOT EXISTS games (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    url VARCHAR(500) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    category_id INT,
    verified BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (category_id)
    REFERENCES categories(id)
);

-- Table 3: Topics
CREATE TABLE IF NOT EXISTS topics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (category_id)
    REFERENCES categories(id)
);

-- Table 4: Discoveries
CREATE TABLE IF NOT EXISTS discoveries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    url VARCHAR(500) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    image_url VARCHAR(500),
    verified BOOLEAN DEFAULT FALSE
);

-- ============================================================
-- Seed Categories
-- ============================================================
INSERT INTO categories (id, name, category_type, description) VALUES
(1, 'Puzzle & Logic', 'game', 'Brain teasers, number grids, word deduction, and clever mechanics.'),
(2, 'Arcade & Action', 'game', 'Fast-paced reflexes, classic arcade spins, and multiplayer arenas.'),
(3, 'Word & Trivia', 'game', 'Geography challenges, language puzzles, and rabbit-hole races.'),
(4, 'Strategy & Sandbox', 'game', 'Classic board mastery, open-ended crafting, and tactical thinking.'),
(5, 'Relaxing & Creative', 'game', 'Calm driving, sketching with friends, and playful AI experiments.'),
(6, 'Mysteries', 'learning', 'Unsolved enigmas, vanished expeditions, and baffling historical puzzles.'),
(7, 'Conspiracy Theories', 'learning', 'Internet folklore, alternative narratives, and why people believe them.'),
(8, 'Technology', 'learning', 'Breakthrough computing, quirky internet history, and future engineering.'),
(9, 'Science', 'learning', 'Mind-bending physics, biology frontiers, and weird natural phenomena.'),
(10, 'History', 'learning', 'Forgotten civilizations, bizarre turning points, and ancient ingenuity.'),
(11, 'Psychology', 'learning', 'Cognitive biases, memory quirks, and the hidden wiring of human behavior.'),
(12, 'Space & Cosmos', 'learning', 'Black holes, cosmic paradoxes, and the staggering scale of the universe.')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ============================================================
-- Seed Games
-- ============================================================
INSERT INTO games (id, name, url, description, image_url, category_id, verified) VALUES
(1, '2048', 'https://play2048.co/', 'Slide numbered tiles on a 4x4 grid to combine matching values and reach the legendary 2048 tile.', '', 1, TRUE),
(2, 'Little Alchemy 2', 'https://littlealchemy2.com/', 'Combine air, earth, fire, and water to discover hundreds of unexpected items, creatures, and concepts.', '', 1, TRUE),
(3, 'Semantle', 'https://semantle.com/', 'Guess the secret word using semantic similarity scores instead of spelling clues.', '', 1, TRUE),
(4, 'TETR.IO', 'https://tetr.io/', 'A sleek, blazingly fast modern stacker with crisp controls, solo zen modes, and competitive battles.', '', 2, TRUE),
(5, 'Slither.io', 'https://slither.io/', 'Outmaneuver glowing rivals in a giant real-time arena to grow the longest neon serpent.', '', 2, TRUE),
(6, 'Flappy Bird', 'https://flappybird.io/', 'The deceptively simple one-button reflex classic that tests timing and patience.', '', 2, TRUE),
(7, 'Wordle', 'https://www.nytimes.com/games/wordle/index.html', 'Crack a fresh five-letter word in six tries using color-coded letter feedback.', '', 3, TRUE),
(8, 'GeoGuessr', 'https://www.geoguessr.com/', 'Get dropped onto a random Street View road and deduce where on Earth you are from tiny visual clues.', '', 3, TRUE),
(9, 'The Wiki Game', 'https://www.thewikigame.com/', 'Race from one random Wikipedia article to another using only in-page hyperlinks.', '', 3, TRUE),
(10, 'Lichess', 'https://lichess.org/', 'Free, open-source chess with instant matchmaking, daily puzzles, and zero clutter.', '', 4, TRUE),
(11, 'Infinite Craft', 'https://neal.fun/infinite-craft/', 'An AI-powered crafting sandbox where combining elements lets you invent literally anything.', '', 4, TRUE),
(12, 'Chess.com', 'https://www.chess.com/play/online', 'Play quick games against bots or players worldwide with interactive lessons and analysis.', '', 4, TRUE),
(13, 'Slow Roads', 'https://slowroads.io/', 'An endless, procedurally generated scenic driving experience built purely for unwinding.', '', 5, TRUE),
(14, 'Skribbl.io', 'https://skribbl.io/', 'Jump into chaotic, hilarious multiplayer drawing-and-guessing rounds right in your browser.', '', 5, TRUE),
(15, 'Quick, Draw!', 'https://quickdraw.withgoogle.com/', 'Sketch prompts in 20 seconds while a neural network frantically tries to guess what you are drawing.', '', 5, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ============================================================
-- Seed Discoveries (Experiments & Explore Internet)
-- ============================================================
INSERT INTO discoveries (id, name, url, description, category, image_url, verified) VALUES
-- Experiments (Creative tools, simulations, unusual experiments)
(1, 'Chrome Music Lab', 'https://musiclab.chromeexperiments.com/', 'Playful hands-on experiments that turn rhythm, harmony, and sound waves into visual toys.', 'Creative Tool', '', TRUE),
(2, 'Sandspiel', 'https://sandspiel.club/', 'A mesmerizing falling-sand physics canvas where fire, water, plants, and acid react in real time.', 'Simulation', '', TRUE),
(3, 'Weave Silk', 'https://weavesilk.com/', 'Draw luminous, symmetrical generative art trails with effortless mouse sweeps.', 'Creative Tool', '', TRUE),
(4, 'Patatap', 'https://patatap.com/', 'Turn your keyboard into an instant audiovisual synthesizer packed with crisp motion graphics.', 'Creative Tool', '', TRUE),
(5, 'WebGL Fluid Simulation', 'https://paveldogreat.github.io/WebGL-Fluid-Simulation/', 'Swirl hypnotically silky, colorful fluid dynamics directly inside your browser GPU.', 'Simulation', '', TRUE),
(6, 'Teachable Machine', 'https://teachablemachine.withgoogle.com/', 'Train a real machine learning model in minutes using your webcam, mic, or images—no coding needed.', 'Interactive Experiment', '', TRUE),
(7, 'A Soft Murmur', 'https://asoftmurmur.com/', 'Blend rain, thunder, coffee shop chatter, and fireplace crackles into your ideal ambient soundscape.', 'Creative Tool', '', TRUE),
(8, 'Asteroid Launcher', 'https://neal.fun/asteroid-launcher/', 'Pick an asteroid size, angle, and target city to simulate craters, shockwaves, and energy release.', 'Simulation', '', TRUE),
(9, 'Earth Nullschool', 'https://earth.nullschool.net/', 'Watch live global wind currents, ocean streams, and atmospheric eddies flow across an interactive 3D globe.', 'Simulation', '', TRUE),
(10, 'Incredibox', 'https://www.incredibox.com/demo/', 'Drop animated beatboxers into a crew to mix surprisingly catchy vocal tracks.', 'Interactive Experiment', '', TRUE),
-- Explore Internet (Strange, beautiful, unexpected corners of the web)
(11, 'The Deep Sea', 'https://neal.fun/deep-sea/', 'Scroll thousands of meters beneath the ocean surface to meet bizarre creatures living in crushing darkness.', 'Space & Nature', '', TRUE),
(12, 'WindowSwap', 'https://www.window-swap.com/', 'Peek through real windows recorded by strangers around the world—from rainy Kyoto alleys to alpine villages.', 'Visual Art', '', TRUE),
(13, 'Radio Garden', 'https://radio.garden/', 'Spin a live 3D Earth and tune instantly into thousands of local radio stations streaming right now.', 'Weird Web', '', TRUE),
(14, 'The True Size Of', 'https://www.thetruesize.com/', 'Drag countries across the globe to see how dramatically map projections distort their real sizes.', 'Information & Maps', '', TRUE),
(15, 'Scale of the Universe', 'https://htwins.net/scale2/', 'Zoom smoothly from subatomic Planck lengths all the way out to the observable universe.', 'Space & Nature', '', TRUE),
(16, 'Pointer Pointer', 'https://pointerpointer.com/', 'Move your cursor anywhere and wait as the site finds a real photo of someone pointing straight at it.', 'Weird Web', '', TRUE),
(17, 'Zoomquilt', 'https://zoomquilt.org/', 'Fall forever into a hand-illustrated surreal world that endlessly zooms into new hidden scenes.', 'Visual Art', '', TRUE),
(18, 'Chronas', 'https://chronas.org/', 'Explore an interactive world map and timeline of empires, borders, and civilizations across millennia.', 'Information & Maps', '', TRUE),
(19, 'Paper Toilet', 'https://papertoilet.com/', 'A gloriously pointless corner of the internet where you can unroll an infinite roll of toilet paper.', 'Weird Web', '', TRUE),
(20, 'Space Elevator', 'https://neal.fun/space-elevator/', 'Scroll upward from sea level through clouds, jets, auroras, and satellites toward the edge of space.', 'Space & Nature', '', TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ============================================================
-- Seed Topics (Initial curated knowledge rabbit holes)
-- ============================================================
INSERT INTO topics (id, title, description, category_id) VALUES
(1, 'The Voynich Manuscript', 'A 15th-century illustrated codex written in an unknown script that cryptographers and linguists still cannot decode.', 6),
(2, 'The Dyatlov Pass Incident', 'Why nine experienced hikers fled their tent into subzero Ural Mountain darkness in 1959 under baffling circumstances.', 6),
(3, 'The Dead Internet Theory', 'The unsettling idea that a growing fraction of online activity is now driven by bots rather than human beings.', 7),
(4, 'The Simulation Hypothesis', 'Arguments from philosophers and physicists over whether our reality could be an extraordinarily detailed computation.', 7),
(5, 'The First Computer Bug', 'How a real moth trapped inside a Harvard Mark II relay in 1947 cemented the word "debugging" in computing history.', 8),
(6, 'Zero-Knowledge Proofs', 'How cryptography lets you prove you know a secret without ever revealing a single clue about the secret itself.', 8),
(7, 'The Immortal Jellyfish', 'Turritopsis dohrnii can revert its adult cells back to an earlier polyp stage, effectively resetting its biological clock.', 9),
(8, 'Quantum Entanglement', 'Two particles separated by vast distances can share correlated states in ways that baffled even Albert Einstein.', 9),
(9, 'The Antikythera Mechanism', 'A 2,000-year-old bronze gearwork device pulled from a shipwreck that predicted eclipses and planetary motions.', 10),
(10, 'The Great Emu War', 'In 1932, Australia deployed soldiers with machine guns to curb emu crop damage—and the emus famously came out ahead.', 10),
(11, 'The Baader-Meinhof Phenomenon', 'Why a brand-new word or car model suddenly seems to appear everywhere the moment you first notice it.', 11),
(12, 'The Mandela Effect', 'How large groups of unrelated people can vividly share identical false memories of famous events and logos.', 11),
(13, 'The Fermi Paradox', 'If the galaxy has billions of habitable planets, why have we not spotted a single unmistakable sign of alien life?', 12),
(14, 'The Great Attractor', 'A mysterious gravitational anomaly pulling the Milky Way and thousands of nearby galaxies toward an obscured patch of space.', 12)
ON DUPLICATE KEY UPDATE title = VALUES(title);

