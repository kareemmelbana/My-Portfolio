import { ArrowUpRight } from "lucide-react";
import { profile, stats } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="site-wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-name">Software Engineer / Fullstack Developer</p>
            <h1>Kareem<br />Elbana</h1>
            <p className="hero-description">I build React websites and web applications for businesses, from customer-facing storefronts to manager dashboards.</p>
            <div className="hero-actions">
              <a className="primary-action" href="#projects">Explore my work <ArrowUpRight size={17} aria-hidden /></a>
              <a className="hero-text-link" href="#contact">Contact me</a>
            </div>
            <div className="hero-resources">
              <a href={profile.cv} download>Download CV</a>
              <a href={profile.cvView} target="_blank" rel="noopener noreferrer">View CV</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
          <figure className="portrait-frame">
            <img src={profile.portrait} alt="Portrait of Kareem Elbana" fetchPriority="high" />
            <figcaption>Mansoura, Egypt <span>Available for freelance work</span></figcaption>
          </figure>
        </div>
        <dl className="stat-grid">
          {stats.slice(0, 2).map((stat) => (
            <div className="stat-card" key={stat.label}>
              <dd>{stat.value}</dd><dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

