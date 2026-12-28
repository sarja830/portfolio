import { useRef } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";
import { useSectionView } from "../utils/analytics";

const StarWrapper = (Component, idName) =>
  function HOC() {
    const sectionRef = useRef(null);
    useSectionView(sectionRef, idName);

    return (
      <motion.section
        ref={sectionRef}
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.25 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;