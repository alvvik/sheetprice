import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import lokalizacja from "../../../public/lokalizacja.png";

export default function ContactPage() {
  const dane = {
    telefon: "+48 123 456 789",
    email: "kontakt@osiedlowyszczeniak.pl",
    adres: "Rynek 13/16 33-100 Tarnów",
  };
  return (
    <main className="min-h-screen bg-zinc-950 px-4 pt-28 pb-16 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-wide text-blue-400">Kontakt</p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Odwiedź nas lub napisz
            </h1>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="sr-only">Telefon</dt>
                <dd>
                  <a
                    className="inline-flex items-center gap-3 font-medium text-white hover:text-blue-400"
                    href={`tel:${dane.telefon.replace(/[^0-9]/g, "")}`}
                  >
                    <Phone aria-hidden="true" className="size-5 text-blue-400" />
                    {dane.telefon}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">E-mail</dt>
                <dd>
                  <a
                    className="inline-flex items-center gap-3 font-medium text-white hover:text-blue-400"
                    href={`mailto:${dane.email}`}
                  >
                    <Mail aria-hidden="true" className="size-5 text-blue-400" />
                    {dane.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Adres</dt>
                <dd>
                  <span className="inline-flex items-center gap-3 font-medium text-white">
                    <MapPin aria-hidden="true" className="size-5 text-blue-400" />
                    {dane.adres}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dane.adres)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Otwórz lokalizację sklepu w Google Maps"
            className="group relative block aspect-12/7 overflow-hidden rounded-3xl border border-zinc-800"
          >
            <Image
              src={lokalizacja}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              priority
              className="scale-200 object-cover object-center transition-transform duration-300 group-hover:scale-250"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-zinc-950/40 text-sm font-semibold text-white transition-colors group-hover:bg-zinc-950/55">
              Otwórz w Google Maps
            </span>
          </a>
        </section>
      </div>
    </main>
  );
}
