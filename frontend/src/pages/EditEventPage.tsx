import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/events/EventForm";
import type { CampusEvent, EventPayload } from "../types/campus-event";

function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { updateEvent } = useEvents();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchEvent() {
      if (!id) {
        if (isMounted) {
          setNotFound(true);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setLoadError("");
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
            setLoadError(getErrorMessage(err));
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchEvent();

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

  if (loadError) {
    return (
      <main>
        <p className="form-hata-mesaji" role="alert">
          {loadError}
        </p>
        <Link to="/admin">Yönetim Paneline Dön</Link>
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

  if (!user || event.owner !== user._id) {
    return (
      <main>
        <h1>Etkinliği Düzenle</h1>
        <p className="form-hata-mesaji" role="alert">
          Bu etkinlik size ait değil.
        </p>
        <Link to="/admin">Yönetim Paneline Dön</Link>
      </main>
    );
  }

  async function handleSubmit(data: EventPayload) {
    if (!event) return;

    setSubmitError("");
    setSubmitting(true);
    try {
      await updateEvent(event._id, data);
      navigate("/admin");
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Etkinliği Düzenle</h1>

      <EventForm
        mode="update"
        event={event}
        submitting={submitting}
        error={submitError}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/admin")}
      />
    </main>
  );
}

export default EditEventPage;
