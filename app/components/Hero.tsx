"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import "./hero-button.css";
import "./testimonial-card.css";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setIsVideoEnded(true);
      setTimeout(() => {
        setIsVideoEnded(false);
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Video playback interrupted:", error);
          });
        }
      }, 5000);
    };

    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
          subtextRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, delay: 1.5 }
        )
        .fromTo(
          btnsRef.current?.children || [],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.2 },
          "-=0.6"
        )
        .fromTo(
          ".hero-card",
          { x: 100, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, stagger: 0.15 },
          "-=1"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const headingText = "LUXURY REDEFINED";

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen flex items-center overflow-hidden bg-black"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay={true}
          muted={true}
          playsInline={true}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoEnded ? "opacity-50" : "opacity-100"
          }`}
          poster="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/luxonn_hero_bg%20_img.png"
        >
          <source
            src="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_bg_video_real_estate.mp4"
            type="video/mp4"
          />
        </video>
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 flex justify-between items-center w-full mt-20">
        {/* Left Content */}
        <div className="w-full lg:w-2/3">
          <h1
            ref={textRef}
            className="font-bebas text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] tracking-widest text-white mb-6 overflow-visible flex flex-wrap hero-text-wrapper"
          >
            <div className="hero-text-scanner"></div>
            {headingText.split("").map((char, index) => (
              <span
                key={index}
                className={`char hero-text-letter inline-block ${char === " " ? "w-[2vw]" : ""}`}
              >
                {char}
              </span>
            ))}
          </h1>
          
          <p
            ref={subtextRef}
            className="text-gray text-lg md:text-xl max-w-xl mb-10 font-light"
          >
            Experience the pinnacle of architectural brilliance. We curate the most exclusive properties globally for the discerning few.
          </p>

          <div ref={btnsRef} className="flex flex-wrap gap-6">
            <button onClick={() => router.push("/collections")} className="hero-button group">
              <div className="blob1 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="inner font-bebas tracking-widest text-xl uppercase">
                <span className="relative z-10">Explore Collection</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
            <button className="contact-button">
              <span className="dots_border"></span>
              <Sparkles className="sparkle" />
              <span className="text_button font-bebas tracking-widest uppercase !text-xl">Contact Agent</span>
            </button>
          </div>
        </div>

        {/* Right Floating Cards (Desktop Only) */}
        <div ref={cardsRef} className="hidden lg:flex flex-col gap-6 w-1/4 pt-20">
          {[
            { label: "Location", value: "Beverly Hills, CA" },
            { label: "Starting At", value: "$12.5M" },
            { label: "Interior", value: "15,000+ Sq Ft" },
          ].map((stat, i) => (
            <div key={i} className="hero-card testimonial-card w-full !min-h-0">
              <div className="testimonial-blob"></div>
              <div className="testimonial-bg"></div>
              <div className="relative z-10 p-6 flex flex-col justify-center h-full">
                <p className="text-gray text-xs uppercase tracking-widest mb-2">{stat.label}</p>
                <p className="text-white font-bebas text-3xl tracking-wider">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
