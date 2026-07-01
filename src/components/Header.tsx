import Image from "next/image";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#06101f]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png.jpeg"
            alt="GerCam"
            width={70}
            height={70}
            className="rounded-lg bg-white p-1"
          />

          <div>
            <p className="text-2xl font-black">GERCAM</p>
            <p className="text-sm font-semibold text-blue-400">
              REPUESTOS · RECTIFICACIONES
            </p>
          </div>
        </div>

        <nav className="hidden gap-8 font-semibold lg:flex">
          <a href="#inicio" className="hover:text-blue-400">Inicio</a>
          <a href="#productos" className="hover:text-blue-400">Productos</a>
          <a href="#marcas" className="hover:text-blue-400">Marcas</a>
          <a href="#nosotros" className="hover:text-blue-400">Nosotros</a>
          <a href="#contacto" className="hover:text-blue-400">Contacto</a>
        </nav>

        <div className="hidden items-center gap-5 text-2xl lg:flex">
  <a
    href="https://wa.me/5493513960987"
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#25D366] transition duration-300 hover:scale-110"
  >
    <FaWhatsapp />
  </a>

  <a
    href="https://instagram.com/repuestosgercam"
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#E4405F] transition duration-300 hover:scale-110"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.facebook.com/GercamRepuestos/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#1877F2] transition duration-300 hover:scale-110"
  >
    <FaFacebookF />
  </a>
</div>
      </div>
    </header>
  );
}