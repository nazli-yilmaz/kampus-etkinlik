// API ("GG-AA-YYYY") -> input type="date" ("YYYY-AA-GG")
export function apiDateToInput(apiDate: string): string {
  if (!apiDate) return "";
  const parts = apiDate.split("-");
  if (parts.length !== 3) return apiDate;
  const [gun, ay, yil] = parts;
  if (yil.length !== 4) return apiDate;
  return `${yil}-${ay}-${gun}`;
}

// input type="date" ("YYYY-AA-GG") -> API ("GG-AA-YYYY")
export function inputDateToApi(inputDate: string): string {
  if (!inputDate) return "";
  const parts = inputDate.split("-");
  if (parts.length !== 3) return inputDate;
  const [yil, ay, gun] = parts;
  if (yil.length !== 4) return inputDate;
  return `${gun}-${ay}-${yil}`;
}

// Görüntüleme için Türkçe tarih formatı ("15-10-2026" -> "15 Ekim 2026")
export function formatDate(apiDate: string): string {
  const isoDate = apiDateToInput(apiDate);
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return apiDate;
  }
  return parsed.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
