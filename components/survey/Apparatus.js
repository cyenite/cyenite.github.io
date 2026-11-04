import { CONTACT, OBSERVATIONS, SHEETS, STATIONS } from '../../data/survey';

/**
 * The titleblock, moved to the top of the page and made sticky. It is the one
 * piece of the old apparatus that still measures something: which sheet of the
 * set you are reading.
 */
export function SheetHeader({ activeSheet, onSearch }) {
    return (
        <header className="topblock">
            <a className="topblock__mark" href="#sheet-control">
                <span className="topblock__name">Aaron Rono</span>
                <span className="topblock__handle">cyenite</span>
            </a>

            <nav className="index" aria-label="Sheet index">
                <ul className="index__list">
                    {SHEETS.map((sheet) => (
                        <li key={sheet.id}>
                            <a
                                className="index__item"
                                href={`#sheet-${sheet.id}`}
                                aria-current={activeSheet === sheet.id ? 'true' : undefined}
                            >
                                <span className="index__code">{sheet.code}</span>
                                <span className="index__name">{sheet.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <button type="button" className="finder" onClick={onSearch} aria-haspopup="dialog">
                <span className="finder__label">Search</span>
                <kbd>/</kbd>
            </button>
        </header>
    );
}

export function SheetFooter() {
    return (
        <footer className="titleblock">
            <div className="titleblock__fields">
                <div className="titleblock__row">
                    <span className="titleblock__field">Survey</span>
                    <span className="titleblock__value">Aaron Rono, 2018 to 2026</span>
                </div>
                <div className="titleblock__row">
                    <span className="titleblock__field">Stations</span>
                    <span className="titleblock__value">{STATIONS.length} observed</span>
                </div>
                <div className="titleblock__row">
                    <span className="titleblock__field">Booked</span>
                    <span className="titleblock__value">
                        {OBSERVATIONS.length} observations, {OBSERVATIONS.length} corrected
                    </span>
                </div>
                <div className="titleblock__row">
                    <span className="titleblock__field">Sheets</span>
                    <span className="titleblock__value">
                        {String(SHEETS.length).padStart(2, '0')} in the set
                    </span>
                </div>
            </div>

            <div className="titleblock__sign">
                <p className="titleblock__hail">Open to work, and quick to answer.</p>
                <ul className="titleblock__links">
                    <li>
                        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </li>
                    <li>
                        <a href={CONTACT.github} target="_blank" rel="noreferrer noopener">
                            github.com/cyenite
                        </a>
                    </li>
                    <li>
                        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer noopener">
                            linkedin.com/in/aaronkip
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}
