import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Liscie } from "./landing/Liscie";
import { Kontener } from "./landing/Kontener";
import { SekcjaNaglowek } from "./landing/SekcjaNaglowek";
import { Partner } from "./landing/Partner";
import { Galeria } from "./landing/Galeria";

const TYTUL = "Jesienny Wyjazd Komisji 2026 - dziękujemy!";
const OPIS = "JWK 2026 za nami. Dziękujemy wszystkim Uczestnikom, Kadrze i Partnerom Wyjazdu. Do zobaczenia!";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jwk26.pl"),
  title: TYTUL,
  description: OPIS,
  openGraph: { title: TYTUL, description: OPIS, type: "website", locale: "pl_PL" },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "JWK26" },
};

export const viewport: Viewport = {
  themeColor: "#fbf3e7",
  viewportFit: "cover",
};

/**
 * Strona główna po Wyjeździe (2026-12-21): samo podziękowanie. Bez żadnych
 * zapytań do bazy - działa też wtedy, gdy projekt Supabase jest wygaszony
 * albo zablokowany. Dawny landing z zapisami: historia gita (d3d1fb4).
 * Galeria pokazuje zdjęcia z poprzednich edycji (`public/hero`), te same,
 * które były publicznie na landingu; zdjęcia uczestników JWK 2026 nie są
 * publiczne.
 */
export default async function Podziekowanie({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Kod logowania, który wylądował na stronie głównej zamiast na /auth/callback
  // (Supabase odsyła na Site URL, gdy adresu powrotu nie ma na liście).
  const { code } = await searchParams;
  if (typeof code === "string" && code) {
    redirect(`/auth/callback?code=${encodeURIComponent(code)}`);
  }

  return (
    <div className="jesien relative min-h-dvh">
      <Liscie />

      <div className="relative z-10">
        <section className="bg-noc px-4 pb-16 pt-[max(4.5rem,env(safe-area-inset-top))] text-center text-kosc">
          <Kontener>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-krew-jasna">
              Jesienny Wyjazd Komisji · Karpacz · 23-25 października 2026
            </p>
            <h1 className="mt-4 font-tytul text-5xl leading-[1.05] min-[600px]:text-6xl">
              Dziękujemy za wspaniały Wyjazd!
            </h1>
            <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-kosc/85">
              JWK 2026 za nami. Dziękujemy wszystkim Uczestnikom za energię i zaangażowanie, Kadrze za
              organizację, a Partnerom Wyjazdu za wsparcie. Do zobaczenia na kolejnym JWK!
            </p>
          </Kontener>
        </section>

        <Partner />

        <section className="bg-jesien-karta/70 px-4 py-14">
          <Kontener wariant="szeroki">
            <SekcjaNaglowek numer="01" nadtytul="Wspomnienia" tytul="Wróćmy na chwilę do poprzednich Wyjazdów!" />
            <Galeria />
          </Kontener>
        </section>

        <footer className="bg-jesien-tlo/70 px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 text-center text-xs text-jesien-atrament/70">
          <p>Samorząd Studentów Uniwersytetu Ekonomicznego we Wrocławiu</p>
          <p className="mt-2 flex justify-center gap-4">
            <Link href="/regulamin" className="underline underline-offset-2">
              Regulamin
            </Link>
            <Link href="/prywatnosc" className="underline underline-offset-2">
              Prywatność
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
