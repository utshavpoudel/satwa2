import heroReference from '../../assets/hero-reference.png'

const Arrow = () => <span aria-hidden="true">↗</span>

const Hero = () => (
  <section className="hero">
    <div className="hero-copy">
      <p className="eyebrow">Nature, made thoughtful</p>
      <h1>
        Goodness from
        <br />
        <em>the highlands.</em>
      </h1>
      <p className="hero-text">
        Thoughtfully made Himalayan foods and rituals for a slower, more
        grounded way of living.
      </p>
      <a className="button button-dark" href="#collection">
        Explore the collection <Arrow />
      </a>
      <div className="hero-note">
        <span className="note-mark">✦</span>
        <span>
          <strong>Rooted in nature.</strong>
          <br />
          Made for wellbeing.
        </span>
      </div>
    </div>

    <div className="hero-art">
      <img
        src={heroReference}
        alt="Sattwa Himalayan products surrounded by botanicals"
      />
      <div className="hero-stamp">
        <span>EST.</span>
        <strong>2018</strong>
        <span>
          HIMALAYAN
          <br />
          WELLNESS
        </span>
      </div>
    </div>
  </section>
)

export default Hero
