import { useState } from 'react';

import { Arrow, Github, Linkedin, Mail, Spark } from './marks';
import { Card, Rise } from './kit';
import { CONTACT, OBSERVER, TRACKS } from '../../data/show';

const DONE_AT = 85;

export default function Closing() {
    const [slid, setSlid] = useState(0);
    const [isDone, setDone] = useState(false);

    const settle = (event) => {
        if (Number(event.target.value) < DONE_AT) {
            setSlid(0);
            return;
        }

        setDone(true);
        window.location.href = `mailto:${CONTACT.email}`;
    };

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

                    <div className={`slide${isDone ? ' is-done' : ''}`}>
                        {isDone ? (
                            <a className="slide__sent" href={`mailto:${CONTACT.email}`}>
                                <span className="slide__grip">
                                    <Mail size={18} />
                                </span>
                                <b>Say hello</b>
                            </a>
                        ) : (
                            <>
                                <span
                                    className="slide__fill"
                                    style={{ transform: `scaleX(${slid / 100})` }}
                                />
                                <span className="slide__label">
                                    slide to <b>say hello</b>
                                </span>
                                <input
                                    type="range"
                                    className="slide__range"
                                    min="0"
                                    max="100"
                                    step="1"
                                    value={slid}
                                    onChange={(event) => setSlid(Number(event.target.value))}
                                    onPointerUp={settle}
                                    onPointerCancel={settle}
                                    onKeyUp={settle}
                                    onBlur={settle}
                                    aria-label="Slide to open an email to me"
                                />
                            </>
                        )}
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
