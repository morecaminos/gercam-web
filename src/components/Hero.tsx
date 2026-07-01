import Image from "next/image";
import {
  FaWhatsapp,
  FaShoppingCart,
  FaAward,
  FaBoxOpen,
  FaTruck,
  FaUsers,
} from "react-icons/fa";

const whatsappMessage = encodeURIComponent(`Hola GerCam.

Quisiera solicitar una cotización.

Marca:
Modelo:
Motor:
Repuesto:`);

const whatsappLink = `https://wa.me/5493513960987?text=${whatsappMessage}`;

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden px-6 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,#183B7A_0%,transparent_40%)] opacity-80" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-blue-400">
            <span className="h-[2px] w-10 bg-blue-500" />
            Desde Córdoba · Atención a todo el país
          </p>

          <h2 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            TODO PARA TU <span className="text-blue-500">MOTOR </span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Más de 25 años acompañando a talleres y particulares con repuestos,
            rectificaciones y asesoramiento técnico especializado.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              className="flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 font-black text-white transition hover:bg-[#1EBE5D]"
            >
              <FaWhatsapp size={24} />
              Escribinos por WhatsApp
            </a>

            <a
              href="#productos"
              className="flex items-center justify-center gap-3 rounded-full border border-blue-500 px-8 py-4 font-black text-white transition hover:bg-blue-600"
            >
              <FaShoppingCart />
              Ver catálogo
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 text-sm sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <FaAward className="text-3xl text-blue-500" />
              <p>
                <b>+25 años</b>
                <br />
                de experiencia
              </p>
            </div>

            <div className="flex items-center gap-3">
              <FaBoxOpen className="text-3xl text-blue-500" />
              <p>
                <b>Miles de</b>
                <br />
                repuestos
              </p>
            </div>

            <div className="flex items-center gap-3">
              <FaTruck className="text-3xl text-blue-500" />
              <p>
                <b>Envíos</b>
                <br />a todo el país
              </p>
            </div>

            <div className="flex items-center gap-3">
              <FaUsers className="text-3xl text-blue-500" />
              <p>
                <b>Talleres y</b>
                <br />
                particulares
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-blue-500/40 shadow-2xl shadow-blue-950">
          <Image
            src="/hero/hero-motor.jpg.png"
            alt="Motor GerCam"
            width={800}
            height={700}
            className="h-[520px] w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}