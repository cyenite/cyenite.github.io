import { useEffect, useRef, useState } from 'react';

import { Arrow, Github, Linkedin, Mail, Spark } from './marks';
import { Card, Rise } from './kit';
import { CONTACT, OBSERVER, TRACKS } from '../../data/show';

const DONE_AT = 0.82;
const GRIP = 46;
const PAD = 10;

export default function Closing() {
    const dragRef = useRef(false);
    const trackRef = useRef(null);
    const [slid, setSlid] = useState(0);
    const [isDone, setDone] = useState(false);

    useEffect(() => {
        if (!slid || isDone) return undefined;

        const move = (event) => {
            const track = trackRef.current;
            if (!track) return;

            const box = track.getBoundingClientRect();
            const span = Math.max(1, box.width - GRIP - PAD);
            const next = Math.min(1, Math.max(0, (event.clientX - box.left - PAD / 2 - GRIP / 2) / span));

            dragRef.current = true;

            if (next >= DONE_AT) {
                setDone(true);
                setSlid(1);
                return;
            }

            setSlid(next);
        };

        const drop = () => setSlid(0);

        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', drop);

        return () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', drop);
        };
    }, [slid, isDone]);

    return (
        <Rise as="section" className="close" id="contact">
            <Card className="close__card card--link" as="a" href="#work">
                <span className="close__spark">
                    <Spark />
                </span>
                <div className="card__foot">
                    <h2 className="close__line">
                        {TRACKS.length} projects
                        <br />
                        <span>worth exploring.</span>
                    </h2>
                    <span className="knob">
                        <Arrow />
                    </span>
                </div>
            </Card>

            <Card className="close__card">
                <span className="close__spark">
                    <Spark />
                </span>
                <div style={{ marginTop: 'auto' }}>
                    <h2 className="close__line">
                        Let&apos;s build
                        <br />
                        <span>something measured.</span>
                    </h2>

                    <div
                        className={`slide${isDone ? ' is-done' : ''}`}
                        ref={trackRef}
                        onPointerDown={(event) => {
                            if (isDone || !event.target.closest('.slide__grip')) return;
                            dragRef.current = false;
                            setSlid(0.001);
                        }}
                    >
                        <span
                            className="slide__fill"
                            style={{ transform: `scaleX(${isDone ? 1 : slid})` }}
                        />

                        {isDone ? (
                            <a className="slide__grip" href={`mailto:${CONTACT.email}`} aria-label="Send me an email">
                                <Mail size={18} />
                            </a>
                        ) : (
                            <button
                                type="button"
                                className="slide__grip"
                                style={{ marginLeft: `calc(${slid * 100}% - ${slid * GRIP}px)` }}
                                onClick={() => {
                                    if (!dragRef.current) setDone(true);
                                }}
                                aria-label="Reveal my email address"
                            >
                                <Arrow size={17} />
                            </button>
                        )}

                        <span className="slide__label">
                            {isDone ? (
                                <b>{CONTACT.email}</b>
                            ) : (
                                <>
                                    slide to reveal <b>my email</b>
                                </>
                            )}
                        </span>
                    </div>
                </div>
            </Card>

            <footer className="foot" style={{ gridColumn: '1 / -1' }}>
                <p className="readout">
                    {OBSERVER.city} · {Math.abs(OBSERVER.coordinate.lat).toFixed(4)}° S{' '}
                    {Math.abs(OBSERVER.coordinate.lon).toFixed(4)}° E · every number on this page is derived
                </p>
                <nav className="foot__links" aria-label="Elsewhere">
                    <a className="foot__link" href={CONTACT.github} target="_blank" rel="noreferrer">
                        <Github size={13} /> GitHub
                    </a>
                    <a className="foot__link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                        <Linkedin size={13} /> LinkedIn
                    </a>
                    <a className="foot__link" href={CONTACT.resume} download>
                        Résumé
                    </a>
                </nav>
            </footer>
        </Rise>
    );
}
