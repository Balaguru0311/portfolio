
import React from 'react';

const About = () => {
  return (
    <section
      name="about"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 flex items-center py-24"
    >
      <div className="max-w-[1100px] w-full mx-auto px-6 sm:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">
          <div>
            <p className="text-4xl sm:text-5xl font-bold inline-block border-b-4 border-pink-600 pb-2">
              About Me
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#ccd6f6] mt-8 leading-snug">
              Building responsive, reusable and user-friendly web experiences.
            </h2>
          </div>

          <div className="space-y-5 text-[#8892b0] leading-relaxed text-base sm:text-lg">
            <p>
              I'm Balasubiramani, a Frontend Developer with 4.5 years of
              experience focused on React.js development. I have worked on
              developing and maintaining web application interfaces across
              different business domains.
            </p>

            <p>
              My experience includes building reusable React components,
              developing responsive layouts, integrating REST APIs and
              managing application state using Redux and Context API. I work
              with JavaScript (ES6+), TypeScript and modern UI libraries to
              create maintainable frontend applications.
            </p>

            <p>
              I also have experience collaborating with backend developers,
              designers and QA teams, investigating UI issues, validating
              browser behavior and improving frontend performance.
            </p>

            <p>
              Alongside professional work, I build independent projects to
              strengthen my skills and explore practical application
              development.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14">
          <div className="border border-[#233554] rounded-lg p-5">
            <p className="text-3xl font-bold text-pink-500">4.5 Years</p>
            <p className="text-[#8892b0] mt-2">Frontend Development</p>
          </div>

          <div className="border border-[#233554] rounded-lg p-5">
            <p className="text-3xl font-bold text-pink-500">React.js</p>
            <p className="text-[#8892b0] mt-2">Primary Frontend Technology</p>
          </div>

          <div className="border border-[#233554] rounded-lg p-5">
            <p className="text-3xl font-bold text-pink-500">Responsive UI</p>
            <p className="text-[#8892b0] mt-2">Web Application Development</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
