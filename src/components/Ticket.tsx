import type { TicketDetails } from "../ticketDetails";
import { Barcode } from "./Barcode";
import { MarmaladeStamp } from "./MarmaladeStamp";
import { PaddingtonBear } from "./PaddingtonBear";
import "./Ticket.css";

type Props = {
  details: TicketDetails;
};

/** Uppercases the title like the show logo, swapping the first "I" for a lowercase "ı" topped with a paw print. */
function LogoTitle({ text }: { text: string }) {
  const upper = text.toUpperCase();
  const i = upper.indexOf("I");
  if (i === -1) return <span aria-hidden="true">{upper}</span>;

  return (
    <span aria-hidden="true">
      {upper.slice(0, i)}
      <span className="ticket__title-i">
        ı
        <svg className="ticket__paw" viewBox="0 0 24 24">
          <ellipse cx="12" cy="16" rx="6" ry="5" />
          <ellipse cx="5" cy="9.5" rx="2.4" ry="3" />
          <ellipse cx="9.5" cy="5.5" rx="2.4" ry="3" />
          <ellipse cx="14.5" cy="5.5" rx="2.4" ry="3" />
          <ellipse cx="19" cy="9.5" rx="2.4" ry="3" />
        </svg>
      </span>
      {upper.slice(i + 1)}
    </span>
  );
}

export function Ticket({ details }: Props) {
  const {
    show,
    subtitle,
    venue,
    address,
    date,
    time,
    doors,
    section,
    row,
    seats,
    reference,
    imageUrl,
  } = details;
  const seatLabels = seats.map((s) => `${row}${s}`);

  return (
    <article
      className="ticket"
      aria-label={`Ticket for ${show} ${subtitle} at the ${venue}, seats ${seatLabels.join(", ")}`}
    >
      <div className="ticket__main">
        <header className="ticket__venue">
          <span className="ticket__venue-name">{venue}</span>
          <span className="ticket__venue-address">{address}</span>
        </header>

        <div className="ticket__body">
          <figure className="ticket__art">
            {imageUrl ? (
              <img src={imageUrl} alt="Paddington Bear" />
            ) : (
              <PaddingtonBear className="ticket__bear" />
            )}
          </figure>

          <div className="ticket__info">
            <div className="ticket__logo">
              <h1 className="ticket__title" aria-label={show}>
                <LogoTitle text={show} />
              </h1>
              <p className="ticket__subtitle">{subtitle}</p>
            </div>

            <dl className="ticket__grid">
              <div>
                <dt>Date</dt>
                <dd>{date}</dd>
              </div>
              <div>
                <dt>Curtain</dt>
                <dd>{time}</dd>
              </div>
              <div>
                <dt>Doors</dt>
                <dd>{doors}</dd>
              </div>
              <div>
                <dt>Section</dt>
                <dd>{section}</dd>
              </div>
              <div>
                <dt>Row</dt>
                <dd>{row}</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>{seats.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>

        <footer className="ticket__footer">
          <p className="ticket__fineprint">
            Please look after this ticket. Thank you.
            <span>Non-transferable · Marmalade sandwiches not supplied</span>
          </p>
          <img className="ticket__wave" src={`${import.meta.env.BASE_URL}paddington-waving.png`} alt="" />
          <div className="ticket__barcode">
            <Barcode value={reference} />
            <span>{reference}</span>
          </div>
        </footer>
      </div>

      <aside className="ticket__stub" aria-hidden="true">
        <header className="ticket__stub-head">{venue}</header>
        <div className="ticket__stub-body">
          <p className="ticket__stub-show">
            {show}
            <span>{subtitle}</span>
          </p>
          <dl className="ticket__stub-grid">
            <div className="ticket__stub-wide">
              <dt>Date</dt>
              <dd>{date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{time}</dd>
            </div>
            <div>
              <dt>Section</dt>
              <dd>{section}</dd>
            </div>
            <div>
              <dt>Row</dt>
              <dd>{row}</dd>
            </div>
            <div>
              <dt>Seats</dt>
              <dd>{seats.join(", ")}</dd>
            </div>
          </dl>
          <MarmaladeStamp className="ticket__stamp" />
          <div className="ticket__stub-barcode">
            <Barcode value={reference} />
            <span>{reference}</span>
          </div>
        </div>
      </aside>
    </article>
  );
}
