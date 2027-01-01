import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    SiClaude,
    SiAmazonwebservices,
    SiDocker,
    SiInertia,
    SiJavascript,
    SiLaravel,
    SiLivewire,
    SiNestjs,
    SiNextdotjs,
    SiOpenai,
    SiPhp,
    SiDevdotto,
    SiTailwindcss,
    SiVuedotjs,
    SiMysql,
    SiReact,
    SiGit
} from 'react-icons/si';
import { FaBriefcase, FaDatabase, FaGithub, FaMapMarkerAlt, FaUserAlt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import moulikSolutionsLogo from '../assets/moulik-solutions.png';
import Navbar from './Navbar';
import SkeletonImage, { LoadingText, SkeletonText } from './SkeletonImage';

const dhakaTimeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Dhaka',
});

const heroTools = [
    { name: 'Claude', Icon: SiClaude, color: '#d97757' },
    { name: 'OpenAI', Icon: SiOpenai, color: '#d8e6e0' },
    { name: 'Antigravity', iconSrc: '/assets/icons/antigravity.svg', color: '#63a7ff' },
    { name: 'OpenCode', iconSrc: '/assets/icons/opencode.svg', color: '#d7d9d8' },
];

const heroSkills = [
    { name: 'Laravel', Icon: SiLaravel, color: '#ff4d3d' },
    { name: 'Next.js', Icon: SiNextdotjs, color: '#f4f4f5' },
    { name: 'Nest.js', Icon: SiNestjs, color: '#ea2845' },
    { name: 'Inertia', Icon: SiInertia, color: '#9553e9' },
    { name: 'PHP', Icon: SiPhp, color: '#9da9d1' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
    { name: 'Docker', Icon: SiDocker, color: '#2496ed' },
    { name: 'AWS', Icon: SiAmazonwebservices, color: '#ff9900' },
    { name: 'MySQL', Icon: SiMysql, color: '#ed6002' },
    { name: 'Superbase', Icon: FaDatabase, color: '#005825' },
    // { name: 'Livewire', Icon: SiLivewire, color: '#fb70a9' },
    // { name: 'Alpine.js', Icon: AlpineIcon, color: '#78c6d0' },
    // { name: 'Vue.js', Icon: SiVuedotjs, color: '#42b883' },
    // { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38bdf8' },
];

function AlpineIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m3 17 6.5-10L14 14l3-4 4 7H3Z" fill="currentColor" />
            <path d="m9.5 7 3.2 4.7" stroke="#d8f5f2" strokeWidth="1.2" />
        </svg>
    );
}

function HeroGridBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const section = canvas?.parentElement;
        const context = canvas?.getContext('2d');
        if (!canvas || !section || !context) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        const cells = [];
        const pointer = {
            x: 0,
            y: 0,
            targetX: 0,
            targetY: 0,
            strength: 0,
            active: false,
        };
        let width = 0;
        let height = 0;
        let cellSize = 9;
        let spacing = 17;
        let pixelRatio = 1;
        let frameId;
        let lastFrameTime = 0;
        let elapsed = 0;

        const randomValue = (index) => {
            const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
            return value - Math.floor(value);
        };

        const resize = () => {
            const bounds = section.getBoundingClientRect();
            width = bounds.width;
            height = bounds.height;
            pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
            cellSize = width < 640 ? 7 : 9;
            spacing = cellSize + (width < 640 ? 7 : 8);

            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            cells.length = 0;
            const columns = Math.ceil(width / spacing);
            const rows = Math.ceil(height / spacing);
            const offsetX = (width - columns * spacing) / 2;
            const offsetY = (height - rows * spacing) / 2;
            let index = 0;

            for (let row = 0; row <= rows; row += 1) {
                for (let column = 0; column <= columns; column += 1) {
                    const activity = randomValue(index);
                    const level = activity > 0.88 ? 3 : activity > 0.65 ? 2 : activity > 0.36 ? 1 : 0;
                    cells.push({
                        x: offsetX + column * spacing,
                        y: offsetY + row * spacing,
                        level,
                        phase: randomValue(index + 0.5) * Math.PI * 2,
                    });
                    index += 1;
                }
            }
        };

        const draw = (time = 0) => {
            context.clearRect(0, 0, width, height);

            if (pointer.strength > 0.01 && finePointer.matches && !reducedMotion.matches) {
                const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
                glow.addColorStop(0, `rgba(139, 92, 246, ${0.1 * pointer.strength})`);
                glow.addColorStop(0.45, `rgba(112, 33, 186, ${0.04 * pointer.strength})`);
                glow.addColorStop(1, 'rgba(112, 33, 186, 0)');
                context.fillStyle = glow;
                context.fillRect(pointer.x - 220, pointer.y - 220, 440, 440);
            }

            const baseOpacities = [0.025, 0.045, 0.07, 0.12];
            const colors = ['112, 65, 171', '130, 75, 201', '151, 92, 224', '177, 124, 245'];
            const interactionEnabled = pointer.strength > 0.01 && finePointer.matches && !reducedMotion.matches;
            const radius = 220;

            cells.forEach((cell) => {
                const ambient = reducedMotion.matches ? 1 : 1 + Math.sin(time * 0.0007 + cell.phase) * 0.025;
                let intensity = 0;
                let offsetX = 0;
                let offsetY = 0;

                if (interactionEnabled) {
                    const dx = cell.x + cellSize / 2 - pointer.x;
                    const dy = cell.y + cellSize / 2 - pointer.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < radius) {
                        const proximity = 1 - distance / radius;
                        const eased = proximity * proximity * (3 - 2 * proximity);
                        const wave = 0.72 + 0.28 * Math.sin(distance * 0.045 - elapsed * 0.009);
                        intensity = eased * wave * pointer.strength;
                        const displacement = intensity * Math.sin(distance * 0.035 - elapsed * 0.006) * 1.4;
                        offsetX = distance ? (dx / distance) * displacement : 0;
                        offsetY = distance ? (dy / distance) * displacement : 0;
                    }
                }

                const opacity = Math.min(0.68, baseOpacities[cell.level] * ambient + intensity * 0.34);
                const size = cellSize * (1 + intensity * 0.13);
                const inset = (size - cellSize) / 2;
                const x = cell.x - inset + offsetX;
                const y = cell.y - inset + offsetY;
                const radiusCorner = Math.min(2.5, size * 0.24);

                context.beginPath();
                context.moveTo(x + radiusCorner, y);
                context.arcTo(x + size, y, x + size, y + size, radiusCorner);
                context.arcTo(x + size, y + size, x, y + size, radiusCorner);
                context.arcTo(x, y + size, x, y, radiusCorner);
                context.arcTo(x, y, x + size, y, radiusCorner);
                context.closePath();
                context.fillStyle = `rgba(${colors[cell.level]}, ${opacity})`;
                context.shadowColor = intensity ? 'rgba(167, 112, 255, 0.48)' : 'transparent';
                context.shadowBlur = intensity * 8;
                context.fill();
            });
            context.shadowBlur = 0;
        };

        const animate = (time) => {
            frameId = window.requestAnimationFrame(animate);
            if (time - lastFrameTime < 33) return;
            pointer.x += (pointer.targetX - pointer.x) * 0.2;
            pointer.y += (pointer.targetY - pointer.y) * 0.2;
            pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.16;
            elapsed += time - lastFrameTime;
            lastFrameTime = time;
            draw(time);
        };

        const handlePointerMove = (event) => {
            if (event.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches) return;
            const bounds = section.getBoundingClientRect();
            pointer.targetX = event.clientX - bounds.left;
            pointer.targetY = event.clientY - bounds.top;
            if (!pointer.active) {
                pointer.x = pointer.targetX;
                pointer.y = pointer.targetY;
            }
            pointer.active = true;
        };

        const handlePointerLeave = () => {
            pointer.active = false;
        };

        const handleResize = () => {
            resize();
            if (reducedMotion.matches) draw();
        };

        const handleMotionPreferenceChange = () => {
            pointer.active = false;
            pointer.strength = 0;
            window.cancelAnimationFrame(frameId);
            if (reducedMotion.matches) {
                draw();
            } else {
                lastFrameTime = 0;
                frameId = window.requestAnimationFrame(animate);
            }
        };

        resize();
        if (reducedMotion.matches) {
            draw();
        } else {
            frameId = window.requestAnimationFrame(animate);
        }

        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(section);
        section.addEventListener('pointermove', handlePointerMove, { passive: true });
        section.addEventListener('pointerleave', handlePointerLeave);
        window.addEventListener('resize', handleResize);
        reducedMotion.addEventListener('change', handleMotionPreferenceChange);

        return () => {
            window.cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            section.removeEventListener('pointermove', handlePointerMove);
            section.removeEventListener('pointerleave', handlePointerLeave);
            window.removeEventListener('resize', handleResize);
            reducedMotion.removeEventListener('change', handleMotionPreferenceChange);
        };
    }, []);

    return <canvas ref={canvasRef} className="hero-profile-grid" aria-hidden="true" />;
}

