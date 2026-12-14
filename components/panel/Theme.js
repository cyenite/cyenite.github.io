import { useEffect, useState } from 'react';

import { Moon, Sun } from './marks';

const STORE = 'benchmark-theme';

const TONE = {
    dark: '#080809',
    light: '#f1f1ee',
};

export default function Theme() {
    const [mode, setMode] = useState('dark');

    // next/head re-applies the static theme-color on hydration, so the tone is set from here, not from the pre-paint script.
    const tone = (next) => {
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', TONE[next]);
    };

    useEffect(() => {
        const current = document.documentElement.dataset.theme || 'dark';

        setMode(current);
        tone(current);
    }, []);

    const flip = () => {
        const next = mode === 'dark' ? 'light' : 'dark';

        setMode(next);
        tone(next);
        document.documentElement.dataset.theme = next;

        try {
            window.localStorage.setItem(STORE, next);
        } catch (error) {
            // Safari in private mode refuses to write, and the theme still applies for this visit.
        }
    };

    const label = mode === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme';

    return (
        <button className="theme" type="button" onClick={flip} aria-label={label} title={label}>
            {mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
    );
}
