import Image from "next/image";

const products = [
  {
    name: "Karma sucha dla psa",
    details: "Kurczak i ryż · 3 kg",
    price: "59,99 zł",
  },
  {
    name: "Karma mokra w saszetkach",
    details: "Wołowina w sosie · 6 × 85 g",
    price: "18,99 zł",
  },
  {
    name: "Pluszowa zabawka dla psa",
    details: "28 cm",
    price: "24,99 zł",
  },
  {
    name: "Smycz taśmowa",
    details: "Czarna · długość 2 m",
    price: "19,99 zł",
  },
  {
    name: "Szampon dla psa",
    details: "Do częstego stosowania · 250 ml",
    price: "22,99 zł",
  },
];

const placeholderImage = "/bg.jpg";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 pt-28 pb-16 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-3 border-b border-zinc-800 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-zinc-400">Sklep zoologiczny</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Oferta</h1>
          </div>
        </header>

        <section className="mt-7">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.name}
                className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-zinc-900">
                  <Image
                    src={placeholderImage}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-base font-semibold">{product.name}</h2>
                  <p className="mt-1 text-sm text-zinc-400">{product.details}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
                    <p className="text-lg font-semibold">{product.price}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
