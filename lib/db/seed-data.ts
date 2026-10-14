import { Course, Module, Lesson, Quiz, MiniProject, UserProfile } from './types';

export const INITIAL_ADMIN: UserProfile = {
  id: 'admin-001',
  email: 'admin@codegame.dev',
  password: 'AdminPassword123!',
  name: 'Archmage Admin',
  role: 'admin',
  avatar: 'crown',
  bio: 'Lead Instructor and Academy Dean of DevQuest.',
  status: 'approved',
  must_change_password: true, // User requested: prompt admin to change password after first login!
  xp: 9999,
  level: 50,
  streak_days: 120,
  created_at: new Date('2026-01-01').toISOString(),
};

export const INITIAL_STUDENTS: UserProfile[] = [
  {
    id: 'student-001',
    email: 'student@codegame.dev',
    password: 'StudentPassword123!',
    name: 'Kai Swiftcode',
    role: 'student',
    avatar: 'wizard',
    bio: 'Leveling up my frontend magic from zero to fullstack!',
    github: 'kaiswiftcode',
    status: 'approved',
    must_change_password: false,
    xp: 650,
    level: 3,
    streak_days: 5,
    last_active: new Date().toISOString(),
    created_at: new Date('2026-03-01').toISOString(),
  },
  {
    id: 'student-002',
    email: 'alex.dev@codegame.dev',
    password: 'AlexPassword123!',
    name: 'Alex Rivera',
    role: 'student',
    avatar: 'ninja',
    bio: 'Excited to join the WebDev Academy! Eager to learn React and AI tools.',
    github: 'alexrivera',
    status: 'pending', // Waiting for admin invitation approval!
    must_change_password: false,
    xp: 0,
    level: 1,
    streak_days: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: 'student-003',
    email: 'sara.byte@codegame.dev',
    password: 'SaraPassword123!',
    name: 'Sara Chen',
    role: 'student',
    avatar: 'cyber',
    bio: 'Computer science freshman eager to master interactive web logic.',
    github: 'sarachen',
    status: 'pending', // Another pending invitation
    must_change_password: false,
    xp: 0,
    level: 1,
    streak_days: 0,
    created_at: new Date().toISOString(),
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-fullstack',
    title: 'The Fullstack Web Adventurer: Zero to Hero',
    slug: 'web-development-zero-to-hero',
    description: 'An epic quest covering HTML5, CSS3, JavaScript logic building, React, and AI-accelerated modern development.',
    icon: 'compass',
    order_index: 1,
  }
];

export const INITIAL_MODULES: Module[] = [
  {
    id: 'mod-html',
    course_id: 'course-fullstack',
    title: 'Module 1: HTML5 Foundations & Semantic Web',
    slug: 'html5-foundations',
    description: 'Forge the skeleton of the web: semantic tags, accessible forms, audio-visual media, and modern web structures.',
    category: 'html',
    order_index: 1,
    xp_reward: 350,
    badge_name: 'HTML Architect',
    badge_icon: 'shield',
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'mod-css',
    course_id: 'course-fullstack',
    title: 'Module 2: Modern CSS3, Flexbox & Responsive Styling',
    slug: 'modern-css3-styling',
    description: 'Master the visual arts: box model, fluid flexbox, grid matrices, responsive breakpoints, and sleek animations.',
    category: 'css',
    order_index: 2,
    xp_reward: 450,
    badge_name: 'Style Enchanter',
    badge_icon: 'palette',
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'mod-js',
    course_id: 'course-fullstack',
    title: 'Module 3: JavaScript Core & Logic Building',
    slug: 'javascript-logic-building',
    description: 'Awaken interactive logic: variables, data structures, conditional branches, loops, and algorithmic problem solving.',
    category: 'js',
    order_index: 3,
    xp_reward: 550,
    badge_name: 'Logic Sorcerer',
    badge_icon: 'cpu',
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'mod-dom-async',
    course_id: 'course-fullstack',
    title: 'Module 4: Advanced DOM & Asynchronous APIs',
    slug: 'advanced-dom-async-apis',
    description: 'Harness the Document Object Model, event listeners, Promises, async/await, and fetching live public APIs.',
    category: 'js',
    order_index: 4,
    xp_reward: 600,
    badge_name: 'API Spellcaster',
    badge_icon: 'zap',
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'mod-react',
    course_id: 'course-fullstack',
    title: 'Module 5: React.js & Component Architecture',
    slug: 'react-component-architecture',
    description: 'Construct modern user interfaces with JSX, component hierarchies, state hooks, props flow, and reactive lifecycles.',
    category: 'react',
    order_index: 5,
    xp_reward: 750,
    badge_name: 'React Artisan',
    badge_icon: 'atom',
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'mod-ai',
    course_id: 'course-fullstack',
    title: 'Module 6: AI-Accelerated Engineering & Tools',
    slug: 'ai-accelerated-engineering',
    description: 'Supercharge your craft: prompt engineering for code, agentic debugging, architectural refactoring, and AI copilot workflows.',
    category: 'ai',
    order_index: 6,
    xp_reward: 900,
    badge_name: 'AI Cyber-Mage',
    badge_icon: 'sparkles',
    created_at: '2026-01-01T00:00:00.000Z',
  }
];

