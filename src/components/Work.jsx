
import React from 'react';

import xakalImage from '../assets/Xakal.png';
import agragaImage from '../assets/agraga.png';
import digitalImage from '../assets/Digital.png';
import codeupImage from '../assets/Codeup.png';

const projects = [
  {
    title: 'Xakal App',
    type: 'Company Project',
    category: 'React.js Application',
    image: xakalImage,
    description:
      'A business application project. My portfolio presents this as professional frontend experience; company source code is not shared.',
    technologies: ['React.js', 'React Bootstrap'],
    demo: 'https://thexakal.com',
  },
  {
    title: 'Agraga Website',
    type: 'Company Project',
    category: 'Business Website',
    image: agragaImage,
    description:
      'A company website project included to demonstrate professional website development experience. Source code is confidential.',
    technologies: ['Frontend Development', 'Responsive UI'],
    demo: 'https://agraga.com',
  },
  {
    title: 'Digital Marketing Website',
    type: 'Personal Project',
    category: 'Website',
    image: digitalImage,
    description:
      'An independently developed digital marketing website, demonstrating responsive page layouts and frontend implementation.',
    technologies: ['React.js', 'CSS', 'Responsive Design'],
    demo: 'https://tecezes.netlify.app/',
  },
  {
    title: 'Codeup Website',
    type: 'Company Project',
    category: 'Company Website',
    image: codeupImage,
    description:
      'A company website project included as part of my professional experience. Company source code is not publicly shared.',
    technologies: ['Frontend Development', 'Responsive UI'],
    demo: 'https://codeupglobal.com/',
  },
];

const Work = () => {
  return (
    <section
      name="work"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-24"
    >
      <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
        <div className="mb-10">
          <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
            Featured Projects
          </p>

          <p className="text-[#8892b0] mt-5 max-w-2xl leading-relaxed">
            A selection of company and personal projects I have worked on.
            Company projects are presented as experience highlights; their
            source code is not publicly available.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-7">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-[#112240] border border-[#233554] rounded-xl overflow-hidden shadow-lg shadow-black/20 hover:border-pink-500/70 transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#172b4d]">
                <img
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs uppercase tracking-wider text-pink-400 font-semibold">
                    {project.type}
                  </span>

                  <span className="text-xs text-[#8892b0]">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#ccd6f6]">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-[#8892b0] leading-relaxed mt-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="text-xs sm:text-sm text-gray-300 bg-[#0a192f] border border-[#233554] rounded px-2.5 py-1.5"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded px-5 py-2.5 bg-pink-600 text-white font-semibold hover:bg-pink-700 transition-colors"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
