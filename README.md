# JWK26

Strona i aplikacja Jesiennego Wyjazdu Komisji 2026 Samorządu Studentów
Uniwersytetu Ekonomicznego we Wrocławiu (Karpacz, 23-25 października 2026).

> **Projekt zakończony.** Na [jwk26.pl](https://www.jwk26.pl) zostało
> podziękowanie dla uczestników. Aplikacja jest wyłączona, a jej kod został
> tutaj jako punkt wyjścia dla kolejnych edycji.

## Co robiła aplikacja

- **Zapisy:** tury dla różnych grup, zgody, potwierdzenia przelewów, lista rezerwowa.
- **Drużyny:** ranking punktów, głosowanie na kapitana, nazwa nadawana przez kapitana.
- **Zabawa:** bingo ze zdjęciami, feed z postami, gra terenowa, zawody, gossipy (nominacje).
- **Punkty:** licytacje i kasyno (sloty, blackjack, gra w kruka, wyzwania 1 na 1).
- **Organizacja:** harmonogram, ogłoszenia z powiadomieniami push i panel administratora.

## Co działa teraz

| Adres | Stan |
|---|---|
| `/` | podziękowanie, partnerzy i zdjęcia z poprzednich edycji; nie pyta bazy o nic |
| `/regulamin`, `/prywatnosc` | dostępne, też bez zapytań do bazy |
| `/app` | podziękowanie dla zalogowanych |
| `/app/admin` | panel dla administratorów, wymaga działającej bazy |
| pozostałe `/app/*` | przekierowują na `/app` (reguła w `src/lib/supabase/gate.ts`) |

Dane uczestników usunięto z bazy 30 grudnia 2026: zgłoszenia, konta, zdjęcia,
posty, gossipy i punkty. Zostały konta administratorów, drużyny, zadania bingo
i ustawienia.

## Struktura

```
src/app/            strona główna, logowanie, regulamin, prywatność
src/app/landing/    sekcje strony głównej, także te sprzed Wyjazdu (dziś nieużywane)
src/app/app/        ekrany aplikacji i panel administratora
src/components/     wspólne elementy interfejsu
src/lib/            logika: zapisy, punkty, gry, treść regulaminu
supabase/migrations/  schemat bazy, uprawnienia i funkcje
tests/              testy; tests/db wymaga bazy testowej
scripts/            obróbka grafik i kontrola treści strony przed premierą
gas/                arkusz Google z zapisami (Apps Script)
docs/               specyfikacje, plany, formalności
```

Stack: Next.js 16, React 19, Supabase, Tailwind 4, Vitest, hosting na Vercelu.

## Uruchomienie

```bash
npm install
cp .env.example .env.local   # klucze z Supabase: Project Settings → API
npm run dev
```

| Polecenie | Co robi |
|---|---|
| `npm run lint` | sprawdza kod |
| `npm run build` | buduje wersję produkcyjną |
| `npx vitest run --exclude "tests/db/**"` | testy bez bazy |
| `npm test` | wszystkie testy |

Testy z `tests/db` zakładają i kasują konta, dlatego potrzebują **osobnego**
projektu Supabase wpisanego w `.env.test`. Logowanie hasłem musi być w nim
włączone, a `Confirm email` wyłączone. Uruchamiaj je najwyżej raz na pięć minut:
częściej Supabase odrzuca logowania (`Request rate limit reached`).

Push na `main` wdraża stronę na produkcję przez Vercela.

## Jak to jest zbudowane

- **Punkty.** Saldo drużyny to zawsze suma wpisów w `points_ledger`, nigdy osobna
  kolumna. Punkty dopisuje tylko administrator albo funkcje w bazie, więc
  uczestnik nie doda ich sobie z przeglądarki.
- **Dostęp.** Danych pilnują reguły RLS w bazie. `src/proxy.ts` tylko kieruje
  ludzi na właściwe ekrany. W Next.js 16 ten plik zastępuje `middleware.ts`
  i musi leżeć w `src/`, bo inaczej przestaje działać bez ostrzeżenia.
- **Schemat bazy** zmieniaj wyłącznie migracjami (`npx supabase db push`), najpierw
  na bazie testowej. Przed każdym pushem sprawdź, który projekt jest podłączony.

## Następna edycja

1. **Załóż nowe projekty Supabase**, produkcyjny i testowy, i wgraj migracje.
   Jeśli zatrzymasz starą bazę, najpierw przesuń w `app_settings` terminy
   `data_retencji_zabaw` i `data_retencji_zgloszen`. Inaczej skasuje nowe dane.
2. **Przywróć stronę i aplikację.** Wersja z zapisami jest w commicie `d3d1fb4`
   (`src/app/page.tsx`), a działająca aplikacja w `1d370cd`
   (`src/lib/supabase/gate.ts`, `src/app/app/layout.tsx`, `src/app/app/page.tsx`).
   Regulamin z oznaczeniem „wersja robocza” do czasu zatwierdzenia też jest w `d3d1fb4`
   (`src/app/regulamin/page.tsx`).
3. **Skonfiguruj logowanie:** Google i kod z maila. W Supabase ustaw własny SMTP,
   `Site URL` i `Redirect URLs`, a w szablonach „Confirm signup” i „Magic Link”
   użyj `{{ .Token }}`. Wbudowana poczta Supabase wysyła maile tylko do zespołu projektu.
4. **Nadaj pierwszego administratora** w SQL Editorze:

   ```sql
   update profiles set role = 'admin', status = 'approved'
   where email = 'adres@samorzad.ue.wroc.pl';
   ```

5. **Zmień treści:** daty, miejsce, cenę, regulamin, politykę prywatności i partnerów.
   Otwarte pytania prawne są w [`docs/formalnosci.md`](docs/formalnosci.md).
6. **Zaplanuj miejsce na pliki.** W 2026 zdjęcia i filmy zajęły 1,4 GB, a darmowy
   plan Supabase ma 1 GB. Po przekroczeniu limitu zablokował całą bazę, więc
   ogranicz filmy albo wykup wyższy plan i pobierz dane zaraz po Wyjeździe.
