import { motion } from "framer-motion";

function Experience() {
  return (
    <section className="section" id="experience">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p>Experience</p>
        <h2>Training and practical exposure</h2>
      </motion.div>

      <motion.div
        className="experience-card"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
      >
        <div className="experience-top">
          <div>
            <h3>Full-Stack Web Development Trainee</h3>
            <p>Embrizon Technologies</p>
          </div>

          <span>Jan 2025 – Apr 2025</span>
        </div>

        <ul>
          <li>
            Developed responsive frontend components using HTML, CSS,
            JavaScript, and React.
          </li>
          <li>
            Assisted in REST API integration and backend connectivity.
          </li>
          <li>
            Improved UI usability and debugging during development.
          </li>
          <li>
            Worked on frontend and backend modules within a collaborative
            development environment.
          </li>
        </ul>
      </motion.div>
    </section>
  );
}

export default Experience;