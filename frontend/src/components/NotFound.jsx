import { FaRegMap, FaRegUserCircle, FaCube } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
    return (
        <main className="not-found-page">
            <div className="not-found-content">
                <div className="not-found-icon" aria-hidden="true">
                    <FaRegMap />
                </div>
                <h1>This page doesn&apos;t exist</h1>
                <p>The link may be old or mistyped. Everything else is one click away.</p>
                <div className="not-found-actions">
                    <Link className="not-found-button not-found-button-primary" to="/">
                        <FaRegUserCircle aria-hidden="true" />
                        <span>Back to my profile</span>
                    </Link>
                    <Link className="not-found-button" to="/projects">
                        <FaCube aria-hidden="true" />
                        <span>See my projects</span>
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default NotFound;
