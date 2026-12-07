import { Band, Card, Rise } from './kit';
import { RIG, TRACKS } from '../../data/show';

const LOUD = 6;

export default function Rig() {
    return (
        <Band
            id="rig"
            station="Station 02 · the instrument case"
            title="The rig"
            note={`Counts are derived from the ${TRACKS.length} projects, not typed by hand. The lit ones are what I reach for first.`}
        >
            <Rise className="rig">
                {RIG.map((group) => (
                    <Card className="rig__group" key={group.id}>
                        <h3 className="rig__name">
                            {group.name}
                            <span className="readout">{String(group.items.length).padStart(2, '0')}</span>
                        </h3>
                        <ul className="rig__items">
                            {group.items.map((item) => (
                                <li className={`tool${item.count >= LOUD ? ' tool--top' : ''}`} key={item.name}>
                                    {item.name}
                                    <span className="tool__n">{item.count}</span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </Rise>
        </Band>
    );
}
