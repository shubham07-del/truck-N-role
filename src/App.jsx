import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Lenis from "lenis";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import Engine from "./components/Engine";
import WhatDo from "./components/WhatDo";
import ThreeKey from "./components/ThreeKey";
import Sometext from "./components/Sometext";
import Features from "./components/Features";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Dialog from "./components/Dialog";
import Quote from "./components/Quote";
import InfiniteText from "./components/InfiniteText";
import Contact from "./components/Contact";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  // Initialize Lenis
  const lenis = new Lenis();

  // Keep GSAP ScrollTrigger in sync with Lenis smooth scroll
  lenis.on("scroll", ScrollTrigger.update);

  // Use requestAnimationFrame to continuously update the scroll
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return (
    <div className="w-full px-2 min-h-screen text-white bg-[#131313]">
      <SmoothCursor />
      <Home />
      <About />
      <Engine />
      <WhatDo />
      <ThreeKey />
      <Sometext />
      <Features />
      <Dialog />
      <Quote />
      <InfiniteText />
      <Contact/>
    </div>
  );
};

export default App;
