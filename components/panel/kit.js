import { useEffect, useRef, useState } from 'react';

import { Benchmark } from './marks';

export function useRise() {
    const ref = useRef(null);
    const [isUp, setUp] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;

        if (typeof IntersectionObserver === 'undefined') {
            setUp(true);
            return undefined;
        }

        const watcher = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setUp(true);
                    watcher.disconnect();
                }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
        );

        watcher.observe(node);
        const land = window.setTimeout(() => setUp(true), 1600);

        return () => {
            watcher.disconnect();
            window.clearTimeout(land);
        };
    }, []);

    return [ref, isUp];
}

export function Rise({ as: Tag = 'div', className = '', children, ...rest }) {
    const [ref, isUp] = useRise();

    return (
        <Tag ref={ref} className={`${className} rise${isUp ? ' is-up' : ''}`} {...rest}>
            {children}
        </Tag>
    );
}

export function Card({ as: Tag = 'div', className = '', children, ...rest }) {
    const onPointerMove = (event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`);
    };

    return (
        <Tag className={`card ${className}`} onPointerMove={onPointerMove} {...rest}>
            {children}
        </Tag>
    );
}

export function Band({ id, station, title, note, aside, children }) {
    return (
        <section className="band" id={id}>
            <Rise className="band__head">
                <div>
                    <p className="band__station">
                        <Benchmark size={13} />
                        {station}
                    </p>
                    <h2 className="band__title">{title}</h2>
                </div>
                {note ? <p className="band__note">{note}</p> : null}
                {aside}
            </Rise>
            {children}
        </section>
    );
}
