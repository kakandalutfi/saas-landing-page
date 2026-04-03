"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 -z-10" />
      <div className="max-w-4xl mx-auto text-center border border-border bg-background/50 backdrop-blur-md rounded-3xl p-12 md:p-20 shadow-2xl">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          Ready to elevate your workflow?
        </h2>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Join thousands of other companies who are already using SaaSify to build faster and smarter.
        </p>
        <Link
          href="#pricing"
          className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Start your free trial <ArrowRight className="h-5 w-5" />
        </Link>
        <p className="mt-4 text-sm text-muted-foreground">
          No credit card required. 14-day free trial.
        </p>
      </div>
    </section>
  );
}
