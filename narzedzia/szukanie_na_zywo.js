// Sprawdzenie na żywo kroku „szukanie” według wzoru startera Factory (jak na_zywo.js): z PORT starter uruchamia
// instancję testową Workera z losowym sekretem obejścia ochrony; bez PORT niczego nie uruchamia. Potem GET
// /?rodzaj=bieg pod adresem z NA_ZYWO_ADRES z nagłówkiem obejścia i ciasteczkiem, gdy autopilot je daje,
// i plik wyniku pod NA_ZYWO_WYNIK. Szukanie niczego nie zapisuje, więc nie ma czego sprzątać.
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { instancja } from "./lokalnie.js";

const lokalny = process.env.PORT ? randomUUID() : "";
const serwer = lokalny
  ? await instancja(process.env.PORT, process.env.HOST || "127.0.0.1", { OBEJSCIE: lokalny })
  : null;
const adres = process.env.NA_ZYWO_ADRES;
const naglowki = lokalny ? { "X-Obejscie": lokalny } : {};
if (process.env.NA_ZYWO_OBEJSCIE_NAGLOWEK) naglowki[process.env.NA_ZYWO_OBEJSCIE_NAGLOWEK] = process.env.NA_ZYWO_OBEJSCIE;
if (process.env.NA_ZYWO_CIASTECZKO) naglowki.cookie = process.env.NA_ZYWO_CIASTECZKO;
let wynik;
let dowod = "szukanie: brak odpowiedzi";
try {
  const odpowiedz = await fetch(new URL("/?rodzaj=bieg", adres), { headers: naglowki });
  const tekst = await odpowiedz.text();
  dowod = `szukanie: HTTP ${odpowiedz.status}, ${(tekst.match(/<li>/g) || []).length} pozycji`;
  const dobrze = odpowiedz.status === 200 && tekst.includes("Szukasz: bieg") && tekst.includes("· bieg ·")
    && !tekst.includes("· rower ·");
  wynik = dobrze
    ? { wynik: "przeszło", powod: "strona z ?rodzaj=bieg pokazuje tylko treningi rodzaju bieg" }
    : { wynik: "nie przeszło", powod: `strona z ?rodzaj=bieg nie pokazuje samych biegów (HTTP ${odpowiedz.status})` };
} catch (blad) {
  wynik = { wynik: "nie przeszło", powod: `brak odpowiedzi: ${blad.message}` };
}
writeFileSync(process.env.NA_ZYWO_WYNIK, JSON.stringify({
  ...wynik, ustawienia: "docelowe", atrapy: [], uslugi: [], dowod,
  sprzatanie: { usuniete: [], wynik: "nic nie tworzy" },
}));
if (serwer) serwer.close();
