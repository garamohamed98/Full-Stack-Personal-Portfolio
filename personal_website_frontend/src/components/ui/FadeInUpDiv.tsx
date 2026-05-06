"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode} from "react";

interface DivProps extends HTMLMotionProps<"div"> {
    children: ReactNode;
}

const FadeInUpDiv = (
    {
        children,
        ...divProps
    }: DivProps
) => {
    return (
        <motion.div
            {...divProps}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
        >
            {children}
        </motion.div>
    );
}

export default FadeInUpDiv;