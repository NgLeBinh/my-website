
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section id="about" className="placeholder-section">
        <p>01 / GET TO KNOW B</p>
        <h2>WHO IS B?</h2>
      </section>

      <section id="experience" className="placeholder-section">
        <p>02 / EXPLORE WITH B</p>
        <h2>DISCOVER NAKAZAKICHO.</h2>
      </section>

      <section id="gallery" className="placeholder-section">
        <p>03 / THE VISUAL DIARY</p>
        <h2>COLLECT MOMENTS.</h2>
      </section>

      <footer id="contact" className="placeholder-section">
        <h2>LET'S MAKE A DAY OF IT.</h2>
      </footer>
    </main>
  );
}
