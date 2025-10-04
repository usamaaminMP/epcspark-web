import React from 'react';
import { motion } from "framer-motion";
import { fadeUpContainer, fadeUpItem } from "../lib/motion";
import { features } from "../features";

export function Reveal({ children, className = "" }) {
  if (!features.aiwaveMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={fadeUpContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {Array.isArray(children)
        ? children.map((c, i) => (
            <motion.div key={i} variants={fadeUpItem}>
              {c}
            </motion.div>
          ))
        : (
            <motion.div variants={fadeUpItem}>
              {children}
            </motion.div>
          )}
    </motion.div>
  );
} 