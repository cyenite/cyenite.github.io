import { useMemo, useState } from 'react';

import { Arrow, KindMark, Plus } from './marks';
import { Band, Card, Rise } from './kit';
import { SETLIST, TRACKS } from '../../data/show';

const PAGE = 12;
const LANES = [{ id: 'all', name: 'Everything', note: 'the whole set', count: TRACKS.length }, ...SETLIST.map((set) => ({
    id: set.id,
    name: set.name,
    note: set.note,
    count: set.tracks.length,
}))];

export default function Work() {
    const [lane, setLane] = useState('all');
    const [shown, setShown] = useState(PAGE);

    const picked = useMemo(
        () => (lane === 'all' ? TRACKS : TRACKS.filter((track) => track.band === lane)),
        [lane]
    );

    const note = LANES.find((entry) => entry.id === lane)?.note ?? '';
    const rest = picked.length - shown;

    const choose = (id) => {
        setLane(id);
        setShown(PAGE);
    };

    return (
        <Band
            id="work"
            station={`Station 01 · ${TRACKS.length} entries`}
            title="The set"
            note={`Everything shipped between 2018 and 2026, newest first. Currently reading: ${note}.`}
        >
            <Rise className="filters" style={{ marginBottom: 'var(--gap)' }}>
                {LANES.map((entry) => (
                    <button
                        type="button"
                        key={entry.id}
                        className={`filter${lane === entry.id ? ' is-on' : ''}`}
                        onClick={() => choose(entry.id)}
                        aria-pressed={lane === entry.id}
                    >
                        {entry.name}
                        <span className="filter__n">{String(entry.count).padStart(2, '0')}</span>
                    </button>
                ))}
            </Rise>

            <div className="works">
                {picked.slice(0, shown).map((track) => (
                    <Card
                        key={track.id}
                        as={track.link ? 'a' : 'article'}
                        href={track.link || undefined}
                        target={track.link ? '_blank' : undefined}
                        rel={track.link ? 'noreferrer' : undefined}
                        className={`work${track.link ? ' card--link' : ''}${track.order === 1 ? ' work--loud' : ''}`}
                    >
                        <div className="work__head">
                            <p className="work__cue">
                                <span className="work__glyph">
                                    <KindMark glyph={track.mark} />
                                </span>
                                {track.cue} · {track.date}
                            </p>
                            {track.link ? (
                                <span className="work__arrow">
                                    <Arrow size={14} />
                                </span>
                            ) : null}
                        </div>

                        <h3 className="work__name">{track.name}</h3>
                        <p className="work__blurb">{track.blurb}</p>

                        <ul className="work__stack">
                            {track.stack.map((tool) => (
                                <li className="chip" key={tool}>
                                    {tool}
                                </li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>

            {rest > 0 ? (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
                    <button type="button" className="filter" onClick={() => setShown(shown + PAGE)}>
                        <Plus size={13} />
                        {rest} more in this lane
                    </button>
                </div>
            ) : null}
        </Band>
    );
}
