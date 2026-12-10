
import React from 'react';

const About = () => {
  return (
    <section
      name="about"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 flex items-center py-24"
    >
      <div className="max-w-[1100px] w-full mx-auto px-6 sm:px-8">

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">

          {/* Section heading */}
          <div>
            <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
              About Me
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#ccd6f6] mt-8 leading-snug">
              Turning ideas into practical and maintainable frontend solutions.
            </h2>
          </div>

          {/* About content */}
          <div className="space-y-5 text-[#8892b0] leading-relaxed text-base sm:text-lg">

            <p>
              I'm Balasubiramani, a frontend developer passionate about
              creating intuitive and reliable web applications. Throughout
              my professional experience, I have worked on web application
              interfaces across different business domains.
            </p>

            <p>
              I focus on building reusable React components and organizing
              frontend code into maintainable structures. My technical
              experience includes JavaScript (ES6+), TypeScript, Redux,
              Context API, REST API integration and responsive UI development.
            </p>

            <p>
              I value writing clean code, understanding application
              requirements and solving frontend challenges. I also enjoy
              working closely with backend developers, designers and QA
              teams to deliver consistent user experiences.
            </p>

            <p>
              Beyond professional projects, I continue exploring and building
              personal applications to strengthen my React skills and apply
              what I learn to practical development scenarios.
            </p>

          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14">

          <div className="bg-[#112240] border border-[#233554] rounded-lg p-5 hover:border-pink-500/70 transition-colors">
            <p className="text-3xl font-bold text-pink-500">
              4.5 Years
            </p>
            <p className="text-[#8892b0] mt-2">
              Frontend Development Experience
            </p>
          </div>

          <div className="bg-[#112240] border border-[#233554] rounded-lg p-5 hover:border-pink-500/70 transition-colors">
            <p className="text-3xl font-bold text-pink-500">
              React.js
            </p>
            <p className="text-[#8892b0] mt-2">
              Primary Frontend Technology
            </p>
          </div>

          <div className="bg-[#112240] border border-[#233554] rounded-lg p-5 hover:border-pink-500/70 transition-colors">
            <p className="text-3xl font-bold text-pink-500">
              Responsive UI
            </p>
            <p className="text-[#8892b0] mt-2">
              Web Application Development
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
