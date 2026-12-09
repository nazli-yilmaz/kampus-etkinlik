import type { CampusEvent } from "../../types/campus-event";
import EventCard from "./EventCard";

interface EventListProps {
  events: CampusEvent[];
  onDetails: (eventId: string) => void;
}

function EventList({ events, onDetails }: EventListProps) {
  if (events.length === 0) {
    return <p>Henüz etkinlik yok.</p>;
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <EventCard key={event._id} event={event} onDetails={onDetails} />
      ))}
    </div>
  );
}

export default EventList;
