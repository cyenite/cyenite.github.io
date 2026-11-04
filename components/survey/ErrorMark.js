/**
 * Error-class marks for the field book. Geometry alone separates the three
 * classes, so the book reads in greyscale: a struck reading is rejected, a
 * staggered pair is a bias with a sign, a scatter is noise with none.
 */
export default function ErrorMark({ mark, size = 14 }) {
    const half = size / 2;
    const edge = size - 2.5;

    const marks = {
        struck: (
            <>
                <circle cx={half} cy={half} r={half - 2.5} />
                <path d={`M 2.5 ${edge} L ${edge} 2.5`} />
            </>
        ),
        offset: (
            <>
                <path d={`M 2.5 ${half - 3} H ${edge - 3.5}`} />
                <path d={`M 6 ${half + 3} H ${edge}`} />
            </>
        ),
        scatter: (
            <>
                <circle cx={half - 3.5} cy={half - 2.5} r="1.3" className="mark__dot" />
                <circle cx={half + 3} cy={half - 3.5} r="1.3" className="mark__dot" />
                <circle cx={half + 1} cy={half + 3.5} r="1.3" className="mark__dot" />
            </>
        ),
    };

    return (
        <svg
            className="mark"
            data-mark={mark}
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            focusable="false"
        >
            {marks[mark] ?? marks.scatter}
        </svg>
    );
}
