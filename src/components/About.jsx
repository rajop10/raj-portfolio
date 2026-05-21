import { motion } from "framer-motion";

function About() {
  return (
    <section className="section" id="about">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p>About Me</p>
        <h2>Focused on building practical web applications</h2>
      </motion.div>

      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <p>
          I am Raj Srivastava, a B.Tech Computer Science student from GLA
          University, Mathura. I have hands-on experience in web development
          through internship and projects, with a focus on React, JavaScript,
          SQL, and responsive frontend development.
        </p>

        <p>
          I enjoy building useful applications that solve real problems. My
          current focus is improving my frontend skills, understanding APIs,
          strengthening JavaScript fundamentals, and creating deployable
          projects for real-world use.
        </p>
      </motion.div>
    </section>
  );
}

export default About;