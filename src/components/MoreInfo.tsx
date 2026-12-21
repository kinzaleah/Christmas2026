import { useState, type ReactNode } from "react";
import type { TicketDetails } from "../ticketDetails";
import "./MoreInfo.css";

type Props = {
  details: TicketDetails;
  onBack: () => void;
};

const seatView = {
  url: "https://aviewfrommyseat.co.uk/venue/Savoy+Theatre/Stalls/Q/",
  photos: [
    {
      seat: 2,
      image:
        "https://aviewfrommyseat.co.uk/medium/Amberjade-20250524130140-22.jpg",
    },
    {
      seat: 9,
      image:
        "https://aviewfrommyseat.co.uk/medium/anonymous-20250311182050-86.jpg",
    },
    {
      seat: 12,
      image:
        "https://aviewfrommyseat.co.uk/medium/anonymous-20240224092747.jpg",
    },
  ],
};

type Destination = {
  id: string;
  name: string;
  short: string;
  duration: string;
  /** Tube time from Uxbridge, used for the Uxbridge Nando's journey total. */
  tubeMins: number;
  /** Google Maps walking time from this station to the Savoy. */
  walkToSavoyMins: number;
  /** Search text Google Maps understands for walking directions. */
  mapsName: string;
};

const destinations: Destination[] = [
  {
    id: "1000045",
    name: "Charing Cross",
    short: "Charing Cross",
    duration: "approx 1 hr 4 mins",
    tubeMins: 64,
    walkToSavoyMins: 6,
    mapsName: "Charing Cross Station, London",
  },
  {
    id: "1000254",
    name: "Waterloo",
    short: "Waterloo",
    duration: "approx 58 mins",
    tubeMins: 58,
    walkToSavoyMins: 17,
    mapsName: "Waterloo Station, London",
  },
  {
    id: "1000056",
    name: "Covent Garden Underground Station",
    short: "Covent Garden",
    duration: "approx 1 hr 13 mins",
    tubeMins: 73,
    walkToSavoyMins: 6,
    mapsName: "Covent Garden Underground Station, London",
  },
];

const tflJourneyUrl = (to: Destination, time: string) => {
  const params = new URLSearchParams({
    JpType: "publictransport",
    InputFrom: "Uxbridge Underground Station",
    From: "Uxbridge Underground Station",
    FromId: "1000246",
    InputTo: to.name,
    To: to.name,
    ToId: to.id,
    TimeIs: "arriving",
    Date: "20270322",
    Time: time,
  });
  params.append("Mode", "tube");
  params.append("Mode", "elizabeth-line");
  params.append("JourneyPreference", "leastinterchange");
  params.append("Via", "");
  return `https://tfl.gov.uk/plan-a-journey/results?${params}`;
};

const arrivalTimes = [
  { time: "1600", label: "4:00pm" },
  { time: "1630", label: "4:30pm" },
  { time: "1700", label: "5:00pm" },
  { time: "1730", label: "5:30pm" },
  { time: "1800", label: "6:00pm" },
  { time: "1830", label: "6:30pm" },
];

const STEP_MINUTES = 15;
const EARLIEST = 0;
const LATEST = 23 * 60 + 45;

const toTfl = (mins: number) =>
  `${String(Math.floor(mins / 60)).padStart(2, "0")}${String(mins % 60).padStart(2, "0")}`;

const toLabel = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
};

/**
 * Parses relaxed times such as "7", "7pm", "7:15", "7.15pm", "715" or "19:15".
 * Hours 1–11 without am/pm are treated as pm, since it's an evening show.
 */
function parseTime(text: string): number | null {
  const match = text
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})(?:[:.\s]?(\d{2}))?\s*(am|pm|a|p)?$/);
  if (!match) return null;
  let h = Number(match[1]);
  const m = match[2] ? Number(match[2]) : 0;
  const suffix = match[3]?.[0];
  if (m > 59 || h > 23 || (suffix && (h < 1 || h > 12))) return null;
  if (suffix === "p" && h < 12) h += 12;
  else if (suffix === "a" && h === 12) h = 0;
  else if (!suffix && h >= 1 && h <= 11) h += 12;
  return h * 60 + m;
}

