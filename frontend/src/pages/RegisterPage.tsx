import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { register as registerService } from "../api/auth-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Ad Soyad alanı zorunludur.");
      return;
    }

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
      await registerService({
        name: trimmedName,
        email: trimmedEmail,
        password,
      });
      await login(trimmedEmail, password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError("Sunucuya ulaşılamadı.");
        } else if (err.response.status === 409) {
          setError("Bu e-posta zaten kayıtlı.");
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
      <h1>Kayıt Ol</h1>

      {error && (
        <p className="form-hata-mesaji" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Ad Soyad</label>
        <input
          type="text"
          id="name"
          placeholder="Adın ve soyadın"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          {submitting ? "Kayıt yapılıyor..." : "Kayıt Ol"}
        </button>
      </form>

      <p>
        Zaten hesabın var mı? <Link to="/giris">Giriş Yap</Link>
      </p>
    </main>
  );
}

export default RegisterPage;
