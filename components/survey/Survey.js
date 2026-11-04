import { useCallback, useEffect, useState } from 'react';

import { SHEETS } from '../../data/survey';
import { SheetFooter, SheetHeader } from './Apparatus';
import SearchPalette from './SearchPalette';
import {
    ActivitiesSheet,
    ControlSheet,
    FieldBookSheet,
    LegendSheet,
    SectionSheet,
} from './sheets';

/**
 * Which sheet is being read: the last one whose top has passed under the header.
 *
 * The rule and the trigger are separate concerns. Intersection ratio is the
 * wrong rule, because it is relative to the target's own height, and sheet 02
 * is thousands of pixels tall so it scores near zero while filling the screen.
 * The rule is therefore a plain rect comparison, and it is run from whichever
 * trigger arrives: an observer where one fires, scroll and resize otherwise.
 * Some renderers dispatch neither for programmatic scrolling, so the first read
 * is synchronous and the index is never left without an answer.
 */
function useActiveSheet() {
    const [active, setActive] = useState(SHEETS[0].id);

    useEffect(() => {
        const sections = SHEETS.map((sheet) => document.getElementById(`sheet-${sheet.id}`)).filter(
            Boolean
        );
        if (!sections.length) return undefined;

        const read = () => {
            const line = 96;
            let current = sections[0];
            for (const section of sections) {
                if (section.getBoundingClientRect().top <= line) current = section;
            }
            setActive(current.id.replace('sheet-', ''));
        };

        read();

        const observer =
            typeof IntersectionObserver === 'undefined'
                ? null
                : new IntersectionObserver(read, { rootMargin: '-96px 0px 0px 0px', threshold: [0, 1] });
        if (observer) for (const section of sections) observer.observe(section);

        window.addEventListener('scroll', read, { passive: true });
        window.addEventListener('resize', read);

        return () => {
            observer?.disconnect();
            window.removeEventListener('scroll', read);
            window.removeEventListener('resize', read);
        };
    }, []);

    return active;
}

export default function Survey() {
    const [paletteOpen, setPaletteOpen] = useState(false);
    const activeSheet = useActiveSheet();

    const openPalette = useCallback(() => setPaletteOpen(true), []);

    useEffect(() => {
        const onKeyDown = (event) => {
            const tag = event.target?.tagName;
            const typing = tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable;
            if (event.key !== '/' || typing || event.metaKey || event.ctrlKey || event.altKey) return;
            event.preventDefault();
            setPaletteOpen(true);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    /**
     * Navigate rather than scroll. A real hash change is what sets `:target`,
     * and it is also what makes the browser honour `scroll-margin-top`, so the
     * landing clears the sticky header without any arithmetic here.
     */
    const goTo = useCallback((anchor) => {
        if (window.location.hash === `#${anchor}`) {
            document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
            return;
        }
        window.location.hash = anchor;
    }, []);

    return (
        <>
            <a className="skip" href="#sheet-control">
                Skip to the sheets
            </a>

            <div className="sheetset">
                <SheetHeader activeSheet={activeSheet} onSearch={openPalette} />

                <main className="sheets">
                    <ControlSheet />
                    <ActivitiesSheet />
                    <SectionSheet />
                    <LegendSheet />
                    <FieldBookSheet />
                </main>

                <SheetFooter />
            </div>

            <SearchPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onPick={goTo} />
        </>
    );
}
