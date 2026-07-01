import { FaBoxOpen, FaCog, FaOilCan, FaTools } from "react-icons/fa";

const productos = [
  { nombre: "Juntas para motor", icono: <FaCog /> },
  { nombre: "Pistones y aros", icono: <FaTools /> },
  { nombre: "Bielas", icono: <FaCog /> },
  { nombre: "Kits de distribución", icono: <FaCog /> },
  { nombre: "Kits de embrague", icono: <FaTools /> },
  { nombre: "Cigüeñales", icono: <FaCog /> },
  { nombre: "Bombas de aceite y agua", icono: <FaOilCan /> },
  { nombre: "Retenes y rodamientos", icono: <FaCog /> },
  { nombre: "Rectificación de motores", icono: <FaTools /> },
  { nombre: "Y mucho más", icono: <FaBoxOpen /> },
];

export default function Productos() {
  return (
    <section id="productos" className="px-6 py-24">
      <div className="mx-auto max-w-7xl text-center">
        <p className="font-bold uppercase tracking-widest text-blue-400">
          ¿Qué necesitás?
        </p>

        <h2 className="mt-3 text-4xl font-black md:text-5xl">
          Tenemos todo para tu motor
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {productos.map((item) => (
            <div
              key={item.nombre}
              className="rounded-3xl border border-blue-500/20 bg-[#0A1A33] p-7 transition hover:-translate-y-1 hover:border-blue-400"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center text-5xl text-blue-500">
                {item.icono}
              </div>

              <h3 className="font-black">{item.nombre}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}