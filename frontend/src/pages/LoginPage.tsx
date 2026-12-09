import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Geçerli bir e-posta adresi girin.");
      return;
    }

    if (password.length < 6) {
      setError("Şifre en az 6 karakter olmalıdır.");
      return;
    }

    setSubmitting(true);
    try {
      await login(trimmedEmail, password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError("Sunucuya ulaşılamadı.");
        } else if (err.response.status === 401) {
          setError("E-posta ya da şifre hatalı.");
        } else {
          setError(getErrorMessage(err));
        }
      } else {
        setError(getErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Giriş Yap</h1>

      {error && (
        <p className="form-hata-mesaji" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">E-posta</label>
        <input
          type="email"
          id="email"
          placeholder="E-posta adresin"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Şifre</label>
        <input
          type="password"
          id="password"
          placeholder="Şifren"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>
      </form>

      <p>
        <Link to="/sifremi-unuttum">Şifremi Unuttum</Link>
      </p>

      <p>
        Hesabın yok mu? <Link to="/kayit">Kayıt Ol</Link>
      </p>
    </main>
  );
}

export default LoginPage;
