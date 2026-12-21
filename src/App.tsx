import { useCallback, useState } from "react";
import { MoreInfo } from "./components/MoreInfo";
import { Present } from "./components/Present";
import { Snowfall } from "./components/Snowfall";
import { Ticket } from "./components/Ticket";
import { ticketDetails } from "./ticketDetails";
import "./App.css";

type View = "present" | "ticket" | "info";

export default function App() {
  const [view, setView] = useState<View>("present");
  const handleOpened = useCallback(() => setView("ticket"), []);

  const goTo = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app">
      <Snowfall />

      {view === "present" && (
        <main className="landing">
          <h1 className="landing__title">Merry Christmas, Mum!</h1>
          <p className="landing__subtitle">
            There's a little something else for you to open…
          </p>
          <Present onOpened={handleOpened} />
          <p className="landing__hint">Tap or click the present to unwrap it</p>
        </main>
      )}

      {view === "ticket" && (
        <main className="reveal">
          <p className="reveal__heading">Surprise! You're off to see…</p>
          <div className="reveal__ticket">
            <Ticket details={ticketDetails} />
          </div>
          <p className="reveal__note">
            (...with me &amp; Lil - it's her Christmas present too!)
          </p>
          <div className="reveal__actions">
            <button type="button" className="btn" onClick={() => goTo("info")}>
              More info
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => goTo("present")}
            >
              Wrap it up again
            </button>
          </div>
        </main>
      )}

      {view === "info" && (
        <MoreInfo details={ticketDetails} onBack={() => goTo("ticket")} />
      )}
    </div>
  );
}
