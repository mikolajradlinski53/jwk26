import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Liscie } from "./landing/Liscie";
import { Kontener } from "./landing/Kontener";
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
  themeColor: "#5c1f10",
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
        {/* Ekipa na łące nad doliną (zdjęcie z galerii). Gradient zamienia niebo
            w jesienny zachód i trzyma pod tekstem ciemną rdzę, więc kontrast nie
            zależy od zdjęcia; łąka i ludzie na dole zostają odsłonięci. */}
        <section className="relative isolate flex min-h-[max(640px,88svh)] flex-col overflow-hidden bg-jesien-rdza text-center text-white">
          <Image
            src="/hero/hero-25.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="-z-20 object-cover object-[50%_60%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-jesien-dynia/45 mix-blend-multiply" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#5c1f10_0%,#8f3516_34%,rgb(168_66_28/0.92)_52%,rgb(217_122_43/0.45)_68%,transparent_84%)]"
          />
          <div className="mx-auto w-full max-w-4xl px-5 pb-[38svh] pt-[max(3.5rem,env(safe-area-inset-top))] min-[600px]:pt-16">
            <Image
              src="/logo/logo-biale.png"
              alt="Jesienny Wyjazd Komisji"
              width={1600}
              height={597}
              preload
              className="mx-auto h-auto w-[clamp(190px,50vw,300px)]"
            />
            <h1 className="mt-8 text-balance font-tytul text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.02]">
              Dziękujemy za wspaniały Wyjazd!
            </h1>
            <p className="mx-auto mt-5 max-w-[50ch] text-pretty text-base leading-relaxed min-[600px]:text-lg">
              JWK 2026 za nami. Dziękujemy wszystkim Uczestnikom za energię i zaangażowanie, Kadrze za
              organizację, a Partnerom Wyjazdu za wsparcie. Do zobaczenia na kolejnym JWK!
            </p>
            <p className="mt-5 text-sm font-bold">Karpacz, 23-25 października 2026</p>
          </div>
        </section>

        <Partner />

        <section className="bg-jesien-karta/70 px-4 py-14">
          <Kontener wariant="szeroki">
            <h2 className="mb-6 text-center font-tytul text-2xl text-jesien-atrament min-[600px]:text-3xl">
              Wróćmy na chwilę do poprzednich Wyjazdów!
            </h2>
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
