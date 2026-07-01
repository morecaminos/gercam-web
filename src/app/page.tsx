import Header from "../components/Header";
import Hero from "../components/Hero";
import Marcas from "../components/Marcas";
import Nosotros from "../components/Nosotros";
import Productos from "../components/Productos";
import Contacto from "../components/Contacto";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-[#030914] text-white">
      <Header />
      <Hero />
      <Marcas />
      <Nosotros />
      <Productos />
      <Contacto />
      <Footer />
    </main>
  );
}