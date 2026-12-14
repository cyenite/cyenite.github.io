import { Arrow, Github, Globe, Linkedin, Mail, Pin, Reticle, Seal, Spark, Traverse } from './marks';
import { Card, Rise } from './kit';
import {
    CONTACT,
    FIRST_YEAR,
    LAST_YEAR,
    OBSERVER,
    SETS,
    TOOL_COUNTS,
    TRACKS,
} from '../../data/show';

const SPOTLIGHT = [...TRACKS].sort((a, b) => b.year - a.year)[0];
const POST = { name: 'Solutech Limited', detail: 'Mobile Software Engineer' };

const CREST = ['Flutter', 'Dart', 'Rust', 'TypeScript', 'React', 'Vue', 'Python', 'Pine Script'];

const METRICS = [
    { id: 'shipped', value: TRACKS.length, unit: '', label: 'Projects shipped' },
    { id: 'span', value: Math.round(LAST_YEAR - FIRST_YEAR), unit: 'yr', label: 'Years in the field' },
    { id: 'bands', value: SETS.length, unit: '', label: 'Disciplines' },
    { id: 'tools', value: Object.keys(TOOL_COUNTS).length, unit: '', label: 'Tools in the rig' },
];

const SOCIALS = [
    { id: 'github', href: CONTACT.github, label: 'GitHub', icon: <Github /> },
    { id: 'linkedin', href: CONTACT.linkedin, label: 'LinkedIn', icon: <Linkedin /> },
    { id: 'email', href: `mailto:${CONTACT.email}`, label: 'Email', icon: <Mail /> },
];

const GATES = [
    { id: 'tour', href: '#tour', script: 'the record', eyebrow: 'Where it came from', title: 'The Career', art: <Traverse /> },
    { id: 'work', href: '#work', script: 'the set', eyebrow: 'Everything shipped', title: 'The Craft', art: <Reticle /> },
];

export default function Hero() {
    const place = `${OBSERVER.city} · ${Math.abs(OBSERVER.coordinate.lat).toFixed(4)}° S  ${Math.abs(OBSERVER.coordinate.lon).toFixed(4)}° E`;

    return (
        <header id="top">
            <Rise className="bento bento--hero">
                <Card className="ident">
                    <div className="ident__top">
                        <div className="ident__face">
                            <img src="./images/logos/bitmoji.png" alt="" width="86" height="86" />
                        </div>
                        <div>
                            <h1 className="ident__name">
                                {OBSERVER.name}
                                <span className="ident__verify" title="Software engineer">
                                    <Seal />
                                </span>
                            </h1>
                            <p className="ident__role">
                                {OBSERVER.role} · <span className="note">{OBSERVER.handle}</span>
                            </p>
                            <p className="readout" style={{ marginTop: 6 }}>
                                <Pin size={11} /> {place}
                            </p>
                        </div>
                    </div>

                    <p className="ident__body">
                        A <b>software engineer</b> of eight years: mobile applications in Flutter, web
                        platforms, systems work in Rust, and instruments for measuring markets. Most of it
                        exists because <b>the tool for the job did not</b>. The geomatics degree is only
                        where the habit of measuring things first came from.
                    </p>

                    <div className="ident__post">
                        <span className="ident__badge">
                            <Spark size={20} />
                        </span>
                        <div style={{ flex: 1, minWidth: 180 }}>
                            <p style={{ fontWeight: 600 }}>{POST.name}</p>
                            <p className="readout">{POST.detail} · present</p>
                        </div>
                        <a className="chip chip--lit" href={OBSERVER.postLink} target="_blank" rel="noreferrer">
                            <Globe size={12} /> Visit
                        </a>
                    </div>

                    <ul className="ident__tags">
                        {CREST.map((tool) => (
                            <li className="chip" key={tool}>
                                {tool}
                            </li>
                        ))}
                    </ul>
                </Card>

                <Card className="spot card--link" as="a" href={SPOTLIGHT.link} target="_blank" rel="noreferrer">
                    <span className="spot__art">
                        <Reticle width={230} />
                    </span>
                    <p className="card__eyebrow">Latest · {SPOTLIGHT.date}</p>
                    <h2 className="spot__name">
                        {SPOTLIGHT.name}
                        <Seal size={16} />
                    </h2>
                    <p className="spot__blurb">{SPOTLIGHT.blurb}</p>
                    <div className="card__foot">
                        <ul className="ident__tags" style={{ marginTop: 0 }}>
                            {SPOTLIGHT.stack.slice(0, 2).map((tool) => (
                                <li className="chip" key={tool}>
                                    {tool}
                                </li>
                            ))}
                        </ul>
                        <span className="knob">
                            <Arrow />
                        </span>
                    </div>
                </Card>

                {GATES.map((gate) => (
                    <Card className="gate card--link" as="a" href={gate.href} key={gate.id}>
                        <span className="gate__art">{gate.art}</span>
                        <span className="gate__script">{gate.script}</span>
                        <div className="card__foot">
                            <div>
                                <p className="card__eyebrow">{gate.eyebrow}</p>
                                <h2 className="card__title" style={{ marginTop: 6 }}>
                                    {gate.title}
                                </h2>
                            </div>
                            <span className="knob">
                                <Arrow />
                            </span>
                        </div>
                    </Card>
                ))}
            </Rise>

            <Rise className="connect">
                {SOCIALS.slice(0, 1).map((social) => (
                    <a
                        className="orb"
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                    >
                        {social.icon}
                    </a>
                ))}

                <span className="handle">
                    <img className="handle__face" src="./images/logos/bitmoji.png" alt="" width="32" height="32" />
                    <span>
                        <span style={{ display: 'block', fontSize: '0.84375rem', fontWeight: 600 }}>
                            {OBSERVER.handle}
                        </span>
                        <span className="handle__at">@{OBSERVER.handle}</span>
                    </span>
                    <a className="handle__go" href={`mailto:${CONTACT.email}`}>
                        Say hello
                    </a>
                </span>

                {SOCIALS.slice(1).map((social) => (
                    <a
                        className="orb"
                        key={social.id}
                        href={social.href}
                        target={social.id === 'email' ? undefined : '_blank'}
                        rel="noreferrer"
                        aria-label={social.label}
                    >
                        {social.icon}
                    </a>
                ))}
            </Rise>

            <Rise className="metrics">
                {METRICS.map((metric) => (
                    <Card className="metric card--quiet" key={metric.id}>
                        <p className="metric__value">
                            {metric.value}
                            {metric.unit ? <sup>{metric.unit}</sup> : null}
                        </p>
                        <p className="metric__label">{metric.label}</p>
                    </Card>
                ))}
            </Rise>
        </header>
    );
}
