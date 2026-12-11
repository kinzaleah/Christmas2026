# Christmas2026

A little Christmas surprise: a Paddington-wrapped present that the recipient unwraps to reveal a ticket for **Paddington The Musical** at the Savoy Theatre (seats Q14, Q15 & Q16).

Built with React + TypeScript + Vite.

## Run it

```sh
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run lint
```

## Customising the ticket

Edit [`src/ticketDetails.ts`](src/ticketDetails.ts) to change the date, time, section, seats or reference.

To use a real photo of Paddington instead of the built-in illustration, drop it into `public/` (e.g. `public/paddington.jpg`) and set `imageUrl: '/paddington.jpg'`.