/** Lets the visitor type or step through arrival times; the TfL link updates as the time changes. */
function CustomArrival({ destination }: { destination: Destination | null }) {
  const [minutes, setMinutes] = useState(18 * 60 + 30);
  const [draft, setDraft] = useState(toLabel(18 * 60 + 30));
  const invalid = parseTime(draft) === null;

  const update = (mins: number) => {
    setMinutes(mins);
    setDraft(toLabel(mins));
  };

  const step = (dir: number) => {
    const base = parseTime(draft) ?? minutes;
    update(Math.min(LATEST, Math.max(EARLIEST, base + dir * STEP_MINUTES)));
  };

  const onType = (text: string) => {
    setDraft(text);
    const parsed = parseTime(text);
    if (parsed !== null) setMinutes(parsed);
  };

  return (
    <div className="info__custom">
      <label htmlFor="custom-arrival">Or pick your own arrival time:</label>
      <div className="info__custom-row">
        <div className={`time-stepper${invalid ? " is-invalid" : ""}`}>
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={minutes <= EARLIEST}
            aria-label={`${STEP_MINUTES} minutes earlier`}
          >
            −
          </button>
          <input
            id="custom-arrival"
            type="text"
            inputMode="text"
            autoComplete="off"
            value={draft}
            onChange={(e) => onType(e.target.value)}
            onBlur={() => setDraft(toLabel(minutes))}
            onKeyDown={(e) => {
              if (e.key === "Enter") setDraft(toLabel(minutes));
              // Arrow keys and +/- step the time instead of typing into the box.
              if (["ArrowUp", "+", "="].includes(e.key)) {
                e.preventDefault();
                step(1);
              }
              if (["ArrowDown", "-", "_"].includes(e.key)) {
                e.preventDefault();
                step(-1);
              }
            }}
            aria-invalid={invalid}
            aria-describedby="custom-arrival-hint"
          />
          <button
            type="button"
            onClick={() => step(1)}
            disabled={minutes >= LATEST}
            aria-label={`${STEP_MINUTES} minutes later`}
          >
            +
          </button>
        </div>
        <a
          className={`info__link${destination ? "" : " is-disabled"}`}
          href={
            destination ? tflJourneyUrl(destination, toTfl(minutes)) : undefined
          }
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!destination}
        >
          Go!
        </a>
      </div>
      <p
        id="custom-arrival-hint"
        className={`info__custom-hint${invalid ? " is-invalid" : ""}`}
      >
        {invalid
          ? "Hmm, try something like 6:45pm or 18:45"
          : "Type a time like 7pm or 18:45, or tap the buttons to change by 15 mins"}
      </p>
    </div>
  );
}

