import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function Index() {
    const [hover, setHover] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const currentYear = new Date().getFullYear();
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
                        <path d="M314.516 203.174L314.516 349.104L162.117 208.727M314.516 203.174L282.653 203.26M314.516 203.174L337.498 203.26L380.617 170.782L314.516 170.782M162.117 208.727L117.661 170.634L157.117 170.782M162.117 208.727L65.1165 301.139L20.176 301.139L137.099 188.83M200.117 170.782L282.653 96.1739L282.653 170.782M200.117 170.782L282.653 170.782M200.117 170.782L157.117 170.782M282.653 203.26L210.462 202.796L282.653 270.76L282.653 203.26ZM282.653 170.782L314.516 170.782M157.117 170.782L315.751 20.1061L314.516 170.782" stroke="currentColor" strokeWidth={10}>
                            <div className="flex gap-4 pointer-events-auto">
                                <a href="#connect">
                                    <h1 >Say Hello</h1>
                                </a>
                                <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="undefined" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path fill="currentColor" fill-opacity="0" stroke-dasharray="48" stroke-dashoffset="48" d="M17 9v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="48;0" /><animate fill="freeze" attributeName="fill-opacity" begin="0.8s" dur="0.15s" values="0;0.3" /></path><path stroke-dasharray="14" stroke-dashoffset="14" d="M17 14H20C20.55 14 21 13.55 21 13V10C21 9.45 20.55 9 20 9H17"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.6s" dur="0.2s" values="14;28" /></path></g><mask id="lineMdCoffeeTwotoneLoop0"><path fill="none" stroke="#fff" stroke-width="2" d="M8 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M12 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M16 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4"><animateMotion calcMode="linear" dur="3s" path="M0 0v-8" repeatCount="indefinite" /></path></mask><rect width="24" height="0" y="7" fill="currentColor" mask="url(#lineMdCoffeeTwotoneLoop0)"><animate fill="freeze" attributeName="y" begin="0.8s" dur="0.6s" values="7;2" /><animate fill="freeze" attributeName="height" begin="0.8s" dur="0.6s" values="0;5" /></rect></svg>
                            </div>
                        </path>
                    </header>
                    <div className="absolute inset-0 hidden md:block" id="wrapper-canvas" />
                    <div className="flex -mt-10 relative">
                        <div className="w-full px-4 max-w-screen-xl mx-auto">
                            <path d="M314.899 203.5L314.899 349.43L162.5 209.053M314.899 203.5L283.037 203.586M314.899 203.5L337.881 203.586L381 171.109L314.899 171.109M162.5 209.053L118.044 170.96L157.5 171.109M162.5 209.053L65.5 301.465L20.5595 301.465L137.482 189.156M200.5 171.109L283.037 96.5L283.037 171.109M200.5 171.109L283.037 171.109M200.5 171.109L157.5 171.109M283.037 203.586L210.846 203.123L283.037 271.086L283.037 203.586ZM283.037 171.109L314.899 171.109M157.5 171.109L316.135 20.4322L314.899 171.109" stroke="url(#paint0_linear)" strokeWidth={10}>
                                <defs>
                                    <linearGradient id="paint0_linear" x1="205.549" y1="20.019" x2="204.338" y2="342.461" gradientunits="userSpaceOnUse">
                                        <stop stopColor="#1595B6">
                                            <stop offset={1} stopColor="#1595B6" stopOpacity={0}>
                                            </stop></stop></linearGradient>
                                </defs>
                                <div className="relative ml-4 sm:ml-12 md:ml-12">
                                    <h1 className="heading-title pointer-events-none text-center title text-4xl md:text-[64px] font-['Spartan'] mr-55">
                                        Foysal Ahamed
                                    </h1>
                                    <p className="elementor-heading-title pointer-events-none aboutBtn text-center  my-4 md:my-8">
                                        Web Developer
                                    </p>
                                    <div className="flex aboutBtn justify-center items-center">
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


                                    <div className="flex aboutBtn justify-center items-center min-h-screen">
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
                    {/* Modal */}
                    {/* {isOpen && (
                        <div class="about-me">
                            <div class="about-me-text">
                                <h2 class="about-me-title">ABOUT ME</h2>
                                <p class="about-me-detail">
                                    I help business owners and busy web developers to design &
                                    develop creative websites that fits their vision and attracts
                                    the visitors to stay for ever. Technologies and tools that I use
                                    to create such awesome websites.
                                </p>

                                <ul class="about-me-detail">
                                    <li>#javascript</li>
                                    <li>#react.js</li>
                                    <li>#redux</li>
                                    <li>#node.js</li>
                                    <li>#express.js</li>
                                    <li>#mongoDB</li>
                                    <li>#mongoose</li>
                                    <li>#cloudinary</li>
                                    <li>#ejs</li>
                                    <li>#html</li>
                                    <li>#css</li>
                                    <li>#sass</li>
                                    <li>#bootstrap</li>
                                    <li>#tailwind</li>
                                    <li>#git</li>
                                    <li>#github</li>
                                    <li>#aws</li>
                                    <li>#terminal</li>
                                    <li>#adobeXD</li>
                                    <li>#figma</li>
                                </ul>

                                <div class="top-skills">
                                    <h2 class="mern">MERN STACK</h2>

                                    <div class="top-skills-icons">
                                        <div class="mongodb-icon">
                                            <div class="tooltip">mongoDB</div>

                                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="#47A248"
                                                stroke="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="">
                                                <path
                                                    d="M17.18 9.518c-1.263-5.56-4.242-7.387-4.562-8.086C12.266.939 11.885 0 11.885 0c-.002.019-.004.031-.005.049v.013h-.001c-.002.015-.003.025-.004.039v.015h-.002c0 .01-.002.018-.002.026v.026h-.003c-.001.008-.001.018-.003.025v.021h-.002c0 .007 0 .015-.002.021v.02h-.002c0 .01-.001.022-.002.032v.002c-.003.017-.006.034-.009.05v.008h-.002c-.001.004-.003.008-.003.012v.017h-.003v.022h-.005v.018h-.005v.021h-.004v.019h-.004v.017h-.006v.014h-.004v.018h-.004v.014h-.005v.013H11.8v.015h-.004c-.001.001-.001.003-.001.004v.01h-.003c-.001.002-.001.004-.001.006v.006h-.002c-.001.003-.002.008-.002.01-.003.007-.007.014-.01.021v.002c-.002.002-.004.005-.005.007v.008h-.004v.008h-.005v.008h-.003v.01h-.006v.014h-.004v.004h-.004v.008h-.004v.011h-.004v.008h-.006v.011h-.004v.008h-.005v.008h-.003v.01h-.005v.008h-.004v.006h-.004v.008h-.006V.76h-.004v.006h-.005v.008h-.004v.011h-.005v.004h-.003v.008h-.006v.004h-.004v.01h-.004v.004h-.004v.008h-.005v.006h-.003l-.002.004v.004h-.002c-.001.002-.002.002-.002.004v.001h-.001c-.001.003-.002.005-.004.007v.003h-.001c-.005.006-.008.012-.012.018v.001c-.002.002-.007.006-.009.01v.002h-.001c-.001.001-.003.002-.003.003v.003h-.002l-.003.003v.001h-.001c0 .001-.002.002-.003.004v.004h-.003l-.002.002v.002h-.002c0 .002-.002.002-.002.003v.003h-.004c0 .001-.001.002-.002.003V.92h-.003v.004h-.004V.93h-.004v.008h-.005V.93h-.005v.004h-.004V.94h-.005v.008h-.005v.004h-.004v.006h-.004v.004h-.004V.97h-.006v.004h-.004V.98h-.005v.004h-.004v.005h-.005v.01h-.002v.004h-.006v.005h-.004v.002h-.004v.004h-.005v.01h-.004v.004h-.005v.004h-.004v.006h-.005v.004h-.005v.004h-.004v.004h-.004v.01h-.004v.005h-.006v.004h-.004v.004h-.005v.006h-.004v.004h-.005v.007h-.004v.004h-.006V1.1h-.002v.004h-.004v.004h-.005v.004h-.004v.006h-.005v.004h-.003c-.001.001-.001.002-.001.002v.002h-.002l-.004.004s-.002.002-.004.003v.006h-.004v.005h-.004v.004h-.004v.004h-.003l-.003.003v.003h-.002l-.002.002v.003h-.002c-.005.006-.007.01-.014.016-.002.002-.008.007-.012.01-.012.008-.027.021-.039.032-.008.005-.016.012-.022.017v.001h-.001c-.016.013-.031.025-.049.039v.001c-.024.02-.047.039-.074.062V1.34h-.002c-.057.047-.117.1-.186.159V1.5h-.001c-.169.148-.37.338-.595.568l-.015.015-.004.004C9 3.494 6.857 6.426 6.631 11.164c-.02.392-.016.773.006 1.144v.009c.109 1.867.695 3.461 1.428 4.756v.001c.292.516.607.985.926 1.405v.001c1.102 1.455 2.227 2.317 2.514 2.526.441 1.023.4 2.779.4 2.779l.644.215s-.131-1.701.053-2.522c.057-.257.192-.476.349-.662.106-.075.42-.301.797-.645.018-.019.028-.036.044-.054 1.521-1.418 4.362-4.91 3.388-10.599z">
                                                </path>
                                            </svg>
                                            <h2 style="color: #47a248">M</h2>
                                        </div>

                                        <div class="express-icon">
                                            <div class="tooltip">Express.JS</div>

                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="50" height="50">
                                                <g fill="#ffff">
                                                    <path
                                                        d="M32 24.795c-1.164.296-1.884.013-2.53-.957l-4.594-6.356-.664-.88-5.365 7.257c-.613.873-1.256 1.253-2.4.944l6.87-9.222-6.396-8.33c1.1-.214 1.86-.105 2.535.88l4.765 6.435 4.8-6.4c.615-.873 1.276-1.205 2.38-.883l-2.48 3.288-3.36 4.375c-.4.5-.345.842.023 1.325L32 24.795zM.008 15.427l.562-2.764C2.1 7.193 8.37 4.92 12.694 8.3c2.527 1.988 3.155 4.8 3.03 7.95H1.48c-.214 5.67 3.867 9.092 9.07 7.346 1.825-.613 2.9-2.042 3.438-3.83.273-.896.725-1.036 1.567-.78-.43 2.236-1.4 4.104-3.45 5.273-3.063 1.75-7.435 1.184-9.735-1.248C1 21.6.434 19.812.18 17.9c-.04-.316-.12-.617-.18-.92q.008-.776.008-1.552zm1.498-.38h12.872c-.084-4.1-2.637-7.012-6.126-7.037-3.83-.03-6.58 2.813-6.746 7.037z" />
                                                </g>
                                            </svg>
                                            <h2>E</h2>
                                        </div>

                                        <div class="react-icon">
                                            <div class="tooltip">React.JS</div>

                                            <svg width="50" height="50" viewBox="175.7 78 490.6 436.9" xmlns="http://www.w3.org/2000/svg">
                                                <g fill="#61dafb">
                                                    <path
                                                        d="m666.3 296.5c0-32.5-40.7-63.3-103.1-82.4 14.4-63.6 8-114.2-20.2-130.4-6.5-3.8-14.1-5.6-22.4-5.6v22.3c4.6 0 8.3.9 11.4 2.6 13.6 7.8 19.5 37.5 14.9 75.7-1.1 9.4-2.9 19.3-5.1 29.4-19.6-4.8-41-8.5-63.5-10.9-13.5-18.5-27.5-35.3-41.6-50 32.6-30.3 63.2-46.9 84-46.9v-22.3c-27.5 0-63.5 19.6-99.9 53.6-36.4-33.8-72.4-53.2-99.9-53.2v22.3c20.7 0 51.4 16.5 84 46.6-14 14.7-28 31.4-41.3 49.9-22.6 2.4-44 6.1-63.6 11-2.3-10-4-19.7-5.2-29-4.7-38.2 1.1-67.9 14.6-75.8 3-1.8 6.9-2.6 11.5-2.6v-22.3c-8.4 0-16 1.8-22.6 5.6-28.1 16.2-34.4 66.7-19.9 130.1-62.2 19.2-102.7 49.9-102.7 82.3 0 32.5 40.7 63.3 103.1 82.4-14.4 63.6-8 114.2 20.2 130.4 6.5 3.8 14.1 5.6 22.5 5.6 27.5 0 63.5-19.6 99.9-53.6 36.4 33.8 72.4 53.2 99.9 53.2 8.4 0 16-1.8 22.6-5.6 28.1-16.2 34.4-66.7 19.9-130.1 62-19.1 102.5-49.9 102.5-82.3zm-130.2-66.7c-3.7 12.9-8.3 26.2-13.5 39.5-4.1-8-8.4-16-13.1-24-4.6-8-9.5-15.8-14.4-23.4 14.2 2.1 27.9 4.7 41 7.9zm-45.8 106.5c-7.8 13.5-15.8 26.3-24.1 38.2-14.9 1.3-30 2-45.2 2-15.1 0-30.2-.7-45-1.9-8.3-11.9-16.4-24.6-24.2-38-7.6-13.1-14.5-26.4-20.8-39.8 6.2-13.4 13.2-26.8 20.7-39.9 7.8-13.5 15.8-26.3 24.1-38.2 14.9-1.3 30-2 45.2-2 15.1 0 30.2.7 45 1.9 8.3 11.9 16.4 24.6 24.2 38 7.6 13.1 14.5 26.4 20.8 39.8-6.3 13.4-13.2 26.8-20.7 39.9zm32.3-13c5.4 13.4 10 26.8 13.8 39.8-13.1 3.2-26.9 5.9-41.2 8 4.9-7.7 9.8-15.6 14.4-23.7 4.6-8 8.9-16.1 13-24.1zm-101.4 106.7c-9.3-9.6-18.6-20.3-27.8-32 9 .4 18.2.7 27.5.7 9.4 0 18.7-.2 27.8-.7-9 11.7-18.3 22.4-27.5 32zm-74.4-58.9c-14.2-2.1-27.9-4.7-41-7.9 3.7-12.9 8.3-26.2 13.5-39.5 4.1 8 8.4 16 13.1 24s9.5 15.8 14.4 23.4zm73.9-208.1c9.3 9.6 18.6 20.3 27.8 32-9-.4-18.2-.7-27.5-.7-9.4 0-18.7.2-27.8.7 9-11.7 18.3-22.4 27.5-32zm-74 58.9c-4.9 7.7-9.8 15.6-14.4 23.7-4.6 8-8.9 16-13 24-5.4-13.4-10-26.8-13.8-39.8 13.1-3.1 26.9-5.8 41.2-7.9zm-90.5 125.2c-35.4-15.1-58.3-34.9-58.3-50.6s22.9-35.6 58.3-50.6c8.6-3.7 18-7 27.7-10.1 5.7 19.6 13.2 40 22.5 60.9-9.2 20.8-16.6 41.1-22.2 60.6-9.9-3.1-19.3-6.5-28-10.2zm53.8 142.9c-13.6-7.8-19.5-37.5-14.9-75.7 1.1-9.4 2.9-19.3 5.1-29.4 19.6 4.8 41 8.5 63.5 10.9 13.5 18.5 27.5 35.3 41.6 50-32.6 30.3-63.2 46.9-84 46.9-4.5-.1-8.3-1-11.3-2.7zm237.2-76.2c4.7 38.2-1.1 67.9-14.6 75.8-3 1.8-6.9 2.6-11.5 2.6-20.7 0-51.4-16.5-84-46.6 14-14.7 28-31.4 41.3-49.9 22.6-2.4 44-6.1 63.6-11 2.3 10.1 4.1 19.8 5.2 29.1zm38.5-66.7c-8.6 3.7-18 7-27.7 10.1-5.7-19.6-13.2-40-22.5-60.9 9.2-20.8 16.6-41.1 22.2-60.6 9.9 3.1 19.3 6.5 28.1 10.2 35.4 15.1 58.3 34.9 58.3 50.6-.1 15.7-23 35.6-58.4 50.6z">
                                                    </path>
                                                    <circle cx="420.9" cy="296.5" r="45.7"></circle>
                                                </g>
                                            </svg>
                                            <h2 style="color: #61dafb">R</h2>
                                        </div>

                                        <div class="node-icon">
                                            <div class="tooltip">Node.JS</div>

                                            <svg width="50" height="50" viewBox="0 0 256 282" xmlns="http://www.w3.org/2000/svg"
                                                preserveAspectRatio="xMinYMin meet">
                                                <g fill="#8CC84B">
                                                    <path
                                                        d="M116.504 3.58c6.962-3.985 16.03-4.003 22.986 0 34.995 19.774 70.001 39.517 104.99 59.303 6.581 3.707 10.983 11.031 10.916 18.614v118.968c.049 7.897-4.788 15.396-11.731 19.019-34.88 19.665-69.742 39.354-104.616 59.019-7.106 4.063-16.356 3.75-23.24-.646-10.457-6.062-20.932-12.094-31.39-18.15-2.137-1.274-4.546-2.288-6.055-4.36 1.334-1.798 3.719-2.022 5.657-2.807 4.365-1.388 8.374-3.616 12.384-5.778 1.014-.694 2.252-.428 3.224.193 8.942 5.127 17.805 10.403 26.777 15.481 1.914 1.105 3.852-.362 5.488-1.274 34.228-19.345 68.498-38.617 102.72-57.968 1.268-.61 1.969-1.956 1.866-3.345.024-39.245.006-78.497.012-117.742.145-1.576-.767-3.025-2.192-3.67-34.759-19.575-69.5-39.18-104.253-58.76a3.621 3.621 0 0 0-4.094-.006C91.2 39.257 56.465 58.88 21.712 78.454c-1.42.646-2.373 2.071-2.204 3.653.006 39.245 0 78.497 0 117.748a3.329 3.329 0 0 0 1.89 3.303c9.274 5.259 18.56 10.481 27.84 15.722 5.228 2.814 11.647 4.486 17.407 2.33 5.083-1.823 8.646-7.01 8.549-12.407.048-39.016-.024-78.038.036-117.048-.127-1.732 1.516-3.163 3.2-3 4.456-.03 8.918-.06 13.374.012 1.86-.042 3.14 1.823 2.91 3.568-.018 39.263.048 78.527-.03 117.79.012 10.464-4.287 21.85-13.966 26.97-11.924 6.177-26.662 4.867-38.442-1.056-10.198-5.09-19.93-11.097-29.947-16.55C5.368 215.886.555 208.357.604 200.466V81.497c-.073-7.74 4.504-15.197 11.29-18.85C46.768 42.966 81.636 23.27 116.504 3.58z">
                                                    </path>
                                                    <path
                                                        d="M146.928 85.99c15.21-.979 31.493-.58 45.18 6.913 10.597 5.742 16.472 17.793 16.659 29.566-.296 1.588-1.956 2.464-3.472 2.355-4.413-.006-8.827.06-13.24-.03-1.872.072-2.96-1.654-3.195-3.309-1.268-5.633-4.34-11.212-9.642-13.929-8.139-4.075-17.576-3.87-26.451-3.785-6.479.344-13.446.905-18.935 4.715-4.214 2.886-5.494 8.712-3.99 13.404 1.418 3.369 5.307 4.456 8.489 5.458 18.33 4.794 37.754 4.317 55.734 10.626 7.444 2.572 14.726 7.572 17.274 15.366 3.333 10.446 1.872 22.932-5.56 31.318-6.027 6.901-14.805 10.657-23.56 12.697-11.647 2.597-23.734 2.663-35.562 1.51-11.122-1.268-22.696-4.19-31.282-11.768-7.342-6.375-10.928-16.308-10.572-25.895.085-1.619 1.697-2.748 3.248-2.615 4.444-.036 8.888-.048 13.332.006 1.775-.127 3.091 1.407 3.182 3.08.82 5.367 2.837 11 7.517 14.182 9.032 5.827 20.365 5.428 30.707 5.591 8.568-.38 18.186-.495 25.178-6.158 3.689-3.23 4.782-8.634 3.785-13.283-1.08-3.925-5.186-5.754-8.712-6.95-18.095-5.724-37.736-3.647-55.656-10.12-7.275-2.571-14.31-7.432-17.105-14.906-3.9-10.578-2.113-23.662 6.098-31.765 8.006-8.06 19.563-11.164 30.551-12.275z">
                                                    </path>
                                                </g>
                                            </svg>
                                            <h2 style="color: #8cc84b">N</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )} */}
                    <div className="relative self-center after:content-[''] after:absolute after:w-[2px] after:h-5 after:bg-[#444] after:left-1/2 after:-translate-x-1/2 after:top-[100px]">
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
                        <a href="https://github.com/Foysals/inventory_management_system" className="flex w-full relative justify-center sm:justify-start">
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
                                        src="./assets/images/HisaabTrack1.png"
                                        alt="Glowing Laptop"
                                    />
                                </div>
                                {/* <img className="max-w-[400px] w-full mr-auto relative z-10 drop-shadow-[0_0px_60px_rgba(59,130,246,0.6)]" src="./assets/images/HisaabTrack1.png" alt /> */}
                                <span className="flex group-hover:-top-14 ease-jump duration-200 text-black bg-[#ffe578] sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2">
                                    HisaabTrack/github
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </div>
                        </a>
                        <div className="w-full">
                            <h3 className="text-[#ffff] font-bold text-2xl md:text-4xl">
                                HisaabTrack
                            </h3>
                            <span className="text-[#459bd5] text-base md:text-lg">(A inventory Management System)</span>
                            <p className="project-description mt-2">
                                A fully automated system for tracking stock levels, product management, and sales reporting.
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
                                    #css
                                </li>
                                <li className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">
                                    #javascript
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
                        <a href="https://github.com/Foysals/cms" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
                            {/* <div className="flex flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200 sm:ml-auto">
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
                                <span className="flex group-hover:-top-14 ease-jump duration-200 text-black bg-[#ffe578] sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2">
                                    Company Management System/github
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </div> */}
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
                                {/* <img className="max-w-[400px] w-full mr-auto relative z-10 drop-shadow-[0_0px_60px_rgba(59,130,246,0.6)]" src="./assets/images/HisaabTrack1.png" alt /> */}
                                <span className="flex group-hover:-top-14 ease-jump duration-200 text-black bg-[#ffe578] sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2">
                                    TaskVault/github
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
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
                                    src="./assets/images/ecom.png"
                                    alt="Glowing Laptop"
                                />
                                <span className="flex group-hover:-top-14 ease-jump duration-200 bg-[#fc815c] sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2">
                                ecommerce/github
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
                                E-Bazar
                            </h3>
                            <span className="text-[#fc815c] text-base md:text-lg">(A Ecommerce Platfrom)</span>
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
                            <h3 className="text-[#ffe578] font-bold text-2xl md:text-4xl">
                                TaskVault
                            </h3>
                            <span className="text-[#ffe578] text-base md:text-lg">(A Work Tracker Platform)</span>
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
                        <a href="https://github.com/Foysals/inventory_management_system" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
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
                                <span className="flex group-hover:-top-14 ease-jump duration-200 text-black bg-[#ffe578] sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2">
                                    TaskVault/github
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </div>
                        </a>
                    </div>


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
                </section>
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
