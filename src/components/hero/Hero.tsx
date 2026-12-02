"use client";

import { motion, MotionConfig } from "framer-motion";
import Container from "../layout/Container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        className="flex min-h-svh items-center border-b border-border pt-32 pb-20"
      >
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <HeroContent />
            </motion.div>

            {/* Rendered without a fade so the photo isn't delayed. */}
            <HeroImage />
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
