export function Spark() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${22.5 * i} 50 50)`}
          stroke="currentColor"
          strokeWidth="11"
          d="M50 0V100"
        />
      ))}
    </svg>
  );
}

export default function Cover() {
  return (
    <>
      <div className="collage" aria-hidden="true">
        <div className="tile city" />
        <div className="tile record">
          <i />
        </div>
        <div className="tile alps">
          <em>Escape</em>
        </div>
        <div className="tile concert" />
        <div className="tile poster">
          <Spark />
          <b>
            Studio
            <br />
            Days
          </b>
        </div>
        <div className="tile run" />
        <div className="tile art">
          <i />
          <i />
          <i />
        </div>
        <div className="tile office" />
        <div className="tile spectrum" />
      </div>
      <h1>
        <svg viewBox="0 0 1000 246" role="img" aria-label="2026">
          <defs>
            <path
              id="two"
              d="M3 92Q9 3 120 3C193 3 232 32 232 80C232 119 206 141 150 161L85 184H233V241H4V186Q4 151 58 131L134 103C156 95 164 89 164 78C164 65 149 58 120 58Q71 58 68 100Z"
            />
          </defs>
          <use href="#two" />
          <path
            fillRule="evenodd"
            d="M370 2C454 2 501 46 501 123S454 244 370 244S239 200 239 123S286 2 370 2M370 62C328 62 308 83 308 123S328 184 370 184S432 163 432 123S412 62 370 62"
          />
          <use href="#two" x="504" />
          <path
            fillRule="evenodd"
            d="M992 72L923 81Q913 56 876 56Q815 56 814 112Q838 86 898 86C963 86 998 114 998 161C998 215 947 244 875 244Q745 244 745 126Q745 2 876 2Q972 2 992 72M871 133C834 133 819 144 819 161S836 190 874 190S929 179 929 161S912 133 871 133"
          />
        </svg>
      </h1>
    </>
  );
}