/** Pick a destination station, then an arrival time; each link opens the matching TfL search. */
function TravelPlanner({
  destination,
  setDestination,
}: {
  destination: Destination | null;
  setDestination: (d: Destination) => void;
}) {
  return (
    <>
      <p className="info__link-heading">
        <strong>From Uxbridge · 22 March 2027</strong>
      </p>
      <p className="info__link-heading" id="dest-label">
        1. Where to?
      </p>
      <div
        className="dest-options"
        role="radiogroup"
        aria-labelledby="dest-label"
      >
        {destinations.map((d) => {
          const selected = destination?.id === d.id;
          return (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`dest-option${selected ? " is-selected" : ""}`}
              onClick={() => setDestination(d)}
            >
              <span className="dest-option__check" aria-hidden="true">
                {selected ? "✓" : ""}
              </span>
              <span className="dest-option__text">
                <span className="dest-option__route">
                  <span className="dest-option__from">Uxbridge → </span>
                  {d.short}
                </span>
                <span className="dest-option__time">{d.duration}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="info__link-heading">
        2. Mother, please choose your arrival time
        {destination ? ` at ${destination.short}:` : ":"}
      </p>
      {!destination && (
        <p className="info__pick-first">Pick a station above first 👆</p>
      )}
      <ul className={`info__times${destination ? "" : " is-waiting"}`}>
        {arrivalTimes.map((t) => (
          <li key={t.time}>
            <a
              className={`info__link${destination ? "" : " is-disabled"}`}
              href={
                destination ? tflJourneyUrl(destination, t.time) : undefined
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!destination}
              aria-label={
                destination
                  ? `TfL journey from Uxbridge to ${destination.short}, arriving by ${t.label}`
                  : `${t.label} (pick a station first)`
              }
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
      <CustomArrival destination={destination} />
    </>
  );
}

// Paddington The Musical (Original Cast Recording)
const SPOTIFY_ALBUM_ID = "1b40xdcn5sMrYc2zppIYPy";

const SAVOY_MAPS = "Savoy Theatre, Savoy Court, Strand, London WC2R 0ET";

const walkingDirections = (from: string, to: string) =>
  `https://www.google.com/maps/dir/?api=1&${new URLSearchParams({
    origin: from,
    destination: to,
    travelmode: "walking",
  })}`;

type Nandos = { name: string; address: string; maps: string };

const nandosCoventGarden: Nandos = {
  name: "Nando's Covent Garden",
  address: "66–68 Chandos Place, WC2N 4HG",
  maps: "Nando's Covent Garden, 66-68 Chandos Pl, London WC2N 4HG",
};

// Walking times taken from Google Maps walking directions (December 2026).
const foodSpots = [
  {
    id: "uxbridge",
    label: "Uxbridge",
    station: "Uxbridge Underground Station",
    nandos: {
      name: "Nando's Uxbridge",
      address: "Unit 204, High St, Uxbridge UB8 1LB",
      maps: "Nando's Uxbridge, Unit 204, High St, Uxbridge UB8 1LB",
    },
    walkFromStation: { mins: 4, miles: "0.2" },
    walkToSavoy: null,
  },
  {
    id: "waterloo",
    label: "Waterloo",
    station: "Waterloo Station, London",
    nandos: {
      name: "Nando's Waterloo",
      address: "The Sidings, Waterloo Station, SE1 7BH",
      maps: "Nando's Waterloo, The Sidings, Waterloo Station, London SE1 7BH",
    },
    walkFromStation: { mins: 7, miles: "0.3" },
    walkToSavoy: { mins: 20, miles: "0.9" },
  },
  {
    id: "charing-cross",
    label: "Charing Cross",
    station: "Charing Cross Station, London",
    nandos: nandosCoventGarden,
    walkFromStation: { mins: 3, miles: "0.1" },
    walkToSavoy: { mins: 5, miles: "0.2" },
  },
  {
    id: "covent-garden",
    label: "Covent Garden",
    station: "Covent Garden Underground Station, London",
    nandos: nandosCoventGarden,
    walkFromStation: { mins: 5, miles: "0.2" },
    walkToSavoy: { mins: 5, miles: "0.2" },
  },
];

const formatMins = (mins: number) =>
  mins < 60
    ? `${mins} mins`
    : `${Math.floor(mins / 60)} hr${mins % 60 ? ` ${mins % 60} mins` : ""}`;

/** Pick a station to see its nearest Nando's and the walking times either side of dinner. */
function FoodSpots({
  tubeDestination,
}: {
  tubeDestination: Destination | null;
}) {
  const [spotId, setSpotId] = useState<string | null>(null);
  const spot = foodSpots.find((s) => s.id === spotId);

  return (
    <>
      <p className="info__link-heading">
        <strong>Our peri-peri pit stop</strong>
      </p>
      <p className="info__link-heading" id="food-label">
        1. Where are you eating?
      </p>
      <div
        className="food-options"
        role="radiogroup"
        aria-labelledby="food-label"
      >
        {foodSpots.map((s) => {
          const selected = s.id === spotId;
          return (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`food-option${selected ? " is-selected" : ""}`}
              onClick={() => setSpotId(s.id)}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <p className="info__link-heading food-step2">
        {!spot
          ? "2. Pick a station above to see the nearest Nando's and how long it takes to walk there and on to the Savoy."
          : spot.walkToSavoy
            ? `2. Hop off at ${spot.label}, walk to Nando's for dinner, then stroll on to the Savoy. Tap a step to open the walking route in Google Maps.`
            : "2. Eat in Uxbridge before you set off. Here's the journey from Nando's to the Savoy, using the station you picked in the TfL section."}
      </p>

      {spot && (
        <div className="food-result" aria-live="polite">
          <a
            className="food-result__place"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.nandos.maps)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="food-result__logo" src={`${import.meta.env.BASE_URL}nandos.png`} alt="" />
            <span className="food-result__text">
              <strong>{spot.nandos.name} ↗</strong>
              <span>{spot.nandos.address}</span>
            </span>
          </a>

          <ol className="food-legs">
            {/* Uxbridge is eaten before setting off, so that journey starts at Nando's */}
            {spot.walkToSavoy && (
              <li>
                <a
                  href={walkingDirections(spot.station, spot.nandos.maps)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🚶 {spot.label} station → Nando's
                </a>
                <span>
                  {spot.walkFromStation.mins} mins ·{" "}
                  {spot.walkFromStation.miles} mi
                </span>
              </li>
            )}

            {spot.walkToSavoy ? (
              <li>
                <a
                  href={walkingDirections(spot.nandos.maps, SAVOY_MAPS)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🚶 Nando's → Savoy Theatre
                </a>
                <span>
                  {spot.walkToSavoy.mins} mins · {spot.walkToSavoy.miles} mi
                </span>
              </li>
            ) : (
              <UxbridgeOnward
                tubeDestination={tubeDestination}
                walkBack={spot.walkFromStation.mins}
              />
            )}
          </ol>
        </div>
      )}
    </>
  );
}

/** From Nando's Uxbridge: walk back to the station, tube into town, then walk to the Savoy. */
function UxbridgeOnward({
  tubeDestination,
  walkBack,
}: {
  tubeDestination: Destination | null;
  walkBack: number;
}) {
  if (!tubeDestination) {
    return (
      <li className="food-legs__note">
        Pick a station in the TfL section to see the rest of the journey to the
        Savoy 🚇
      </li>
    );
  }

  const total =
    walkBack + tubeDestination.tubeMins + tubeDestination.walkToSavoyMins;

  return (
    <>
      <li>
        <span className="food-legs__label">🚶 Nando's → Uxbridge station</span>
        <span>{walkBack} mins</span>
      </li>
      <li>
        <span className="food-legs__label">
          🚇 Uxbridge → {tubeDestination.short}
        </span>
        <span>{tubeDestination.duration.replace("approx ", "≈ ")}</span>
      </li>
      <li>
        <a
          href={walkingDirections(tubeDestination.mapsName, SAVOY_MAPS)}
          target="_blank"
          rel="noopener noreferrer"
        >
          🚶 {tubeDestination.short} → Savoy Theatre
        </a>
        <span>{tubeDestination.walkToSavoyMins} mins</span>
      </li>
      <li className="food-legs__total">
        <span>Nando's to the Savoy</span>
        <span>≈ {formatMins(total)}</span>
      </li>
    </>
  );
}

type Section = {
  id: string;
  icon: ReactNode;
  title: string;
  body: ReactNode;
  wide?: boolean;
};

function buildSections(
  destination: Destination | null,
  setDestination: (d: Destination) => void,
): Section[] {
  return [
    {
      id: "view",
      icon: "🎭",
      title: "View From My Seat (kinda...)",
      wide: true,
      body: (
        <>
          <p className="seat-view__hint">
            Stalls, Row Q · tap a photo go to page
          </p>
          <a
            className="seat-view"
            href={seatView.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {seatView.photos.map((p) => (
              <figure key={p.seat}>
                <img
                  src={p.image}
                  alt={`View of the stage from Stalls row Q, seat ${p.seat}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <figcaption>
                  <span className="seat-view__row">Row Q · </span>Seat {p.seat}
                </figcaption>
              </figure>
            ))}
          </a>
        </>
      ),
    },
    {
      id: "travel",
      icon: (
        <img
          className="info__icon-img"
          src={`${import.meta.env.BASE_URL}_89976894_89976893.jpg`}
          alt=""
        />
      ),
      title: "TFL - Moomin style",
      body: (
        <TravelPlanner
          destination={destination}
          setDestination={setDestination}
        />
      ),
    },
    {
      id: "food",
      icon: "🍟",
      title: "Nearest Nando's",
      body: <FoodSpots tubeDestination={destination} />,
    },
    {
      id: "music",
      icon: "🎵",
      title: "Get in the mood",
      wide: true,
      body: (
        <iframe
          className="spotify-embed"
          title="Paddington The Musical (Original Cast Recording) on Spotify"
          src={`https://open.spotify.com/embed/album/${SPOTIFY_ALBUM_ID}?utm_source=generator`}
          width="100%"
          height="352"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      ),
    },
  ];
}

export function MoreInfo({ details, onBack }: Props) {
  const { show, subtitle, venue, address, date, time, row, seats } = details;
  const [destination, setDestination] = useState<Destination | null>(null);
  const sections = buildSections(destination, setDestination);

  return (
    <main className="info">
      <header className="info__header">
        <p className="info__eyebrow">Your night out</p>
        <h1 className="info__title">
          <button
            type="button"
            className="info__title-link"
            onClick={onBack}
            title="Back to ticket"
          >
            {show} <span>{subtitle}</span>
          </button>
        </h1>
        <p className="info__meta">
          {venue} · {date} · {time} · Row {row}, seats {seats.join(", ")}
        </p>
        <p className="info__address">{address}</p>
      </header>

      <div className="info__sections">
        {sections.map((s) => (
          <section
            key={s.id}
            className={`info__card info__card--${s.id}${s.wide ? " info__card--wide" : ""}`}
            aria-labelledby={`info-${s.id}`}
          >
            <h2 id={`info-${s.id}`}>
              <span className="info__icon" aria-hidden="true">
                {s.icon}
              </span>
              {s.title}
            </h2>
            {typeof s.body === "string" ? <p>{s.body}</p> : s.body}
          </section>
        ))}
      </div>

      <button type="button" className="btn" onClick={onBack}>
        ← Back to ticket
      </button>
    </main>
  );
}
