import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";

const whatsappMessage = encodeURIComponent(`Hola GerCam.

Quisiera solicitar una cotización.

Marca:
Modelo:
Motor:
Repuesto:`);

const whatsapp1 = `https://wa.me/5493513990761?text=${whatsappMessage}`;
const whatsapp2 = `https://wa.me/5493513960987?text=${whatsappMessage}`;

export default function Contacto() {
  return (
    <section id="contacto" className="px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="font-bold uppercase tracking-widest text-blue-400">
            📍 VISITANOS
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Bulnes 2304
          </h2>

          <p className="mt-2 text-xl text-slate-300">
            Córdoba Capital · Argentina
          </p>

          <div className="mt-8 space-y-5 text-lg">
            <p className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-blue-500" />
              Bulnes 2304, Córdoba, Argentina
            </p>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="mt-1 text-blue-500" />
              <div className="space-y-1">
                <a href="tel:+543513990761" className="block hover:text-blue-300">
                  📞 +54 351 399-0761
                </a>
                <a href="tel:+543513960987" className="block hover:text-blue-300">
                  📞 +54 351 396-0987
                </a>
              </div>
            </div>

            <p className="flex items-center gap-4 break-all">
              <FaEnvelope className="text-blue-500" />
              gercamrepuestosmotor@gmail.com
            </p>

            <div className="flex items-start gap-4">
              <FaClock className="mt-1 text-blue-500" />
              <div>
                <p className="font-bold text-white">Horarios de atención</p>
                <p>Lunes a viernes · 9:00 a 13:00 hs · 15:00 a 19:00 hs</p>
                <p>Sábados · 9:00 a 13:00 hs</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsapp1}
              target="_blank"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 font-black text-white transition hover:bg-[#1EBE5D]"
            >
              <FaWhatsapp size={24} />
               351 399-0761
            </a>

            <a
              href={whatsapp2}
              target="_blank"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#25D366] px-8 py-4 font-black text-white transition hover:bg-[#25D366]"
            >
              <FaWhatsapp size={24} />
               351 396-0987
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-[#0A1A33] shadow-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4093.0132848123694!2d-64.16043282361152!3d-31.395637895249944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432981b28feded1%3A0x4b398204c06c10d7!2sGERCAM%20Repuestos%20-%20Rectificaciones!5e1!3m2!1ses-419!2sar!4v1782829700226!5m2!1ses-419!2sar"
            width="100%"
            height="460"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}