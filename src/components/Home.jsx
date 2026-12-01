
import React from 'react';
import { HiArrowNarrowRight } from 'react-icons/hi';
import { Link } from 'react-scroll';

const RESUME_URL =
  'https://drive.google.com/file/d/1DJhgBBgzS4mcgWNVYOvIXTaot38e3ZUN/view?usp=sharing';

const Home = () => {
  return (
    <section
      name="home"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300"
    >
      <div className="max-w-[1100px] min-h-screen mx-auto px-6 sm:px-8 flex flex-col justify-center py-28">
        <p className="text-pink-500 font-semibold tracking-widest uppercase mb-4">
          Hi, I'm
        </p>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-[#ccd6f6] leading-tight">
          Balasubiramani G
        </h1>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#8892b0] mt-3 leading-tight">
          React.js Frontend Developer
        </h2>

        <p className="text-[#8892b0] text-base sm:text-lg leading-relaxed py-6 max-w-[760px]">
          Frontend Developer with 4.5 years of experience building responsive
          and maintainable web applications using React.js, JavaScript,
          TypeScript and modern UI technologies. I enjoy creating reusable
          components, integrating REST APIs and turning ideas into reliable
          user experiences.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-2">
          <Link
            to="work"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer"
          >
            <button
              type="button"
              className="w-full sm:w-auto text-white group border-2 border-pink-600 bg-pink-600 px-6 py-3 flex items-center justify-center hover:bg-pink-700 hover:border-pink-700 transition"
            >
              View Projects
              <HiArrowNarrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto"
          >
            <button
              type="button"
              className="w-full text-white border-2 border-[#8892b0] px-6 py-3 hover:border-pink-500 hover:text-pink-500 transition"
            >
              Download Resume
            </button>
          </a>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer w-full sm:w-auto"
          >
            <button
              type="button"
              className="w-full text-white border-2 border-[#8892b0] px-6 py-3 hover:border-pink-500 hover:text-pink-500 transition"
            >
              Contact Me
            </button>
          </Link>
        </div>

        <p className="text-sm text-[#8892b0] mt-8">
          Open to React.js frontend opportunities and freelance website
          development.
        </p>
      </div>
    </section>
  );
};

export default Home;
