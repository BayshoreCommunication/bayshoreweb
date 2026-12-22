"use client";

import AOS from "aos";
import "aos/dist/aos.css";

export const initAos = () => {
  AOS.init({ once: true });
};
