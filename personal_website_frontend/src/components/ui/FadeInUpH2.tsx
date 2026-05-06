"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode} from "react";

interface H2Props extends HTMLMotionProps<"h2"> {
    children: ReactNode;
}

const FadeInUpH2 = (
    {
        children,
        ...h2Props
    }: H2Props
) => {
    return (
        <motion.h2
            {...h2Props}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
        >
            {children}
        </motion.h2>
    );
}

export default FadeInUpH2;