const LESSON_SEEDS: Lesson[] = [
  // Module 1 Lessons
  {
    id: 'lesson-html-1',
    module_id: 'mod-html',
    title: 'Lesson 1: Anatomy of an HTML Document & Core Elements',
    slug: 'anatomy-of-html',
    order_index: 1,
    xp_reward: 50,
    duration_mins: 15,
    summary: 'Understand the skeleton of every website: tags, attributes, headings, and paragraphs.',
    theory_content: `### Welcome to the Realm of HTML!

Every epic web journey begins with **HTML (HyperText Markup Language)**. Think of HTML as the skull and ribcage of a digital construct—it defines what exists on the page before you dress it in CSS armor or imbue it with JavaScript spells.

#### The Fundamental Structure
Every HTML5 document starts with a doctype and wraps everything inside \`<html>\`, \`<head>\`, and \`<body>\`:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My First Quest</title>
  </head>
  <body>
    <h1>Greetings Adventurer!</h1>
    <p>Welcome to the training grounds.</p>
  </body>
</html>
\`\`\`

#### Essential Tags to Master:
- **Headings (\`<h1>\` through \`<h6>\`)**: Hierarchy matters for screen readers and search engines. Only use one \`<h1>\` per primary page topic!
- **Paragraphs (\`<p>\`)**: Used for blocks of text and narrative descriptions.
- **Emphasis (\`<strong>\`, \`<em>\`)**: Marks text as important or stressed.
- **Links (\`<a href="...">\`)**: The portals bridging across the World Wide Web.
`,
    starter_code: {
      html: `<!-- Task: Build your Adventurer Profile Card! -->
<div class="card">
  <h1>Knight of Code</h1>
  <p>Status: Level 1 Novice</p>
  <p>Equipped with: <strong>HTML5 Spellbook</strong></p>
  <a href="#inventory" class="btn">Inspect Inventory</a>
</div>`,
      css: `body {
  font-family: sans-serif;
  background: #0f172a;
  color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.card {
  background: #1e293b;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 10px 25px -5px rgba(56, 189, 248, 0.3);
}
h1 { color: #38bdf8; margin-top: 0; }
.btn {
  display: inline-block;
  margin-top: 12px;
  padding: 8px 16px;
  background: #38bdf8;
  color: #0f172a;
  text-decoration: none;
  font-weight: bold;
  border-radius: 6px;
}`,
      js: `console.log("Adventurer Profile Ready!");`
    },
    instructions: [
      'Modify the heading to showcase your chosen Adventurer Name.',
      'Add a new paragraph <p> describing your current quest.',
      'Wrap your favorite keyword in <strong> tag to make it bold.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-html-2',
    module_id: 'mod-html',
    title: 'Lesson 2: Interactive Forms & Input Validation',
    slug: 'interactive-forms',
    order_index: 2,
    xp_reward: 60,
    duration_mins: 20,
    summary: 'Gather user input safely with text fields, dropdowns, checkboxes, and native validation.',
    theory_content: `### Gathering Intelligence with HTML Forms

Forms are how your web applications receive commands, user registrations, and game choices.

\`\`\`html
<form action="/submit" method="POST">
  <label for="hero-name">Hero Name:</label>
  <input type="text" id="hero-name" name="heroName" required minlength="3" />
  
  <label for="class-select">Class:</label>
  <select id="class-select" name="heroClass">
    <option value="mage">Mage</option>
    <option value="warrior">Warrior</option>
    <option value="rogue">Rogue</option>
  </select>

  <button type="submit">Enroll in Guild</button>
</form>
\`\`\`

#### Key Validation Attributes:
- \`required\`: Prevents empty form submission.
- \`type="email"\`: Validates email patterns automatically.
- \`min\` and \`max\`: Limits numeric bounds.
- \`pattern\`: Allows custom regular expressions.
`,
    starter_code: {
      html: `<form id="guild-form" class="form-box">
  <h2>Guild Registration Scroll</h2>
  <div class="field">
    <label for="name">Code Name:</label>
    <input type="text" id="name" required placeholder="e.g. CyberNinja" />
  </div>
  <div class="field">
    <label for="rank">Specialty:</label>
    <select id="rank">
      <option value="frontend">Frontend Knight</option>
      <option value="backend">Backend Guardian</option>
      <option value="ai">AI Architect</option>
    </select>
  </div>
  <button type="submit">Pledge Allegiance</button>
  <p id="msg" class="success-msg"></p>
</form>`,
      css: `body {
  font-family: sans-serif;
  background: #111827;
  color: #e5e7eb;
  padding: 40px;
  display: flex;
  justify-content: center;
}
.form-box {
  background: #1f2937;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #4b5563;
  width: 320px;
}
.field { margin-bottom: 16px; }
label { display: block; margin-bottom: 4px; font-size: 14px; }
input, select {
  width: 100%;
  padding: 8px;
  background: #374151;
  border: 1px solid #6b7280;
  border-radius: 6px;
  color: white;
  box-sizing: border-box;
}
button {
  width: 100%;
  padding: 10px;
  background: #10b981;
  border: none;
  border-radius: 6px;
  color: #064e3b;
  font-weight: bold;
  cursor: pointer;
}
.success-msg { color: #34d399; font-weight: bold; text-align: center; margin-top: 12px; }`,
      js: `document.getElementById('guild-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const rank = document.getElementById('rank').value;
  document.getElementById('msg').innerText = 'Welcome ' + name + '! You are now a ' + rank + '.';
});`
    },
    instructions: [
      'Add a new input field with type="number" to specify starting HP (min="10", max="100").',
      'Test submitting the form to see the validation feedback in action!'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },

  // Module 2 Lessons
  {
    id: 'lesson-css-1',
    module_id: 'mod-css',
    title: 'Lesson 1: The CSS Box Model & Specificity',
    slug: 'box-model-and-specificity',
    order_index: 1,
    xp_reward: 50,
    duration_mins: 15,
    summary: 'Master content, padding, border, and margin, plus how CSS determines which styles win.',
    theory_content: `### The Sacred Geometry of the CSS Box Model

In CSS, every visible node on the screen is rendered as a rectangular container comprising four concentric layers:

1. **Content**: Where text, images, or child elements reside.
2. **Padding**: Transparent inner cushioning insulating content from the border.
3. **Border**: The frame encircling the padding.
4. **Margin**: Transparent outer perimeter repelling sibling elements.

\`\`\`css
.artifact-shield {
  box-sizing: border-box; /* ALWAYS USE THIS! */
  width: 250px;
  padding: 20px;
  border: 4px solid #6366f1;
  margin: 16px auto;
}
\`\`\`

> **Golden Rule**: Always set \`box-sizing: border-box\` so padding and borders are counted *inside* your defined width, not expanding it unpredictably!
`,
    starter_code: {
      html: `<div class="box-container">
  <div class="box outer">
    Outer Margin Area
    <div class="box inner">
      Inner Content Core
    </div>
  </div>
</div>`,
      css: `body {
  background: #0f172a;
  color: white;
  font-family: system-ui;
  padding: 30px;
  text-align: center;
}
.box-container {
  max-width: 400px;
  margin: 0 auto;
}
.outer {
  background: #1e1b4b;
  border: 3px dashed #818cf8;
  padding: 24px;
  border-radius: 12px;
}
.inner {
  background: #4338ca;
  border: 2px solid #c7d2fe;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
}`,
      js: `console.log("Box Model loaded.");`
    },
    instructions: [
      'Increase the padding of the inner box to 24px.',
      'Add a glowing border-radius and transition effect.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-css-2',
    module_id: 'mod-css',
    title: 'Lesson 2: Flexbox Layout Magic',
    slug: 'flexbox-layout-magic',
    order_index: 2,
    xp_reward: 70,
    duration_mins: 20,
    summary: 'Harness justify-content, align-items, flex-direction, and flex-wrap to build fluid layouts.',
    theory_content: `### Mastering the 1D Flexbox Dimension

Flexbox allows elements to dynamically adjust size and spacing across a single axis (either row or column).

#### Essential Properties:
- \`display: flex;\` (activates flex context)
- \`justify-content\`: controls alignment along the main axis (\`center\`, \`space-between\`, \`space-around\`)
- \`align-items\`: controls cross-axis alignment (\`center\`, \`stretch\`, \`flex-start\`)
- \`gap\`: clean spacing between flex children without margin hacks!
`,
    starter_code: {
      html: `<div class="inventory-bar">
  <div class="slot potion">🧪 Potion</div>
  <div class="slot sword">⚔️ Blade</div>
  <div class="slot shield">🛡️ Shield</div>
  <div class="slot gem">💎 Gem</div>
</div>`,
      css: `body {
  background: #18181b;
  color: white;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.inventory-bar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 16px;
  background: #27272a;
  padding: 16px 24px;
  border-radius: 16px;
  border: 1px solid #3f3f46;
  width: 90%;
  max-width: 500px;
}
.slot {
  background: #3f3f46;
  padding: 12px 18px;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}
.slot:hover {
  transform: translateY(-4px) scale(1.05);
  background: #6366f1;
}`,
      js: `document.querySelectorAll('.slot').forEach(item => {
  item.addEventListener('click', () => {
    alert('Equipped: ' + item.innerText);
  });
});`
    },
    instructions: [
      'Change justify-content to center and increase the gap to 20px.',
      'Add a new inventory slot for a magical ring 💍.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },

  // Module 3 Lessons (JS & Logic Building)
  {
    id: 'lesson-js-1',
    module_id: 'mod-js',
    title: 'Lesson 1: Variables, Memory & Data Types',
    slug: 'variables-and-data-types',
    order_index: 1,
    xp_reward: 60,
    duration_mins: 15,
    summary: 'Explore let, const, primitive types, and how JavaScript stores state in memory.',
    theory_content: `### The Essence of JavaScript

JavaScript brings dynamic consciousness to the static DOM.

\`\`\`javascript
const heroName = "Aria"; // Immutable reference
let heroHealth = 100;     // Mutable value
const inventory = ["Potion", "Spellbook"]; // Array reference
const stats = { str: 14, dex: 18, int: 22 }; // Object dictionary
\`\`\`

#### Truthy vs Falsy:
In JavaScript, conditions evaluate truthiness. The falsy values are:
\`false\`, \`0\`, \`""\` (empty string), \`null\`, \`undefined\`, and \`NaN\`. Everything else is truthy!
`,
    starter_code: {
      html: `<div class="stats-panel">
  <h2>Character Stats Sheet</h2>
  <div id="stats-output"></div>
  <button id="level-btn">Train & Level Up</button>
</div>`,
      css: `body {
  background: #09090b;
  color: #fafafa;
  font-family: monospace;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.stats-panel {
  background: #18181b;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #a855f7;
  width: 300px;
}
h2 { color: #c084fc; font-size: 18px; }
#stats-output { margin: 16px 0; line-height: 1.8; }
button {
  background: #a855f7;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
}`,
      js: `let charName = "Zephyr";
let level = 1;
let mana = 50;

function renderStats() {
  document.getElementById('stats-output').innerHTML = \`
    <strong>Hero:</strong> \${charName}<br>
    <strong>Level:</strong> \${level}<br>
    <strong>Mana:</strong> \${mana} MP
  \`;
}

document.getElementById('level-btn').addEventListener('click', () => {
  level += 1;
  mana += 25;
  renderStats();
});

renderStats();`
    },
    instructions: [
      'Add a new variable called "gold" initialized to 100.',
      'Award +50 gold on every level up click and render it on the sheet.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-js-2',
    module_id: 'mod-js',
    title: 'Lesson 2: Logic Building & Algorithmic Loops',
    slug: 'logic-building-and-algorithms',
    order_index: 2,
    xp_reward: 80,
    duration_mins: 25,
    summary: 'Tackle algorithmic problem solving, pattern matching, array transforms, and conditional puzzles.',
    theory_content: `### Logic Building: From Code to Reasoning

Writing code is easy; structuring logic is the true craft.

#### The 3 Pillars of Problem Solving:
1. **Decomposition**: Break complex challenges into atomic steps.
2. **State Tracking**: Knowing what data changes and when.
3. **Edge Case Handling**: What happens when an array is empty or input is negative?

#### Powerful Array Spells:
\`\`\`javascript
const scores = [45, 88, 92, 60, 99];
// Filter warriors with scores >= 80
const topTier = scores.filter(s => s >= 80);
// Multiply all by 2
const boosted = topTier.map(s => s * 2);
// Sum up total power
const totalPower = boosted.reduce((acc, curr) => acc + curr, 0);
\`\`\`
`,
    starter_code: {
      html: `<div class="puzzle-box">
  <h3>Algorithmic Spell: Number Guess Challenge</h3>
  <p>Guess the secret cipher between 1 and 20!</p>
  <input type="number" id="guess-input" min="1" max="20" placeholder="?" />
  <button id="check-btn">Cast Guess</button>
  <div id="feedback" class="feedback"></div>
  <p>Tries left: <span id="tries">5</span></p>
</div>`,
      css: `body {
  background: #022c22;
  color: #ecfdf5;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.puzzle-box {
  background: #064e3b;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #10b981;
  text-align: center;
  max-width: 320px;
}
input {
  width: 80px;
  padding: 8px;
  font-size: 20px;
  text-align: center;
  border-radius: 6px;
  border: none;
  margin-bottom: 12px;
}
button {
  display: block;
  width: 100%;
  padding: 10px;
  background: #10b981;
  color: #064e3b;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.feedback { margin-top: 16px; font-weight: bold; min-height: 24px; }`,
      js: `let secret = Math.floor(Math.random() * 20) + 1;
let tries = 5;

document.getElementById('check-btn').addEventListener('click', () => {
  const val = parseInt(document.getElementById('guess-input').value);
  const fb = document.getElementById('feedback');
  
  if (isNaN(val)) {
    fb.innerText = "Enter a valid number!";
    return;
  }
  
  if (val === secret) {
    fb.innerHTML = "🎉 VICTORY! Cipher unlocked!";
    fb.style.color = "#34d399";
  } else {
    tries--;
    document.getElementById('tries').innerText = tries;
    if (tries <= 0) {
      fb.innerHTML = "💀 Game Over! The secret was " + secret;
      fb.style.color = "#f87171";
    } else if (val < secret) {
      fb.innerText = "Too Low! Aim higher.";
    } else {
      fb.innerText = "Too High! Aim lower.";
    }
  }
});`
    },
    instructions: [
      'Play the cipher guessing game to see how conditionals evaluate.',
      'Add a "Reset Game" button that generates a new secret number and resets tries to 5.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },

  // Module 4 Lessons (Advanced DOM & Async APIs)
  {
    id: 'lesson-dom-1',
    module_id: 'mod-dom-async',
    title: 'Lesson 1: Fetch API & Asynchronous Data',
    slug: 'fetch-api-async-await',
    order_index: 1,
    xp_reward: 70,
    duration_mins: 20,
    summary: 'Communicate with external servers using async/await, handle JSON responses, and manage network errors.',
    theory_content: `### Telecommunicating Across the Web with Fetch

Modern web apps don't reload pages to show new data; they communicate via asynchronous HTTP queries!

\`\`\`javascript
async function summonData() {
  try {
    const response = await fetch('https://api.example.com/items');
    if (!response.ok) {
      throw new Error('HTTP Status: ' + response.status);
    }
    const data = await response.json();
    console.log("Acquired:", data);
  } catch (error) {
    console.error("Transmission failed:", error);
  }
}
\`\`\`
`,
    starter_code: {
      html: `<div class="oracle-box">
  <h2>The Dev Oracle</h2>
  <p id="quote">Click summon to seek wisdom from the developer spirits...</p>
  <button id="summon-btn">⚡ Summon Advice</button>
</div>`,
      css: `body {
  background: #1e1b4b;
  color: white;
  font-family: system-ui;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.oracle-box {
  background: #312e81;
  border: 1px solid #6366f1;
  padding: 30px;
  border-radius: 16px;
  max-width: 420px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.4);
}
#quote { font-style: italic; color: #e0e7ff; min-height: 50px; }
button {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 16px;
}`,
      js: `const localWisdom = [
  "Simplicity is the soul of efficiency.",
  "First make it work, then make it right, then make it fast.",
  "Code never lies, comments sometimes do.",
  "Clean code reads like well-written prose."
];

document.getElementById('summon-btn').addEventListener('click', async () => {
  const quoteEl = document.getElementById('quote');
  quoteEl.innerText = "Tuning into the ether...";
  
  // Simulate network request
  setTimeout(() => {
    const random = localWisdom[Math.floor(Math.random() * localWisdom.length)];
    quoteEl.innerText = '"' + random + '"';
  }, 400);
});`
    },
    instructions: [
      'Examine the async timeout simulation.',
      'Add three more proverbs or wisdom quotes to the array.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },

  // Module 5 Lessons (React.js)
  {
    id: 'lesson-react-1',
    module_id: 'mod-react',
    title: 'Lesson 1: React Mental Model, Components & JSX',
    slug: 'react-mental-model-components',
    order_index: 1,
    xp_reward: 80,
    duration_mins: 25,
    summary: 'Understand unidirectional data flow, component trees, and how React reconciles changes.',
    theory_content: `### Welcome to React: The Declarative Paradigm

In traditional vanilla JS, you manually manipulate every DOM element (\`document.querySelector\`, \`classList.add\`). 

In **React**, you describe **what the UI should look like for a given state**, and React efficiently handles all DOM updates for you!

\`\`\`jsx
function QuestBadge({ title, xp }) {
  return (
    <div className="badge">
      <h4>{title}</h4>
      <span>+{xp} XP</span>
    </div>
  );
}
\`\`\`

#### Key Concepts:
- **Components**: Reusable, self-contained bricks of UI logic.
- **Props**: Immutable inputs passed from parent components to child components.
- **State**: The component's living memory that triggers re-renders when updated.
`,
    starter_code: {
      html: `<div id="root"></div>
<!-- React & ReactDOM loaded via CDN for immediate sandbox execution -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>`,
      css: `body {
  background: #0f172a;
  color: white;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.counter-card {
  background: #1e293b;
  border: 1px solid #38bdf8;
  padding: 30px;
  border-radius: 16px;
  text-align: center;
  min-width: 250px;
}
.xp-display { font-size: 36px; color: #38bdf8; font-weight: bold; margin: 16px 0; }
.btn-group { display: flex; gap: 10px; justify-content: center; }
button {
  background: #38bdf8;
  color: #0f172a;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}`,
      js: `// React Component code
const { useState } = React;

function CounterQuest() {
  const [points, setPoints] = useState(0);

  return (
    <div className="counter-card">
      <h3>Quest Energy Crystal</h3>
      <div className="xp-display">{points} ⚡</div>
      <div className="btn-group">
        <button onClick={() => setPoints(points + 10)}>Charge +10</button>
        <button onClick={() => setPoints(0)}>Discharge</button>
      </div>
    </div>
  );
}

ReactDOM.render(<CounterQuest />, document.getElementById('root'));`
    },
    instructions: [
      'Observe how useState manages reactive counter state.',
      'Add a new button that doubles the current energy points!'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },

  // Module 6 Lessons (AI-Assisted Development)
  {
    id: 'lesson-ai-1',
    module_id: 'mod-ai',
    title: 'Lesson 1: The AI-Assisted Developer Mindset & Prompt Engineering',
    slug: 'ai-assisted-developer-mindset',
    order_index: 1,
    xp_reward: 90,
    duration_mins: 25,
    summary: 'Turn Large Language Models and AI Coding Agents into your 10x pair programming apprentice.',
    theory_content: `### Ascending to the Next Dimension: AI-Accelerated Engineering

AI is not replacing software engineers; it empowers developers who know how to direct it with surgical precision!

#### The Framework for Superior AI Code Generation:
1. **Context First**: Describe the existing tech stack, conventions, and input/output schema.
2. **Atomic Constraints**: Define what the code *must NOT* do (e.g. "Do not use external libraries, use native ES6 fetch").
3. **Verification Mindset**: Never accept generated code blindly. Read the diff, run the tests, verify edge cases!

\`\`\`markdown
Prompt Template:
"Act as a Principal Frontend Architect. 
Write a React TypeScript hook for handling infinite scroll.
Requirements:
- Uses IntersectionObserver
- Debounces trigger by 200ms
- Returns hasMore, isLoading, and ref"
\`\`\`
`,
    starter_code: {
      html: `<div class="ai-studio">
  <h2>🤖 Prompt Crafting Lab</h2>
  <label for="task">Describe coding objective:</label>
  <textarea id="task" rows="3">Build a responsive navigation bar with a mobile hamburger toggle in pure CSS</textarea>
  <button id="optimize-btn">✨ Generate AI Prompt Specs</button>
  <div id="result" class="prompt-output"></div>
</div>`,
      css: `body {
  background: #18181b;
  color: #fafafa;
  font-family: system-ui;
  padding: 30px;
  display: flex;
  justify-content: center;
}
.ai-studio {
  background: #27272a;
  border: 1px solid #a855f7;
  padding: 24px;
  border-radius: 12px;
  width: 440px;
}
textarea {
  width: 100%;
  padding: 10px;
  background: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  color: white;
  box-sizing: border-box;
  margin: 8px 0 16px;
}
button {
  width: 100%;
  background: linear-gradient(135deg, #a855f7, #6366f1);
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}
.prompt-output {
  margin-top: 16px;
  background: #09090b;
  padding: 12px;
  border-radius: 8px;
  font-family: monospace;
  font-size: 13px;
  white-space: pre-wrap;
  display: none;
  border: 1px solid #38bdf8;
}`,
      js: `document.getElementById('optimize-btn').addEventListener('click', () => {
  const objective = document.getElementById('task').value;
  const result = document.getElementById('result');
  result.style.display = 'block';
  result.innerText = 
\`[Engineered AI Developer Prompt]
You are a Staff Frontend Engineer.
Task: \${objective}

Strict Constraints:
1. Provide clean, accessible semantic HTML5.
2. Adhere to mobile-first responsive breakpoints.
3. Include inline comments explaining CSS stacking & layout choices.
4. Output ready-to-test code with zero placeholders.\`;
});`
    },
    instructions: [
      'Enter custom coding tasks and inspect the engineered prompt structure.',
      'Practice asking AI for both architecture and edge cases.'
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-html-3',
    module_id: 'mod-html',
    title: 'Lesson 3: Semantic Layout & Accessible Content',
    slug: 'semantic-layout-accessibility',
    order_index: 3,
    xp_reward: 65,
    duration_mins: 20,
    summary: 'Structure pages with meaningful landmarks, lists, images, and accessible names.',
    theory_content: `### Give Every Element a Meaning

Semantic HTML describes the purpose of content, not just its appearance. Use \`header\`, \`nav\`, \`main\`, \`section\`, and \`footer\` to expose clear page landmarks. Choose headings in a logical order, label controls, and provide useful alternative text for informative images. Native elements also include keyboard behavior that generic containers do not.

\`\`\`html
<header><h1>Field Guide</h1></header>
<main>
  <article aria-labelledby="entry-title">
    <h2 id="entry-title">Mountain Finch</h2>
    <img src="finch.jpg" alt="A small finch perched on a branch" />
    <p>Observed near the northern ridge.</p>
  </article>
</main>
\`\`\`

Prefer a button for an action and a link for navigation. Do not use a heading only because its default size looks right; style the correct heading level with CSS.`,
    starter_code: {
      html: `<div class="guide">
  <h1>Trail Guide</h1>
  <div class="entry">
    <h2>River Path</h2>
    <p>Three miles through the valley.</p>
    <a href="#map">View map</a>
  </div>
</div>`,
      css: `.guide { max-width: 42rem; margin: 2rem auto; font-family: sans-serif; }
.entry { padding: 1rem; border: 1px solid #64748b; }`,
      js: '',
    },
    instructions: [
      'Replace the generic containers with semantic landmarks and an article.',
      'Add a labeled navigation list and an image with accurate alternative text.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-html-4',
    module_id: 'mod-html',
    title: 'Lesson 4: Advanced Forms, Media & Metadata',
    slug: 'advanced-forms-media-metadata',
    order_index: 4,
    xp_reward: 75,
    duration_mins: 25,
    summary: 'Build robust forms and responsive media with native browser features.',
    theory_content: `### Build on the Browser's Native Capabilities

Well-designed forms connect labels to controls, group related choices with \`fieldset\` and \`legend\`, and use the right input types. Native constraints such as \`required\` and \`minlength\` improve feedback, but server-side validation is still required for real applications. Use \`picture\` or \`srcset\` for responsive images, captions for video, and descriptive metadata in the document head.

Keep controls operable by keyboard and show errors next to the relevant field. Never rely on placeholder text as the only label.`,
    starter_code: {
      html: `<form>
  <h1>Workshop Registration</h1>
  <label for="email">Email</label>
  <input id="email" type="email" required />
  <button>Register</button>
</form>`,
      css: `form { display: grid; gap: 0.75rem; max-width: 24rem; margin: 2rem auto; }
input, button { padding: 0.7rem; }`,
      js: '',
    },
    instructions: [
      'Group two related choices with fieldset and legend, and add helpful constraints.',
      'Add a responsive image example and a page description in the document head.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-css-3',
    module_id: 'mod-css',
    title: 'Lesson 3: Responsive Layouts with Grid & Breakpoints',
    slug: 'responsive-grid-layouts',
    order_index: 3,
    xp_reward: 70,
    duration_mins: 25,
    summary: 'Combine CSS Grid and mobile-first breakpoints to create adaptable page layouts.',
    theory_content: `### Design for a Range of Viewports

CSS Grid handles two-dimensional layouts: define columns and rows, then place content into a clear structure. Flexible tracks such as \`minmax()\` and \`repeat()\` let the browser fit content without hard-coding every width. Start with a narrow layout, then add breakpoints only when the content needs more room.

\`\`\`css
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; }
\`\`\`

Use intrinsic sizing where possible, test long text, and avoid horizontal scrolling at small widths.`,
    starter_code: {
      html: `<main class="catalog">
  <h1>Expedition Gear</h1>
  <section class="cards">
    <article>Map</article><article>Compass</article><article>Lantern</article>
  </section>
</main>`,
      css: `.catalog { max-width: 64rem; margin: auto; padding: 1rem; }
.cards { display: grid; gap: 1rem; }
.cards article { padding: 2rem; background: #dbeafe; }`,
      js: '',
    },
    instructions: [
      'Create a responsive grid using minmax and auto-fit.',
      'Add a mobile-first breakpoint that changes spacing and heading size.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-css-4',
    module_id: 'mod-css',
    title: 'Lesson 4: Design Systems, Motion & Accessibility',
    slug: 'css-design-systems-motion-accessibility',
    order_index: 4,
    xp_reward: 80,
    duration_mins: 25,
    summary: 'Use custom properties and restrained motion while respecting user preferences.',
    theory_content: `### Make Styles Consistent and Inclusive

CSS custom properties centralize color, spacing, and type scales so one change can update an entire interface. Use transitions for state changes and reserve keyframe animation for purposeful movement. Motion can help explain a change, but it must not block interaction or cause discomfort. Respect \`prefers-reduced-motion\` and maintain contrast in every state.

Prefer a small set of reusable tokens over repeated magic numbers. Check focus-visible styles and hover, active, disabled, and reduced-motion states before calling a component complete.`,
    starter_code: {
      html: `<button class="quest-button">Start quest</button>`,
      css: `:root { --accent: #047857; --space: 0.75rem; }
.quest-button { padding: var(--space) 1rem; background: var(--accent); color: white; border: 0; }
.quest-button:hover { transform: translateY(-2px); }`,
      js: '',
    },
    instructions: [
      'Create reusable color and spacing custom properties for the component.',
      'Add a visible keyboard focus state and disable motion when reduced motion is preferred.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-js-3',
    module_id: 'mod-js',
    title: 'Lesson 3: Functions, Scope & Defensive Logic',
    slug: 'functions-scope-defensive-logic',
    order_index: 3,
    xp_reward: 70,
    duration_mins: 20,
    summary: 'Break problems into reusable functions and handle invalid input deliberately.',
    theory_content: `### Turn Steps into Small Functions

Functions name a task, accept inputs, and return results. Keep them focused so they are easy to test and reuse. Block scope from \`let\` and \`const\` limits where values can change. Validate assumptions at boundaries, use early returns for invalid cases, and avoid mutating shared state when a calculated result will do.

\`\`\`javascript
function calculateTotal(prices) {
  if (!Array.isArray(prices)) return 0;
  return prices.reduce((total, price) => total + price, 0);
}
\`\`\`

Think through empty inputs, unexpected types, and boundary values before testing the happy path.`,
    starter_code: {
      html: `<label>Scores <input id="scores" value="12, 18, 25" /></label>
<button id="calculate">Calculate average</button>
<p id="result" aria-live="polite"></p>`,
      css: `body { font: 1rem sans-serif; padding: 2rem; }
input, button { padding: 0.5rem; }`,
      js: `function average(values) {
  // Validate input, convert values, and return a safe average.
}
document.getElementById('calculate').addEventListener('click', () => {
  const values = document.getElementById('scores').value.split(',');
  document.getElementById('result').textContent = average(values);
});`,
    },
    instructions: [
      'Implement average as a pure function that ignores invalid numbers safely.',
      'Handle an empty list and test several input combinations.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-js-4',
    module_id: 'mod-js',
    title: 'Lesson 4: Objects, Data Modeling & Transformations',
    slug: 'objects-data-modeling-transformations',
    order_index: 4,
    xp_reward: 85,
    duration_mins: 25,
    summary: 'Model related data with objects and transform collections without hidden mutation.',
    theory_content: `### Choose Data Structures for the Problem

Objects describe one entity with named properties; arrays represent ordered collections. A useful model makes relationships explicit and keeps repeated values in one place. Transform collections with \`map()\`, \`filter()\`, and \`reduce()\`. These methods return new values, which makes the flow easier to reason about than changing an array while iterating over it.

Separate data from rendering logic, use stable IDs instead of display names as identity, and write transformations that can be tested without a browser.`,
    starter_code: {
      html: `<h1>Quest Board</h1><ul id="quests"></ul>`,
      css: `body { font: 1rem sans-serif; padding: 2rem; }
li { margin: 0.5rem 0; }`,
      js: `const quests = [
  { id: 1, title: 'Learn arrays', done: true },
  { id: 2, title: 'Model a collection', done: false },
  { id: 3, title: 'Test transformations', done: false }
];
const remaining = quests.filter((quest) => !quest.done);
document.getElementById('quests').innerHTML = remaining
  .map((quest) => '<li>' + quest.title + '</li>')
  .join('');`,
    },
    instructions: [
      'Add a priority field and sort a copied array without mutating the source.',
      'Render the remaining quest count and handle an empty collection.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-dom-2',
    module_id: 'mod-dom-async',
    title: 'Lesson 2: DOM Events, Delegation & Safe Rendering',
    slug: 'dom-events-delegation-safe-rendering',
    order_index: 2,
    xp_reward: 75,
    duration_mins: 25,
    summary: 'Respond to user actions efficiently and render untrusted text safely.',
    theory_content: `### Connect Interaction to Structure

The DOM is a live tree of nodes. Event listeners let the page respond to input; event delegation places one listener on a stable parent and checks which child initiated the event. This is useful for lists that change over time. Prefer \`textContent\` when displaying user-provided text; assigning untrusted strings to \`innerHTML\` can turn data into executable markup.

Use semantic controls, support keyboard activation, and remove listeners when their owner is no longer needed.`,
    starter_code: {
      html: `<form id="quest-form"><input id="quest-name" required aria-label="Quest name" /><button>Add</button></form>
<ul id="quest-list"></ul>`,
      css: `body { font: 1rem sans-serif; padding: 2rem; }
li { padding: 0.5rem; }`,
      js: `const list = document.getElementById('quest-list');
document.getElementById('quest-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const item = document.createElement('li');
  item.textContent = document.getElementById('quest-name').value;
  list.append(item);
  event.currentTarget.reset();
});`,
    },
    instructions: [
      'Add a remove button to each list item using one delegated click listener.',
      'Ensure all displayed quest text is inserted as text, never parsed as HTML.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-dom-3',
    module_id: 'mod-dom-async',
    title: 'Lesson 3: Reliable API States & Request Cancellation',
    slug: 'api-states-request-cancellation',
    order_index: 3,
    xp_reward: 90,
    duration_mins: 30,
    summary: 'Build resilient data views with loading, error, empty, and success states.',
    theory_content: `### Treat the Network as Unreliable

An API view needs more than a success path. Represent loading, failure, empty results, and usable data explicitly so users always know what happened. Check \`response.ok\` before parsing, validate the shape of returned data, and provide a retry action. Use \`AbortController\` to cancel requests when a view changes or a newer request replaces an older one.

Do not expose private tokens in client code. Keep endpoints, permissions, and returned data appropriate for the current user.`,
    starter_code: {
      html: `<button id="load">Load entries</button>
<p id="status" aria-live="polite">Ready</p>
<ul id="entries"></ul>`,
      css: `body { font: 1rem sans-serif; padding: 2rem; }
[aria-live] { min-height: 1.5rem; }`,
      js: `async function loadEntries() {
  const status = document.getElementById('status');
  status.textContent = 'Loading...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
    if (!response.ok) throw new Error('Request failed');
    const entries = await response.json();
    status.textContent = entries.length ? 'Entries loaded' : 'No entries found';
  } catch {
    status.textContent = 'Could not load entries. Try again.';
  }
}
document.getElementById('load').addEventListener('click', loadEntries);`,
    },
    instructions: [
      'Render the returned entries with DOM nodes and textContent.',
      'Add request cancellation and ensure an earlier response cannot replace newer results.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-react-2',
    module_id: 'mod-react',
    title: 'Lesson 2: State, Forms & Derived UI',
    slug: 'react-state-forms-derived-ui',
    order_index: 2,
    xp_reward: 85,
    duration_mins: 25,
    summary: 'Manage controlled inputs and derive interface output from a single source of state.',
    theory_content: `### Let State Describe the Interface

React state is the source of truth for values that change over time. A controlled input receives its current value from state and reports edits through \`onChange\`. Keep state minimal: calculate values such as counts and filtered lists during render rather than storing copies that can drift out of sync. Give mapped elements stable keys that represent their identity.

Move state to the closest common owner when sibling components need to share it. Update objects and arrays immutably so React can detect changes.`,
    starter_code: {
      html: `<div id="root"></div>
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>`,
      css: `body { font: 1rem sans-serif; padding: 2rem; }
li { margin: 0.5rem 0; }`,
      js: `const { useState } = React;
function QuestList() {
  const [name, setName] = useState('');
  const [quests, setQuests] = useState([]);
  return <form onSubmit={(event) => {
    event.preventDefault();
    if (name.trim()) setQuests([...quests, { id: Date.now(), name: name.trim() }]);
    setName('');
  }}>
    <input value={name} onChange={(event) => setName(event.target.value)} />
    <button>Add quest</button>
    <ul>{quests.map((quest) => <li key={quest.id}>{quest.name}</li>)}</ul>
  </form>;
}
ReactDOM.render(<QuestList />, document.getElementById('root'));`,
    },
    instructions: [
      'Add a controlled filter input that narrows the visible quests.',
      'Show the result count as derived UI and handle an empty state.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-react-3',
    module_id: 'mod-react',
    title: 'Lesson 3: Effects, Data Fetching & Component Boundaries',
    slug: 'react-effects-data-fetching-boundaries',
    order_index: 3,
    xp_reward: 95,
    duration_mins: 30,
    summary: 'Synchronize with external systems carefully and divide UI into clear responsibilities.',
    theory_content: `### Use Effects for External Synchronization

Effects synchronize a component with systems outside React, such as a network request or browser event. They are not a general place to calculate derived state. Include every reactive dependency and clean up subscriptions or outstanding requests when the component changes or unmounts. Keep data loading, presentation, and reusable controls in components with clear responsibilities.

Always represent loading and error states. For larger applications, prefer framework or query-library data-fetching patterns that handle caching and request coordination.`,
    starter_code: {
      html: `<div id="root"></div>
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>`,
      css: `body { font: 1rem sans-serif; padding: 2rem; }
.error { color: #b91c1c; }`,
      js: `const { useEffect, useState } = React;
function EntryPanel() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error('Request failed'); return response.json(); })
      .then(setEntries)
      .catch((requestError) => { if (requestError.name !== 'AbortError') setError(requestError.message); });
    return () => controller.abort();
  }, []);
  return error ? <p className="error">{error}</p> : <p>{entries.length} entries loaded</p>;
}
ReactDOM.render(<EntryPanel />, document.getElementById('root'));`,
    },
    instructions: [
      'Add an explicit loading state and an accessible retry action.',
      'Extract the entry display into a component that accepts data through props.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-ai-2',
    module_id: 'mod-ai',
    title: 'Lesson 2: Context Engineering & Iterative AI Workflows',
    slug: 'context-engineering-iterative-ai-workflows',
    order_index: 2,
    xp_reward: 90,
    duration_mins: 25,
    summary: 'Give coding assistants bounded context, clear acceptance criteria, and small verifiable tasks.',
    theory_content: `### Improve the Inputs, Not Just the Prompt

Useful AI-assisted work starts with relevant context: the goal, existing conventions, constraints, and a small set of files or examples. Ask for a plan when a change spans multiple areas, then implement one verifiable slice at a time. State acceptance criteria and out-of-scope behavior explicitly. Share the smallest necessary code sample and never include secrets, personal data, or private customer content.

Treat generated output as a proposal. Inspect the diff, run focused checks, and keep responsibility for design and correctness with the developer.`,
    starter_code: {
      html: `<h1>Task Brief Builder</h1>
<label for="goal">Change goal</label>
<textarea id="goal">Add a keyboard-accessible filter to the lesson list.</textarea>
<pre id="brief"></pre>`,
      css: `body { font: 1rem sans-serif; max-width: 42rem; margin: 2rem auto; }
textarea { display: block; width: 100%; min-height: 6rem; }`,
      js: `const goal = document.getElementById('goal');
const brief = document.getElementById('brief');
function renderBrief() {
  brief.textContent = [
    'Goal: ' + goal.value,
    'Constraints: preserve existing behavior; do not expose private data.',
    'Checks: keyboard use, empty state, and focused tests.'
  ].join('\\n');
}
goal.addEventListener('input', renderBrief);
renderBrief();`,
    },
    instructions: [
      'Add sections for relevant files, expected behavior, and explicit non-goals.',
      'Make the brief update live and ensure user text is rendered safely.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'lesson-ai-3',
    module_id: 'mod-ai',
    title: 'Lesson 3: Verification, Security & Responsible Use',
    slug: 'ai-verification-security-responsible-use',
    order_index: 3,
    xp_reward: 100,
    duration_mins: 30,
    summary: 'Review generated changes for correctness, security, accessibility, and unintended scope.',
    theory_content: `### Verify Before You Trust

AI output can be plausible and still be incorrect, insecure, inaccessible, or inconsistent with a project. Review every changed line, check authorization and input handling, and run the narrowest test that could disprove the implementation. Compare the result with the acceptance criteria, inspect dependency changes, and ask for an explanation when behavior is unclear.

Do not send credentials or confidential data to tools without approved protections. Record useful tests and decisions, but do not treat generated explanations as evidence that code is safe.`,
    starter_code: {
      html: `<h1>Change Review Checklist</h1>
<ul id="checks"></ul>`,
      css: `body { font: 1rem sans-serif; max-width: 40rem; margin: 2rem auto; }
li { margin: 0.75rem 0; }`,
      js: `const reviewItems = [
  'Acceptance criteria are met',
  'Authorization and input validation are checked',
  'Keyboard and screen-reader behavior is tested',
  'Focused automated checks pass',
  'No secrets or unrelated changes are included'
];
const list = document.getElementById('checks');
reviewItems.forEach((label) => {
  const item = document.createElement('li');
  item.textContent = label;
  list.append(item);
});`,
    },
    instructions: [
      'Add a checkbox to each review item and report the number still unchecked.',
      'Add a final review state that appears only when every check is complete.',
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  }
];

const LESSON_TUTORIALS: Record<string, string[]> = {
  'lesson-html-1': [
    'Start with the document skeleton: doctype, html, head, and body.',
    'Add a single page topic with a heading, then group supporting text into paragraphs.',
    'Use strong or em only for meaning, and connect a descriptive link to a real section or page.',
  ],
  'lesson-html-2': [
    'Write down each piece of information the form needs to collect.',
    'Choose a control type for each value and connect every label using matching for and id attributes.',
    'Add name attributes and suitable required, type, min, max, or minlength constraints, then test valid and invalid submissions.',
  ],
  'lesson-html-3': [
    'Outline the page as header, navigation, main content, and footer before writing details.',
    'Use article or section for related content and keep headings in a logical order.',
    'Add useful alternative text to informative images and verify that links and controls make sense without visual styling.',
  ],
  'lesson-html-4': [
    'Group related controls with fieldset and legend, and choose input types that match the data.',
    'Add native constraints and clear labels; submit empty, malformed, and boundary values to see browser feedback.',
    'Use picture or srcset for responsive images and add captions when media needs them.',
  ],
  'lesson-css-1': [
    'Select an element and change its content size, padding, border, and margin one at a time.',
    'Apply box-sizing: border-box and compare the rendered width before and after.',
    'Create two competing rules, inspect which wins, then simplify the selectors rather than increasing specificity.',
  ],
  'lesson-css-2': [
    'Set the parent to display: flex and identify its main axis from flex-direction.',
    'Use justify-content for main-axis distribution, align-items for cross-axis alignment, and gap for spacing.',
    'Resize the preview, enable wrapping when needed, and check that item order and spacing still make sense.',
  ],
  'lesson-css-3': [
    'Sketch the content columns and choose Grid because rows and columns both matter.',
    'Use repeat with minmax to define flexible tracks, then add a consistent gap.',
    'Test narrow and wide widths plus long labels; add a breakpoint only when the content needs a layout change.',
  ],
  'lesson-css-4': [
    'Define a small set of color, spacing, and radius custom properties on :root.',
    'Apply the tokens to the component, then add visible hover, focus-visible, active, and disabled states.',
    'Add a prefers-reduced-motion rule and verify contrast and keyboard focus in every state.',
  ],
  'lesson-js-1': [
    'Represent fixed values with const and values that must be reassigned with let.',
    'Choose strings, numbers, booleans, arrays, and objects to model the character data.',
    'Render the values, update one value from an event, and inspect the result for empty or missing data.',
  ],
  'lesson-js-2': [
    'Write the game rules as small steps: choose a secret, read a guess, compare, and report a result.',
    'Use conditions for invalid input and comparisons, and update the number of attempts only after a valid guess.',
    'Test too low, too high, correct, exhausted attempts, and reset; then extract repeated logic into functions.',
  ],
  'lesson-js-3': [
    'Define the function contract: accepted input, returned value, and behavior for invalid input.',
    'Convert each score to a number, filter out invalid values, and return a clear result for an empty list.',
    'Test normal, empty, single-value, and malformed inputs without relying on the DOM.',
  ],
  'lesson-js-4': [
    'Model each quest as an object with a stable id and the properties the interface needs.',
    'Use filter to find unfinished quests and map to create display values; keep the original array unchanged.',
    'Sort a copy by priority, render the result, and show a helpful message when there are no matches.',
  ],
  'lesson-dom-1': [
    'Trigger a request from a user action and show a loading message immediately.',
    'Await fetch, check response.ok, and parse JSON only after the response succeeds.',
    'Render the result and provide a useful failure message; test offline or failed responses as well as success.',
  ],
  'lesson-dom-2': [
    'Create elements with document.createElement and put user-provided labels in textContent.',
    'Attach one click listener to the list parent and use event.target.closest to find the activated control.',
    'Remove the matching row and test with items added after the listener was registered.',
  ],
  'lesson-dom-3': [
    'Represent loading, success with results, success with no results, and failure as separate UI states.',
    'Validate the HTTP status and response data shape before rendering the response.',
    'Use AbortController for a request that becomes stale and ignore its abort error while preserving genuine errors.',
  ],
  'lesson-react-1': [
    'Split the interface into a function component that returns a small, valid JSX tree.',
    'Pass changing labels and values through props instead of hard-coding them inside the child.',
    'Add one state value, update it from an event handler, and observe React render the new state.',
  ],
  'lesson-react-2': [
    'Create state for the input and update it through onChange so the field is controlled.',
    'On submit, prevent the browser reload, validate trimmed input, and update the collection immutably.',
    'Derive the filtered items and result count from state, use stable keys, and show an empty state.',
  ],
  'lesson-react-3': [
    'Use an effect only for synchronization with the network, and include all reactive dependencies.',
    'Track loading and error states, check the response, and store the returned data.',
    'Abort the request in the cleanup function and move data presentation into a component receiving props.',
  ],
  'lesson-ai-1': [
    'State the user goal, relevant stack and code context, expected behavior, and constraints.',
    'Break the request into acceptance criteria that can be checked against the result.',
    'Review the generated diff, run a focused test, and revise the request when an assumption was unclear.',
  ],
  'lesson-ai-2': [
    'Provide only the relevant conventions, files, input/output examples, and current failure.',
    'List non-goals and sensitive information that must not be included; ask for a plan for multi-step work.',
    'Implement one small slice, inspect its diff, run its check, and then provide the next needed context.',
  ],
  'lesson-ai-3': [
    'Compare every changed line with the requested behavior and reject unrelated or unexplained edits.',
    'Check authorization, validation, accessibility, dependencies, and possible exposure of sensitive data.',
    'Run the narrowest meaningful tests, review their output, and record any remaining uncertainty before shipping.',
  ],
};

export const INITIAL_LESSONS: Lesson[] = LESSON_SEEDS.map((lesson) => ({
  ...lesson,
  tutorial_steps: LESSON_TUTORIALS[lesson.id],
}));

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-html',
    module_id: 'mod-html',
    title: 'Module 1 Boss Battle: The HTML5 Citadel',
    description: 'Prove your mastery over tags, forms, semantics, and accessible web document structure.',
    passing_percentage: 70,
    xp_reward: 150,
    questions: [
      {
        id: 'q-h-1',
        question: 'Which HTML element should represent the main unique topic of the webpage, ideally appearing once per page?',
        options: ['<header>', '<h1>', '<main>', '<div>'],
        correct_index: 1,
        explanation: '<h1> represents the top-level heading of the content hierarchy and should be unique per main topic.'
      },
      {
        id: 'q-h-2',
        question: 'What is the attribute used to prevent a user from submitting a form with an empty field?',
        options: ['validate', 'checked', 'required', 'mandatory'],
        correct_index: 2,
        explanation: 'The "required" boolean attribute enables native browser validation preventing empty submissions.'
      },
      {
        id: 'q-h-3',
        question: 'Which element is semantically correct for grouping navigation links?',
        options: ['<links>', '<menu>', '<nav>', '<section>'],
        correct_index: 2,
        explanation: '<nav> informs assistive technologies that the contained links represent primary navigation.'
      },
      {
        id: 'q-h-4',
        question: 'What does the "alt" attribute on an <img> tag provide?',
        options: ['Alternate styling options', 'Text alternative for accessibility & SEO', 'Image loading speed control', 'Hover tooltip caption only'],
        correct_index: 1,
        explanation: 'The alt attribute provides crucial descriptive text for screen readers and when images fail to load.'
      }
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'quiz-css',
    module_id: 'mod-css',
    title: 'Module 2 Boss Battle: The Cascade Colosseum',
    description: 'Test your flexbox axes, box-sizing wisdom, and responsive design reflexes.',
    passing_percentage: 70,
    xp_reward: 200,
    questions: [
      {
        id: 'q-c-1',
        question: 'Which CSS property ensures that padding and borders are included in the element total width and height?',
        options: ['box-sizing: content-box', 'box-sizing: border-box', 'display: flex', 'overflow: hidden'],
        correct_index: 1,
        explanation: 'box-sizing: border-box prevents elements from blowing out their designated dimensions when padding is applied.'
      },
      {
        id: 'q-c-2',
        question: 'In a flex container with flex-direction: row, which property aligns items along the horizontal axis?',
        options: ['align-items', 'justify-content', 'align-content', 'flex-wrap'],
        correct_index: 1,
        explanation: 'justify-content controls positioning along the main axis, which is horizontal in row direction.'
      },
      {
        id: 'q-c-3',
        question: 'Which CSS selector has the highest specificity weight?',
        options: ['.class-name', '#element-id', 'div > p', '[data-type="hero"]'],
        correct_index: 1,
        explanation: 'ID selectors (#id) carry a higher specificity value than classes, attributes, or element tags.'
      }
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'quiz-js',
    module_id: 'mod-js',
    title: 'Module 3 Boss Battle: The JavaScript Trial of Logic',
    description: 'Face questions on variable scope, algorithmic truthiness, and array operations.',
    passing_percentage: 75,
    xp_reward: 250,
    questions: [
      {
        id: 'q-j-1',
        question: 'Which of the following values is NOT falsy in JavaScript?',
        options: ['0', '"" (empty string)', '"false" (string with word false)', 'null'],
        correct_index: 2,
        explanation: 'Any non-empty string, even "false" or "0", evaluates to truthy in JavaScript!'
      },
      {
        id: 'q-j-2',
        question: 'What array method creates a new array populated with the results of calling a function on every element?',
        options: ['.filter()', '.forEach()', '.map()', '.reduce()'],
        correct_index: 2,
        explanation: 'map() transforms each element and returns a brand new array without modifying the original.'
      },
      {
        id: 'q-j-3',
        question: 'What keyword declares a block-scoped variable that CANNOT be reassigned?',
        options: ['var', 'let', 'const', 'immutable'],
        correct_index: 2,
        explanation: 'const creates a block-scoped constant reference that cannot be reassigned.'
      }
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'quiz-dom-async',
    module_id: 'mod-dom-async',
    title: 'Module 4 Boss Battle: The Asynchronous Abyss',
    description: 'Conquer promises, HTTP statuses, and the browser event loop.',
    passing_percentage: 70,
    xp_reward: 300,
    questions: [
      {
        id: 'q-d-1',
        question: 'What does fetch() return when executed?',
        options: ['The parsed JSON data', 'A Promise that resolves to a Response object', 'A synchronous XMLHttpRequest', 'A callback function'],
        correct_index: 1,
        explanation: 'fetch returns a Promise resolving to a Response object, which you must parse via .json() or .text().'
      },
      {
        id: 'q-d-2',
        question: 'How do you handle errors thrown inside an async function?',
        options: ['try { ... } catch (err) { ... }', 'catchError { ... }', 'onError listener', 'if (error) continue'],
        correct_index: 0,
        explanation: 'try...catch blocks cleanly intercept rejected promises when using await syntax.'
      }
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'quiz-react',
    module_id: 'mod-react',
    title: 'Module 5 Boss Battle: The React Realm Core',
    description: 'Demonstrate your mastery over props, states, hooks, and reactive renders.',
    passing_percentage: 75,
    xp_reward: 350,
    questions: [
      {
        id: 'q-r-1',
        question: 'Can a React child component directly mutate the props received from its parent?',
        options: ['Yes, by reassigning props.value', 'No, props are read-only and immutable', 'Only if the parent allows it via a prop decorator', 'Yes, inside useEffect'],
        correct_index: 1,
        explanation: 'Props are strictly read-only in React to ensure predictable unidirectional data flow.'
      },
      {
        id: 'q-r-2',
        question: 'What hook is used to introduce stateful memory inside a functional component?',
        options: ['useLifecycle', 'useMemory', 'useState', 'useReactive'],
        correct_index: 2,
        explanation: 'useState is the primary React hook for declaring and managing local component state.'
      }
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'quiz-ai',
    module_id: 'mod-ai',
    title: 'Module 6 Boss Battle: The Grandmaster AI Citadel',
    description: 'Prove you can command AI agents and LLMs safely, effectively, and productively.',
    passing_percentage: 80,
    xp_reward: 400,
    questions: [
      {
        id: 'q-a-1',
        question: 'What is the most effective approach when an AI code generator provides a solution?',
        options: ['Paste directly to production without testing', 'Review the diff, understand the logic, and verify edge cases', 'Only check if it compiles', 'Discard it if it is longer than 10 lines'],
        correct_index: 1,
        explanation: 'Engineers remain responsible for code quality; reviewing diffs and testing edge cases is paramount.'
      },
      {
        id: 'q-a-2',
        question: 'How does providing concise constraints improve AI prompt outcomes?',
        options: ['It confuses the model', 'It reduces hallucination and aligns code with your specific architecture', 'It makes the model run slower', 'It limits creativity unnecessarily'],
        correct_index: 1,
        explanation: 'Explicit constraints eliminate ambiguous assumptions and guarantee adherence to required conventions.'
      }
    ],
    created_at: '2026-01-01T00:00:00.000Z',
  }
];

export const INITIAL_MINI_PROJECTS: MiniProject[] = [
  {
    id: 'proj-html',
    module_id: 'mod-html',
    title: 'Mini Project: Developer Guild Quest Board',
    description: 'Build a semantic, accessible web portal where adventurers can view available coding quests, filter by difficulty, and submit pledges.',
    requirements: [
      'Use proper semantic HTML5 tags (<header>, <main>, <section>, <article>, <footer>)',
      'Include an interactive form with at least 3 validated input fields',
      'Display at least two quest cards with badges and descriptions',
      'Ensure zero accessibility violations with descriptive alt text and labels'
    ],
    starter_code: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Guild Quest Board</title>
</head>
<body>
  <header>
    <h1>⚔️ WebDev Guild Quest Board</h1>
    <p>Select a quest, adventurer, and prove your valor.</p>
  </header>

  <main>
    <section class="quests">
      <!-- Build your quest cards here -->
      <article class="quest-card">
        <h3>Defeat the Broken Layout Dragon</h3>
        <p>Rank: C-Tier | Reward: 200 XP</p>
      </article>
    </section>

    <section class="pledge-section">
      <!-- Build your registration form here -->
    </section>
  </main>
</body>
</html>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #f1f5f9;
  padding: 24px;
}
header { text-align: center; margin-bottom: 30px; }
h1 { color: #38bdf8; }
.quest-card {
  background: #1e293b;
  border-left: 4px solid #38bdf8;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 12px;
}`,
      js: `console.log("Guild Quest Board ready for action!");`
    },
    xp_reward: 250,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-css',
    module_id: 'mod-css',
    title: 'Mini Project: Gamified Hero Command Dashboard',
    description: 'Craft a responsive, glowing gamer dashboard featuring stat meters, grid inventory, and smooth hover animations.',
    requirements: [
      'Use CSS Flexbox or Grid for the multi-column layout',
      'Implement at least one smooth transition and hover pulse animation',
      'Ensure the dashboard looks great on both mobile (stacked) and desktop (multi-panel)',
      'Incorporate a modern dark theme with glowing accents'
    ],
    starter_code: {
      html: `<div class="dashboard">
  <aside class="sidebar">
    <div class="avatar">🧙‍♂️</div>
    <h3>Mage Nova</h3>
    <p>Level 14 Arcane</p>
  </aside>

  <main class="content-matrix">
    <div class="stat-card">
      <h4>Intelligence</h4>
      <div class="meter-bar"><div class="fill" style="width: 85%;"></div></div>
    </div>
    <div class="stat-card">
      <h4>Agility</h4>
      <div class="meter-bar"><div class="fill" style="width: 65%;"></div></div>
    </div>
  </main>
</div>`,
      css: `body {
  background: #09090b;
  color: white;
  font-family: sans-serif;
  margin: 0;
  padding: 20px;
}
.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 20px;
  max-width: 900px;
  margin: 0 auto;
}
@media (max-width: 600px) {
  .dashboard { grid-template-columns: 1fr; }
}
.sidebar {
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
}
.avatar { font-size: 48px; margin-bottom: 10px; }
.stat-card {
  background: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 12px;
}
.meter-bar {
  background: #27272a;
  height: 10px;
  border-radius: 5px;
  overflow: hidden;
  margin-top: 8px;
}
.fill {
  background: linear-gradient(90deg, #6366f1, #a855f7);
  height: 100%;
}`,
      js: `console.log("Hero Dashboard initialized.");`
    },
    xp_reward: 300,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-js',
    module_id: 'mod-js',
    title: 'Mini Project: Interactive Memory Rune Matcher Game',
    description: 'Build an interactive game where players flip cards to find matching coding runes, tracking moves, time, and score.',
    requirements: [
      'Render a 4x4 or 3x4 grid of cards programmatically using JavaScript',
      'Track number of clicks/moves and calculate elapsed time',
      'Detect pairs and celebrate when all cards are cleared',
      'Provide a restart button'
    ],
    starter_code: {
      html: `<div class="game-wrap">
  <h2>🔮 Rune Memory Quest</h2>
  <div class="scoreboard">
    <span>Flips: <strong id="flips">0</strong></span>
    <span>Pairs: <strong id="pairs">0</strong>/4</span>
  </div>
  <div class="grid" id="grid"></div>
  <button id="restart-btn">Restart Quest</button>
</div>`,
      css: `body {
  background: #111827;
  color: white;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  padding: 30px;
}
.game-wrap { text-align: center; max-width: 400px; }
.scoreboard { display: flex; justify-content: space-around; margin: 16px 0; font-size: 18px; }
.grid {
  display: grid;
  grid-template-columns: repeat(4, 70px);
  gap: 12px;
  justify-content: center;
  margin-bottom: 20px;
}
.card {
  width: 70px;
  height: 70px;
  background: #374151;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  cursor: pointer;
  user-select: none;
  transition: transform 0.2s;
}
.card.flipped { background: #4f46e5; }
button {
  background: #10b981;
  color: #064e3b;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}`,
      js: `const runes = ['⚡', '💎', '🔥', '🛡️', '⚡', '💎', '🔥', '🛡️'];
// Shuffle and render logic here...
console.log("Memory Runes Loaded.");`
    },
    xp_reward: 350,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-dom-async',
    module_id: 'mod-dom-async',
    title: 'Mini Project: Live Elemental Weather & Gear Recommender',
    description: 'Fetch real weather or public environmental data, display dynamic UI conditions, and recommend heroic equipment accordingly.',
    requirements: [
      'Fetch data asynchronously using fetch() and async/await',
      'Display dynamic conditions (e.g. Sunny/Raining/Snow)',
      'Render tailored equipment recommendations based on condition',
      'Handle errors gracefully if data cannot be fetched'
    ],
    starter_code: {
      html: `<div class="weather-quest">
  <h2>🌤️ Realm Weather Oracle</h2>
  <div id="weather-card" class="card">
    <p>Tap below to scan current atmospheric mana...</p>
  </div>
  <button id="scan-btn">Scan Atmospheres</button>
</div>`,
      css: `body {
  background: #042f2e;
  color: white;
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.weather-quest { text-align: center; }
.card {
  background: #115e59;
  border: 1px solid #2dd4bf;
  padding: 24px;
  border-radius: 16px;
  margin-bottom: 16px;
  min-width: 280px;
}
button {
  background: #2dd4bf;
  color: #042f2e;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}`,
      js: `document.getElementById('scan-btn').addEventListener('click', () => {
  const card = document.getElementById('weather-card');
  card.innerHTML = "<h3>Condition: Lightning Storm ⚡</h3><p>Recommended Gear: Insulated Rubber Boots & Grounded Cloak</p>";
});`
    },
    xp_reward: 400,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-react',
    module_id: 'mod-react',
    title: 'Mini Project: React RPG Inventory & Skill Tree Tracker',
    description: 'Build an interactive React application allowing players to equip items, spend skill points, and track total stats dynamically.',
    requirements: [
      'Manage complex state with useState and derived calculations',
      'Allow adding and removing items from inventory slots',
      'Calculate cumulative stats (e.g. Total Attack, Defense, Speed)',
      'Break UI into modular subcomponents'
    ],
    starter_code: {
      html: `<div id="react-inventory-root"></div>
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>`,
      css: `body {
  background: #18181b;
  color: #f4f4f5;
  font-family: sans-serif;
  padding: 20px;
}
.inventory-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin-top: 16px;
}
.item-slot {
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
}`,
      js: `console.log("React Inventory starter ready.");`
    },
    xp_reward: 450,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'proj-ai',
    module_id: 'mod-ai',
    title: 'Mini Project: AI Prompt Engineering Studio & Code Generator UI',
    description: 'Create an intelligent development studio that accepts high-level product specifications, structures detailed developer prompts, and simulates AI architectural review.',
    requirements: [
      'Multi-field prompt builder (Role, Objective, Constraints, Edge Cases)',
      'Live markdown preview of the synthesized prompt',
      'One-click clipboard copy with audio/visual feedback',
      'Pre-populated developer templates (e.g. "React Hook", "Tailwind Component", "Supabase SQL Schema")'
    ],
    starter_code: {
      html: `<div class="studio-wrapper">
  <h2>⚡ AI Developer Workbench</h2>
  <p>Generate production-grade prompts for AI coding agents.</p>
</div>`,
      css: `body {
  background: #09090b;
  color: white;
  font-family: system-ui;
  padding: 30px;
}
.studio-wrapper { max-width: 600px; margin: 0 auto; }`,
      js: `console.log("AI Workbench active.");`
    },
    xp_reward: 500,
    created_at: '2026-01-01T00:00:00.000Z',
  }
];
