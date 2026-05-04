import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { AiFillPlaySquare  } from "react-icons/ai";

function Index() {
    const [hover, setHover] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const currentYear = new Date().getFullYear();

      const experiences = [
    {
      institution: "Wiki Tech Bd",
      position: "Junior Software Engineer",
      duration: "January 2026 - Present",
    },
     {
      institution: "Moulik Solutions",
      position: "Junior Web Developer",
      duration: "January 2025 - December 2025",
      logo: "UIU" 
    },
  ];

  const education = [
    {
      institution: "National Institute of Technology",
      position: "Computer Science and Engineering",
      duration: "January 2021 - December 2025",
    },
  ];

    return (
        <div>
            <div>
                <section className="flex flex-col justify-between h-screen relative overflow-hidden">
                    {/* Hero Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="/assets/images/foysal-website-hero.png"
                            alt="Hero Background"
                            className="w-full h-full object-cover object-center"
                            style={{ filter: 'grayscale(30%)' }}
                        />
                        {/* Dark gradient overlay for text readability */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: 'linear-gradient(to right, rgba(5,5,15,0.88) 0%, rgba(5,5,15,0.70) 50%, rgba(5,5,15,0.45) 100%)',
                            }}
                        />
                    </div>
                    <header className="z-10 pointer-events-none flex items-center justify-between w-full px-4 mt-4 max-w-screen-xl mx-auto">
                        <Link to="/">
                            <h2 className="logo-header">
                                FoysalAhamed <span className="text">.</span>
                            </h2>
                        </Link>
                        {/* <path d="M314.516 203.174L314.516 349.104L162.117 208.727M314.516 203.174L282.653 203.26M314.516 203.174L337.498 203.26L380.617 170.782L314.516 170.782M162.117 208.727L117.661 170.634L157.117 170.782M162.117 208.727L65.1165 301.139L20.176 301.139L137.099 188.83M200.117 170.782L282.653 96.1739L282.653 170.782M200.117 170.782L282.653 170.782M200.117 170.782L157.117 170.782M282.653 203.26L210.462 202.796L282.653 270.76L282.653 203.26ZM282.653 170.782L314.516 170.782M157.117 170.782L315.751 20.1061L314.516 170.782" stroke="currentColor" strokeWidth={10}>
                            <div className="flex gap-4 pointer-events-auto">
                                <a href="#connect">
                                    <h1 >Say Hello</h1>
                                </a>
                                <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="undefined" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path fill="currentColor" fill-opacity="0" stroke-dasharray="48" stroke-dashoffset="48" d="M17 9v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="48;0" /><animate fill="freeze" attributeName="fill-opacity" begin="0.8s" dur="0.15s" values="0;0.3" /></path><path stroke-dasharray="14" stroke-dashoffset="14" d="M17 14H20C20.55 14 21 13.55 21 13V10C21 9.45 20.55 9 20 9H17"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.6s" dur="0.2s" values="14;28" /></path></g><mask id="lineMdCoffeeTwotoneLoop0"><path fill="none" stroke="#fff" stroke-width="2" d="M8 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M12 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M16 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4"><animateMotion calcMode="linear" dur="3s" path="M0 0v-8" repeatCount="indefinite" /></path></mask><rect width="24" height="0" y="7" fill="currentColor" mask="url(#lineMdCoffeeTwotoneLoop0)"><animate fill="freeze" attributeName="y" begin="0.8s" dur="0.6s" values="7;2" /><animate fill="freeze" attributeName="height" begin="0.8s" dur="0.6s" values="0;5" /></rect></svg>
                            </div>
                        </path> */}
                    </header>
                    <div className="absolute inset-0 hidden md:block" id="wrapper-canvas" />

                    <div className="flex -mt-10 relative z-10">
                        <div className="w-full px-4 max-w-screen-xl mx-auto">
                            <path d="M314.899 203.5L314.899 349.43L162.5 209.053M314.899 203.5L283.037 203.586M314.899 203.5L337.881 203.586L381 171.109L314.899 171.109M162.5 209.053L118.044 170.96L157.5 171.109M162.5 209.053L65.5 301.465L20.5595 301.465L137.482 189.156M200.5 171.109L283.037 96.5L283.037 171.109M200.5 171.109L283.037 171.109M200.5 171.109L157.5 171.109M283.037 203.586L210.846 203.123L283.037 271.086L283.037 203.586ZM283.037 171.109L314.899 171.109M157.5 171.109L316.135 20.4322L314.899 171.109" stroke="url(#paint0_linear)" strokeWidth={10}>
                                <defs>
                                    <linearGradient id="paint0_linear" x1="205.549" y1="20.019" x2="204.338" y2="342.461" gradientunits="userSpaceOnUse">
                                        <stop stopColor="#1595B6">
                                            <stop offset={1} stopColor="#1595B6" stopOpacity={0}>
                                            </stop></stop></linearGradient>
                                </defs>
                                <div className="relative ml-4 sm:ml-12 md:ml-12">
                                    <h1 className="pointer-events-none text-left title text-4xl md:text-[64px] font-['Spartan']">
                                        Foysal Ahamed
                                    </h1>
                                    <p className="elementor-heading-title pointer-events-none aboutBtn text-left my-4 md:my-8">
                                        Software Developer
                                    </p>
                                    <div className="flex aboutBtn justify-start items-center">
                                        <ul className="flex space-x-4 text-[#b0b2c3] ">
                                            <li>
                                                <Link to="https://github.com/Foysals/Foysals" target="_blank">
                                                    <svg className="w-5 h-5 hover:text-white text-sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                        <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.49v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.52 9.52 0 0 1 12 6.8c.85.004 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85v2.75c0 .27.16.58.67.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10Z" clipRule="evenodd" />
                                                    </svg>
                                                </Link>
                                            </li>
                                            &nbsp;
                                            &nbsp;
                                            <li>
                                                <a href="https://www.linkedin.com/in/foysal-ahamed-8015a4275/" target="_blank">
                                                    <svg className="w-5 h-5 hover:text-white text-sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                                                        <path fill="currentColor" d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                                                    </svg>
                                                </a>
                                            </li>
                                            &nbsp;
                                            &nbsp;
                                            <li>
                                                <a href="https://x.com/foysalahamed365" target="_blank">
                                                    <svg className="w-5 h-5 hover:text-white " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                        <path fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                    </svg>
                                                </a>
                                            </li>
                                            &nbsp;
                                            &nbsp;
                                            <li>
                                                <a href="mailto:foysalahamed.dev@gmail.com" target="_blank">
                                                    <svg className="w-5 h-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                        <path fill="currentColor" d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
                                                    </svg>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <br />


                                    <div className="flex aboutBtn justify-start items-center min-h-screen">
                                        {/* <button className="bg-[#4595eb]  py-2 px-5 rounded font-extrabold bg-gradient-to-l from-[#1595b6] to-[#1f2667e6] relative hover:scale-110 ease-in-out duration-100 group">
                                            About Me
                                            <svg xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:svg="http://www.w3.org/2000/svg" xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" version="1.1" x="0px" y="0px" width={44} height={44} viewBox="0 0 100 100" className="absolute top-1/2 -translate-y-1/2 -right-7 group-hover:-right-8 ease-in-out duration-100">
                                                <g transform="translate(0,-952.36218)">
                                                    <path style={{ textIndent: 0, textTransform: 'none', direction: 'ltr', blockProgression: 'tb', baselineShift: 'baseline', color: '#000000', enableBackground: 'accumulate' }} d="m 88.999835,1002.3621 c 0,-0.4628 -0.2799,-1.0773 -0.5639,-1.3755 l -15.9997,-17.00026 c -0.747,-0.7723 -1.9572,-0.8618 -2.8281,-0.078 -0.7786,0.7007 -0.798,2.0673 -0.078,2.8282 l 12.8435,13.62516 -69.37347,0 c -1.1046,0 -2,0.8954 -2,2 0,1.1046 0.8954,2.0001 2,2.0001 l 69.37347,0 -12.8435,13.6252 c -0.7199,0.7608 -0.6688,2.0938 0.078,2.8281 0.7885,0.7752 2.0925,0.7062 2.8281,-0.078 l 15.9997,-17.0002 c 0.4701,-0.4611 0.556,-0.9052 0.5639,-1.3748 z" fill="#fff" fillOpacity={1} stroke="white" strokeWidth={2} marker="none" visibility="visible" display="inline" overflow="visible" />
                                                </g>
                                            </svg>
                                        </button> */}
                                        <Link to="/about">
                                            <button
                                                className="py-2 px-5 rounded font-extrabold relative hover:scale-110 ease-in-out duration-100 group"
                                                style={{
                                                    background: "linear-gradient(to left,rgb(43, 13, 57),rgb(112, 33, 186))",
                                                }}

                                            >
                                                About Me
                                                <svg
                                                    xmlns:dc="http://purl.org/dc/elements/1.1/"
                                                    xmlns:cc="http://creativecommons.org/ns#"
                                                    xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
                                                    xmlns:svg="http://www.w3.org/2000/svg"
                                                    xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
                                                    xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
                                                    version="1.1"
                                                    x="0px"
                                                    y="0px"
                                                    width={44}
                                                    height={44}
                                                    viewBox="0 0 100 100"
                                                    className="absolute top-1/2 -translate-y-1/2 -right-7 group-hover:-right-8 ease-in-out duration-100"
                                                >
                                                    <g transform="translate(0,-952.36218)">
                                                        <path
                                                            style={{
                                                                textIndent: 0,
                                                                textTransform: "none",
                                                                direction: "ltr",
                                                                blockProgression: "tb",
                                                                baselineShift: "baseline",
                                                                color: "#000000",
                                                                enableBackground: "accumulate",
                                                            }}
                                                            d="m 88.999835,1002.3621 c 0,-0.4628 -0.2799,-1.0773 -0.5639,-1.3755 l -15.9997,-17.00026 c -0.747,-0.7723 -1.9572,-0.8618 -2.8281,-0.078 -0.7786,0.7007 -0.798,2.0673 -0.078,2.8282 l 12.8435,13.62516 -69.37347,0 c -1.1046,0 -2,0.8954 -2,2 0,1.1046 0.8954,2.0001 2,2.0001 l 69.37347,0 -12.8435,13.6252 c -0.7199,0.7608 -0.6688,2.0938 0.078,2.8281 0.7885,0.7752 2.0925,0.7062 2.8281,-0.078 l 15.9997,-17.0002 c 0.4701,-0.4611 0.556,-0.9052 0.5639,-1.3748 z"
                                                            fill="#fff"
                                                            fillOpacity={1}
                                                            stroke="white"
                                                            strokeWidth={2}
                                                            marker="none"
                                                            visibility="visible"
                                                            display="inline"
                                                            overflow="visible"
                                                        />
                                                    </g>
                                                </svg>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </path>
                        </div>


                    </div>
                    <div className="relative self-center z-10 after:content-[''] after:absolute after:w-[2px] after:h-5 after:bg-[#444] after:left-1/2 after:-translate-x-1/2 after:top-[100px]">
                        <a href="#work">
                            <button className="py-2 px-5 rounded font-extrabold bg-gradient-to-l relative hover:scale-110 ease-in-out duration-100 group mb-20"
                                style={{
                                    background: "linear-gradient(to left,rgb(43, 13, 57),rgb(112, 33, 186))",
                                }}
                            >
                                Recent Works
                                <svg xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:svg="http://www.w3.org/2000/svg" xmlns="http://www.w3.org/2000/svg" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" version="1.1" x="0px" y="0px" width={44} height={44} viewBox="0 0 100 100" className="absolute rotate-90 left-1/2 -translate-x-1/2 top-11 group-hover:top-12 ease-in-out duration-100">
                                    <g transform="translate(0,-952.36218)">
                                        <path style={{ textIndent: 0, textTransform: 'none', direction: 'ltr', blockProgression: 'tb', baselineShift: 'baseline', color: '#000000', enableBackground: 'accumulate' }} d="m 88.999835,1002.3621 c 0,-0.4628 -0.2799,-1.0773 -0.5639,-1.3755 l -15.9997,-17.00026 c -0.747,-0.7723 -1.9572,-0.8618 -2.8281,-0.078 -0.7786,0.7007 -0.798,2.0673 -0.078,2.8282 l 12.8435,13.62516 -69.37347,0 c -1.1046,0 -2,0.8954 -2,2 0,1.1046 0.8954,2.0001 2,2.0001 l 69.37347,0 -12.8435,13.6252 c -0.7199,0.7608 -0.6688,2.0938 0.078,2.8281 0.7885,0.7752 2.0925,0.7062 2.8281,-0.078 l 15.9997,-17.0002 c 0.4701,-0.4611 0.556,-0.9052 0.5639,-1.3748 z" fill="#fff" fillOpacity={1} stroke="white" strokeWidth={2} marker="none" visibility="visible" display="inline" overflow="visible" />
                                    </g>
                                </svg>
                            </button>
                        </a>
                    </div>
                </section>
                <section className="max-w-screen-xl mx-auto px-4 relative pb-8 sm:pb-16" id='work'>
                    <h2
                        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center sm:border-b-2"
                        style={{
                            color: "white", // Set text color to white
                            borderColor: "rgb(112, 33, 186)", // Border color
                        }}
                    >
                        My Recent Works
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="h-[1px] left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#459bd5] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block"
                            style={{
                                background: "linear-gradient(to left,rgb(43, 13, 57),rgb(112, 33, 186))",
                                borderColor: "rgb(112, 33, 186)", // Border color
                            }}
                        />
                        <a href="https://park-dev.safeenforce.com/" className="flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200">
                                <div className="relative max-w-[500px] mx-auto flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full blur-sm"
                                        style={{
                                            background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))",
                                            filter: "blur(60px)", // Smoothens the glow effect
                                            zIndex: 0, // Sends the glow behind the image
                                        }}
                                    ></div>
                                    <img
                                        className="relative max-w-[450px] z-10 w-full rounded-md"
                                        src="./assets/images/safeParkingImg.png"
                                        alt="Glowing Laptop"
                                    />
                                </div>
                            </div>
                        </a>
                        <div className="w-full">
                            <h3 className="text-[#ffff] font-bold text-2xl md:text-4xl">
                                Park Happily
                            </h3>
                            <span className="text-[#459bd5] text-base md:text-lg">(UK Smart Space Inventory & Booking System)</span>
                            <br />
                            <Link to="https://parkhappily.com/" className='target="_blank"'>
                                <span className="flex gap-1 bg-[#ffe578] text-black px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    live link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <p className="project-description mt-2">
                                Park happily is a UK-based, multi-role platform designed to efficiently connect drivers (Users) seeking parking with individuals and businesses (Space Owners) who have available private parking spaces. The platform operates a SaaS/commission-based business model with three core user roles.

                            </p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #Laravel
                                </li>
                                 <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #Nextjs
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mySql
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #blade
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #tailwindCss
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
                                </li>
                                 <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #restApi
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="order-2 sm:order-1 w-full">
                            <h3 className="text-[#47afa1] font-bold text-2xl md:text-4xl">
                                Muslim Hall
                            </h3>
                            <span className="text-[#47afa1] text-base md:text-lg">(A Social media platfrom)</span>
                            <br />
                            <Link to="https://muslimhall.com/" className='target="_blank"'>
                                <span className="flex gap-1 bg-[#47afa1] text-white px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    Live link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <p className="project-description mt-2">
                                MuslimHall is a social media platform that allows users to create posts, participate in
                                contests, and publish blogs, focusing on community engagement and interactive user experience.
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #laravel
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #react.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #inertia.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mysql
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #tailwindCss
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #aws
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
                                </li>
                            </ul>
                        </div>
                        <div className="h-[1px] left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#47afa1] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block" />
                        <a href="https://muslimhall.com/" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200">
                                <div className="relative max-w-[500px] mx-auto flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full blur-sm"
                                        style={{
                                            background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))",
                                            filter: "blur(60px)", // Smoothens the glow effect
                                            zIndex: 0, // Sends the glow behind the image
                                        }}
                                    ></div>
                                    <img
                                        className="relative max-w-[450px] z-10 w-full rounded-md"
                                        src="./assets/images/muslim-hall-1.png"
                                        alt="Glowing Laptop"
                                    />
                                </div>
                            </div>
                        </a>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="h-[1px] left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#fc815c] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block" />
                        <a href="https://github.com/Foysals/E-Commerce-single-vendor" className="flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group hover:scale-105 ease-in-out sm:mr-auto duration-200">
                                <div className="absolute inset-0 rounded-full blur-sm"
                                    style={{
                                        background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))",
                                        filter: "blur(60px)", // Smoothens the glow effect
                                        zIndex: 0, // Sends the glow behind the image
                                    }}
                                ></div>
                                <img
                                    className="relative max-w-[200px] z-10 w-full rounded-md"
                                    src="./assets/images/ecom-2.gif"
                                    alt="Glowing Laptop"
                                />

                            </div>
                        </a>
                        <div className="w-full">
                            <h3 className="text-[#fc815c] font-bold text-2xl md:text-4xl">
                                E-Bazar
                            </h3>
                            <span className="text-[#fc815c] text-base md:text-lg">(A Ecommerce Platfrom)</span>
                            <br />
                            <Link to="https://github.com/Foysals/E-Commerce-single-vendor" className='target="_blank"'>
                                <span className="flex gap-1 bg-[#fc815c] px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    server side link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <p className="project-description mt-2">
                                A complete e-commerce solution for buying and selling products online with a seamless user experience.
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #laravel
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #jaquery
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #ajax
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mySql
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #bootstrap
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #css
                                </li>
                            </ul>
                        </div>
                    </div>
                     <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="order-2 sm:order-1 w-full">
                            <h3 className="text-[#47afa1] font-bold text-2xl md:text-4xl">
                                Company Management System
                            </h3>
                            <span className="text-[#47afa1] text-base md:text-lg">(A Company Management System)</span>
                            <br />
                            <Link to="http://103.158.159.202:9111/" className='target="_blank"'>
                                <span className="flex gap-1 bg-[#47afa1] text-white px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    Live link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <p className="project-description mt-2">
                                A web-based system designed to manage company members/partners, share prices, project income, and expense distribution efficiently.
                                It automates financial operations, ensuring accurate calculations and transparency.
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #react.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #laravel
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mysql
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #bootstrap
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #css
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
                                </li>
                            </ul>
                        </div>
                        <div className="h-[1px] left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#47afa1] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block" />
                        <a href="http://103.158.159.202:9111/" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200">
                                <div className="relative max-w-[500px] mx-auto flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full blur-sm"
                                        style={{
                                            background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))",
                                            filter: "blur(60px)", // Smoothens the glow effect
                                            zIndex: 0, // Sends the glow behind the image
                                        }}
                                    ></div>
                                    <img
                                        className="relative max-w-[450px] z-10 w-full rounded-md"
                                        src="./assets/images/cms.png"
                                        alt="Glowing Laptop"
                                    />
                                </div>
                            </div>
                        </a>
                    </div>
                    {/* <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="order-2 sm:order-1 w-full">
                            <h3 className="text-[#ffe578] font-bold text-2xl md:text-4xl">
                                TaskVault
                            </h3>
                            <span className="text-[#ffe578] text-base md:text-lg">(A Work Tracker Platform)</span>
                            <br />
                            <Link to="https://github.com/Foysals/Task-Management-System-" className='target="_blank"'>
                                <span className="flex gap-1 text-black bg-[#ffe578] px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    server side link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <p className="project-description mt-2">
                                A user-friendly platform for assigning, tracking, and managing tasks efficiently in an organization.
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #react.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #express.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #node.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #redux
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mongoDB
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mongoose
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #bootstrap
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #css
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
                                </li>
                            </ul>
                        </div>
                        <div className="h-[1px] left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#ffe578] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block" />
                        <a href="https://github.com/Foysals/Task-Management-System-" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200 sm:ml-auto">
                                <div className="absolute inset-0 rounded-full blur-sm"
                                    style={{
                                        background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))",
                                        filter: "blur(60px)", // Smoothens the glow effect
                                        zIndex: 0, // Sends the glow behind the image
                                    }}
                                ></div>
                                <img
                                    className="relative max-w-[400px] z-10 w-full rounded-md"
                                    src="./assets/images/taskvault.png"
                                    alt="Glowing Laptop"
                                />
                            </div>
                        </a>
                    </div> */}


                    {/* <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="h-[1px] left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#fc815c] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block" />
                        <a href="#" className="flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group hover:scale-105 ease-in-out sm:mr-auto duration-200">
                                <img className="max-w-[400px] w-full mr-auto relative z-10 drop-shadow-[0_0px_60px_rgba(59,130,246,0.6)]" src="./assets/images/pioneer-digital.webp" alt />
                                <span className="flex group-hover:-top-14 ease-jump duration-200 bg-[#fc815c] sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2">Pioneer Digital
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </div>
                        </a>
                        <div className="w-full">
                            <h3 className="text-[#fc815c] font-bold text-2xl md:text-4xl">
                                Pioneer Digital
                            </h3>
                            <span className="text-[#fc815c] text-base md:text-lg">(Digital Marketing Agency)</span>
                            <p className="text-justify text-sm md:text-base mt-2">
                                One of the featured site while working with TheBrandWick.com
                                (agency). Worked as a frontend developer to make the site
                                user-interactive and responsive.
                            </p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #react.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #express.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #node.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #swiper.js
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mongoDB
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #mongoose
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #css
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #figma
                                </li>
                            </ul>
                        </div>
                    </div> */}
                    <div className="w-[2px] hidden sm:block bg-[#1788ae] absolute top-0 bottom-0 left-1/2 -translate-x-1/2" />
                </section>
                {/* <section className="max-w-screen-xl mx-auto pb-12">
                    <h2 className="text-3xl sm:text-[40px] bg-[#111] sm:w-max relative z-10 font-bold px-4 py-2 mx-auto text-center text-[#1788ae] sm:border-2 border-[#1788ae] rounded-md">
                        What my clients are saying?
                    </h2>
                    <div className="swiper mySwiper !py-14">
                        <div className="swiper-wrapper items-center">
                            <div className="swiper-slide px-4">
                                <div className="flex flex-col md:flex-row w-full md:max-w-[800px] items-center rounded-lg p-9 shadow-[0_0px_50px_rgba(59,130,246,0.6)] cursor-grab">
                                    <img className="shrink-0 w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-full drop-shadow-[0_0px_80px_rgba(59,130,246,1)]" src="/assets/images/saatvik.webp" alt="testimonial 3" />
                                    <div className="testimonial-text ml-6 text-left pt-6 md:pt-16 relative">
                                        <p className="text-sm md:text-base mb-2">
                                            “Anurag is a talented, committed individual who will leave no
                                            stone unturned in his pursuit to provide with the best. His
                                            attention to detail and in-depth experience in the of web
                                            development is indeed commendable. He has exhibited exemplary
                                            skills in the field, and I hope to see all the great projects
                                            coming up!”
                                        </p>
                                        <h2 className="text-right text-[#459bd5] font-bold text-2xl md:text-4xl">
                                            Saatvik Nagpal
                                        </h2>
                                        <h5 className="text-right text-[#459bd5] text-base md:text-lg">
                                            Founder, EazyGrad
                                        </h5>
                                    </div>
                                </div>
                            </div>
                            <div className="swiper-slide px-4">
                                <div className="flex flex-col md:flex-row max-w-[800px] items-center rounded-lg p-9 shadow-[0_0px_50px_rgba(59,130,246,0.6)] cursor-grab">
                                    <img className="shrink-0 w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-full drop-shadow-[0_0px_80px_rgba(59,130,246,1)]" src="/assets/images/kira.webp" alt="testimonial 3" />
                                    <div className="testimonial-text ml-6 text-left pt-6 md:pt-16 relative">
                                        <p className="text-sm md:text-base mb-2">
                                            “Anurag was a wonderful developer to work with! He anticipated
                                            everything I need to consider for my website. He also went the
                                            extra mile and added details that I hadn't considered! He is
                                            helping my business grow, and I will definitely work with him
                                            again!”
                                        </p>
                                        <h2 className="text-right text-[#459bd5] font-bold text-2xl md:text-4xl">
                                            Kira Bragg
                                        </h2>
                                        <h5 className="text-right text-[#459bd5] text-base md:text-lg">
                                            English Mentor
                                        </h5>
                                    </div>
                                </div>
                            </div>
                            <div className="swiper-slide px-4">
                                <div className="flex flex-col md:flex-row max-w-[800px] items-center rounded-lg p-9 shadow-[0_0px_50px_rgba(59,130,246,0.6)] cursor-grab">
                                    <img className="shrink-0 w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-full drop-shadow-[0_0px_80px_rgba(59,130,246,1)]" src="/assets/images/Srihari.webp" alt="testimonial 3" />
                                    <div className="testimonial-text ml-6 text-left pt-6 md:pt-16 relative">
                                        <p className="text-sm md:text-base mb-2">
                                            “I worked with Anurag to make my website. I am speechless by
                                            looking at his work ethic and dedication. Working with him was
                                            the best decision I made.”
                                        </p>
                                        <h2 className="text-right text-[#459bd5] font-bold text-2xl md:text-4xl">
                                            Srihari Kestur
                                        </h2>
                                        <h5 className="text-right text-[#459bd5] text-base md:text-lg">
                                            Founder Harigurus
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-button-next" />
                        <div className="swiper-button-prev" />
                        <div className="swiper-pagination" />
                    </div>
                </section> */}
                 <section className="max-w-screen-xl mx-auto px-4 pb-12" id='connect'>
      <h2 
        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-2 border-[#1788ae] rounded-md"
        style={{
          color: "white",
          borderColor: "rgb(112, 33, 186)",
        }}
      >
        Work Experiences
      </h2>
      <br />
      
      {/* Experience Cards */}
      <div className="space-y-6 mt-8">
        {experiences.map((exp, index) => (
          <div 
            key={index}
            className="bg-[#0a0a1a] border-2 rounded-lg overflow-hidden hover:border-purple-500 transition-all duration-300"
            style={{
              borderColor: "rgb(112, 33, 186)",
            }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between p-6 md:p-8">
              {/* Left: Logo */}
              {/* <div className="flex items-center mb-4 md:mb-0 md:w-1/4">
                <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center p-3"> */}
                  {/* Replace with actual logo image */}
                  {/* <div className="text-orange-500 font-bold text-2xl border-4 border-orange-500 rounded-full w-20 h-20 flex items-center justify-center">
                    {exp.logo}
                  </div>
                </div>
              </div> */}

              {/* Middle: Institution & Position */}
              <div className="flex-1 md:px-8  text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">
                    &nbsp;&nbsp; {exp.institution}
                </h3>
                <p className="text-gray-400 text-lg">
                  &nbsp;&nbsp;{exp.position}
                </p>
                {/* <p className="text-gray-300 text-lg">
                  <AiFillPlaySquare  />
                </p> */}
              </div>

              {/* Right: CGPA */}
              <div className="mt-4 md:mt-0 md:w-1/4 text-center md:text-right">
                <div className="inline-block">
                  <p className="text-gray-400 text-sm mb-1">{ exp.duration}   &nbsp;&nbsp;</p>
                  <p className="text-4xl font-bold text-white">
                    {/* {exp.cgpa} */}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    
      {/* Certifications and Training Cards */}
     <section className="max-w-screen-xl mx-auto px-4 pb-12" id='connect'>
      <h2 
        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-2 border-[#1788ae] rounded-md"
        style={{
          color: "white",
          borderColor: "rgb(112, 33, 186)",
        }}
      >
        Certifications and Training
      </h2>
      <br />
      
      {/* Certifications and Training Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginTop: '32px' }}>
        <img
          src="/assets/images/certificate-1.png"
          style={{ width: '100%', height: '260px', objectFit: 'contain', borderRadius: '8px', transition: 'transform 0.3s' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          alt="Certificate 1"
        />
        <img
          src="/assets/images/certificate-2.png"
          style={{ width: '100%', height: '260px', objectFit: 'contain', borderRadius: '8px', transition: 'transform 0.3s' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          alt="Certificate 2"
        />
      </div>
      
    </section>

      {/* Education Cards */}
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
      <div className="space-y-6 mt-0 ">
        {education.map((exp, index) => (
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
    

                {/* <section className="max-w-screen-xl mx-auto px-4 pb-12" id='connect'>
                    <h2 className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-2 border-[#1788ae] rounded-md"
                        style={{
                            color: "white", // Set text color to white
                            borderColor: "rgb(112, 33, 186)", // Border color
                        }}
                    >
                        Let's Connect
                    </h2>
                    <br />
                    <h2 className='text-2xl text-center font-bold '>Available for select freelance opportunities !</h2>
                    <div className="flex flex-col md:flex-row items-center mt-10">
                        <div className="w-full">
                            <img src="./assets/images/coder.svg" alt="phone" />
                        </div>
                        <form className="w-full" action='https://formspree.io/f/movjlkgw' method="POST" name="contactUS" >
                            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name</label>
                            <div className="relative mb-4">
                                <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                                    <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                                    </svg>
                                </div>
                                <input type="text" id="name" name="name" className="bg-gray-50 border-2 outline-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-[#1788ae] focus:border-[#] block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" placeholder="Enter your name" />
                            </div>
                            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Email</label>
                            <div className="relative mb-4">
                                <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                                    <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
                                        <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                                        <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
                                    </svg>
                                </div>
                                <input type="text" id="email" name="email" className="bg-gray-50 border-2 outline-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-[#1788ae] focus:border-[#] block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" placeholder="demo@gmail.com" />
                            </div>
                            <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Message</label>
                            <div className="relative mb-4">
                                <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none" />
                                <textarea id="message" name="message" rows={8} className="bg-gray-50 border-2 outline-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-[#1788ae] focus:border-[#] block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" defaultValue={""} />
                            </div>
                            <button type="submit" className="w-full text-white bg-[#1788ae] hover:bg-[#1280a4] focus:ring-4 focus:ring-[#4489a0] font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none"
                                style={{
                                    color: hover ? "#000" : "white", // Text color changes on hover
                                    background: hover ? "#ffff" : "rgb(112, 33, 186)", // Background color changes on hover
                                }}
                                onMouseEnter={() => setHover(true)} // Set hover to true when mouse enters
                                onMouseLeave={() => setHover(false)} // Set hover to false when mouse leaves
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </section> */}
                <footer className="flex flex-col items-center pb-10">
                    <p className="text-xs text-gray-300">Foysal Ahamed © {currentYear}</p>
                    <br />
                    <ul className="mx-auto flex items-center justify-center gap-6 text-[#b0b2c3]">
                        <li>
                            <Link to="https://github.com/Foysals/Foysals" target="_blank">
                                <svg className="w-5 h-5 hover:text-white text-sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.49v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.52 9.52 0 0 1 12 6.8c.85.004 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85v2.75c0 .27.16.58.67.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10Z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </li>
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

export default Index
