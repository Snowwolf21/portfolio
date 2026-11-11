"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import Container from "../layout/Container";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import SectionHeading from "../ui/SectionHeading";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
};

const fromLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const fromRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Contact() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="py-20 relative overflow-hidden">
        {/* Background glowing gradient */}
        <motion.div
          animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 bottom-0 w-100 h-100 rounded-full bg-accent-glow/10 blur-[130px] pointer-events-none"
        />

        <Container>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeading
              title="Get In Touch"
              subtitle="Let’s build something together or discuss new opportunities."
            />
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start"
          >
            <motion.div variants={fromLeft} className="lg:col-span-5">
              <ContactInfo />
            </motion.div>

            <motion.div
              variants={fromRight}
              className="lg:col-span-7 p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/5 dark:bg-zinc-900/40 backdrop-blur-md shadow-xl"
            >
              <ContactForm />
            </motion.div>
          </motion.div>
        </Container>
      </section>
    </MotionConfig>
  );
}