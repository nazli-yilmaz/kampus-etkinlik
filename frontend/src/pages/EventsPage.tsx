import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useEvents } from "../context/EventsContext";
import EventList from "../components/events/EventList";
import EventFilter from "../components/events/EventFilter";
import type { Category } from "../types/campus-event";

const CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

function EventsPage() {
  const { events, loading, error, refreshEvents } = useEvents();
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    refreshEvents({ search: searchText, category });
  }, [searchText, category, refreshEvents]);

  return (
    <main>
      <h1>Tüm Etkinlikler</h1>

      <Link to="/etkinlik-ekle">Yeni Etkinlik Ekle</Link>

      <EventFilter
        searchText={searchText}
        category={category}
        categories={CATEGORIES}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="form-hata-mesaji" role="alert">
          {error}
        </p>
      ) : events.length === 0 ? (
        <p>
          {searchText.trim() || category
            ? "Aradığın kriterlere uygun etkinlik bulunamadı."
            : "Henüz etkinlik yok."}
        </p>
      ) : (
        <>
          <p>Bulunan etkinlik sayısı: {events.length}</p>
          <EventList
            events={events}
            onDetails={(id) => navigate(`/etkinlik/${id}`)}
          />
        </>
      )}
    </main>
  );
}

export default EventsPage;
