import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

export default function Nosotros() {
  return (
    <section id="nosotros" className="px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

        {/* Fotos */}
        <div className="grid gap-5 sm:grid-cols-3">

          <Image
            src="/empresa/fachada.jpg.png"
            alt="Fachada GerCam"
            width={500}
            height={420}
            className="h-72 w-full rounded-3xl object-cover"
          />

          <Image
            src="/empresa/deposito.jpg.png"
            alt="Depósito GerCam"
            width={500}
            height={420}
            className="h-72 w-full rounded-3xl object-cover"
          />

          <Image
            src="/empresa/exhibidor.jpg.png"
            alt="Exhibidor GerCam"
            width={500}
            height={420}
            className="h-72 w-full rounded-3xl object-cover"
          />

        </div>

        {/* Texto */}

        <div className="rounded-3xl border border-blue-500/20 bg-[#0A1A33] p-10">

          <p className="font-bold uppercase tracking-widest text-blue-400">
            MÁS DE 25 AÑOS
          </p>

          <h2 className="mt-4 text-4xl font-black leading-tight lg:text-5xl">
          Especialistas en repuestos y rectificaciones.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
  Con más de 25 años de trayectoria, nos especializamos en repuestos y
  rectificaciones para motores, combinando experiencia, calidad y atención
  personalizada en cada trabajo.
</p>
          

          <div className="mt-8 space-y-4">

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />
              Amplio stock permanente
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />
              Repuestos nacionales e importados
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />
              Asesoramiento técnico especializado
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />
              Envíos a todo el país
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-blue-500" />
              Atención personalizada
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}