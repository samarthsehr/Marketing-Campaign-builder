const features = [
  {
    number: "01",
    title: "Audience Analysis",
    description:
      "Understand the people you want to reach with clear, actionable audience insights.",
    icon: "◉",
    color: "lavender",
  },
  {
    number: "02",
    title: "AI Campaign Generator",
    description:
      "Turn your goals into a focused campaign strategy, ready to put into motion.",
    icon: "✳",
    color: "peach",
  },
  {
    number: "03",
    title: "Campaign Management",
    description:
      "Keep campaign details organized and make updates from one simple workspace.",
    icon: "▤",
    color: "mint",
  },
  {
    number: "04",
    title: "Lead Generation",
    description:
      "Build a stronger path from your marketing efforts to meaningful new customers.",
    icon: "↗",
    color: "blue",
  },
];

function Home({ setPage }) {
  return (
    <main className="landing-page">
      <header className="landing-nav-wrap">
        <nav className="landing-nav" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Campaignly home">
            <span className="brand-mark" aria-hidden="true">✳</span>
            <span>campaignly</span>
          </a>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </div>
          <button className="nav-login" onClick={() => setPage("login")}>Login <span aria-hidden="true">↗</span></button>
        </nav>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT GROWTH CHAPTER STARTS HERE</p>
          <h1>Grow Your Business With <span>Smarter Marketing</span></h1>
          <p className="hero-description">
            Make every campaign count. Understand your audience, shape a smarter strategy, and keep all your marketing moving in one place.
          </p>
          <div className="hero-actions">
            <button className="button-primary" onClick={() => setPage("signup")}>Get Started <span aria-hidden="true">↗</span></button>
            <a className="text-link" href="#features">Explore features <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof"><div className="avatar-stack" aria-hidden="true"><i>A</i><i>M</i><i>J</i></div><span>Built for ambitious small businesses</span></div>
        </div>

        <div className="hero-art" aria-label="Illustration of a growing marketing campaign dashboard" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
          <div className="dash-card">
            <div className="dash-top"><div className="dash-brand"><span className="mini-mark">✳</span> Campaign overview</div><span className="dash-menu">•••</span></div>
            <div className="dash-label">TOTAL REACH <span className="dash-change">↗ 18.6%</span></div>
            <div className="dash-number">24,680<span> people</span></div>
            <div className="metric-strip" aria-label="Campaign analytics">
              <div className="metric-item">
                <span>NEW AUDIENCES</span>
                <strong>+1,284</strong>
                <small>this week</small>
              </div>
              <div className="metric-separator" />
              <div className="metric-item">
                <span>ENGAGEMENT</span>
                <strong>+12.8%</strong>
                <small>vs. last week</small>
              </div>
            </div>
            <div className="chart">
              <div className="chart-grid grid-a" /><div className="chart-grid grid-b" /><div className="chart-grid grid-c" />
              <svg viewBox="0 0 390 135" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8b68e8" stopOpacity=".24"/><stop offset="100%" stopColor="#8b68e8" stopOpacity="0"/></linearGradient></defs><path d="M0 108 C30 96 40 104 65 88 S105 98 130 72 S170 80 196 57 S235 74 260 44 S300 61 323 31 S360 43 390 10 V135 H0Z" fill="url(#areaFill)"/><path d="M0 108 C30 96 40 104 65 88 S105 98 130 72 S170 80 196 57 S235 74 260 44 S300 61 323 31 S360 43 390 10" fill="none" stroke="#8663e5" strokeWidth="3" strokeLinecap="round"/></svg>
              <div className="chart-labels"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div>
            </div>
            <div className="dash-bottom"><span className="campaign-dot" /> Campaign performance <span className="ctr-pill">CTR 4.8%</span><span className="active-pill">Active</span></div>
          </div>
          <div className="floating-card audience-card"><span className="float-icon audience-icon">◎</span><span><b>Audience insight</b><small>Finding your next customers</small></span><span className="float-arrow">↗</span></div>
          <div className="floating-card growth-card"><span className="growth-icon">↗</span><span><b>Growing steadily</b><small>More reach, more momentum</small></span></div>
        </div>
        <div className="hero-bottom-line"><span>PLAN WITH PURPOSE</span><span className="line"/><span>GROW WITH CONFIDENCE</span></div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading"><div><p className="eyebrow">A CLEARER WAY TO GROW</p><h2>Everything you need to <span>move forward.</span></h2></div><p className="section-intro">From the first insight to your next great idea, bring your marketing into focus.</p></div>
        <div className="feature-grid">
          {features.map((feature) => <article className="feature-card" key={feature.title}><div className={`feature-icon ${feature.color}`}>{feature.icon}</div><div className="feature-card-meta"><span>FEATURE {feature.number}</span><span className="feature-arrow">↗</span></div><h3>{feature.title}</h3><p>{feature.description}</p></article>)}
        </div>
      </section>

      <section className="about-section" id="about"><div className="about-decoration" aria-hidden="true">✳</div><p className="eyebrow">MARKETING, WITH MORE CLARITY</p><h2>Good ideas deserve <span>great momentum.</span></h2><p>Campaignly brings your campaign planning, audience insights, and AI-powered strategy together, so you can spend less time piecing things together and more time growing your business.</p><button className="button-primary" onClick={() => setPage("signup")}>Start building <span aria-hidden="true">↗</span></button></section>
      <footer className="landing-footer"><a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">✳</span><span>campaignly</span></a><span>Make your next move a smart one.</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}

export default Home;
