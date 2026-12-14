import { useRef, useState } from 'react';

import { Card, Rise } from './kit';
import { FIRST_YEAR, LAST_YEAR, SETS, TRACKS } from '../../data/show';

const BASE = 104;
const SPAN = LAST_YEAR - FIRST_YEAR;
const RISE = { 1: 84, 2: 52, 3: 28 };
const HIT = 1000 / TRACKS.length;

const YEARS = Array.from(
    { length: Math.floor(LAST_YEAR) - Math.ceil(FIRST_YEAR) + 1 },
    (unused, step) => Math.ceil(FIRST_YEAR) + step
);

const atYear = (year) => ((year - FIRST_YEAR) / SPAN) * 1000;

const bandName = (band) => SETS.find((set) => set.id === band)?.name ?? '';

const STATIONS = TRACKS.map((track) => ({
    id: track.id,
    name: track.name,
    date: track.date,
    band: track.band,
    high: RISE[track.order],
    lead: track.order === 1,
    x: atYear(track.year),
}));

export default function Profile() {
    const marks = useRef([]);
    const [held, setHeld] = useState(null);
    const [cursor, setCursor] = useState(0);

    const step = (to) => {
        const next = Math.min(STATIONS.length - 1, Math.max(0, to));
        setCursor(next);
        marks.current[next]?.focus();
    };

    const onKeyDown = (event) => {
        const moves = {
            ArrowLeft: cursor - 1,
            ArrowRight: cursor + 1,
            Home: 0,
            End: STATIONS.length - 1,
        };

        if (!(event.key in moves)) return;

        event.preventDefault();
        step(moves[event.key]);
    };

    return (
        <Rise>
            <Card className="profile">
                <div className="profile__head">
                    <p className="card__eyebrow">Levelling run · {TRACKS.length} stations · 2018 to 2026</p>
                    <p className="readout profile__held" aria-live="polite">
                        {held ? (
                            <>
                                <b>{held.name}</b> · {held.date} · {bandName(held.band)}
                            </>
                        ) : (
                            'hover, tap or arrow through the run'
                        )}
                    </p>
                </div>

                <svg
                    className="profile__plot"
                    viewBox={`0 0 1000 ${BASE + 18}`}
                    preserveAspectRatio="none"
                    aria-label={`A levelling profile of ${TRACKS.length} projects between 2018 and 2026, taller marks for the headline work.`}
                >
                    <g className="profile__grid" aria-hidden="true">
                        {YEARS.map((year) => (
                            <line key={year} x1={atYear(year)} x2={atYear(year)} y1="6" y2={BASE} />
                        ))}
                        <line x1="0" x2="1000" y1={BASE} y2={BASE} className="profile__datum" />
                    </g>

                    <g className="profile__marks" role="group" onKeyDown={onKeyDown}>
                        {STATIONS.map((station, index) => (
                            <g
                                key={station.id}
                                ref={(node) => {
                                    marks.current[index] = node;
                                }}
                                className={`profile__mark${station.lead ? ' is-lead' : ''}${
                                    held?.id === station.id ? ' is-held' : ''
                                }`}
                                role="button"
                                tabIndex={index === cursor ? 0 : -1}
                                aria-label={`${station.name}, ${station.date}, ${bandName(station.band)}`}
                                onPointerEnter={() => setHeld(station)}
                                onPointerLeave={() => setHeld(null)}
                                onFocus={() => {
                                    setCursor(index);
                                    setHeld(station);
                                }}
                                onBlur={() => setHeld(null)}
                            >
                                <rect
                                    className="profile__hit"
                                    x={station.x - HIT / 2}
                                    y="0"
                                    width={HIT}
                                    height={BASE}
                                />
                                <line
                                    x1={station.x}
                                    x2={station.x}
                                    y1={BASE}
                                    y2={BASE - station.high}
                                    vectorEffect="non-scaling-stroke"
                                />
                                <circle cx={station.x} cy={BASE - station.high} r="2.5" vectorEffect="non-scaling-stroke" />
                            </g>
                        ))}
                    </g>
                </svg>

                <ul className="profile__scale" aria-hidden="true">
                    {YEARS.map((year) => (
                        <li key={year} style={{ left: `${(atYear(year) / 1000) * 100}%` }}>
                            {String(year).slice(2)}
                        </li>
                    ))}
                </ul>

                <p className="profile__legend">
                    <span className="profile__swatch" aria-hidden="true" />
                    Taller marks are bigger builds, lit marks are the headline work, and the numbers along the
                    base are years.
                </p>
            </Card>
        </Rise>
    );
}
