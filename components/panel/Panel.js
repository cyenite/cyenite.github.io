import Closing from './Closing';
import Hero from './Hero';
import Nav from './Nav';
import Profile from './Profile';
import Rig from './Rig';
import Tour from './Tour';
import Work from './Work';

export default function Panel() {
    return (
        <>
            <div className="terrain" aria-hidden="true" />
            <svg className="grain" aria-hidden="true">
                <filter id="grain-filter">
                    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
                    <feColorMatrix type="saturate" values="0" />
                </filter>
                <rect width="100%" height="100%" filter="url(#grain-filter)" opacity="0.12" />
            </svg>

            <div className="shell">
                <Nav />
                <main>
                    <Hero />
                    <Profile />
                    <Work />
                    <Rig />
                    <Tour />
                    <Closing />
                </main>
            </div>
        </>
    );
}
