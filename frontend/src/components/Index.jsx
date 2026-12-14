import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import SkeletonImage, { LoadingText, SkeletonText } from './SkeletonImage';

function Index() {
    const [projectImagesLoading, setProjectImagesLoading] = useState({
        berryParking: true,
        muslimHall: true,
        eBazar: true,
        totalBizPos: true,
    });
    const [experienceLoading, setExperienceLoading] = useState(true);

    const updateProjectImageLoading = (project, loading) => {
        setProjectImagesLoading((current) => (
            current[project] === loading ? current : { ...current, [project]: loading }
        ));
    };

    useEffect(() => {
        const timer = window.setTimeout(() => setExperienceLoading(false), 500);
        return () => window.clearTimeout(timer);
    }, []);

    const experiences = [
        {
            institution: "Wiki Tech Bd",
            position: "Junior Software Engineer",
            timeline: "Fulltime",
            duration: "January 2026 - Present",
        },
        {
            institution: "Moulik Solutions",
            position: "Junior Full Stack Developer",
            timeline: "Fulltime",
            duration: "January 2025 - December 2025",
        },
    ];

    return (
        <div>
            <div>
                <section className="flex flex-col justify-between h-screen relative overflow-hidden">
                    {/* Hero Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="/assets/images/foysal-website-hero.jpg"
                            alt="Hero Background"
                            className="w-full h-full object-cover object-center"
                            style={{ filter: 'grayscale(30%)' }}
                            fetchPriority="high"
                            decoding="async"
                            width="1472"
                            height="704"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background: 'linear-gradient(to right, rgba(5,5,15,0.88) 0%, rgba(5,5,15,0.70) 50%, rgba(5,5,15,0.45) 100%)',
                            }}
                        />
                    </div>

                    <Navbar />

                    <div className="flex items-center flex-1 relative z-10 w-full" style={{ paddingTop: '250px' }}>
                        <div className="w-full px-4 max-w-screen-xl mx-auto">
                            <div className="relative ml-4 sm:ml-12 md:ml-12">
                                <h1 className="pointer-events-none text-left title text-4xl md:text-[64px] font-['Spartan'] text-white">
                                    Foysal Ahamed
                                </h1>
                                <p className="pointer-events-none text-left my-4 md:my-8 text-white text-lg tracking-widest uppercase font-bold">
                                    SOFTWARE DEVELOPER
                                </p>
                                {/* <div className="flex justify-start items-center">
                                    <ul className="flex space-x-4 text-[#b0b2c3]">
                                        <li>
                                            <Link to="https://github.com/Foysals/Foysals" target="_blank">
                                                <svg className="w-5 h-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                    <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.49v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.52 9.52 0 0 1 12 6.8c.85.004 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85v2.75c0 .27.16.58.67.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10Z" clipRule="evenodd" />
                                                </svg>
                                            </Link>
                                        </li>
                                        <li>
                                            <a href="https://www.linkedin.com/in/foysal-ahamed-8015a4275/" target="_blank">
                                                <svg className="w-5 h-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                                                    <path fill="currentColor" d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                                                </svg>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://x.com/foysalahamed365" target="_blank">
                                                <svg className="w-5 h-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                    <path fill="currentColor" d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                </svg>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="mailto:foysalahamed.dev@gmail.com" target="_blank">
                                                <svg className="w-5 h-5 hover:text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                    <path fill="currentColor" d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
                                                </svg>
                                            </a>
                                        </li>
                                    </ul>
                                </div> */}
                                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                                    {[
                                        {
                                            href: 'https://www.linkedin.com/in/foysalahamed2002', icon: (
                                                <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                                                    <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                                                </svg>
                                            )
                                        },
                                        {
                                            href: 'https://github.com/foysalahamed2002/', icon: (
                                                <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                    <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.49v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.52 9.52 0 0 1 12 6.8c.85.004 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85v2.75c0 .27.16.58.67.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10Z" clipRule="evenodd" />
                                                </svg>
                                            )
                                        },
                                        {
                                            href: 'https://x.com/foysalahamed365', icon: (
                                                <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                                                    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                </svg>
                                            )
                                        },
                                        {
                                            href: 'mailto:foysalahamed.dev@gmail.com',
                                            icon: (
                                                <svg style={{ width: '22px', height: '22px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                                                    <path d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" />
                                                </svg>
                                            )
                                        }

                                    ].map((item, i) => (
                                        <a key={i} href={item.href} target="_blank" rel="noreferrer"
                                            style={{
                                                color: '#888',
                                                transition: 'color 0.2s, transform 0.2s',
                                                display: 'flex', alignItems: 'center',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.color = '#888'; e.currentTarget.style.transform = 'scale(1)'; }}
                                        >
                                            {item.icon}
                                        </a>
                                    ))}
                                </div>
                                <br />
                                {/* book a call btn */}
                                <div className="flex justify-start items-center mt-4">
                                    <Link to="/book-call" className="relative z-10">
                                        <button
                                            className="py-2 px-5 rounded font-extrabold relative hover:scale-110 ease-in-out duration-100 group"
                                            style={{
                                                background: "linear-gradient(to left,rgb(43, 13, 57),rgb(112, 33, 186))",
                                            }}
                                        >
                                            Book a Call
                                            <svg
                                                version="1.1"
                                                x="0px" y="0px"
                                                width={44} height={44}
                                                viewBox="0 0 100 100"
                                                className="absolute top-1/2 -translate-y-1/2 -right-7 group-hover:-right-8 ease-in-out duration-100"
                                            >
                                                <g transform="translate(0,-952.36218)">
                                                    <path
                                                        d="m 88.999835,1002.3621 c 0,-0.4628 -0.2799,-1.0773 -0.5639,-1.3755 l -15.9997,-17.00026 c -0.747,-0.7723 -1.9572,-0.8618 -2.8281,-0.078 -0.7786,0.7007 -0.798,2.0673 -0.078,2.8282 l 12.8435,13.62516 -69.37347,0 c -1.1046,0 -2,0.8954 -2,2 0,1.1046 0.8954,2.0001 2,2.0001 l 69.37347,0 -12.8435,13.6252 c -0.7199,0.7608 -0.6688,2.0938 0.078,2.8281 0.7885,0.7752 2.0925,0.7062 2.8281,-0.078 l 15.9997,-17.0002 c 0.4701,-0.4611 0.556,-0.9052 0.5639,-1.3748 z"
                                                        fill="#fff" fillOpacity={1} stroke="white" strokeWidth={2}
                                                    />
                                                </g>
                                            </svg>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Scroll down button */}
                    <div className="relative self-center z-10 after:content-[''] after:absolute after:w-[2px] after:h-5 after:bg-[#444] after:left-1/2 after:-translate-x-1/2 after:top-[100px]">
                        <a href="#work">
                            <button
                                className="py-2 px-5 rounded font-extrabold relative hover:scale-110 ease-in-out duration-100 group mb-20"
                                style={{ background: "linear-gradient(to left,rgb(43, 13, 57),rgb(112, 33, 186))" }}
                            >
                                Recent Works
                                <svg
                                    version="1.1" x="0px" y="0px"
                                    width={44} height={44} viewBox="0 0 100 100"
                                    className="absolute rotate-90 left-1/2 -translate-x-1/2 top-11 group-hover:top-12 ease-in-out duration-100"
                                >
                                    <g transform="translate(0,-952.36218)">
                                        <path
                                            d="m 88.999835,1002.3621 c 0,-0.4628 -0.2799,-1.0773 -0.5639,-1.3755 l -15.9997,-17.00026 c -0.747,-0.7723 -1.9572,-0.8618 -2.8281,-0.078 -0.7786,0.7007 -0.798,2.0673 -0.078,2.8282 l 12.8435,13.62516 -69.37347,0 c -1.1046,0 -2,0.8954 -2,2 0,1.1046 0.8954,2.0001 2,2.0001 l 69.37347,0 -12.8435,13.6252 c -0.7199,0.7608 -0.6688,2.0938 0.078,2.8281 0.7885,0.7752 2.0925,0.7062 2.8281,-0.078 l 15.9997,-17.0002 c 0.4701,-0.4611 0.556,-0.9052 0.5639,-1.3748 z"
                                            fill="#fff" fillOpacity={1} stroke="white" strokeWidth={2}
                                        />
                                    </g>
                                </svg>
                            </button>
                        </a>
                    </div>
                </section>

                {/* ===== PROJECTS SECTION ===== */}
                <section className="max-w-screen-xl mx-auto px-4 relative pb-8 sm:pb-16" id="work">
                    <h2
                        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center sm:border-b-2"
                        style={{ color: "white", borderColor: "rgb(112, 33, 186)" }}
                    >
                        My Recent Works
                    </h2>

                    {/* Berry Parking */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="h-[1px] left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#459bd5] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hidden sm:block"
                            style={{ background: "linear-gradient(to left,rgb(43, 13, 57),rgb(112, 33, 186))", borderColor: "rgb(112, 33, 186)" }}
                        />
                        <a href="https://berryparking.com/" className="flex w-full relative justify-center sm:justify-start">
                            <div className="flex w-full flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200">
                                <div className="relative w-full max-w-[500px] mx-auto flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))", filter: "blur(60px)", zIndex: 0 }} />
                                    <SkeletonImage className="relative max-w-[450px] z-10 w-full rounded-md" src="./assets/images/berryparking.png" alt="Berry Parking" width={1920} height={1080} frameStyle={{ maxWidth: '450px', aspectRatio: '16 / 9' }} loading="lazy" decoding="async" onLoadingChange={loading => updateProjectImageLoading('berryParking', loading)} />
                                </div>
                            </div>
                        </a>
                        <div className="w-full">
                            <LoadingText loading={projectImagesLoading.berryParking} placeholder={<><SkeletonText className="skeleton-project-title" /><SkeletonText className="skeleton-project-subtitle" /></>}>
                                <h3 className="text-[#ffff] font-bold text-2xl md:text-4xl">Berry Parking</h3>
                                <span className="text-[#ffff] text-base md:text-lg">(UK Smart Parking Space Inventory & Booking System)</span>
                            </LoadingText>
                            <br />
                            <Link to="https://berryparking.com/" target="_blank">
                                <span className="flex gap-1 bg-[#ffe578] text-black px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    live link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <LoadingText className="mt-2" loading={projectImagesLoading.berryParking} placeholder={<>{Array.from({ length: 4 }, (_, index) => <SkeletonText key={index} className="skeleton-project-description" />)}</>}>
                                <p className="project-description">Berry Parking is a UK-based, multi-role platform designed to efficiently connect drivers seeking parking with individuals and businesses who have available private parking spaces. The platform operates a SaaS/commission-based business model with three core user roles.</p>
                            </LoadingText>
                            <LoadingText className="mt-2" loading={projectImagesLoading.berryParking} placeholder={<div className="flex flex-wrap gap-2"><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /></div>}>
                                <ul className="flex flex-wrap gap-2">
                                    {['#Nextjs', '#TypeScript', '#MySql', '#RestApi', '#Docker', '#Jenkins', '#AmazonWebServices'].map(t => (
                                        <li key={t} className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">{t}</li>
                                    ))}
                                </ul>
                            </LoadingText>
                        </div>
                    </div>

                    {/* Muslim Hall */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="order-2 sm:order-1 w-full">
                            <LoadingText loading={projectImagesLoading.muslimHall} placeholder={<><SkeletonText className="skeleton-project-title" /><SkeletonText className="skeleton-project-subtitle" /></>}>
                                <h3 className="text-[#47afa1] font-bold text-2xl md:text-4xl">Muslim Hall</h3>
                                <span className="text-[#47afa1] text-base md:text-lg">(A Social media platform)</span>
                            </LoadingText>
                            <br />
                            <Link to="https://muslimhall.com/" target="_blank">
                                <span className="flex gap-1 bg-[#47afa1] text-white px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    Live link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <LoadingText className="mt-2" loading={projectImagesLoading.muslimHall} placeholder={<>{Array.from({ length: 3 }, (_, index) => <SkeletonText key={index} className="skeleton-project-description" />)}</>}>
                                <p className="project-description">MuslimHall is a social media platform that allows users to create posts, participate in contests, and publish blogs, focusing on community engagement and interactive user experience.</p>
                            </LoadingText>
                            <LoadingText className="mt-2" loading={projectImagesLoading.muslimHall} placeholder={<div className="flex flex-wrap gap-2"><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /></div>}>
                                <ul className="flex flex-wrap gap-2">
                                    {['#Laravel', '#React.js', '#Inertia.js', '#MySQL', '#TailwindCSS', '#Docker', '#AmazonWebServices'].map(t => (
                                        <li key={t} className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">{t}</li>
                                    ))}
                                </ul>
                            </LoadingText>
                        </div>
                        <div className="h-[1px] left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#47afa1] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hidden sm:block" />
                        <a href="https://muslimhall.com/" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
                            <div className="flex w-full flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200">
                                <div className="relative w-full max-w-[500px] mx-auto flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))", filter: "blur(60px)", zIndex: 0 }} />
                                    <SkeletonImage className="relative max-w-[450px] z-10 w-full rounded-md" src="./assets/images/muslim-hall-1.png" alt="Muslim Hall" width={610} height={409} frameStyle={{ maxWidth: '450px', aspectRatio: '610 / 409' }} loading="lazy" decoding="async" onLoadingChange={loading => updateProjectImageLoading('muslimHall', loading)} />
                                </div>
                            </div>
                        </a>
                    </div>

                    {/* E-Bazar */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="h-[1px] left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#fc815c] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hidden sm:block" />
                        <a href="https://github.com/Foysals/E-Commerce-single-vendor" className="flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group hover:scale-105 ease-in-out sm:mr-auto duration-200">
                                <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))", filter: "blur(60px)", zIndex: 0 }} />
                                <SkeletonImage className="relative max-w-[200px] z-10 w-full rounded-md" src="./assets/images/ecom-2.jpg" alt="E-Bazar" width={360} height={374} frameStyle={{ width: '200px', maxWidth: '100%', aspectRatio: '360 / 374' }} loading="lazy" decoding="async" onLoadingChange={loading => updateProjectImageLoading('eBazar', loading)} />
                            </div>
                        </a>
                        <div className="w-full">
                            <LoadingText loading={projectImagesLoading.eBazar} placeholder={<><SkeletonText className="skeleton-project-title" /><SkeletonText className="skeleton-project-subtitle" /></>}>
                                <h3 className="text-[#fc815c] font-bold text-2xl md:text-4xl">E-Bazar</h3>
                                <span className="text-[#fc815c] text-base md:text-lg">(A Ecommerce Platform)</span>
                            </LoadingText>
                            <br />
                            <Link to="https://github.com/Foysals/E-Commerce-single-vendor" target="_blank">
                                <span className="flex gap-1 bg-[#fc815c] px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    server side link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <LoadingText className="mt-2" loading={projectImagesLoading.eBazar} placeholder={<>{Array.from({ length: 3 }, (_, index) => <SkeletonText key={index} className="skeleton-project-description" />)}</>}>
                                <p className="project-description">A complete e-commerce solution for buying and selling products online with a seamless user experience.</p>
                            </LoadingText>
                            <LoadingText className="mt-2" loading={projectImagesLoading.eBazar} placeholder={<div className="flex flex-wrap gap-2"><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /></div>}>
                                <ul className="flex flex-wrap gap-2">
                                    {['#laravel', '#javascript', '#jquery', '#ajax', '#mySql', '#bootstrap', '#css'].map(t => (
                                        <li key={t} className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">{t}</li>
                                    ))}
                                </ul>
                            </LoadingText>
                        </div>
                    </div>

                    {/* Total Biz Pos */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="order-2 sm:order-1 w-full">
                            <LoadingText loading={projectImagesLoading.totalBizPos} placeholder={<><SkeletonText className="skeleton-project-title" /><SkeletonText className="skeleton-project-subtitle" /></>}>
                                <h3 className="text-[#47afa1] font-bold text-2xl md:text-4xl">Total Biz Pos</h3>
                                <span className="text-[#47afa1] text-base md:text-lg">(Total biz pos is a point-of-sale (POS) and inventory management system built for businesses in Bangladesh,
                                    )</span>
                            </LoadingText>
                            <br />
                            <Link to="https://totalbizpos.com/" target="_blank">
                                <span className="flex gap-1 bg-[#47afa1] text-white px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    Live link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <LoadingText className="mt-2" loading={projectImagesLoading.totalBizPos} placeholder={<>{Array.from({ length: 5 }, (_, index) => <SkeletonText key={index} className="skeleton-project-description" />)}</>}>
                                <p className="project-description">Total Biz POS is a point-of-sale (POS) and inventory management system built for businesses in Bangladesh, featuring Bangla support, VAT-ready reporting, mobile banking counter integration, and local courier workflows. You can test the system directly using the Total Biz POS Demo.Supported Business Types: Retail, E-commerce, Food & Beverage</p>
                            </LoadingText>
                            <LoadingText className="mt-2" loading={projectImagesLoading.totalBizPos} placeholder={<div className="flex flex-wrap gap-2"><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /><SkeletonText className="skeleton-project-tag" /></div>}>
                                <ul className="flex flex-wrap gap-2">
                                    {['#Laravel', '#Inertia.js', '#MySQL', '#AmazonWebServices', '#Docker', '#AlpineJs'].map(t => (
                                        <li key={t} className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">{t}</li>
                                    ))}
                                </ul>
                            </LoadingText>
                        </div>
                        <div className="h-[1px] left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#47afa1] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hidden sm:block" />
                        <a href="https://totalbizpos.com/" className="order-1 sm:order-2 flex w-full relative justify-center sm:justify-start">
                            <div className="flex w-full flex-col items-center relative group sm:hover:scale-105 ease-in-out duration-200">
                                <div className="relative w-full max-w-[500px] mx-auto flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))", filter: "blur(60px)", zIndex: 0 }} />
                                    <SkeletonImage className="relative max-w-[450px] z-10 w-full rounded-md" src="./assets/images/totalbizpos.png" alt="Total Biz POS" width={1920} height={1080} frameStyle={{ maxWidth: '450px', aspectRatio: '16 / 9' }} loading="lazy" decoding="async" onLoadingChange={loading => updateProjectImageLoading('totalBizPos', loading)} />
                                </div>
                            </div>
                        </a>
                    </div>

                    <div className="w-[2px] hidden sm:block bg-[#1788ae] absolute top-0 bottom-0 left-1/2 -translate-x-1/2" />
                </section>

                {/* ===== WORK EXPERIENCE ===== */}
                <section className="max-w-screen-xl mx-auto px-4 pb-12" id='connect'>
                    <h2 className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max max-w-full mx-auto text-center sm:border-2 rounded-md"
                        style={{ color: "white", borderColor: "rgb(112, 33, 186)" }}>
                        Work Experiences
                    </h2>
                    <ol className="experience-tree mt-10" aria-label="Career timeline">
                        {experiences.map((exp, index) => (
                            <li key={exp.institution} className={`experience-tree-item ${index % 2 === 0 ? 'is-left' : 'is-right'}`}>
                                <span className="experience-tree-node" aria-hidden="true">
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                </span>
                                <article
                                    aria-busy={experienceLoading}
                                    className="experience-tree-card"
                                >
                                    <div className="experience-tree-card-content">
                                    <LoadingText
                                        loading={experienceLoading}
                                        className="skeleton-experience-copy-slot experience-tree-copy"
                                        placeholder={<>
                                            <SkeletonText className="skeleton-experience-company" />
                                            <SkeletonText className="skeleton-experience-position" />
                                        </>}
                                    >
                                        <p className="experience-tree-company">{exp.position}</p>
                                        <h3 className="experience-tree-position">{exp.institution}</h3>
                                        <p className="experience-tree-eyebrow">{exp.timeline}</p>
                                    </LoadingText>
                                    <LoadingText
                                        loading={experienceLoading}
                                        className="skeleton-experience-duration-slot experience-tree-duration"
                                        placeholder={<SkeletonText className="skeleton-experience-duration" />}
                                    >
                                        <p className="experience-tree-date">{exp.duration}</p>
                                    </LoadingText>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* ===== CERTIFICATIONS ===== */}
                <section className="max-w-screen-xl mx-auto px-4 pb-12">
                    <h2 className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center sm:border-2 rounded-md"
                        style={{ color: "white", borderColor: "rgb(112, 33, 186)" }}>
                        Certifications and Training
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginTop: '32px' }}>
                        <SkeletonImage src="/assets/images/certificate-1.png" alt="Certificate 1" width={756} height={606} frameStyle={{ height: '260px', borderRadius: '8px' }} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px', transition: 'transform 0.3s' }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                        <SkeletonImage src="/assets/images/certificate-2.png" alt="Certificate 2" width={1448} height={1086} frameStyle={{ height: '260px', borderRadius: '8px' }} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px', transition: 'transform 0.3s' }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                    </div>
                </section>

                {/* ===== EDUCATION ===== */}
                {/* <section className="max-w-screen-xl mx-auto px-8 pb-12">
                    <h2 className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center sm:border-2 rounded-md"
                        style={{ color: "white", borderColor: "rgb(112, 33, 186)" }}>
                        Education
                    </h2>
                    <div style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(112,33,186,0.3)',
                        borderRadius: '16px',
                        padding: '32px 40px',
                        marginTop: '10px',
                        display: 'flex', flexWrap: 'wrap',
                        justifyContent: 'space-between', alignItems: 'center', gap: '16px',
                        transition: 'border-color 0.3s',
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(112,33,186,0.6)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(112,33,186,0.3)'}
                    >
                        <div>
                            <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', marginBottom: '6px' }}>
                                National Institute of Technology
                            </h3>
                            <p style={{ color: 'rgba(180,180,200,0.7)', fontSize: '15px' }}>
                                Computer Science and Engineering
                            </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '13px', color: 'rgba(180,140,255,0.7)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                Duration
                            </p>
                            <p style={{ fontSize: '16px', color: 'rgba(210,210,230,0.85)', fontWeight: '600' }}>
                                2020 – 2024
                            </p>
                        </div>
                    </div>
                    {/* <div className="space-y-6 mt-8">
                        {education.map((exp, index) => (
                            <div key={index} className="bg-[#0a0a1a] border-2 rounded-md overflow-hidden hover:border-purple-500 transition-all duration-300"
                                style={{ borderColor: "rgb(112, 33, 186)" }}>
                                <div className="flex flex-col md:flex-row items-center justify-between p-6 md:p-8">
                                    <div className="flex-1 md:px-8 text-center md:text-left">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">{exp.institution}</h3>
                                        <p className="text-gray-300 text-lg">{exp.position}</p>
                                    </div>
                                    <div className="mt-4 md:mt-0 md:w-1/4 text-center md:text-right">
                                        <p className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">Duration</p>
                                        <p className="text-gray-300 text-lg">{exp.duration}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div> */}
                {/* </section> */}
            </div>
        </div>
    )
}

export default Index