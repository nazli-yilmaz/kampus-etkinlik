# Kampüs Etkinlikleri REST API

## Proje Hakkında

Bu proje, Kampüs Etkinlikleri uygulaması için Node.js, Express.js ve MongoDB / Mongoose kullanılarak geliştirilmiş kimlik doğrulamalı (JWT) ve sahiplik kontrollü REST API'dir (Sprint 10). Kullanıcı kaydı, girişi, token doğrulama, etkinlik listeleme, arama, kategori filtreleme, yaklaşan etkinlikler, oluşturma, güncelleme ve silme işlemlerini destekler.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- MongoDB & Mongoose
- bcryptjs (Parola hash'leme)
- jsonwebtoken (JWT kimlik doğrulama)
- CORS
- dotenv
- Newman (Test otomasyonu)

## Kurulum

Backend klasöründe aşağıdaki komut çalıştırılır:

```bash
npm install
```

## Ortam Değişkenleri

`backend` klasöründe `.env.example` dosyası örnek alınarak `.env` dosyası oluşturulur:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/kampus?retryWrites=true&w=majority
JWT_SECRET=your-long-random-secret-key-here
JWT_EXPIRES_IN=1h
```

> `JWT_SECRET` tanımlanmadan sunucu güvenlik gereği başlatılmaz.

## Veritabanı Tohumlama (Seed)

Geliştirme/test veritabanını temizleyerek bir seed kullanıcısı ve bu kullanıcıya bağlı 6 özgün kampüs etkinliği oluşturmak için:

```bash
npm run seed
```

## Çalıştırma

```bash
npm run dev
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

## API Sözleşmesi

### Kimlik Doğrulama (Auth)

| Method | Endpoint | Yetki | Başarılı | Hata | Açıklama |
|---|---|---|---|---|---|
| POST | `/auth/register` | Herkese açık | 201 | 400, 409 | Yeni kullanıcı kaydı (`passwordHash` gizlenir) |
| POST | `/auth/login` | Herkese açık | 200 | 400, 401 | Giriş ve JWT (`{ token, user }`) üretimi |
| GET | `/auth/me` | Bearer Token | 200 | 401 | Token sahibinin kullanıcı bilgileri |

### Etkinlikler (Events)

| Method | Endpoint | Yetki | Başarılı | Hata | Açıklama |
|---|---|---|---|---|---|
| GET | `/health` | Herkese açık | 200 | — | Sağlık kontrolü ve öğrenci numarası |
| GET | `/events` | Herkese açık | 200 | — | Tüm etkinlikleri listeler (tarihe göre sıralı) |
| GET | `/events?search=&category=` | Herkese açık | 200 | — | Başlıkta arama ve kategori filtreleme |
| GET | `/events/upcoming` | Herkese açık | 200 | — | Bugün ve gelecekteki etkinlikler |
| GET | `/events/:id` | Herkese açık | 200 | 404 | Belirtilen ID'ye sahip etkinlik |
| POST | `/events` | Bearer Token | 201 | 400, 401 | Yeni etkinlik oluşturma (`owner` token'dan alınır) |
| PATCH | `/events/:id` | Bearer Token + Sahip | 200 | 400, 401, 403, 404 | Sadece sahibinin kısmi güncellemesi |
| DELETE | `/events/:id` | Bearer Token + Sahip | 204 | 401, 403, 404 | Sadece sahibinin silmesi (yanıt gövdesi boş) |

## Bearer Token Kullanımı ve Sahiplik

Korumalı endpoint'lere (`GET /auth/me`, `POST /events`, `PATCH /events/:id`, `DELETE /events/:id`) istek gönderirken HTTP başlığına token eklenmelidir:

```http
Authorization: Bearer <token>
```

- Token eksik, bozuk, `Bearer ` öneksiz, yanlış secret ile imzalanmış veya süresi dolmuşsa `401 Unauthorized` döner.
- Etkinlik oluşturulduğunda `owner` alanı sunucu tarafından doğrudan doğrulanmış token'dan (`req.user.id`) atanır; istek gövdesindeki `owner` değeri yok sayılır.
- Bir etkinliği yalnızca `owner` olan kullanıcı güncelleyebilir veya silebilir; başka bir kullanıcı denerse `403 Forbidden` döner.

## Tarih Formatı (GG-AA-YYYY)

- API üzerinde tüm tarihler **GG-AA-YYYY** biçimindedir (Örn: `20-12-2026`).
- MongoDB veritabanında tarihler gerçek `Date` tipinde saklanır.

## Hata Formatı

Tüm hata yanıtları standart formatta döner:

```json
{
  "error": {
    "message": "Hata açıklaması"
  }
}
```

## Newman Testleri

Sunucu çalışırken ve veritabanı seed edilmişken test koleksiyonunu çalıştırabilirsiniz:

```bash
newman run requests/kampus-api.json
```

## Öğrenci Bilgisi

Öğrenci Numarası: **2311012070**
