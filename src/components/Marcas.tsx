import Image from "next/image";

const marcas = [
  "/marca/illinois.png",
  "/marca/mahle.png",
  "/marca/taranto.png",
  "/marca/skf.png",
  "/marca/ina.png",
  "/marca/luk.png",
  "/marca/renault.png",
];

export default function Marcas() {
  return (
    <section
      id="marcas"
      className="border-y border-white/10 bg-[#0A1A33] px-6 py-10"
    >
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
          Trabajamos con las mejores marcas
        </p>

        <div className="mt-8 flex items-center justify-center gap-10 overflow-x-auto">
          {marcas.map((marca) => (
            <div
              key={marca}
              className="flex h-20 w-36 items-center justify-center opacity-85 transition duration-300 hover:scale-110 hover:opacity-100"
            >
              <Image
                src={marca}
                alt="Marca"
                width={220}
                height={100}
                className="max-h-16 w-auto object-contain"
              />
            </div>
          ))}

          <span className="text-xl font-semibold text-blue-300">
            y muchas más...
          </span>
        </div>
      </div>
    </section>
  );
}