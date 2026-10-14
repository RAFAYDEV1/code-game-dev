-- DevQuest Academy Seed Data

-- Create the trusted admin account in Supabase Auth first. Then promote its exact
-- Auth user ID in the SQL editor; never grant admin based only on a public email.
-- UPDATE public.profiles
-- SET role = 'admin', status = 'approved', must_change_password = true,
--     name = 'Archmage Admin', avatar = 'crown'
-- WHERE id = 'REPLACE_WITH_TRUSTED_AUTH_USER_UUID';

-- Insert Course
INSERT INTO public.courses (id, title, slug, description, icon, order_index)
VALUES (
  'course-fullstack',
  'The Fullstack Web Adventurer: Zero to Hero',
  'web-development-zero-to-hero',
  'An epic quest covering HTML5, CSS3, JavaScript logic building, React, and AI-accelerated modern development.',
  'compass',
  1
) ON CONFLICT (id) DO NOTHING;

-- Insert Modules
INSERT INTO public.modules (id, course_id, title, slug, description, category, order_index, xp_reward, badge_name, badge_icon)
VALUES
  ('mod-html', 'course-fullstack', 'Module 1: HTML5 Foundations & Semantic Web', 'html5-foundations', 'Forge the skeleton of the web: semantic tags, accessible forms, audio-visual media, and modern web structures.', 'html', 1, 350, 'HTML Architect', 'shield'),
  ('mod-css', 'course-fullstack', 'Module 2: Modern CSS3, Flexbox & Responsive Styling', 'modern-css3-styling', 'Master the visual arts: box model, fluid flexbox, grid matrices, responsive breakpoints, and sleek animations.', 'css', 2, 450, 'Style Enchanter', 'palette'),
  ('mod-js', 'course-fullstack', 'Module 3: JavaScript Core & Logic Building', 'javascript-logic-building', 'Awaken interactive logic: variables, data structures, conditional branches, loops, and algorithmic problem solving.', 'js', 3, 550, 'Logic Sorcerer', 'cpu'),
  ('mod-dom-async', 'course-fullstack', 'Module 4: Advanced DOM & Asynchronous APIs', 'advanced-dom-async-apis', 'Harness the Document Object Model, event listeners, Promises, async/await, and fetching live public APIs.', 'js', 4, 600, 'API Spellcaster', 'zap'),
  ('mod-react', 'course-fullstack', 'Module 5: React.js & Component Architecture', 'react-component-architecture', 'Construct modern user interfaces with JSX, component hierarchies, state hooks, props flow, and reactive lifecycles.', 'react', 5, 750, 'React Artisan', 'atom'),
  ('mod-ai', 'course-fullstack', 'Module 6: AI-Accelerated Engineering & Tools', 'ai-accelerated-engineering', 'Supercharge your craft: prompt engineering for code, agentic debugging, architectural refactoring, and AI copilot workflows.', 'ai', 6, 900, 'AI Cyber-Mage', 'sparkles')
ON CONFLICT (id) DO NOTHING;

-- Seed an ordered beginner-to-advanced lesson path for every module.
-- Existing lesson IDs are left untouched so admin edits are preserved.
alter table public.lessons
  add column if not exists tutorial_steps jsonb not null default '[]'::jsonb;

