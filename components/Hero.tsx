
import { siteContent } from "../site-content";
import ChromeStar from "./ChromeStar";

export default function Hero() {
  const { hero } = siteContent;

  return (
    <section className="hero">
      <div className="hero-topline">
        <span>{hero.eyebrow}</span>
        <span>EST. IN OSAKA / 001</span>
      </div>

      <div className="hero-main">
        <div className="hero-title-wrap">
          <p className="hero-pretitle">A PERSONAL TOUR EXPERIENCE</p>

          <h1 className="hero-title">
            a day
            <br />
            <span>with b.</span>
          </h1>

          <h2 className="hero-title hero-title-alt">
  a day
  <br />
  <span>with b.</span>
</h2>

          <p className="hero-description">
            {hero.description}
          </p>

          <a href="#experience" className="hero-button">
            {hero.button} <span>↗</span>
          </a>
        </div>

        <div className="hero-art">
  <img
    src={hero.image}
    alt="Discover Osaka with B"
    className="hero-image"
  />

  <div className="hero-star">
    <ChromeStar />
  </div>

  <div className="hero-image-label">
    <span>35°00' N</span>
    <span>NAKAZAKICHO, OSAKA</span>
  </div>

  <div className="hero-sticker">B★</div>
</div>
      </div>

      <div className="hero-bottom">
        <span>NOT YOUR USUAL TOUR.</span>
        <span>SCROLL TO EXPLORE ↓</span>
        <span>MADE BY B. © 2026</span>
      </div>
    </section>
  );
}
