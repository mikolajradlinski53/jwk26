import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

/**
 * Zaślepka apki po wyjeździe (2026-10-27, „wygaś wszystko”). Wszystkie ekrany
 * apki poza panelem admina przekierowują tutaj (`gate.ts`). Galeria zdjęć
 * uczestników zniknęła razem z czyszczeniem bazy (2026-12-21) - zdjęcia są
 * w archiwum poza repo. Dawny ranking i galeria: historia gita.
 */
export default async function Podziekowanie() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: profil } = user
    ? await supabase.from("profiles").select("status, role").eq("id", user.id).maybeSingle()
    : { data: null };
  const admin = profil?.role === "admin";

  return (
    <main className="mx-auto grid w-full max-w-md gap-8 px-5 pb-12 pt-[max(3.5rem,env(safe-area-inset-top))] min-[850px]:max-w-[1000px]">
      <header className="text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-krew-jasna">
          JWK 2026 · Karpacz · 23-25 października
        </p>
        <h1 className="mt-4 font-tytul text-4xl leading-[1.1] text-kosc min-[600px]:text-5xl">
          Dziękujemy za wspaniały wyjazd!
        </h1>
        <p className="mx-auto mt-4 max-w-[44ch] text-sm leading-relaxed text-dym">
          Wyjazd za nami, a apka przechodzi w stan spoczynku. Dziękujemy za energię, zaliczone pola bingo, nocne
          questy i każde zdjęcie w feedzie. Do zobaczenia na kolejnym JWK!
        </p>
      </header>

      <section className="szklo mx-auto grid w-full max-w-md gap-2 rounded-lg px-5 py-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-krew-jasna">Ewaluacja</p>
        <p className="font-tytul text-xl text-kosc">Dziękujemy za Wasze opinie!</p>
        <p className="text-sm leading-relaxed text-dym">
          Formularz ewaluacyjny jest już zamknięty. Wszystkie odpowiedzi pomogą nam zrobić następny Wyjazd jeszcze
          lepiej.
        </p>
      </section>

      <footer className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-dym">
        {admin && (
          <Link href="/app/admin" className="underline underline-offset-2">
            Panel organizatora
          </Link>
        )}
        <Link href="/" className="underline underline-offset-2">
          Strona JWK
        </Link>
      </footer>
    </main>
  );
}
