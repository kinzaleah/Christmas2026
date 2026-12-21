export const ticketDetails = {
  show: "Paddington",
  subtitle: "The Musical",
  venue: "Savoy Theatre",
  address: "Savoy Court, Strand, London WC2R 0ET",
  date: "22nd March 2027",
  time: "7:30pm",
  doors: "6:30pm",
  section: "Stalls",
  row: "Q",
  seats: [14, 15, 16],
  reference: "MOOMIN-MARMALADE",
  /** Optional: put a photo in /public (e.g. public/paddington.jpg) and set this to `${import.meta.env.BASE_URL}paddington.jpg`. */
  imageUrl: `${import.meta.env.BASE_URL}PaddingtonMusicalPoster.jpeg` as string | undefined,
};

export type TicketDetails = typeof ticketDetails;
