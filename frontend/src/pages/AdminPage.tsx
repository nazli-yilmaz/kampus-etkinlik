import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";

function AdminPage() {
  const { events, loading, error, deleteEvent, refreshEvents } = useEvents();
  const { user } = useAuth();
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    refreshEvents();
  }, [refreshEvents]);

  async function handleDelete(id: string, title: string) {
    const confirmed = window.confirm(
      `"${title}" etkinliğini silmek istediğine emin misin?`
    );

    if (!confirmed) return;

    setDeleteError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    }
  }

  return (
    <main>
      <h1>Yönetim Paneli</h1>

      <Link to="/etkinlik-ekle">Yeni Etkinlik Ekle</Link>

      <h2>Etkinlik Listesi</h2>

      {deleteError && (
        <p className="form-hata-mesaji" role="alert">
          {deleteError}
        </p>
      )}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="form-hata-mesaji" role="alert">
          {error}
        </p>
      ) : events.length === 0 ? (
        <p>Henüz etkinlik yok.</p>
      ) : (
        <>
          {/* Masaüstü görünümü */}
          <div className="admin-table-container">
            <table>
              <thead>
                <tr>
                  <th>Etkinlik Adı</th>
                  <th>Kategori</th>
                  <th>Tarih</th>
                  <th>Konum</th>
                  <th>İşlemler</th>
                </tr>
              </thead>

              <tbody>
                {events.map((event) => {
                  const isOwner = Boolean(user && event.owner === user._id);

                  return (
                    <tr key={event._id}>
                      <td>{event.title}</td>
                      <td>{event.category}</td>
                      <td>{event.date}</td>
                      <td>{event.location}</td>
                      <td>
                        {isOwner ? (
                          <>
                            <Link to={`/etkinlik-duzenle/${event._id}`}>
                              Düzenle
                            </Link>
                            {" | "}
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(event._id, event.title)
                              }
                            >
                              Sil
                            </button>
                          </>
                        ) : (
                          <span>Başkasına ait</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobil kart görünümü */}
          <div className="admin-mobile-list">
            {events.map((event) => {
              const isOwner = Boolean(user && event.owner === user._id);

              return (
                <article className="admin-mobile-card" key={event._id}>
                  <h3>{event.title}</h3>

                  <p>
                    <strong>Kategori:</strong> {event.category}
                  </p>

                  <p>
                    <strong>Tarih:</strong> {event.date}
                  </p>

                  <p>
                    <strong>Konum:</strong> {event.location}
                  </p>

                  <div className="admin-mobile-actions">
                    {isOwner ? (
                      <>
                        <Link to={`/etkinlik-duzenle/${event._id}`}>
                          Düzenle
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          Sil
                        </button>
                      </>
                    ) : (
                      <span>Başkasına ait</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}

export default AdminPage;
