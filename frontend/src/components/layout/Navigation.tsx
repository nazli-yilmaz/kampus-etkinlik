import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/");
    logout();
  }

  return (
    <nav className="main-navigation">
      <NavLink to="/">Ana Sayfa</NavLink>
      <NavLink to="/etkinlikler">Etkinlikler</NavLink>

      {user ? (
        <>
          <NavLink to="/admin">Yönetim Paneli</NavLink>
          <span className="nav-user">{user.name}</span>
          <button type="button" onClick={handleLogout}>
            Çıkış
          </button>
        </>
      ) : (
        <>
          <NavLink to="/giris">Giriş Yap</NavLink>
          <NavLink to="/kayit">Kayıt Ol</NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;
