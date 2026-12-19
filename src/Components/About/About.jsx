import React from "react";
import AboutImg from "../../assets/avatar-chiling.png";
import { IoArrowForward } from "react-icons/io5";
const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80" src={AboutImg} alt="about img" />

          <ul>
            <div data-aos="zoom-in">
              <div className="flex gap-3 py-4">
                <IoArrowForward size={30} className="mt-1" />
                <span className="w-[35rem]">
                  <h1 className="text-xl md:text-2xl font-semibold leading-tight">
                    React Developer
                  </h1>
                  <p className="text-sm md:text-md leading-tight">
                    With 5 years of professional experience in frontend development, I specialize in building modern, scalable, and high-performance web applications using React.js and JavaScript. I have hands-on experience developing reusable components, creating interactive user interfaces, integrating REST APIs, and transforming complex requirements into intuitive digital experiences. I focus on writing clean, maintainable code while ensuring application performance, accessibility, and cross-browser compatibility. I enjoy solving challenging frontend problems, optimizing existing applications, and continuously exploring modern React development practices.
                  </p>
                </span>
              </div>
            </div>
            <div data-aos="zoom-in">
              <div className="flex gap-3 py-4">
                <IoArrowForward size={30} className="mt-1" />
                <span className="w-[35rem]">
                  <h1 className="text-xl md:text-2xl font-semibold leading-tight">
                    FrontEnd Developer
                  </h1>
                  <p className="text-sm md:text-md leading-tight">
                    With 5 years of professional experience in frontend development, I specialize in creating visually appealing, accessible, and pixel-perfect web experiences. I have hands-on experience translating Figma, Adobe XD, and Photoshop designs into production-ready interfaces using HTML5, CSS3, JavaScript, React.js, Tailwind CSS, Bootstrap, and Material UI. My experience extends to responsive web development, UI customization, performance optimization, and frontend engineering. I have independently designed and implemented GitHub-based frontend deployment pipelines and continuously enhanced CI/CD workflows with smart test execution. I also leverage AI-powered tools such as Claude AI, GitHub Copilot, and Playwright to improve development and testing workflows.
                  </p>
                </span>
              </div>
            </div>
            <div data-aos="zoom-in">
              {" "}
              <div className="flex gap-3 py-4">
                <IoArrowForward size={30} className="mt-1" />
                <span className="w-[35rem]">
                  <h1 className="text-xl md:text-2xl font-semibold leading-tight">
                    AEM FrontEnd Developer (AEM Author Dev)
                  </h1>
                  <p className="text-sm md:text-md leading-tight">
                    With 5 years of professional experience in frontend development, including hands-on work with Adobe Experience Manager (AEM), I specialize in developing, customizing, and maintaining interactive web experiences. My experience includes AEM page development, component customization, modifying existing components, client library integration, and JSON-driven content rendering. I have developed interactive map components with hover functionality and responsive content delivery for desktop and mobile platforms. I work with HTML5, CSS3, JavaScript, React.js, Bootstrap, and AEM authoring capabilities to transform design requirements into reusable and user-friendly digital experiences.
                  </p>
                </span>
              </div>
            </div>

            <div data-aos="zoom-in">
              {" "}
              <div className="flex gap-3 py-4">
                <IoArrowForward size={30} className="mt-1" />
                <span className="w-[35rem]">
                  <h1 className="text-xl md:text-2xl font-semibold leading-tight">
                    Engineering, Automation & Innovation
                  </h1>
                  <p className="text-sm md:text-md leading-tight">
                    With 5 years of professional experience in frontend engineering, I am passionate about engineering efficiency, automation, and continuous improvement. I have independently designed and implemented frontend deployment pipelines using GitHub and continuously enhanced CI/CD workflows with smart test execution. I also contribute to strengthening application security through API payload integrity validation and related protection measures. I actively leverage AI-powered development tools, including Claude AI and GitHub Copilot, alongside Playwright for debugging, testing, and improving development workflows. I enjoy solving complex technical challenges, optimizing application performance, mentoring developers, and collaborating with cross-functional teams to deliver reliable, scalable, and high-quality software solutions.
                  </p>
                </span>
              </div>
            </div>

          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
