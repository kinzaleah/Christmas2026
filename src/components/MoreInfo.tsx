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

const tflJourneyUrl = (time: string) =>
  `https://tfl.gov.uk/plan-a-journey/results?JpType=publictransport&InputFrom=Uxbridge+Underground+Station&From=Uxbridge+Underground+Station&FromId=1000246&InputTo=Savoy+Theatre%2C+Savoy+Court%2C+Strand%2C+London%2C+UK&To=Savoy+Theatre%2C+Savoy+Court%2C+Strand%2C+London%2C+UK&ToId=51.51020431518555%2C-0.12092369794845581&TimeIs=arriving&Date=20270322&Time=${time}&Mode=tube&Mode=elizabeth-line&JourneyPreference=leastinterchange&Via=`;

const arrivalTimes = [
  { time: "1630", label: "4:30pm" },
  { time: "1700", label: "5:00pm" },
  { time: "1730", label: "5:30pm" },
  { time: "1800", label: "6:00pm" },
  { time: "1830", label: "6:30pm" },
  { time: "1900", label: "7:00pm" },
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
function CustomArrival() {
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
          className="info__link"
          href={tflJourneyUrl(toTfl(minutes))}
          target="_blank"
          rel="noopener noreferrer"
        >
          Go!
        </a>
        <TubeRoundel />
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

/** London Underground logo shown in the corner of the TfL card. */
function TubeRoundel() {
  return <img className="tube-roundel" src="/_89976894_89976893.jpg" alt="" />;
}

// Paddington The Musical (Original Cast Recording)
const SPOTIFY_ALBUM_ID = "1b40xdcn5sMrYc2zppIYPy";

const sections: {
  id: string;
  icon: string;
  title: string;
  body: ReactNode;
  wide?: boolean;
}[] = [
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
    icon: "🚇",
    title: "TFL Journey Planner (your favourite)",
    body: (
      <>
        <p className="info__link-heading">
          <strong>Uxbridge → Savoy Theatre · 22 March 2027 </strong>
        </p>
        <p className="info__link-heading">
          Approx journey time 1 hr 20 mins (via Picalilli Line)
        </p>
        <p className="info__link-heading">
          Mother, please choose your arrival time:
        </p>
        <ul className="info__times">
          {arrivalTimes.map((t) => (
            <li key={t.time}>
              <a
                className="info__link"
                href={tflJourneyUrl(t.time)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TfL journey from Uxbridge, arriving by ${t.label}`}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <CustomArrival />
      </>
    ),
  },
  {
    id: "food",
    icon: "🍟",
    title: "Nearest Kinza-friendly food spots",
    body: "Pre-theatre dinner and treat ideas close to the Savoy — coming soon.",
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
        height="560"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    ),
  },
];

export function MoreInfo({ details, onBack }: Props) {
  const { show, subtitle, venue, address, date, time, row, seats } = details;

  return (
    <main className="info">
      <header className="info__header">
        <p className="info__eyebrow">Your night out</p>
        <h1 className="info__title">
          {show} <span>{subtitle}</span>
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
            className={`info__card${s.wide ? " info__card--wide" : ""}`}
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
