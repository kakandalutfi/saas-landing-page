"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden px-6 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
      
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-muted/50 text-sm font-medium mb-8"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span>Introducing the new standard for design</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl"
        >
          Build better products, <span className="text-muted-foreground">faster than ever.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-muted-foreground mb-10 max-w-2xl"
        >
          Empower your team with a complete suite of tools designed to streamline your workflow and elevate your final output to premium heights.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <Link
            href="#pricing"
            className={cn(
              "px-8 py-4 text-base font-medium rounded-full bg-primary text-primary-foreground",
              "hover:opacity-90 transition-opacity w-full sm:w-auto flex items-center justify-center gap-2"
            )}
          >
            Start for free <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="#features"
            className={cn(
              "px-8 py-4 text-base font-medium rounded-full border border-border",
              "hover:bg-muted transition-colors w-full sm:w-auto text-center"
            )}
          >
            Explore features
          </Link>
        </motion.div>

        {/* Mockup / Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 relative w-full max-w-4xl aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-2xl bg-muted/20"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <div className="absolute top-0 left-0 right-0 h-10 border-b border-border bg-muted/50 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
          </div>
          <div className="relative w-full h-full">
            <img
              src="/dashboard-preview.png"
              alt="SaaSify Dashboard Preview"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
