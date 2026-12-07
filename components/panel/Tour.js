import { Band, Card, Rise } from './kit';
import { Benchmark } from './marks';
import { LAST_YEAR, PROFILE } from '../../data/show';

const KIND_LABELS = { post: 'Post', study: 'Study', cert: 'Training' };

const STOPS = [...PROFILE].sort((a, b) => b.to - a.to);

export default function Tour() {
    return (
        <Band
            id="tour"
            station="Station 03 · the record"
            title="Where it came from"
            note="Eight years of engineering posts, a degree in geomatics, and the Android training that started it."
        >
            <Rise className="tour">
                {STOPS.map((stop) => {
                    const isLive = stop.to >= LAST_YEAR;

                    return (
                        <Card className={`stop${isLive ? ' stop--live' : ''}`} key={stop.id}>
                            <span className="stop__rail">
                                <Benchmark size={14} />
                            </span>
                            <div>
                                <p className="stop__span">
                                    {Math.floor(stop.from)} - {isLive ? 'now' : Math.floor(stop.to)}
                                    <span className="chip" style={{ marginLeft: 8 }}>
                                        {KIND_LABELS[stop.kind]}
                                    </span>
                                </p>
                                <h3 className="stop__name">{stop.name}</h3>
                                <p className="stop__detail">{stop.detail}</p>
                                <p className="stop__note">{stop.note}</p>
                            </div>
                        </Card>
                    );
                })}
            </Rise>
        </Band>
    );
}
