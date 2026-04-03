"use client";

import { motion } from "framer-motion";
import { Layers, Zap, Shield, Smartphone, Globe, Cpu } from "lucide-react";

const featuresList = [
  {
    title: "Seamless Integration",
    description: "Connect with your favorite tools effortlessly using our powerful API and pre-built plugins.",
    icon: <Layers className="h-6 w-6" />,
  },
  {
    title: "Lightning Fast",
    description: "Optimized for speed and performance, ensuring your workflow never encounters a bottleneck.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade encryption and advanced security protocols keep your data safe at all times.",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Mobile Optimized",
    description: "Work from anywhere with our fully responsive design that looks stunning on every device.",
    icon: <Smartphone className="h-6 w-6" />,
  },
  {
    title: "Global CDN",
    description: "Deliver your content to users worldwide with ultra-low latency through our edge network.",
    icon: <Globe className="h-6 w-6" />,
  },
  {
    title: "AI-Powered",
    description: "Leverage the latest machine learning models to automate tedious tasks and gain insights.",
    icon: <Cpu className="h-6 w-6" />,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Everything you need, <br className="hidden md:block" />
            <span className="text-muted-foreground">and nothing you don't.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We've carefully crafted every feature to ensure maximum productivity without the bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="p-8 rounded-2xl border border-border bg-muted/20 hover:bg-muted/40 transition-colors group"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
