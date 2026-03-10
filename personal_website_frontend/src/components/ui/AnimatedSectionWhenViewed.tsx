"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode} from "react";

interface SectionProps extends HTMLMotionProps<"section"> {
    children: ReactNode;
}

const AnimatedSectionWhenViewed = (
    {
        children,
        ...sectionProps
    }: SectionProps
) => {
    return (
        <motion.section
            {...sectionProps}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
        >
            {children}
        </motion.section>
    );
}

export default AnimatedSectionWhenViewed;