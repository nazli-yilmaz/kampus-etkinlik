import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getErrorMessage } from "../api/client";
import { getUpcomingEvents } from "../api/event-service";
import EventList from "../components/events/EventList";
import type { CampusEvent } from "../types/campus-event";

function HomePage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchUpcoming() {
      setLoading(true);
      setError("");
      try {
        const data = await getUpcomingEvents();
        if (isMounted) {
          setEvents(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchUpcoming();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main>
      <section>
        <h1>Kampüs Etkinliklerine Hoş Geldin!</h1>
        <p>Üniversitendeki etkinlikleri keşfet.</p>

        <h2>Yaklaşan Etkinlikler</h2>

        {loading ? (
          <p>Yükleniyor...</p>
        ) : error ? (
          <p className="form-hata-mesaji" role="alert">
            {error}
          </p>
        ) : events.length === 0 ? (
          <p>Henüz etkinlik yok.</p>
        ) : (
          <EventList
            events={events}
            onDetails={(id) => navigate(`/etkinlik/${id}`)}
          />
        )}

        <Link to="/etkinlikler" className="all-events-link">
          Tüm Etkinlikleri Gör
        </Link>
      </section>
    </main>
  );
}

export default HomePage;
