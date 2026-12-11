import type { TicketDetails } from "../ticketDetails";
import { Barcode } from "./Barcode";
import { PaddingtonBear } from "./PaddingtonBear";
import "./Ticket.css";

type Props = {
  details: TicketDetails;
};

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
  const admit = seats.length;

  return (
    <article
      className="ticket"
      aria-label={`Ticket for ${show} ${subtitle} at the ${venue}, seats ${seatLabels.join(", ")}`}
    >
      <div className="ticket__main">
        <header className="ticket__venue">
          <span className="ticket__venue-name">The {venue}</span>
          <span className="ticket__venue-address">{address}</span>
        </header>

        <div className="ticket__body">
          <figure className="ticket__art">
            {imageUrl ? (
              <img src={imageUrl} alt="Paddington Bear" />
            ) : (
              <PaddingtonBear className="ticket__bear" />
            )}
            <figcaption>Admit {admit}</figcaption>
          </figure>

          <div className="ticket__info">
            <h1 className="ticket__title">{show}</h1>
            <p className="ticket__subtitle">{subtitle}</p>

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

            <ul className="ticket__seats" aria-label="Seats">
              {seatLabels.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="ticket__footer">
          <p className="ticket__fineprint">
            Please look after this ticket. Thank you.
            <span>Non-transferable · Marmalade sandwiches not supplied</span>
          </p>
          <div className="ticket__barcode">
            <Barcode value={reference} />
            <span>{reference}</span>
          </div>
        </footer>
      </div>

      <aside className="ticket__stub" aria-hidden="true">
        <p className="ticket__stub-admit">
          Admit <strong>{admit}</strong>
        </p>
        <p className="ticket__stub-show">{show}</p>
        <dl className="ticket__stub-grid">
          <div>
            <dt>Row</dt>
            <dd>{row}</dd>
          </div>
          <div>
            <dt>Seats</dt>
            <dd>{seats.join(", ")}</dd>
          </div>
        </dl>
        <Barcode className="ticket__stub-barcode" value={reference} vertical />
        <span className="ticket__stub-ref">{reference}</span>
      </aside>
    </article>
  );
}
