import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      {/* Background big text */}
      <h1 className="hero-bg-text">MEWVERSE</h1>

      {/* LEFT CONTENT */}
      <div className="hero-left">
        <span className="badge">+1 million users downloaded</span>

        <h2 className="hero-title">
          Unleash the version of you <br />
          the internet was waiting for.
        </h2>

        <p className="hero-desc">
          Pick your vibe, your mood, your story — we’ll generate
          a unique digital portrait that reflects your identity.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Build your portrait</button>
          <button className="btn-secondary">Visit site</button>
        </div>
      </div>

      {/* CENTER AVATAR */}
      <div className="hero-avatar">
        <img src="/avatar.png" alt="avatar" />
      </div>

      {/* RIGHT CARDS */}
      <div className="hero-right">
        <div className="hero-card">
          <h4>Jolly skateboarder</h4>
          <p>Mewverse v3.1 Alpha</p>
          <button>Try now</button>
        </div>

        <div className="hero-card">
          <h4>Dreamy artist</h4>
          <p>Mewverse v3.1 Alpha</p>
          <button>Try now</button>
        </div>
      </div>

    </section>
  );
};

export default Hero;
