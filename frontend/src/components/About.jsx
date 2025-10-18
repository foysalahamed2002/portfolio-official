import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { SiMongodb,SiMysql,SiExpress, SiReact,SiWordpress,SiPhp,SiJavascript,SiNextdotjs } from "react-icons/si"; // Import React Icons
import { FaFlutter } from "react-icons/fa6";
import { FaLaravel,FaGithub  } from "react-icons/fa";
import uiuLogo from '../../public/assets/images/ins-logo.png';
<FaLaravel />

function About() {
        const [hover, setHover] = useState(false);
        const [isOpen, setIsOpen] = useState(false);
        const currentYear = new Date().getFullYear();

        const experiences = [
    {
      institution: "National Institute of Techonology",
      position: "Computer Science and Engineering",
    //   cgpa: "3.98 / 4.00",
      duration: "2020 - 2024",
      logo: "uiuLogo" // You can replace with actual logo
    },
    // Add more experiences here
  ];
  return (
    <div>
    <div>
        <section className="flex flex-col justify-between h-screen">
            <header className="z-10 pointer-events-none flex items-center justify-between w-full px-4 mt-4 max-w-screen-xl mx-auto">
                <Link to="/">
                    <h2 className="logo-header">
                        FoysalAhamed <span className="text">._</span>
                    </h2>
                </Link>
            </header>
        <div className="absolute inset-0 hidden md:block" id="wrapper-canvas" />
                   <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: "url('./assets/images/foysal-website-hero.png')",
                            height: 700,
                        }}
                    >
                        {/* Dark overlay for better text readability */}
                        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
                    </div>
            <div className="flex -mt-10 hero-section  relative">
                <div className="w-full px-4 max-w-screen-xl mx-auto">
                    <path d="M314.899 203.5L314.899 349.43L162.5 209.053M314.899 203.5L283.037 203.586M314.899 203.5L337.881 203.586L381 171.109L314.899 171.109M162.5 209.053L118.044 170.96L157.5 171.109M162.5 209.053L65.5 301.465L20.5595 301.465L137.482 189.156M200.5 171.109L283.037 96.5L283.037 171.109M200.5 171.109L283.037 171.109M200.5 171.109L157.5 171.109M283.037 203.586L210.846 203.123L283.037 271.086L283.037 203.586ZM283.037 171.109L314.899 171.109M157.5 171.109L316.135 20.4322L314.899 171.109" stroke="url(#paint0_linear)" strokeWidth={10}>
                        <defs>
                            <linearGradient id="paint0_linear" x1="205.549" y1="20.019" x2="204.338" y2="342.461" gradientunits="userSpaceOnUse">
                                <stop stopColor="#1595B6">
                                    <stop offset={1} stopColor="#1595B6" stopOpacity={0}>
                                    </stop></stop></linearGradient>
                        </defs>
                        <div className="relative ml-4 sm:ml-12 md:ml-12">
                            <h1 className="about-title pointer-events-none text-start title text-4xl md:text-[64px] font-['Spartan'] mr-55">
                                About Me
                            </h1>
                            <p className="about-heading-title pointer-events-none aboutBtn text-start my-4 md:my-8">
                            I'm a Full Stack web developer who is passionate about making error-free websites with 100% client satisfaction. I have a passion for learning and sharing my knowledge with others as publicly as possible. I love to solve real-world problems.
                            I'am strategic, goal-oriented, and always work with an end goal in mind.
                            </p>
                            <br />
                        </div>
                    </path>
                </div>
            </div>
           
                  <div className="top-skills-icons w-full px-4 max-w-screen-xl mx-auto hero-section  relative" style={{ display: "flex", gap: "20px" }}>
                     {/* laravel Icon */}
                     <div className="react-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">Laravel</div>
                          <FaLaravel  style={{ color: "#ff0000", fontSize: "50px" }} />
                          <h2 style={{ color: "#ff0000" }}>L</h2>
                      </div>
                        {/* php Icon */}
                     <div className="react-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">Php</div>
                          <SiPhp   style={{ color: "#484C89", fontSize: "50px" }} />
                          <h2 style={{ color: "#484C89" }}>P</h2>
                      </div>
                       {/* Express.js Icon */}
                       <div className="express-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">Express.JS</div>
                          <SiExpress style={{ color: "#FFFFFF", fontSize: "50px" }} />
                          <h2 style={{ color: "#FFFFFF" }}>E</h2>
                      </div>
                       {/* Next.js Icon */}
                       <div className="express-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">Next.JS</div>
                          <SiNextdotjs style={{ color: "#000000ff", fontSize: "50px" }} />
                          <h2 style={{ color: "#000000ff" }}>N</h2>
                      </div>
                       {/* Flutter  Icon */}
                       <div className="express-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">Flutter </div>
                          <FaFlutter  style={{ color: "#31b7f6ff", fontSize: "50px" }} />
                          <h2 style={{ color: "#31b7f6ff" }}>F</h2>
                      </div>
                      {/* MongoDB Icon */}
                      <div className="mongodb-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">MongoDB</div>
                          <SiMongodb style={{ color: "#47A248", fontSize: "50px" }} />
                          <h2 style={{ color: "#47A248" }}>M</h2>
                      </div>
                       {/* MySql Icon */}
                       <div className="mongodb-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">MySql</div>
                          <SiMysql  style={{ color: "#ed6002", fontSize: "50px" }} />
                          <h2 style={{ color: "#ed6002" }}>M</h2>
                      </div>
                       {/* js Icon */}
                       <div className="react-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">JS</div>
                          <SiJavascript  style={{ color: "#fff200", fontSize: "50px" }} />
                          <h2 style={{ color: "#fff200" }}>J</h2>
                      </div>
                      {/* React.js Icon */}
                      <div className="react-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">React.JS</div>
                          <SiReact style={{ color: "#61DAFB", fontSize: "50px" }} />
                          <h2 style={{ color: "#61DAFB" }}>R</h2>
                      </div>
                      {/* wordpress Icon */}
                      <div className="react-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">WordPress</div>
                          <SiWordpress style={{ color: "#fff", fontSize: "50px" }} />
                          <h2 style={{ color: "#fff" }}>W</h2>
                      </div>
                      {/* wordpress Icon */}
                      <div className="react-icon" style={{ textAlign: "center" }}>
                          <div className="tooltip">Github</div>
                          <FaGithub  style={{ color: "#fff", fontSize: "50px" }} />
                          <h2 style={{ color: "#fff" }}>G</h2>
                      </div>
                  </div>
        </section>
          <section className="max-w-screen-xl  mx-auto px-8 pb-12  mt-0" id='connect'>
      <h2 
        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-2 border-[#1788ae] rounded-md"
        style={{
          color: "white",
          borderColor: "rgb(112, 33, 186)",
        }}
      >
       Education
      </h2>
      <br />
      
      {/* Experience Cards */}
      <div className="space-y-6 mt-0 ">
        {experiences.map((exp, index) => (
          <div 
            key={index}
            className="bg-[#0a0a1a] border-2 rounded-md overflow-hidden hover:border-purple-500 transition-all duration-300"
            style={{
              borderColor: "rgb(112, 33, 186)",
             
            }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between p-6 md:p-8">
              {/* Left: Logo */}
              {/* <div className="flex items-center mb-4 md:mb-0 md:w-1/4">
                <div className="w-24 h-24   flex items-center justify-center p-3"> */}
                  {/* Replace with actual logo image */}
                  {/* <div className="text-orange-500 font-bold text-2xl border-4 border-orange-500 rounded-full w-20 h-20 flex items-center justify-center"> */}
                    {/* {exp.logo} */}
                     {/* <img
                                        className="relative max-w-[10px]  w- rounded-md"
                                        src="./assets/images/ins-logo.png"
                                        alt="Glowing Laptop"
                                    /> */}
                  {/* </div>
                </div>
              </div> */}

              {/* Middle: Institution & Position */}
             <div className="flex-1 md:px-8  text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">
                     &nbsp;&nbsp;{exp.institution}
                </h3>
                <p className="text-gray-300 text-lg">
                  {exp.position}
                </p>
              </div>

              {/* Right: CGPA */}
              <div className="mt-4 md:mt-0 md:w-1/4 text-center md:text-right">
                <div className="inline-block">
                  <p className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">Duration</p>
                  <p className="text-gray-300 text-lg">
                    {exp.duration}   &nbsp;&nbsp;
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
        
   

      {/* footer */}
        <footer className="flex flex-col items-center pb-10">
            <p className="text-xs text-gray-300">Foysal Ahamed © {currentYear}</p>
            <br />
            <ul className="mx-auto flex items-center justify-center gap-6 text-[#b0b2c3]">
                <li>
                    <a href="https://www.linkedin.com/in/foysal-ahamed-8015a4275/" target="_blank">
                        <svg className="w-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                            <path fill="currentColor" d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                        </svg>
                    </a>
                </li>

                <li>
                    <a href="https://x.com/foysalahamed365" target="_blank">
                        <svg className="w-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <path fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                        </svg>
                    </a>
                </li>
                <li>
                    <a href="milto:foysalahamed.dev@gmail.com" target="_blank">
                        <svg className="w-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <path fill="currentColor" d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
                        </svg>
                    </a>
                </li>
            </ul>
        </footer>
    </div>

</div>
  )
}

export default About