INSERT INTO public.lessons (
  id, module_id, title, slug, order_index, xp_reward, duration_mins,
  summary, theory_content, instructions
) VALUES
  ('lesson-html-1', 'mod-html', 'Lesson 1: Anatomy of an HTML Document & Core Elements', 'anatomy-of-html', 1, 50, 15,
   'Learn document structure, tags, attributes, headings, paragraphs, and links.',
   $lesson$HTML documents use a doctype, html, head, and body. Elements describe content, attributes configure elements, and headings establish a logical hierarchy. Practice paragraphs, emphasis, and links before moving to forms and semantic page structure.$lesson$,
   jsonb_build_array('Build a valid HTML document with a clear heading structure.', 'Add descriptive links and meaningful text content.')),
  ('lesson-html-2', 'mod-html', 'Lesson 2: Interactive Forms & Input Validation', 'interactive-forms', 2, 60, 20,
   'Collect user input with labels, suitable controls, and native validation.',
   $lesson$Forms collect user input. Connect every label to its control, use the appropriate input type, and group related choices with fieldset and legend. Browser constraints improve feedback but do not replace server-side validation.$lesson$,
   jsonb_build_array('Add labeled text, select, and checkbox controls.', 'Use required and type constraints, then test invalid submissions.')),
  ('lesson-html-3', 'mod-html', 'Lesson 3: Semantic Layout & Accessible Content', 'semantic-layout-accessibility', 3, 65, 20,
   'Use meaningful landmarks, lists, images, and accessible names.',
   $lesson$Semantic elements communicate purpose. Structure pages with header, nav, main, article, section, and footer landmarks. Use headings in order, descriptive image alternatives, and native controls that work with keyboards and assistive technology.$lesson$,
   jsonb_build_array('Replace generic containers with semantic landmarks.', 'Add navigation and an image with accurate alternative text.')),
  ('lesson-html-4', 'mod-html', 'Lesson 4: Advanced Forms, Media & Metadata', 'advanced-forms-media-metadata', 4, 75, 25,
   'Build robust forms and responsive media with native browser features.',
   $lesson$Combine fieldset, legend, correct input types, and helpful constraints in complex forms. Use picture or srcset for responsive images, captions for video, and descriptive document metadata. Keep controls keyboard operable and provide clear error feedback.$lesson$,
   jsonb_build_array('Group related form fields and add suitable constraints.', 'Add responsive media and useful document metadata.')),
  ('lesson-css-1', 'mod-css', 'Lesson 1: The CSS Box Model & Specificity', 'box-model-and-specificity', 1, 50, 15,
   'Understand content, padding, borders, margins, and the cascade.',
   $lesson$Every element has content, padding, border, and margin. box-sizing: border-box makes sizing predictable. The cascade resolves competing rules using origin, importance, specificity, and source order; prefer clear selectors over escalating specificity.$lesson$,
   jsonb_build_array('Inspect and adjust each box-model layer.', 'Resolve a style conflict with a simpler selector.')),
  ('lesson-css-2', 'mod-css', 'Lesson 2: Flexbox Layout Magic', 'flexbox-layout-magic', 2, 70, 20,
   'Arrange items along an axis with flexible alignment and spacing.',
   $lesson$Flexbox lays out items along a main axis and a cross axis. Use display flex, justify-content, align-items, gap, wrapping, and direction to build adaptable one-dimensional layouts. Choose the axis based on the content flow.$lesson$,
   jsonb_build_array('Align and space a row of inventory items.', 'Make the layout wrap cleanly at narrow widths.')),
  ('lesson-css-3', 'mod-css', 'Lesson 3: Responsive Layouts with Grid & Breakpoints', 'responsive-grid-layouts', 3, 70, 25,
   'Combine CSS Grid and mobile-first breakpoints for adaptable layouts.',
   $lesson$CSS Grid handles two-dimensional layouts. Flexible tracks such as minmax and repeat let content fit without hard-coding every width. Start with a narrow layout, then add breakpoints only when the content needs more room.$lesson$,
   jsonb_build_array('Create a responsive grid using flexible tracks.', 'Test long text and small viewport widths.')),
  ('lesson-css-4', 'mod-css', 'Lesson 4: Design Systems, Motion & Accessibility', 'css-design-systems-motion-accessibility', 4, 80, 25,
   'Use design tokens and purposeful motion while respecting user preferences.',
   $lesson$CSS custom properties centralize color and spacing tokens. Use transitions for meaningful state changes, provide visible focus styles, maintain contrast, and respect prefers-reduced-motion. Test hover, active, disabled, and keyboard states.$lesson$,
   jsonb_build_array('Create reusable color and spacing properties.', 'Add keyboard focus styling and reduced-motion support.')),
  ('lesson-js-1', 'mod-js', 'Lesson 1: Variables, Memory & Data Types', 'variables-and-data-types', 1, 60, 15,
   'Explore variables, primitive values, arrays, objects, and truthiness.',
   $lesson$Use const for bindings that are not reassigned and let for values that change. JavaScript values include strings, numbers, booleans, null, and undefined. Arrays hold ordered values and objects hold named properties. Learn truthy and falsy behavior before writing conditions.$lesson$,
   jsonb_build_array('Create a character state with suitable data types.', 'Render values and update state from a button.')),
  ('lesson-js-2', 'mod-js', 'Lesson 2: Logic Building & Algorithmic Loops', 'logic-building-and-algorithms', 2, 80, 25,
   'Break problems into steps and solve them with conditions and array methods.',
   $lesson$Decompose a problem, identify changing state, and test edge cases. Use conditions for decisions and loops or map, filter, and reduce for collections. Check empty inputs, invalid values, and boundary conditions.$lesson$,
   jsonb_build_array('Implement a number guessing challenge.', 'Add reset behavior and test winning, losing, and invalid input.')),
  ('lesson-js-3', 'mod-js', 'Lesson 3: Functions, Scope & Defensive Logic', 'functions-scope-defensive-logic', 3, 70, 20,
   'Write reusable functions and handle invalid inputs deliberately.',
   $lesson$Functions name a task, accept inputs, and return results. Keep them focused and use block scope intentionally. Validate assumptions at boundaries, return early for invalid cases, and test empty inputs, unexpected types, and boundary values.$lesson$,
   jsonb_build_array('Implement a pure average function with safe input handling.', 'Test empty lists and invalid values.')),
  ('lesson-js-4', 'mod-js', 'Lesson 4: Objects, Data Modeling & Transformations', 'objects-data-modeling-transformations', 4, 85, 25,
   'Model related data with objects and transform collections without mutation.',
   $lesson$Objects represent entities with named properties and arrays represent ordered collections. Use map, filter, and reduce to derive new collections. Keep data separate from rendering and use stable IDs to represent identity.$lesson$,
   jsonb_build_array('Add priority and sort a copied collection.', 'Render a count and a useful empty state.')),
  ('lesson-dom-1', 'mod-dom-async', 'Lesson 1: Fetch API & Asynchronous Data', 'fetch-api-async-await', 1, 70, 20,
   'Fetch remote data with async functions and handle network failures.',
   $lesson$Network requests complete asynchronously. Use async and await to write readable request flows, check response.ok before parsing JSON, and catch errors. Show the user a useful loading and failure state rather than assuming every request succeeds.$lesson$,
   jsonb_build_array('Load data when the user activates a control.', 'Handle unsuccessful responses and display a clear error.')),
  ('lesson-dom-2', 'mod-dom-async', 'Lesson 2: DOM Events, Delegation & Safe Rendering', 'dom-events-delegation-safe-rendering', 2, 75, 25,
   'Handle changing lists efficiently and render untrusted text safely.',
   $lesson$Event delegation attaches one listener to a stable parent and inspects the event target. It works well for changing lists. Use textContent for user-provided strings; assigning untrusted values to innerHTML can interpret them as markup.$lesson$,
   jsonb_build_array('Add and remove list items with delegated events.', 'Use text nodes for all user-provided content.')),
  ('lesson-dom-3', 'mod-dom-async', 'Lesson 3: Reliable API States & Request Cancellation', 'api-states-request-cancellation', 3, 90, 30,
   'Build resilient data views with loading, error, empty, and success states.',
   $lesson$Represent loading, failure, empty results, and usable data explicitly. Validate the returned shape and provide retry behavior. AbortController cancels outdated requests when the view changes or a newer request replaces the old one.$lesson$,
   jsonb_build_array('Render returned data using safe DOM APIs.', 'Cancel outdated requests and prevent stale responses replacing current results.')),
  ('lesson-react-1', 'mod-react', 'Lesson 1: React Mental Model, Components & JSX', 'react-mental-model-components', 1, 80, 25,
   'Understand components, JSX, props, state, and declarative rendering.',
   $lesson$React components describe UI for a given set of inputs. JSX expresses the component tree, props pass values from parents, and state holds values that change over time. React updates the rendered interface when state changes.$lesson$,
   jsonb_build_array('Build a reusable component that accepts props.', 'Add state and describe how it changes the rendered output.')),
  ('lesson-react-2', 'mod-react', 'Lesson 2: State, Forms & Derived UI', 'react-state-forms-derived-ui', 2, 85, 25,
   'Manage controlled inputs and derive UI from a single source of state.',
   $lesson$Controlled inputs receive values from state and report edits through onChange. Keep state minimal and calculate counts or filtered lists during render. Update arrays and objects immutably and assign stable keys to mapped elements.$lesson$,
   jsonb_build_array('Create a controlled form for a list of items.', 'Add filtering, a derived count, and an empty state.')),
  ('lesson-react-3', 'mod-react', 'Lesson 3: Effects, Data Fetching & Component Boundaries', 'react-effects-data-fetching-boundaries', 3, 95, 30,
   'Synchronize external systems carefully and divide UI into clear responsibilities.',
   $lesson$Effects synchronize React with external systems such as requests and browser events. Include reactive dependencies and clean up subscriptions or requests. Do not use effects for values that can be derived during rendering. Keep loading, data, and presentation responsibilities clear.$lesson$,
   jsonb_build_array('Fetch data with loading and error states.', 'Cancel requests on cleanup and extract a presentational component.')),
  ('lesson-ai-1', 'mod-ai', 'Lesson 1: The AI-Assisted Developer Mindset & Prompt Engineering', 'ai-assisted-developer-mindset', 1, 90, 25,
   'Give coding assistants clear context, constraints, and verification criteria.',
   $lesson$Effective AI requests state the task, relevant context, expected inputs and outputs, constraints, and acceptance criteria. Ask for code that fits existing conventions. Treat generated output as a proposal: inspect the diff, test edge cases, and verify behavior.$lesson$,
   jsonb_build_array('Write a bounded prompt for a small coding task.', 'Include constraints, acceptance criteria, and a verification plan.')),
  ('lesson-ai-2', 'mod-ai', 'Lesson 2: Context Engineering & Iterative AI Workflows', 'context-engineering-iterative-ai-workflows', 2, 90, 25,
   'Provide focused context and break AI-assisted work into verifiable steps.',
   $lesson$Share only relevant files, conventions, and examples. For broad tasks, ask for a plan and implement one small slice at a time. State non-goals explicitly. Never include secrets, personal data, or confidential content in prompts.$lesson$,
   jsonb_build_array('Build a task brief with context, constraints, and non-goals.', 'Define one focused check for each implementation step.')),
  ('lesson-ai-3', 'mod-ai', 'Lesson 3: Verification, Security & Responsible Use', 'ai-verification-security-responsible-use', 3, 100, 30,
   'Review generated changes for correctness, security, accessibility, and scope.',
   $lesson$Review every changed line and check authorization, input handling, accessibility, dependencies, and scope. Run the narrowest useful tests and compare results with acceptance criteria. Do not send credentials or confidential data to unapproved tools.$lesson$,
   jsonb_build_array('Create a review checklist that covers behavior and security.', 'Verify each item and report incomplete checks.'))
