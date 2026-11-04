import Glyph from './Glyph';

const LINK_LABEL = {
    'pub.dev': 'View package',
    'github.com': 'View repository',
    'tradingview.com': 'View published script',
    'ctrader.com': 'View product page',
    'marketplace.visualstudio.com': 'View marketplace listing',
    'plugins.jetbrains.com': 'View marketplace listing',
};

function linkLabel(href) {
    const match = Object.keys(LINK_LABEL).find((host) => href.includes(host));
    return match ? LINK_LABEL[match] : 'Open live site';
}

/**
 * One line of the register. `order` no longer gates a label at a zoom level; it
 * sets the scanning hierarchy instead, so a band of sixteen has a shape.
 */
export default function ProjectRow({ station }) {
    const { blurb, date, glyph, id, kindLabel, link, name, order, stack } = station;

    return (
        <article className="entry" id={`project-${id}`} data-order={order}>
            <div className="entry__head">
                <h4 className="entry__name">
                    <Glyph shape={glyph} size={14} />
                    {name}
                </h4>
                <p className="entry__meta">
                    <span className="entry__date">{date}</span>
                    <span className="entry__kind">{kindLabel}</span>
                </p>
            </div>

            <div className="entry__body">
                <p className="entry__blurb">{blurb}</p>

                <p className="entry__stack">
                    {stack.map((item) => (
                        <span key={item} className="tag">
                            {item}
                        </span>
                    ))}
                </p>
            </div>

            <div className="entry__link">
                {link ? (
                    <a href={link} target="_blank" rel="noreferrer noopener">
                        {linkLabel(link)}
                        <span aria-hidden="true"> ↗</span>
                    </a>
                ) : (
                    <span className="entry__unpublished">Never published</span>
                )}
            </div>
        </article>
    );
}
