
import React from 'react';

const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Core web technologies used to build responsive interfaces.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js',
    ],
  },
  {
    title: 'React & State Management',
    description: 'Building component-based applications and managing UI state.',
    skills: [
      'React Hooks',
      'React Router',
      'Context API',
      'Redux Toolkit',
      'Lazy Loading',
      'Code Splitting',
    ],
  },
  {
    title: 'UI & Styling',
    description: 'Creating consistent layouts and responsive user experiences.',
    skills: [
      'Material UI (MUI)',
      'Tailwind CSS',
      'React Bootstrap',
      'Styled Components',
      'Responsive Design',
    ],
  },
  {
    title: 'API Integration',
    description: 'Connecting frontend interfaces with backend services.',
    skills: [
      'REST APIs',
      'Asynchronous Operations',
      'Error Handling',
      'Authentication',
      'Form Validation',
    ],
  },
  {
    title: 'Development & Debugging',
    description: 'Diagnosing issues and improving frontend quality.',
    skills: [
      'Chrome DevTools',
      'Browser Debugging',
      'Cross-Browser Testing',
      'Performance Optimization',
    ],
  },
  {
    title: 'Tools & Deployment',
    description: 'Version control, build tools and deployment workflows.',
    skills: [
      'Git',
      'GitHub',
      'Vite',
      'GitHub Actions',
      'Netlify',
      'Basic Docker',
    ],
  },
];

const Skills = () => {
  return (
    <section
      name="skills"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-24"
    >
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
        <div className="mb-10">
          <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
            Technical Skills
          </p>

          <p className="text-[#8892b0] mt-5 max-w-2xl leading-relaxed">
            Technologies and tools I have used in frontend development,
            application maintenance and independent projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-[#112240] border border-[#233554] rounded-lg p-6 hover:border-pink-500/70 transition-colors"
            >
              <h3 className="text-xl font-semibold text-[#ccd6f6] mb-3">
                {group.title}
              </h3>

              <p className="text-sm text-[#8892b0] leading-relaxed mb-5">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-gray-200 bg-[#0a192f] border border-[#233554] rounded px-3 py-2"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
