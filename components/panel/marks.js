const STROKE = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
};

export function Benchmark({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.3">
                <path d="M8 2.2 14 12.4H2Z" />
            </g>
            <circle cx="8" cy="9.4" r="1.5" fill="currentColor" />
        </svg>
    );
}

export function Seal({ size = 22 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M12 1.8 14.6 4l3.2-.2.5 3.2 2.5 2-1.4 2.9 1.4 2.9-2.5 2-.5 3.2-3.2-.2L12 22.2 9.4 20l-3.2.2-.5-3.2-2.5-2L4.6 12 3.2 9.1l2.5-2 .5-3.2L9.4 4Z"
                fill="currentColor"
                opacity="0.17"
            />
            <path
                d="M12 1.8 14.6 4l3.2-.2.5 3.2 2.5 2-1.4 2.9 1.4 2.9-2.5 2-.5 3.2-3.2-.2L12 22.2 9.4 20l-3.2.2-.5-3.2-2.5-2L4.6 12 3.2 9.1l2.5-2 .5-3.2L9.4 4Z"
                {...STROKE}
                strokeWidth="1.1"
            />
            <path d="m8.3 12.1 2.5 2.5 4.9-5.2" {...STROKE} strokeWidth="1.7" />
        </svg>
    );
}

export function Arrow({ size = 15 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.5">
                <path d="M4.5 11.5 11.5 4.5" />
                <path d="M5.8 4.5h5.7v5.7" />
            </g>
        </svg>
    );
}

export function Plus({ size = 15 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.5">
                <path d="M8 3.4v9.2M3.4 8h9.2" />
            </g>
        </svg>
    );
}

export function Spark({ size = 26 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M12 1.5c.5 5.6 4.4 9.5 10 10-5.6.5-9.5 4.4-10 10-.5-5.6-4.4-9.5-10-10 5.6-.5 9.5-4.4 10-10Z"
                {...STROKE}
                strokeWidth="1"
            />
        </svg>
    );
}

export function Pin({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.3">
                <path d="M8 14.2s4.6-4.3 4.6-7.6a4.6 4.6 0 1 0-9.2 0C3.4 9.9 8 14.2 8 14.2Z" />
                <circle cx="8" cy="6.4" r="1.7" />
            </g>
        </svg>
    );
}

export function Mail({ size = 17 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.4">
                <rect x="2.4" y="4.4" width="15.2" height="11.2" rx="2.4" />
                <path d="m3.4 6.2 5.3 4a2.2 2.2 0 0 0 2.6 0l5.3-4" />
            </g>
        </svg>
    );
}

export function Github({ size = 17 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <path
                d="M10 1.6a8.4 8.4 0 0 0-2.7 16.4c.4.1.6-.2.6-.4v-1.5c-2.3.5-2.8-1.1-2.8-1.1-.4-1-.9-1.2-.9-1.2-.8-.5 0-.5 0-.5.8.1 1.3.9 1.3.9.7 1.3 2 .9 2.5.7.1-.6.3-.9.6-1.1-1.9-.2-3.8-.9-3.8-4.1 0-.9.3-1.7.9-2.2-.1-.3-.4-1.1.1-2.3 0 0 .7-.2 2.3.9a7.8 7.8 0 0 1 4.2 0c1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2 .1 2.3.6.5.9 1.3.9 2.2 0 3.2-1.9 3.9-3.8 4.1.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A8.4 8.4 0 0 0 10 1.6Z"
                fill="currentColor"
            />
        </svg>
    );
}

export function Linkedin({ size = 17 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <path
                d="M4.4 7.3h2.5v8.3H4.4zM5.6 3.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM8.8 7.3h2.4v1.2c.4-.7 1.3-1.4 2.6-1.4 2 0 2.8 1.3 2.8 3.4v5.1h-2.5v-4.6c0-1.1-.4-1.8-1.4-1.8s-1.5.7-1.5 1.8v4.6H8.8Z"
                fill="currentColor"
            />
        </svg>
    );
}

