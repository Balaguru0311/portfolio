
import React from 'react';

import agragaImage from '../assets/agraga.png';
import digitalImage from '../assets/Digital.png';
import codeupImage from '../assets/Codeup.png';
import freightcoreImage from '../assets/FreightCore.png';
import ecommerceImage from '../assets/Ecommerce.png';
import cricscoreImage from '../assets/CricScorePro.png';

const projects = [
  {
    title: 'CricScore – Cricket Scoring Application',
    type: 'Personal Project',
    category: 'Sports Web Application',
    image: cricscoreImage,
    description:
      'Developed a cricket scoring application to manage matches, teams and players, with ball-by-ball scoring and match scorecards.',
    highlights: [
      'Match setup and team management',
      'Player selection and management',
      'Ball-by-ball scoring and scorecards',
    ],
    technologies: ['React.js', 'Tailwind CSS'],
    note: 'The live link is an earlier prototype. A newer version is currently under development.',
    demo: 'https://cricscorepro.netlify.app/',
  },
  {
    title: 'Digital Marketing Website',
    type: 'Personal Project',
    category: 'Digital Marketing Website',
    image: digitalImage,
    description:
      'Independently developed a digital marketing website with responsive page layouts and a modern frontend user interface.',
    highlights: [
      'Responsive website layouts',
      'Frontend page implementation',
      'Consistent visual presentation',
    ],
    technologies: ['React.js'],
    demo: 'https://tecezes.netlify.app/',
  },
  {
    title: 'FreightCore Logistics',
    type: 'Personal Project',
    category: 'Logistics Website Concept',
    image: freightcoreImage,
    description:
      'Created a logistics website concept focused on presenting freight services, shipment visibility concepts and logistics network information through a modern business-oriented interface.',
    highlights: [
      'Freight service presentation',
      'Shipment visibility concepts',
      'Network and performance sections',
    ],
    technologies: ['Next.js', 'React.js', 'Tailwind CSS'],
    demo: 'https://freightcore-logistics-teal.vercel.app/',
  },
  {
    title: 'E-commerce Application',
    type: 'Personal Project',
    category: 'E-commerce Frontend',
    image: ecommerceImage,
    description:
      'Developed an e-commerce frontend with reusable components for browsing products, exploring categories and managing shopping cart items.',
    highlights: [
      'Product listing and browsing',
      'Category-based product navigation',
      'Shopping cart functionality',
    ],
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
    demo: 'https://e-commerce-alpha-snowy-50.vercel.app/',
  },
  {
    title: 'Agraga Website',
    type: 'Company Project',
    category: 'Business Website',
    image: agragaImage,
    description:
      'A professional website project included as part of my company experience, demonstrating frontend website implementation using core web technologies.',
    highlights: [
      'Frontend website development',
      'HTML, CSS and JavaScript implementation',
      'Responsive user interface',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    demo: 'https://agraga.com',
  },
  {
    title: 'Codeup Website',
    type: 'Company Project',
    category: 'Company Website',
    image: codeupImage,
    description:
      'A company website project showcasing my professional frontend development experience and implementation of responsive website interfaces.',
    highlights: [
      'Frontend website development',
      'HTML, CSS and JavaScript implementation',
      'Responsive page layouts',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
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
            Projects
          </p>

          <p className="text-[#8892b0] mt-5 max-w-2xl leading-relaxed">
            Explore a selection of my personal projects and professional
            project experience, highlighting frontend development, React.js
            applications, responsive interfaces and modern web technologies.
            Company projects are presented as experience highlights; their
            source code is confidential.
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
                  decoding="async"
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

                <div className="mt-5">
                  <h4 className="text-sm font-semibold text-[#ccd6f6] mb-2">
                    Key Features
                  </h4>

                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-[#8892b0]"
                      >
                        <span className="text-pink-500 mt-0.5">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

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

                {project.note && (
                  <p className="text-xs text-[#8892b0] leading-relaxed mt-4">
                    {project.note}
                  </p>
                )}

                <div className="mt-6">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} website`}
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
