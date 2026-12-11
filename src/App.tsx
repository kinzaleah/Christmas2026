import { useCallback, useState } from 'react'
import { Present } from './components/Present'
import { Snowfall } from './components/Snowfall'
import { Ticket } from './components/Ticket'
import { ticketDetails } from './ticketDetails'
import './App.css'

export default function App() {
  const [opened, setOpened] = useState(false)
  const handleOpened = useCallback(() => setOpened(true), [])

  return (
    <div className="app">
      <Snowfall />

      {opened ? (
        <main className="reveal">
          <p className="reveal__heading">Surprise! You're off to see…</p>
          <div className="reveal__ticket">
            <Ticket details={ticketDetails} />
          </div>
          <div className="reveal__actions">
            <button type="button" className="btn" onClick={() => window.print()}>
              Print ticket
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setOpened(false)}>
              Wrap it up again
            </button>
          </div>
        </main>
      ) : (
        <main className="landing">
          <h1 className="landing__title">Merry Christmas!</h1>
          <p className="landing__subtitle">There's a little something under the tree for you…</p>
          <Present onOpened={handleOpened} />
          <p className="landing__hint">Tap or click the present to unwrap it</p>
        </main>
      )}
    </div>
  )
}
