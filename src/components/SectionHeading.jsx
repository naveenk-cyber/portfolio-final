import { motion } from "framer-motion";

const SectionHeading = ({ label, title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <span className="section-kicker">
        <span className="h-px w-8 bg-primary" />
        {label}
      </span>
      <h2 className="section-title">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
};

export default SectionHeading;
