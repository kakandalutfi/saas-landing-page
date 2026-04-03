"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "This platform has completely transformed how our team works. We are shipping features twice as fast.",
    author: "Sarah Jenkins",
    role: "CTO at TechFlow",
  },
  {
    quote: "The interface is so intuitive. We didn't even need to train our staff—they just picked it up and started using it.",
    author: "Michael Chang",
    role: "Product Manager at InnovateInc",
  },
  {
    quote: "Exceptional support and an incredibly stable API. We process millions of requests without breaking a sweat.",
    author: "Elena Rodriguez",
    role: "Lead Developer at ScaleApp",
  },
  {
    quote: "I've tried every alternative on the market, but nothing comes close to the elegance of SaaSify.",
    author: "David Smith",
    role: "Founder at StartupX",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Loved by builders
        </h2>
        <p className="text-lg text-muted-foreground">
          Don't just take our word for it. Hearing from our customers speaks volumes.
        </p>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        <motion.div
          className="flex gap-6 px-3"
          animate={{ x: [0, -1920] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 40,
          }}
        >
          {/* Double the array to create infinite loop effect */}
          {[...testimonials, ...testimonials, ...testimonials].map((testimonial, i) => (
            <div
              key={i}
              className="w-[350px] md:w-[450px] flex-shrink-0 p-8 rounded-2xl border border-border bg-muted/10 flex flex-col justify-between"
            >
              <p className="text-lg font-medium mb-8">"{testimonial.quote}"</p>
              <div>
                <p className="font-bold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