ON CONFLICT (id) DO NOTHING;

-- Update only tutorial_steps so rerunning this seed preserves admin-authored lesson content.
UPDATE public.lessons AS lesson
SET tutorial_steps = tutorial.steps
FROM (VALUES
  ('lesson-html-1', jsonb_build_array('Start with the document skeleton: doctype, html, head, and body.', 'Add one page topic with a heading, then group supporting text into paragraphs.', 'Use emphasis for meaning and connect a descriptive link to a real destination.')),
  ('lesson-html-2', jsonb_build_array('List the information the form needs to collect.', 'Choose suitable controls and connect each label using matching for and id attributes.', 'Add name attributes and native constraints, then test valid and invalid submissions.')),
  ('lesson-html-3', jsonb_build_array('Outline the page as header, navigation, main content, and footer.', 'Use article or section for related content and keep headings in logical order.', 'Add useful image alternatives and verify links make sense without styling.')),
  ('lesson-html-4', jsonb_build_array('Group related controls with fieldset and legend, and choose suitable input types.', 'Add constraints and test empty, malformed, and boundary values.', 'Use picture or srcset for responsive images and add captions when media needs them.')),
  ('lesson-css-1', jsonb_build_array('Change content size, padding, border, and margin one at a time.', 'Apply box-sizing: border-box and compare the rendered width.', 'Create competing rules, inspect which wins, and simplify selectors.')),
  ('lesson-css-2', jsonb_build_array('Set the parent to display: flex and identify its main axis.', 'Use justify-content, align-items, and gap for layout and spacing.', 'Resize the preview, enable wrapping if needed, and check item order.')),
  ('lesson-css-3', jsonb_build_array('Sketch the content columns and choose Grid when rows and columns matter.', 'Use repeat with minmax to define flexible tracks and a consistent gap.', 'Test narrow and wide widths plus long labels; add breakpoints when content needs them.')),
  ('lesson-css-4', jsonb_build_array('Define reusable color, spacing, and radius properties on :root.', 'Add visible hover, focus-visible, active, and disabled states.', 'Respect prefers-reduced-motion and check contrast and keyboard focus.')),
  ('lesson-js-1', jsonb_build_array('Use const for stable bindings and let for reassigned values.', 'Choose strings, numbers, booleans, arrays, and objects to model character data.', 'Render the values, update one from an event, and inspect missing-data behavior.')),
  ('lesson-js-2', jsonb_build_array('Write the rules as steps: choose a secret, read a guess, compare, and report.', 'Handle invalid input and update attempts only after valid guesses.', 'Test low, high, correct, exhausted, and reset paths; extract repeated logic.')),
  ('lesson-js-3', jsonb_build_array('Define the function contract: input, output, and invalid-input behavior.', 'Convert scores, filter invalid values, and define the empty-list result.', 'Test normal, empty, single-value, and malformed inputs without the DOM.')),
  ('lesson-js-4', jsonb_build_array('Model each quest with a stable id and the properties the interface needs.', 'Use filter and map to derive display data without mutating the source.', 'Sort a copy, render the result, and show a useful no-match state.')),
  ('lesson-dom-1', jsonb_build_array('Trigger a request from a user action and show a loading state.', 'Await fetch, check response.ok, and parse JSON after success.', 'Render the result and show a useful failure message; test success and failure.')),
  ('lesson-dom-2', jsonb_build_array('Create elements with createElement and put user text in textContent.', 'Add one listener to the list parent and find the activated control from the event target.', 'Remove the matching row and test with items added after listener setup.')),
  ('lesson-dom-3', jsonb_build_array('Represent loading, success, empty results, and failure separately.', 'Validate the response status and data shape before rendering.', 'Use AbortController for stale requests and distinguish aborts from real errors.')),
  ('lesson-react-1', jsonb_build_array('Split the interface into a function component that returns valid JSX.', 'Pass changing labels and values through props instead of hard-coding them.', 'Add state, update it from an event, and observe the rendered result.')),
  ('lesson-react-2', jsonb_build_array('Create input state and update it through onChange.', 'Prevent form reload, validate trimmed input, and update collections immutably.', 'Derive filtered items and counts, use stable keys, and show an empty state.')),
  ('lesson-react-3', jsonb_build_array('Use an effect for network synchronization and include reactive dependencies.', 'Track loading and error states, check the response, and store returned data.', 'Abort requests during cleanup and move presentation into a component using props.')),
  ('lesson-ai-1', jsonb_build_array('State the goal, relevant context, expected behavior, and constraints.', 'Turn the request into acceptance criteria that can be checked.', 'Review the generated diff, run a focused test, and clarify missed assumptions.')),
  ('lesson-ai-2', jsonb_build_array('Provide relevant conventions, files, examples, and current behavior.', 'List non-goals and excluded sensitive information; request a plan for broad work.', 'Implement one small slice, inspect its diff, and run its check before continuing.')),
  ('lesson-ai-3', jsonb_build_array('Compare every changed line with requested behavior and remove unrelated edits.', 'Review authorization, validation, accessibility, dependencies, and sensitive data handling.', 'Run focused tests and record any remaining uncertainty before shipping.'))
) AS tutorial(id, steps)
WHERE lesson.id = tutorial.id;
