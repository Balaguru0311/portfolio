
import React from 'react';

const experiences = [
  {
    company: 'Alten Calsoft Labs (India) Pvt. Ltd.',
    role: 'Senior Software Engineer',
    duration: 'Apr 2025 – Oct 2025',
    responsibilities: [
      'Developed React.js interfaces for a Medical Device Management System, including device workflows and monitoring views.',
      'Built reusable UI components for data tables, filters and dashboard elements.',
      'Integrated REST APIs and handled asynchronous operations and application state.',
      'Used browser developer tools to debug issues and improve rendering performance.',
      'Collaborated with backend developers and QA teams to resolve issues and deliver frontend enhancements.',
    ],
    technologies: ['React.js', 'JavaScript', 'REST APIs'],
  },
  {
    company: 'Code Up Global Solutions Pvt. Ltd.',
    role: 'Programmer Analyst',
    duration: 'Jan 2023 – Nov 2024',
    responsibilities: [
      'Developed React.js applications using reusable components and a modular frontend structure.',
      'Integrated REST APIs and managed application state using Redux.',
      'Built responsive user interfaces using Tailwind CSS and React Bootstrap.',
      'Debugged UI issues and performed cross-browser validation to improve application quality.',
      'Collaborated with the team on code reviews and deployment support.',
    ],
    technologies: ['React.js', 'JavaScript', 'Redux', 'Tailwind CSS', 'React Bootstrap', 'REST APIs'],
  },
  {
    company: 'PLC Technologies',
    role: 'Front-End Developer',
    duration: 'Dec 2020 – Sep 2022',
    responsibilities: [
      'Developed React.js modules for enterprise web applications.',
      'Created responsive user interfaces using HTML, CSS and Bootstrap.',
      'Integrated REST APIs in collaboration with backend developers.',
      'Improved UI usability and implemented frontend enhancements based on project requirements.',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'REST APIs'],
  },
];

const Experience = () => {
  return (
    <section
      name="experience"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-24"
    >
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
        <div className="mb-12">
          <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
            Professional Experience
          </p>

          <p className="text-[#8892b0] mt-5 max-w-2xl leading-relaxed">
            My professional experience in building responsive web applications,
            developing reusable React components and integrating frontend
            applications with REST APIs.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-[#233554]" />

          <div className="space-y-10">
            {experiences.map((experience) => (
              <article
                key={experience.company}
                className="relative pl-8 sm:pl-12"
              >
                <span className="absolute left-0 top-2 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-pink-600 border-4 border-[#0a192f] ring-2 ring-pink-600/30" />

                <div className="bg-[#112240] border border-[#233554] rounded-xl p-5 sm:p-7 shadow-lg shadow-black/20 hover:border-pink-500/70 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#ccd6f6]">
                        {experience.role}
                      </h3>

                      <p className="text-pink-400 font-semibold mt-1">
                        {experience.company}
                      </p>
                    </div>

                    <span className="text-sm text-[#8892b0] bg-[#0a192f] border border-[#233554] rounded-md px-3 py-1.5 w-fit whitespace-nowrap">
                      {experience.duration}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 list-disc pl-5 text-sm sm:text-base text-[#a8b2d1] leading-relaxed">
                    {experience.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="text-xs sm:text-sm text-gray-300 bg-[#0a192f] border border-[#233554] rounded px-2.5 py-1.5"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
