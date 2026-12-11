import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const ENV = { OBEJSCIE: "sekret-testowy" };

async function pobierz(sciezka) {
  const odpowiedz = await worker.fetch(
    new Request(`https://przyklad.invalid${sciezka}`, { headers: { "x-obejscie": ENV.OBEJSCIE } }), ENV);
  return { status: odpowiedz.status, tresc: await odpowiedz.text() };
}

const pozycje = (tresc) => (tresc.match(/<li>/g) || []).length;

test("krok 1: Ania widzi listę treningów i pole szukania", async () => {
  const { status, tresc } = await pobierz("/");
  assert.equal(status, 200);
  assert.match(tresc, /2026-12-08 · bieg · 32 min/);
  assert.match(tresc, /2026-12-10 · rower · 55 min/);
  assert.match(tresc, /<form method="get"[^>]*>.*<input[^>]*name="rodzaj".*<button[^>]*>Szukaj<\/button>/);
  assert.doesNotMatch(tresc, /Szukasz:/);
});

test("krok 2: Ania szuka treningu po rodzaju", async () => {
  const bieg = await pobierz("/?rodzaj=bieg");
  assert.match(bieg.tresc, /Szukasz: bieg/);
  assert.match(bieg.tresc, /· bieg ·/);
  assert.doesNotMatch(bieg.tresc, /rower/);
  assert.equal(pozycje((await pobierz("/?rodzaj=BiEg")).tresc), 1);

  const brak = await pobierz("/?rodzaj=pływanie");
  assert.match(brak.tresc, /Brak treningów rodzaju: pływanie/);
  assert.equal(pozycje(brak.tresc), 0);

  const wstrzykniecie = await pobierz("/?rodzaj=" + encodeURIComponent("<script>alert(1)</script>"));
  assert.match(wstrzykniecie.tresc, /&lt;script&gt;/);
  assert.doesNotMatch(wstrzykniecie.tresc, /<script>/);
});
