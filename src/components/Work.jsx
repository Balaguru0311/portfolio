
import React from 'react';

import agragaImage from '../assets/agraga.png';
import digitalImage from '../assets/Digital.png';
import codeupImage from '../assets/Codeup.png';
import freightcoreImage from '../assets/FreightCore.png';
import ecommerceImage from '../assets/Ecommerce.png';
import cricscoreImage from "../assets/CricScorePro.png";

const projects = [
    {
    title: 'CricScore – Cricket Scoring Application',
    type: 'Personal Project',
    category: 'Sports Web Application',
    image: cricscoreImage,
    description:
      'Built a cricket scoring application featuring match setup, team and player management, ball-by-ball scoring and match scorecards.',
    technologies: ['React.js', 'Tailwind CSS'],
    demo: 'https://cricscorepro.netlify.app/',
  },
  {
    title: 'Digital Marketing Website',
    type: 'Personal Project',
    category: 'Digital Marketing Website',
    image: digitalImage,
    description:
      'An independently developed digital marketing website, demonstrating responsive page layouts and frontend implementation.',
    technologies: ['React.js'],
    demo: 'https://tecezes.netlify.app/',
  },
  {
    title: 'FreightCore Logistics',
    type: 'Personal Project',
    category: 'Logistics Website Concept',
    image: freightcoreImage,
    description:
      'A logistics website concept featuring freight services, shipment visibility concepts, network performance sections and a modern business-oriented user interface.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS'],
    demo: 'https://freightcore-logistics-teal.vercel.app/',
  },
  {
    title: 'E-commerce Application',
    type: 'Personal Project',
    category: 'E-commerce Frontend',
    image: ecommerceImage,
    description:
      'Developed an e-commerce frontend featuring product listings, category browsing and shopping cart functionality using reusable components.',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
    demo: 'https://e-commerce-alpha-snowy-50.vercel.app/',
  },
  {
    title: 'Agraga Website',
    type: 'Company Project',
    category: 'Business Website',
    image: agragaImage,
    description:
      'A company website project included to demonstrate professional website development experience. Source code is confidential.',
    technologies: ['HTML', 'CSS','JS','Responsive UI'],
    demo: 'https://agraga.com',
  },
  {
    title: 'Codeup Website',
    type: 'Company Project',
    category: 'Company Website',
    image: codeupImage,
    description:
      'A company website project included as part of my professional experience, demonstrating frontend development and responsive website implementation.',
    technologies: ['HTML', 'CSS','JS','Responsive UI'],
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
            A selection of professional and personal projects showcasing my
            frontend development experience, responsive UI implementation
            and React.js skills. Company projects are presented as experience
            highlights; their source code is not publicly available.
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
                    rel="noopener noreferrer"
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
