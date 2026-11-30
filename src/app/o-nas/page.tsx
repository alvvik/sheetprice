import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import bg from "../../../public/bg.jpg";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 pt-28 pb-16 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-wide text-blue-400">O sklepie</p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Osiedlowy szczeniak
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
              To przykładowy sklep zoologiczny z karmą i akcesoriami dla zwierząt.
            </p>
            <p className="mt-4 max-w-xl leading-7 text-zinc-400">
              Projekt pokazuje połączenie sklepu internetowego z danymi przechowywanymi w arkuszu
              Google.
            </p>
            <Link
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-blue-600 bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:ring-4 focus-visible:ring-blue-200 focus-visible:outline-hidden"
              href="/oferta"
            >
              Zobacz ofertę
              <ArrowRight className="size-5" />
            </Link>
          </div>

          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-zinc-800">
            <Image
              className="h-full w-full object-cover"
              src={bg}
              alt="Tło"
              width={1200}
              height={800}
              priority
              quality={75}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
