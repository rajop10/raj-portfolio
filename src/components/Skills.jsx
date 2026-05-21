import { motion } from "framer-motion";
import { Code2, Monitor, Database, Wrench } from "lucide-react";
import { skillGroups } from "../data/skills";

const skillIcons = {
  Languages: <Code2 size={24} />,
  Frontend: <Monitor size={24} />,
  Database: <Database size={24} />,
  Tools: <Wrench size={24} />,
};

function Skills() {
  return (
    <section className="section" id="skills">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p>Skills</p>
        <h2>Technologies I work with</h2>
      </motion.div>

      <div className="skill-groups">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-group-card"
            key={group.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
          >
            <div className="skill-group-title">
              {skillIcons[group.title]}
              <h3>{group.title}</h3>
            </div>

            <div className="skill-tags">
              {group.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;