import Link from "next/link";
import { Globe, MessageCircle, Info } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
              <div className="h-3 w-3 rounded-sm bg-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight">SaaSify</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Building the next generation of modern tools for ambitious teams.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <MessageCircle className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Globe className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Info className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold">Product</h4>
          <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
          <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
          <Link href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground">Testimonials</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Changelog</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold">Company</h4>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Careers</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Blog</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold">Legal</h4>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Cookie Policy</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} SaaSify Inc. All rights reserved.</p>
        <p>Crafted with love and code.</p>
      </div>
    </footer>
  );
}
