import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { getErrorMessage } from "../api/client";
import { useEvents } from "../context/EventsContext";
import EventForm from "../components/events/EventForm";
import type { EventPayload } from "../types/campus-event";

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(data: EventPayload) {
    setError("");
    setSubmitting(true);
    try {
      await addEvent(data);
      navigate("/admin");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Yeni Etkinlik Ekle</h1>

      <EventForm
        mode="add"
        submitting={submitting}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/admin")}
      />
    </main>
  );
}

export default AddEventPage;