export function Doc({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.3">
                <path d="M10.3 2.1H5.4a1.8 1.8 0 0 0-1.8 1.8v10.2a1.8 1.8 0 0 0 1.8 1.8h7.2a1.8 1.8 0 0 0 1.8-1.8V6.1Z" />
                <path d="M10.3 2.1v4h4M6.6 10h4.8M6.6 12.6h3.2" />
            </g>
        </svg>
    );
}

export function Globe({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.2">
                <circle cx="8" cy="8" r="6.1" />
                <path d="M2 8h12M8 1.9c3.2 3.4 3.2 8.8 0 12.2-3.2-3.4-3.2-8.8 0-12.2Z" />
            </g>
        </svg>
    );
}

const KIND_PATHS = {
    circle: <circle cx="7" cy="7" r="4.4" />,
    cross: <path d="M7 2.2v9.6M2.2 7h9.6" />,
    square: <rect x="2.8" y="2.8" width="8.4" height="8.4" rx="1" />,
    diamond: <path d="M7 2.1 11.9 7 7 11.9 2.1 7Z" />,
    chevron: <path d="m3.4 3.6 4.6 3.4-4.6 3.4M10.4 3.6v6.8" />,
    benchmark: <path d="M7 2.4 12 11H2Z" />,
    triangle: <path d="M2.3 11.2 7 2.8l4.7 8.4Z" />,
};

export function Sun({ size = 15 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.3">
                <circle cx="8" cy="8" r="3.1" />
                <path d="M8 1.3v1.6M8 13.1v1.6M1.3 8h1.6M13.1 8h1.6M3.3 3.3l1.1 1.1M11.6 11.6l1.1 1.1M12.7 3.3l-1.1 1.1M4.4 11.6l-1.1 1.1" />
            </g>
        </svg>
    );
}

export function Moon({ size = 15 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.4 10.1A5.8 5.8 0 0 1 5.9 2.6a5.9 5.9 0 1 0 7.5 7.5Z" {...STROKE} strokeWidth="1.3" />
        </svg>
    );
}

export function KindMark({ glyph, size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
            <g {...STROKE} strokeWidth="1.3">
                {KIND_PATHS[glyph] ?? KIND_PATHS.circle}
            </g>
        </svg>
    );
}

export function Contours({ width = 230 }) {
    return (
        <svg width={width} viewBox="0 0 240 180" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="0.9" opacity="0.85">
                <path d="M18 160c22-54 54-86 104-96 44-9 82 4 100 32" />
                <path d="M34 162c20-45 48-72 92-81 38-8 72 3 88 27" />
                <path d="M52 164c18-37 42-59 80-66 33-7 62 2 76 22" />
                <path d="M70 166c15-29 36-47 68-53 28-5 53 2 64 18" />
                <path d="M90 168c12-21 29-36 54-40 22-4 42 1 50 13" />
                <path d="M110 170c8-13 20-25 39-28 17-3 31 1 37 9" />
            </g>
            <g stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.6">
                <path d="M6 96h228" />
                <path d="M160 6v168" />
            </g>
        </svg>
    );
}

export function Traverse({ width = 150 }) {
    return (
        <svg width={width} viewBox="0 0 160 110" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round">
                <path d="M20 88 44 36l34 30 30-48 32 54" />
                <path d="M20 88h120" strokeDasharray="3 5" opacity="0.6" />
            </g>
            <g fill="currentColor">
                <circle cx="20" cy="88" r="2.6" />
                <circle cx="44" cy="36" r="2.6" />
                <circle cx="78" cy="66" r="2.6" />
                <circle cx="108" cy="18" r="2.6" />
                <circle cx="140" cy="72" r="2.6" />
            </g>
        </svg>
    );
}

export function Reticle({ width = 150 }) {
    return (
        <svg width={width} viewBox="0 0 160 110" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="0.9">
                <circle cx="80" cy="55" r="42" />
                <circle cx="80" cy="55" r="27" strokeDasharray="2 5" />
                <circle cx="80" cy="55" r="11" />
                <path d="M80 2v30M80 78v30M2 55h30M128 55h30" />
                <path d="M68 44 92 66M92 44 68 66" opacity="0.5" />
            </g>
        </svg>
    );
}
