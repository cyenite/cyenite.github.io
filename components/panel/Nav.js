import { useEffect, useState } from 'react';

import Theme from './Theme';
import { Benchmark, Doc } from './marks';
import { CONTACT } from '../../data/show';

const STOPS = [
    { id: 'top', label: 'Base' },
    { id: 'work', label: 'Work' },
    { id: 'rig', label: 'Rig' },
    { id: 'tour', label: 'Career' },
    { id: 'contact', label: 'Contact' },
];

export default function Nav() {
    const [live, setLive] = useState('top');

    useEffect(() => {
        const nodes = STOPS.map((stop) => document.getElementById(stop.id)).filter(Boolean);
        if (!nodes.length || typeof IntersectionObserver === 'undefined') return undefined;

        const watcher = new IntersectionObserver(
            (entries) => {
                const seen = entries.filter((entry) => entry.isIntersecting);
                if (seen.length) setLive(seen[seen.length - 1].target.id);
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );

        nodes.forEach((node) => watcher.observe(node));
        return () => watcher.disconnect();
    }, []);

    return (
        <nav className="nav" aria-label="Sections">
            <a className="nav__mark" href="#top" aria-label="Back to the top">
                <Benchmark size={17} />
            </a>

            <div className="nav__links">
                {STOPS.map((stop) => (
                    <a
                        key={stop.id}
                        className={`nav__link${live === stop.id ? ' is-live' : ''}`}
                        href={`#${stop.id}`}
                    >
                        {stop.label}
                    </a>
                ))}
            </div>

            <div className="nav__tail">
                <Theme />

                <a className="nav__cta" href={CONTACT.resume} download>
                    <Doc size={15} />
                    <span>Résumé</span>
                </a>
            </div>
        </nav>
    );
}
