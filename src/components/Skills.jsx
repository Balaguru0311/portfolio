
import React from 'react';

const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Core technologies for developing modern web interfaces.',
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
    description: 'Building reusable components and managing application state.',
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
    description: 'Developing responsive layouts and consistent user interfaces.',
    skills: [
      'Material UI (MUI)',
      'Tailwind CSS',
      'React Bootstrap',
      'Responsive Design',
    ],
  },
  {
    title: 'API Integration',
    description: 'Connecting frontend applications with backend services.',
    skills: [
      'REST APIs',
      'Asynchronous Operations',
      'Error Handling',
      'Form Validation',
    ],
  },
  {
    title: 'Development & Debugging',
    description: 'Debugging applications and improving frontend quality.',
    skills: [
      'Chrome DevTools',
      'Browser Debugging',
      'Cross-Browser Testing',
      'Performance Optimization',
    ],
  },
  {
    title: 'Tools & Deployment',
    description: 'Tools used for source control, development and deployment.',
    skills: [
      'Git',
      'GitHub',
      'Vite',
      'Netlify',
    ],
  },
];

const additionalSkills = [
  {
    name: 'Next.js',
    description: 'React framework fundamentals',
  },
  {
    name: 'Node.js',
    description: 'Backend development fundamentals',
  },
  {
    name: 'Express.js',
    description: 'REST API development basics',
  },
  {
    name: 'MongoDB',
    description: 'Database and CRUD fundamentals',
  },
  {
    name: 'Firebase',
    description: 'Authentication and Firestore basics',
  },
];

const Skills = () => {
  return (
    <section
      name="skills"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-24"
    >
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8">

        {/* Main Skills */}
        <div className="mb-10">
          <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
            Technical Skills
          </p>

          <p className="text-[#8892b0] mt-5 max-w-2xl leading-relaxed">
            Technologies and tools I have used to build, maintain and
            improve responsive web applications across professional
            and personal projects.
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

        {/* Additional Exposure */}
        <div className="mt-16">
          <div className="mb-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#ccd6f6]">
              Additional Exposure
            </h2>

            <p className="text-[#8892b0] mt-3 max-w-2xl leading-relaxed">
              Basic knowledge of backend technologies and full-stack
              development concepts through independent learning and projects.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-[#112240] border border-[#233554] rounded-lg p-5 hover:border-pink-500/70 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[#ccd6f6]">
                    {skill.name}
                  </h3>

                  <span className="text-xs text-pink-400 border border-pink-500/30 rounded px-2 py-1 whitespace-nowrap">
                    Basic
                  </span>
                </div>

                <p className="text-sm text-[#8892b0] mt-3">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
