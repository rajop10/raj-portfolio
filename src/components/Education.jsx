import { motion } from "framer-motion";

function Education() {
  return (
    <section className="section" id="education">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p>Education</p>
        <h2>Academic background</h2>
      </motion.div>

      <div className="education-grid">
        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
        >
          <h3>B.Tech in Computer Science</h3>
          <p>GLA University, Mathura</p>
          <span>2026</span>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
        >
          <h3>Intermediate</h3>
          <p>Saraswati Vidya Mandir Rambagh, Basti</p>
          <span>2022</span>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
        >
          <h3>High School</h3>
          <p>St. Basil's School, Basti</p>
          <span>2020</span>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;