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
