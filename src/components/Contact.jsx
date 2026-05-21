import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Link2 } from "lucide-react";
import { profile } from "../data/profile";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p>Contact</p>
        <h2>Let’s connect</h2>
      </motion.div>

      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <p>
          I am open to fresher opportunities, internships, and entry-level roles
          in web development and software development.
        </p>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <Mail size={17} />
            Email
          </a>

          <a href={profile.github} target="_blank" rel="noreferrer">
            <Link2 size={17} />
            GitHub
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Link2 size={17} />
            LinkedIn
          </a>
        </div>

        <div className="contact-info">
          <span>
            <Mail size={16} />
            {profile.email}
          </span>

          <span>
            <Phone size={16} />
            {profile.phone}
          </span>

          <span>
            <MapPin size={16} />
            {profile.location}
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;