import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030914] px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-3xl font-black text-white transition hover:text-blue-400">
            GERCAM
          </h3>

          <p className="mt-3 max-w-sm leading-7 text-slate-400">
            Repuestos · Rectificaciones
            <br />
            Más de 25 años brindando confianza y asesoramiento técnico para motores.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">Contacto</h3>

          <div className="mt-4 space-y-3 text-slate-400">
            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-500" />
              Bulnes 2304 · Córdoba Capital
            </p>

            <a href="tel:+543513990761" className="flex items-center gap-3 hover:text-white">
              <FaPhoneAlt className="text-blue-500" />
              +54 351 3990761
            </a>

            <a href="tel:+543513960987" className="flex items-center gap-3 hover:text-white">
              <FaPhoneAlt className="text-blue-500" />
              +54 351 3960987
            </a>

            <a
              href="mailto:gercamrepuestosmotor@gmail.com"
              className="flex items-center gap-3 break-all hover:text-white"
            >
              <FaEnvelope className="text-blue-500" />
              gercamrepuestosmotor@gmail.com
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">Seguinos</h3>

          <div className="mt-4 flex gap-5 text-3xl">
            <a
              href="https://wa.me/5493513990761"
              target="_blank"
              className="text-green-400 transition hover:scale-110"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://instagram.com/repuestosgercam"
              target="_blank"
              className="transition hover:scale-110 hover:text-pink-400"
            >
              <FaInstagram />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              className="transition hover:scale-110 hover:text-blue-400"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        © 2026 GerCam Repuestos Motor · Todos los derechos reservados.
      </div>
    </footer>
  );
}