function Index() {
    const [dhakaTime, setDhakaTime] = useState(() => dhakaTimeFormatter.format(new Date()));
    const [profileTab, setProfileTab] = useState('resume');
    const [githubProfile, setGithubProfile] = useState(null);
    const [githubRepos, setGithubRepos] = useState([]);
    const [githubContributions, setGithubContributions] = useState([]);
    const [githubContributionCount, setGithubContributionCount] = useState('');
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

    useEffect(() => {
        const updateDhakaTime = () => setDhakaTime(dhakaTimeFormatter.format(new Date()));
        const interval = window.setInterval(updateDhakaTime, 10000);
        return () => window.clearInterval(interval);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        Promise.all([
            fetch('https://api.github.com/users/foysalahamed2002', { signal: controller.signal }),
            fetch('https://api.github.com/users/foysalahamed2002/repos?per_page=100&sort=updated', { signal: controller.signal }),
        ])
            .then(async ([profileResponse, reposResponse]) => {
                if (!profileResponse.ok || !reposResponse.ok) return;
                const [profile, repos] = await Promise.all([
                    profileResponse.json(),
                    reposResponse.json(),
                ]);
                setGithubProfile(profile);
                setGithubRepos(repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6));
            })
            .catch((error) => {
                if (error.name !== 'AbortError') {
                    setGithubProfile(null);
                    setGithubRepos([]);
                }
            });

        return () => controller.abort();
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        fetch('/api/github-contributions', {
            signal: controller.signal,
        })
            .then((response) => {
                if (!response.ok) return null;
                return response.text();
            })
            .then((payload) => {
                if (!payload) return;

                try {
                    const calendar = JSON.parse(payload);
                    if (calendar?.contributions?.length) {
                        setGithubContributions(calendar.contributions);
                        setGithubContributionCount(calendar.contributionCount);
                    }
                    return;
                } catch {
                    const documentFragment = new DOMParser().parseFromString(payload, 'text/html');
                    const heading = documentFragment.querySelector('#js-contribution-activity-description');
                    const tooltipElements = Array.from(documentFragment.querySelectorAll('tool-tip[for]'));
                    const tooltipMap = new Map(
                        tooltipElements.map((tooltip) => [
                            tooltip.getAttribute('for'),
                            tooltip.textContent.replace(/\s+/g, ' ').trim(),
                        ]),
                    );
                    const contributions = Array.from(
                        documentFragment.querySelectorAll('td[data-date][data-level]'),
                    ).map((cell) => ({
                        id: cell.id,
                        date: cell.getAttribute('data-date'),
                        level: Number(cell.getAttribute('data-level') || 0),
                        tooltip: tooltipMap.get(cell.id) || '',
                    })).sort((a, b) => a.date.localeCompare(b.date));

                    if (contributions.length) {
                        setGithubContributions(contributions);
                        if (heading) {
                            setGithubContributionCount(heading.textContent.replace(/\s+/g, ' ').trim());
                        }
                    }
                }
            })
            .catch(() => {
                setGithubContributions([]);
            });

        return () => controller.abort();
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
                <section className="hero-profile-section">
                    <HeroGridBackground />
                    <Navbar />

                    <div className="hero-profile-content">
                        <div className="hero-profile-inner">
                            <div className="hero-profile-main">
                                <div className="hero-profile-avatar">
                                    <img
                                        src="/assets/images/foysal.png"
                                        alt="Foysal Ahamed, Full Stack Software Developer from Chattogram, Bangladesh."
                                        loading="eager"
                                        decoding="async"
                                        width="144"
                                        height="144"
                                        fetchPriority="high"
                                    />
                                </div>
                                <h1 className="hero-profile-name">
                                    Foysal Ahamed
                                    <span className="hero-profile-verified" aria-label="Verified profile">
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M12 2.5 14.5 4l3-.2 1.2 2.7 2.5 1.7-.7 2.9.7 2.9-2.5 1.7-1.2 2.7-3-.2-2.5 1.5-2.5-1.5-3 .2-1.2-2.7-2.5-1.7.7-2.9-.7-2.9 2.5-1.7 1.2-2.7 3 .2L12 2.5Z" />
                                            <path d="m8.5 12.2 2.2 2.1 4.8-4.9" />
                                        </svg>
                                    </span>
                                </h1>
                                <p className="hero-profile-tagline">
                                    Full Stack Software Developer in Chattogram, Bangladesh
                                </p>
                                <div className="hero-profile-status">
                                    <span className="hero-profile-status-dot" />
                                    <Link to="/contact">Open to new conversations</Link>
                                </div>
                                <div className="hero-profile-meta">
                                    <span>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <rect x="3" y="7" width="18" height="14" rx="2" />
                                            <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
                                        </svg>
                                         Software Engineer <span className="hero-profile-muted">at</span>
                                        <a
                                            className="hero-profile-company"
                                            href="https://wikitechbd.com/"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <img src="/assets/images/wiki-tech-bd-logo.jpg" alt="" width="24" height="24" />
                                            Wiki Tech BD
                                        </a>
                                    </span>
                                    <span aria-label={`Chattogram, Bangladesh, local time ${dhakaTime}`}>
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                            <circle cx="12" cy="10" r="2.5" />
                                        </svg>
                                        Chattogram <span className="hero-profile-muted">·</span> {dhakaTime}
                                    </span>
                                </div>
                                <div className="hero-profile-toolsets">
                                    <div className="hero-profile-skills" aria-label="Tools">
                                        {heroTools.map(({ name, Icon, iconSrc, color }) => (
                                            <span className="hero-profile-skill" key={name} style={{ '--skill-accent': color }}>
                                                {Icon
                                                    ? <Icon className="hero-profile-skill-icon" aria-hidden="true" />
                                                    : <img
                                                        className="hero-profile-skill-icon"
                                                        src={iconSrc}
                                                        alt=""
                                                        aria-hidden="true"
                                                        style={name === 'OpenCode' ? { filter: 'invert(1)' } : undefined}
                                                    />}
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="hero-profile-skills" aria-label="Technologies">
                                        {heroSkills.map(({ name, Icon, color }) => (
                                            <span className="hero-profile-skill" key={name} style={{ '--skill-accent': color }}>
                                                <Icon className="hero-profile-skill-icon" aria-hidden="true" />
                                                {name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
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
                                <div className="hero-profile-socials">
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
                                        // dev.to
                                        {
                                            href: 'https://dev.to/foysalahamed2002', icon: (
                                                <SiDevdotto style={{ width: '22px', height: '22px' }} />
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
                                <div className="hero-profile-cta">
                                    <Link to="/book-call" className="hero-profile-button">
                                        Book a Call
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Scroll down button */}
                    {/* <div className="hero-profile-scroll">
                        <a className="hero-profile-button hero-profile-projects-button" href="#work">
                            Recent Works
                        </a>
                    </div> */}
                </section>
                {/* profile section */}
                {/* ===== PROFILE TABS ===== */}
                <section className="profile-tabs-section" id="work">
                    <div className="profile-tabs" role="tablist" aria-label="Profile sections">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={profileTab === 'resume'}
                            className={profileTab === 'resume' ? 'profile-tab is-active' : 'profile-tab'}
                            onClick={() => setProfileTab('resume')}
                        >
                            Resume
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={profileTab === 'work'}
                            className={profileTab === 'work' ? 'profile-tab is-active' : 'profile-tab'}
                            onClick={() => setProfileTab('work')}
                        >
                            Work
                        </button>
                    </div>

                    {profileTab === 'resume' ? (
                        <div className="profile-panel" role="tabpanel">
                            <div className="resume-grid resume-grid-top">
                                <article className="profile-card resume-about">
                                    <h2 className="profile-card-title">
                                        <FaUserAlt className="profile-card-title-icon" aria-hidden="true" />
                                        About
                                    </h2>
                                    <p>
                                        I’m a full-stack software engineer and product builder who enjoys turning complex ideas into scalable, high-quality digital products. I combine a passion for clean architecture and thoughtful software design with a product focused mindset.
                                    </p>
                                    <p>
                                        Over the years, I’ve worked across different software projects, building applications from the ground up and contributing to products that solve real-world business problems. My experience includes developing ERP systems, POS solutions, SaaS platforms, social platforms, and modern web applications, with a strong focus on performance, scalability and user experience.
                                    </p>
                                    <p>
                                        My journey started at Moulik Solutions, where I worked on software systems and projects for large organizations, NGOs and businesses, gaining hands-on experience in solving real-world operational challenges. I later joined Wiki Tech BD as a Software Engineer, where I worked on large-scale software projects, contributed to enterprise solutions and helped maintain and scale backend infrastructure.

                                        These experiences shaped my approach to software engineering, teaching me how to build reliable systems, handle complex business requirements, and deliver solutions that make a real difference.
                                    </p>
                                </article>
                            </div>

                            <div className="resume-grid resume-grid-bottom">
                                <article className="profile-card resume-location">
                                    <h2 className="profile-card-title">
                                        <FaMapMarkerAlt className="profile-card-title-icon" aria-hidden="true" />
                                        Based in
                                    </h2>
                                    <strong>Chattogram, Bangladesh</strong>
                                    <div className="resume-clock">{dhakaTime} <small>GMT+6</small></div>
                                    <p>Afternoon in Chattogram</p>
                                </article>

                                <article className="profile-card resume-workstyle">
                                    <h2 className="profile-card-title">
                                        <FaBriefcase className="profile-card-title-icon" aria-hidden="true" />
                                        Work
                                    </h2>
                                    <strong>Remote-first</strong>
                                    <p>Comfortable working with teams across time zones.</p>
                                    <div className="resume-checks">
                                        <span>Remote</span><span>Async-friendly</span><span>US hours</span>
                                        <span>UK hours</span><span>EU hours</span><span>Flexible schedule</span>
                                    </div>
                                </article>
                            </div>

                            {/* <article className="profile-card resume-languages">
                                <h2 className="profile-card-title">
                                    <span aria-hidden="true">Aa</span>
                                    Languages
                                </h2>
                                <div className="language-grid">
                                    {[
                                        ['English', 'Near-native', '99%'],
                                        ['Bangla', 'Native', '100%'],
                                        ['Arabic', 'Reading and small talk', '45%'],
                                    ].map(([name, level, width]) => (
                                        <div className="language-item" key={name}>
                                            <div><strong>{name}</strong><span>{level}</span></div>
                                            <div className="language-bar"><i style={{ width }} /></div>
                                        </div>
                                    ))}
                                </div>
                            </article> */}

                            <article className="resume-experience">
                                <h2 className="profile-section-title"><span aria-hidden="true">▣</span> Experience</h2>
                                {[
                                    ['Wiki Tech Bd', 'Junior Software Engineer', 'January 2026 - Present', 'Full-time', '/assets/images/wiki-tech-bd-logo.jpg'],
                                    ['Moulik Solutions', 'Junior Full Stack Developer', 'January 2025 - December 2025', 'Full-time', moulikSolutionsLogo],
                                ].map(([company, role, date, type, logo]) => (
                                    <div className="resume-role" key={company}>
                                        <div className="resume-role-logo">
                                            <img src={logo} alt={`${company} logo`} width="44" height="44" />
                                        </div>
                                        <div className="resume-role-copy">
                                            <div className="resume-role-heading">
                                                <div><strong>{role}</strong><span>{company} · {type}</span></div>
                                                <time>{date}</time>
                                            </div>
                                            {company === 'Wiki Tech Bd' ? (
                                                <ul className="resume-role-highlights">
                                                    <li>
                                                        <div className="resume-role-highlight-heading">
                                                            <strong>Working as a Software Engineer using Laravel, Next.js, Inertia.js,MySQL and Devops where I
                                                                develop and maintain scalable web applications including ERP systems for shipping and garments
                                                                companies, POS software, and a social media platform, while also building RESTful APIs, optimizing
                                                                database performance, and ensuring smooth frontend backend integration.
                                                            </strong>
                                                            {/* <span>· 2 successful batches</span> */}
                                                        </div>
                                                        {/* <p>I <strong>co-taught both batches</strong> and was also the <strong>support instructor</strong> for batch 1, alongside lead instructor <strong>Ahmed Shamim Hassan Shaon</strong>.</p> */}
                                                    </li>
                                                    <li>
                                                        <div className="resume-role-highlight-heading">
                                                            <strong>Building and maintaining production web applications, APIs and scaling backend infrastructure.</strong>
                                                            {/* <span>· Free</span> */}
                                                        </div>
                                                        {/* <p>I <strong>taught it to <span>1,200+ students</span></strong> online.</p> */}
                                                    </li>
                                                </ul>
                                            ) : (
                                                <ul className="resume-role-highlights">
                                                    <li>
                                                        <div className="resume-role-highlight-heading">
                                                                <strong>
                                                                    As a Junior Full Stack Developer, I developed and maintained web applications using Laravel and the MERN stack, focusing on RESTful API development, backend optimization, and dynamic frontend interfaces. Worked on Task Management and Project Management Systems, ensuring seamless frontend-backend integration.
                                                                </strong>
                                                            {/* <span>· 2 successful batches</span> */}
                                                        </div>
                                                        {/* <p>I <strong>co-taught both batches</strong> and was also the <strong>support instructor</strong> for batch 1, alongside lead instructor <strong>Ahmed Shamim Hassan Shaon</strong>.</p> */}
                                                    </li>
                                                    <li>
                                                        <div className="resume-role-highlight-heading">
                                                                <strong>
                                                                    Enhanced system performance by writing optimized database queries, troubleshooting issues, and
                                                                    ensuring seamless integration across different modules.
                                                                    </strong>
                                                            {/* <span>· Free</span> */}
                                                        </div>
                                                        {/* <p>I <strong>taught it to <span>1,200+ students</span></strong> online.</p> */}
                                                    </li>
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </article>

                            <article className="resume-experience">
                                <h2 className="profile-section-title"><span aria-hidden="true">✦</span> Top skills</h2>
                                <div className="resume-tags">
                                    {['Product Development', 'SaaS Development', 'System Architecture', 'Agentic AI Development', 'Strategic Planning'].map(skill => (
                                        <span key={skill}>{skill}</span>
                                    ))}
                                </div>
                            </article>

                            <article className="resume-experience resume-tools">
                                <h2 className="profile-section-title"><span aria-hidden="true">⌘</span> Skills and tools</h2>
                                <div className="resume-tags resume-tool-tags">
                                    {[
                                        ['Laravel', SiLaravel, '#ff4d3d'],
                                        ['PHP', SiPhp, '#777bb4'],
                                        ['JavaScript', SiJavascript, '#f7df1e'],
                                        ['Next.js', SiNextdotjs, '#f4f4f5'],
                                        ['React', SiReact, '#61dafb'],
                                        ['NestJS', SiNestjs, '#ea2845'],
                                        ['Inertia', SiInertia, '#9553e9'],
                                        ['Tailwind CSS', SiTailwindcss, '#38bdf8'],
                                        ['MySQL', SiMysql, '#4479a1'],
                                        ['Docker', SiDocker, '#2496ed'],
                                        ['AWS', SiAmazonwebservices, '#ff9900'],
                                        ['Git', SiGit, '#f05032'],
                                        ['GitHub', FaGithub, '#f4f4f5'],
                                        ['VS Code', VscVscode, '#007acc'],
                                    ].map(([name, Icon, color]) => (
                                        <span key={name}>
                                            <Icon aria-hidden="true" style={{ color }} />
                                            {name}
                                        </span>
                                    ))}
                                </div>
                            </article>

                            {/* <article className="resume-experience resume-certifications">
                                <h2 className="profile-section-title"><span aria-hidden="true">◉</span> Certifications and Training</h2>
                                <div className="certificate-grid">
                                    <SkeletonImage src="/assets/images/certificate-1.png" alt="Certificate 1" width={756} height={606} frameStyle={{ borderRadius: '10px' }} loading="lazy" decoding="async" />
                                    <SkeletonImage src="/assets/images/certificate-2.png" alt="Certificate 2" width={1448} height={1086} frameStyle={{ borderRadius: '10px' }} loading="lazy" decoding="async" />
                                </div>
                            </article> */}

                            {/* <div className="resume-actions">
                                <a href="https://github.com/foysalahamed2002" target="_blank" rel="noreferrer">GitHub profile</a>
                                <Link to="/contact">View contact</Link>
                            </div> */}
                        </div>
                    ) : (
                        <div className="profile-panel" role="tabpanel">
                            <article className="github-card">
                                <h2><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.49v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.14-1.1-1.44-1.1-1.44-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.89 1.52 2.33 1.08 2.9.83.09-.64.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.52 9.52 0 0 1 12 6.8c.85.004 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.69.92.69 1.85v2.75c0 .27.16.58.67.48A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10Z"/></svg> GitHub</h2>
                                <p>{githubContributionCount || (githubProfile ? `${githubProfile.public_repos} public repositories` : 'Loading GitHub contributions…')}</p>
                                <div className="github-chart">
                                    {githubContributions.length ? (
                                        <>
                                            <div className="github-months" aria-hidden="true">
                                                {['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((month) => (
                                                    <span key={month}>{month}</span>
                                                ))}
                                            </div>
                                            <div className="github-contribution-grid" aria-label="GitHub contribution calendar">
                                                {githubContributions.map((day) => (
                                                    <span
                                                        key={day.date}
                                                        className={`github-contribution-cell level-${day.level}`}
                                                        data-tooltip={day.tooltip || `${day.date}: level ${day.level}`}
                                                        tabIndex="0"
                                                        aria-label={day.tooltip || `${day.date}: level ${day.level}`}
                                                    />
                                                ))}
                                            </div>
                                            <div className="github-chart-legend">
                                                <span>Less</span>
                                                {[0, 1, 2, 3, 4].map((level) => (
                                                    <i key={level} className={`level-${level}`} />
                                                ))}
                                                <span>More</span>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="github-chart-loading">Loading contribution calendar…</div>
                                    )}
                                </div>
                                <div className="github-repo-count">
                                    <span>Total {githubProfile?.public_repos ?? 8} repositories</span>
                                    <a href="https://github.com/foysalahamed2002" target="_blank" rel="noreferrer">View GitHub ↗</a>
                                </div>
                                <div className="github-repos">
                                    {(githubRepos.length ? githubRepos : [
                                        { name: 'foysalahamed2002/manageX', html_url: 'https://github.com/foysalahamed2002/ManageX', description: 'ManageX is a modern, scalable platform that streamlines workflows and centralizes workforce and business management.', language: 'JavaScript', stargazers_count: 0, forks_count: 0 },
                                        { name: 'foysalahamed2002/transora', html_url: 'https://github.com/foysalahamed2002/transora', description: 'A high performance Laravel 12 translation API secured with Sanctum, delivering CRUD in under 200ms and 100k+ JSON exports in under 500ms.', language: 'PHP', stargazers_count: 0, forks_count: 0 },
                                        { name: 'foysalahamed2002/taskPilot', html_url: 'https://github.com/foysalahamed2002/taskPilot', description: 'TaskPilot is a modern workspace for organizing tasks, managing projects, and boosting team productivity.', language: 'PHP', stargazers_count: 0, forks_count: 0 },
                                        { name: 'inventory_management_system', html_url: 'https://github.com/foysalahamed2002/inventory_management_system', description: 'Inventory and stock management system.', language: 'PHP', stargazers_count: 0, forks_count: 0 },
                                    ]).slice(0, 4).map(repo => (
                                        <a className="github-repo" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.name}>
                                            <strong>{repo.name}</strong>
                                            <p>{repo.description || 'GitHub repository'}</p>
                                            <div><span>{repo.language || 'Code'}</span><span>☆ {repo.stargazers_count}</span><span>⑂ {repo.forks_count}</span></div>
                                        </a>
                                    ))}
                                </div>
                            </article>

                            <article className="github-projects">
                                <div className="github-project-heading">
                                    <h2><span aria-hidden="true">◇</span> Projects</h2>
                                    <Link to="/projects">See all</Link>
                                </div>
                                <div className="github-project-list" id="featured-projects">
                                    {[
                                        ['Berry Parking', 'Core parking inventory and real-time booking marketplace', 'Laravel', 'Next.js', 'berryparking'],
                                        ['Muslim Hall', 'A social media platform for community posts, contests and blogs', 'Laravel', 'React', 'muslim-hall'],
                                        ['Total Biz POS', 'POS, VAT reporting and inventory platform for local businesses', 'Laravel', 'Inertia', 'totalbiz'],
                                        ['Zencore', 'Complete ecommerce solution with a streamlined shopping experience', 'Laravel', 'React', 'zencore'],
                                    ].map(([name, description, tech1, tech2, logo]) => (
                                        <div className="github-project" key={name}>
                                            <div className={`github-project-logo ${logo}`}>{name.charAt(0)}</div>
                                            <div>
                                                <strong>{name}</strong>
                                                <p>{description}</p>
                                                <span>◉ {tech1}, {tech2}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </article>
                        </div>
                    )}
                </section>

                {/* ===== LEGACY PROJECTS SECTION ===== */}
                <section style={{ display: 'none' }} className="max-w-screen-xl mx-auto px-4 relative pb-8 sm:pb-16" id="legacy-work">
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

                    {/* zencore */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-12 sm:gap-[80px] items-center sm:mt-20 relative">
                        <div className="h-[1px] left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
                        <div className="w-4 h-4 rounded-full border-[3px] border-[#fc815c] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hidden sm:block" />
                        <a href="https://zencore.ekramahmed.com/" className="flex w-full relative justify-center sm:justify-start">
                            <div className="flex flex-col items-center relative group hover:scale-105 ease-in-out sm:mr-auto duration-200">
                                <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(to left, rgb(43, 13, 57), rgb(64, 10, 116))", filter: "blur(60px)", zIndex: 0 }} />
                                <img className="relative max-w-[200px] z-10 w-full rounded-md" src="./assets/images/zencore.gif" alt="Zencore" />
                            </div>
                        </a>
                        <div className="w-full">
                            <h3 className="text-[#fc815c] font-bold text-2xl md:text-4xl">Zencore</h3>
                            <span className="text-[#fc815c] text-base md:text-lg">(A Ecommerce Platform)</span>
                            <br />
                            <br />
                            <Link to="https://zencore.ekramahmed.com/" target="_blank">
                                <span className="flex gap-1 bg-[#fc815c] px-2 py-5 sm:absolute text-sm sm:text-base rounded w-max items-center">
                                    Live Link
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1={10} y1={14} x2={21} y2={3} />
                                    </svg>
                                </span>
                            </Link>
                            <br />
                            <p className="project-description mt-2">A complete e-commerce solution for buying and selling products online with a seamless user experience.</p>
                            <ul className="flex flex-wrap gap-2 mt-2">
                                {['#Laravel', '#InertiaJS', '#React', '#MySql', '#Docker'].map(t => (
                                    <li key={t} className="border rounded-[50px] border-[#999] px-[10px] py-[5px] text-sm md:text-base">{t}</li>
                                ))}
                            </ul>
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
                <section style={{ display: 'none' }} className="max-w-screen-xl mx-auto px-4 pb-12" id='connect'>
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
                <section style={{ display: 'none' }} className="max-w-screen-xl mx-auto px-4 pb-12">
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