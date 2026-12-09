import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";
import { useAuth } from "../context/AuthContext";
import type { CampusEvent } from "../types/campus-event";

function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchDetail() {
      if (!id) {
        if (isMounted) {
          setNotFound(true);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError("");
      setNotFound(false);

      try {
        const data = await getEventById(id);
        if (isMounted) {
          setEvent(data);
        }
      } catch (err) {
        if (isMounted) {
          if (axios.isAxiosError(err) && err.response?.status === 404) {
            setNotFound(true);
          } else {
            setError(getErrorMessage(err));
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDetail();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main>
        <p>Yükleniyor...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <p className="form-hata-mesaji" role="alert">
          {error}
        </p>
        <Link to="/etkinlikler">Etkinliklere Geri Dön</Link>
      </main>
    );
  }

  if (notFound || !event) {
    return (
      <main>
        <h1>Etkinlik Bulunamadı</h1>
        <Link to="/etkinlikler">Etkinliklere Geri Dön</Link>
      </main>
    );
  }

  const canEdit = Boolean(user && event.owner === user._id);

  return (
    <main>
      <EventDetail
        event={event}
        canEdit={canEdit}
        onBack={() => navigate("/etkinlikler")}
        onEdit={(eventId) => navigate(`/etkinlik-duzenle/${eventId}`)}
      />
    </main>
  );
}

export default EventDetailPage;
