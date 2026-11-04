import { useMemo } from 'react';

import {
    BAND_COUNTS,
    CONTACT,
    ERROR_CLASSES,
    HORIZON,
    KINDS,
    OBSERVATIONS,
    OBSERVATION_COUNTS,
    OBSERVER,
    PROFILE,
    REGISTER,
    STATIONS,
    TOOL_INDEX,
} from '../../data/survey';
import ErrorMark from './ErrorMark';
import Glyph from './Glyph';
import ProjectRow from './ProjectRow';

/**
 * Each section is a sheet in the set and keeps its number. The number is all the
 * old plane navigation left behind, and it is worth keeping: it reads as a
 * drawing register rather than as a scroll position.
 */
function SheetMark({ code, name, note }) {
    return (
        <header className="mark">
            <span className="mark__code">{code}</span>
            <h2 className="mark__name" id={`sheet-${code}-title`}>
                {name}
            </h2>
            <p className="mark__note">{note}</p>
        </header>
    );
}

export function ControlSheet() {
    return (
        <section className="sheet sheet--control" id="sheet-control" aria-labelledby="sheet-01-title">
            <SheetMark code="01" name="Control" note="Primary station and observer" />

            <div className="control">
                <div className="control__plate">
                    <p className="plate__eyeline">
                        <span className="plate__handle">{OBSERVER.handle}</span>
                        <span className="plate__datum">{OBSERVER.datum}</span>
                        <span className="plate__open">Open to work</span>
                    </p>

                    <h1 className="plate__name">
                        Aaron
                        <br />
                        Rono
                    </h1>

                    <p className="plate__role">{OBSERVER.role}</p>
                    <p className="plate__post">
                        <a href={OBSERVER.postLink} target="_blank" rel="noreferrer noopener">
                            {OBSERVER.post}
                            <span aria-hidden="true"> ↗</span>
                        </a>
                    </p>

                    <p className="plate__summary">{OBSERVER.summary}</p>

                    <ul className="plate__contact">
                        <li>
                            <a href={`mailto:${CONTACT.email}`}>Email</a>
                        </li>
                        <li>
                            <a href={CONTACT.github} target="_blank" rel="noreferrer noopener">
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener">
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <a href={CONTACT.resume} target="_blank" rel="noreferrer noopener">
                                Resume
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="observations">
                    <h3 className="observations__title">Field notes</h3>
                    <ul className="observations__list">
                        {OBSERVER.lines.map((line, index) => (
                            <li key={line}>
                                <span className="observations__index" aria-hidden="true">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                {line}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export function ActivitiesSheet() {
    return (
        <section className="sheet sheet--register" id="sheet-survey" aria-labelledby="sheet-02-title">
            <SheetMark
                code="02"
                name="Activities"
                note={`${STATIONS.length} things built, 2018 to 2026`}
            />

            {REGISTER.map((band) => (
                <div className="band" key={band.id}>
                    <div className="band__head">
                        <h3 className="band__name">{band.name}</h3>
                        <span className="band__count">{BAND_COUNTS[band.id] ?? 0}</span>
                        <p className="band__about">{band.about}</p>
                    </div>

                    <div className="band__entries">
                        {band.stations.map((station) => (
                            <ProjectRow key={station.id} station={station} />
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
}

const SECTION_FLOOR = 2014;
const MAX_DEPTH = HORIZON - SECTION_FLOOR;
const LABEL_GAP = 14;

/**
 * A borehole log. Depth is years before the present, so a stratum's top is when
 * that period ended. Concurrent periods genuinely overlap in depth, so they are
 * assigned to lanes the way a draughtsman splits a log into parallel columns,
 * and labels are pushed down to clear one another.
 */
function layoutSection(entries) {
    const depthOf = (year) => ((HORIZON - year) / MAX_DEPTH) * 100;
    const lanes = [];

    const bands = entries.map((entry) => {
        const top = depthOf(entry.to);
        const bottom = depthOf(entry.from);

        let lane = 0;
        while (lanes[lane]?.some((other) => top < other.bottom && bottom > other.top)) lane += 1;
        const band = { ...entry, top, bottom, lane };
        if (!lanes[lane]) lanes[lane] = [];
        lanes[lane].push(band);

        return band;
    });

    let cursor = -Infinity;
    for (const band of [...bands].sort((a, b) => a.top - b.top)) {
        band.labelTop = Math.max(band.top, cursor + LABEL_GAP);
        cursor = band.labelTop;
    }

    return { bands, laneCount: lanes.length };
}

const DEPTH_TICKS = [0, 2, 4, 6, 8, 10, 12];

function spanLabel({ from, to }) {
    if (to >= HORIZON) return `${Math.floor(from)} to now`;
    const start = Math.floor(from);
    const end = Math.floor(to);
    return start === end ? String(start) : `${start}-${end}`;
}

export function SectionSheet() {
    const { bands, laneCount } = useMemo(() => layoutSection(PROFILE), []);

    return (
        <section className="sheet sheet--section" id="sheet-section" aria-labelledby="sheet-03-title">
            <SheetMark code="03" name="Section" note="Where the training came from" />

            <div className="section__drawing">
                <div className="section__depth" aria-hidden="true">
                    {DEPTH_TICKS.map((depth) => (
                        <span
                            key={depth}
                            className="section__depth-tick"
                            style={{ top: `${(depth / MAX_DEPTH) * 100}%` }}
                        >
                            {depth}
                        </span>
                    ))}
                    <span className="section__depth-unit">yr bp</span>
                </div>

                <div className="section__core" style={{ '--lanes': laneCount }} aria-hidden="true">
                    {bands.map((band) => (
                        <div
                            key={band.id}
                            className="core-band"
                            data-kind={band.kind}
                            style={{
                                top: `${band.top}%`,
                                height: `${band.bottom - band.top}%`,
                                left: `calc(${band.lane} * (100% / var(--lanes)))`,
                                width: `calc(100% / var(--lanes))`,
                            }}
                        />
                    ))}
                </div>

                <ol className="section__log">
                    {bands.map((band) => (
                        <li key={band.id} className="log-entry" style={{ top: `${band.labelTop}%` }}>
                            <span className="log-entry__span">{spanLabel(band)}</span>
                            <h3>{band.name}</h3>
                            <p className="log-entry__detail">{band.detail}</p>
                            <p className="log-entry__note">{band.note}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function LegendSheet() {
    return (
        <section className="sheet sheet--legend" id="sheet-legend" aria-labelledby="sheet-04-title">
            <SheetMark code="04" name="Legend" note="Key, tools, and how to reach me" />

            <div className="legend__grid">
                <div className="legend__box legend__box--symbols">
                    <h3 className="legend__heading">What the markers mean</h3>
                    <ul className="symbology">
                        {Object.entries(KINDS).map(([key, value]) => (
                            <li key={key}>
                                <Glyph shape={value.glyph} size={15} />
                                <span>{value.label}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="legend__gloss">
                        Shape carries the meaning rather than colour, so the register still reads in
                        greyscale and under colour-vision deficiency.
                    </p>
                </div>

                <div className="legend__box legend__box--contact">
                    <h3 className="legend__heading">Sheet contact</h3>
                    <ul className="contact">
                        <li>
                            <span className="contact__field">Email</span>
                            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                        </li>
                        <li>
                            <span className="contact__field">GitHub</span>
                            <a href={CONTACT.github} target="_blank" rel="noreferrer noopener">
                                github.com/cyenite
                            </a>
                        </li>
                        <li>
                            <span className="contact__field">LinkedIn</span>
                            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener">
                                linkedin.com/in/aaronkip
                            </a>
                        </li>
                        <li>
                            <span className="contact__field">Resume</span>
                            <a href={CONTACT.resume} target="_blank" rel="noreferrer noopener">
                                cyenite-resume.pdf
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="legend__box legend__box--tools">
                    <h3 className="legend__heading">Tools</h3>
                    <p className="legend__lede">
                        Grouped by what they are, sized by how often they were used. Every count comes
                        from the register, so no second list can drift out of step with it.
                    </p>
                    {TOOL_INDEX.map((group) => (
                        <div className="toolgroup" key={group.id}>
                            <h4 className="toolgroup__name">{group.name}</h4>
                            <ul className="toolgroup__list">
                                {group.items.map((item) => (
                                    <li key={item.name}>
                                        <span
                                            className="tool"
                                            data-weight={
                                                item.count >= 7 ? 'high' : item.count >= 3 ? 'mid' : 'low'
                                            }
                                        >
                                            <span className="tool__name">{item.name}</span>
                                            <span className="tool__count">{item.count}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/**
 * A field book. Every entry is a reading that was booked wrong while building
 * this site, kept beside the correction that followed, and classed by the survey
 * taxonomy rather than by severity. The closure is deliberately not zero: a
 * traverse that closes exactly has usually been adjusted.
 */
export function FieldBookSheet() {
    const closure = [
        `${OBSERVATIONS.length} obs`,
        ...Object.entries(ERROR_CLASSES).map(
            ([kind, value]) => `${OBSERVATION_COUNTS[kind] ?? 0} ${value.label.toLowerCase()}`
        ),
        `${OBSERVATIONS.length} corrected`,
    ].join('  ·  ');

    return (
        <section className="sheet sheet--fieldbook" id="sheet-fieldbook" aria-labelledby="sheet-05-title">
            <SheetMark code="05" name="Field book" note="Observations, corrections, and misclosure" />

            <div className="fieldbook__key">
                <p className="fieldbook__lede">
                    Readings taken wrong while building this site, kept with the correction that
                    followed. Classed the way a survey classes error, which says more about a mistake
                    than calling it a bug does. Some of them are about a version of this site that no
                    longer exists; a field book is not revised when the instrument changes.
                </p>
                <ul className="errorkey">
                    {Object.entries(ERROR_CLASSES).map(([kind, value]) => (
                        <li key={kind}>
                            <ErrorMark mark={value.mark} size={14} />
                            <span className="errorkey__label">{value.label}</span>
                            <span className="errorkey__count">{OBSERVATION_COUNTS[kind] ?? 0}</span>
                            <span className="errorkey__note">{value.note}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <p className="fieldbook__misclosure">{closure}</p>

            <ol className="fieldbook__book" style={{ '--rows': Math.ceil(OBSERVATIONS.length / 2) }}>
                {OBSERVATIONS.map((observation, index) => {
                    const grade = ERROR_CLASSES[observation.kind];

                    return (
                        <li className="obs" key={observation.id} id={`obs-${observation.id}`}>
                            <span className="obs__number" aria-hidden="true">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <h3 className="obs__head">
                                <span className="obs__area">{observation.area}</span>
                                <span className="obs__grade">
                                    <ErrorMark mark={grade.mark} size={13} />
                                    {grade.label}
                                </span>
                            </h3>

                            <dl className="obs__book">
                                <dt>Booked</dt>
                                <dd className="obs__booked">{observation.booked}</dd>
                                <dt>Found</dt>
                                <dd className="obs__found">{observation.found}</dd>
                                <dt className="obs__corr">Corr</dt>
                                <dd className="obs__fix">{observation.fix}</dd>
                            </dl>
                        </li>
                    );
                })}
            </ol>

            <div className="fieldbook__closure">
                <p className="fieldbook__note">
                    A traverse that closes exactly has usually been adjusted. This one is booked as
                    observed.
                </p>
            </div>
        </section>
    );
}
