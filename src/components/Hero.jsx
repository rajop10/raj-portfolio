import { motion } from "framer-motion";
import { profile } from "../data/profile";

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="hero-label">Available for fresher opportunities</p>

        <h1>
          Hi, I’m <span>{profile.name}</span>
        </h1>

        <h2>{profile.role}</h2>

        <p className="hero-text">{profile.tagline}</p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href={profile.resume} className="secondary-btn" target="_blank">
            View Resume
          </a>

          <a href={`mailto:${profile.email}`} className="secondary-btn">
            Contact Me
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-profile-card"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="profile-image-wrap">
          <img src="/images/profile.jpg" alt="Raj Srivastava" />
        </div>

        <div className="hero-card">
          <h3>Current Focus</h3>
          <p>React Development</p>
          <p>JavaScript Fundamentals</p>
          <p>SQL & Database Basics</p>
          <p>Building Practical Projects</p>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;