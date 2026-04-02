'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg overflow-hidden flex-shrink-0">
              <img 
                src="/logo.png" 
                alt="Apostle BANTAR Logo" 
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-bold">Apostle Godwin</span>
                <span className="text-xs">BANTAR Ministry</span>
              </div>
            </div>
            <p className="text-sm text-background/80">
              Empowering lives through faith, learning, and community. Join us on this spiritual journey.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-background/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-background/80 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/store" className="text-background/80 hover:text-accent transition-colors">
                  Store
                </Link>
              </li>
              <li>
                <Link href="/school" className="text-background/80 hover:text-accent transition-colors">
                  Leadership School
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="font-semibold">Programs</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/prayer-request" className="text-background/80 hover:text-accent transition-colors">
                  Prayer Requests
                </Link>
              </li>
              <li>
                <Link href="/partnership" className="text-background/80 hover:text-accent transition-colors">
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/80 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-accent" />
                <a href="mailto:contact@bantar.org" className="text-background/80 hover:text-accent transition-colors">
                  contact@bantar.org
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-accent" />
                <a href="tel:+237673587463" className="text-background/80 hover:text-accent transition-colors">
                  +237 6 73 58 74 63
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-accent" />
                <address className="text-background/80 not-italic">
                  barrier Yaounde Cameroon,<br />
                  Yaoundé, Cameroon, 237
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-background/20 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex gap-4">
            <a 
              href="https://www.facebook.com/share/17fyN24is6/" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Facebook" 
              className="text-background/80 hover:text-accent transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a 
              href="https://youtube.com/@End-timeApostolic?si=mXoUTkmHRT71P3xq" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="YouTube" 
              className="text-background/80 hover:text-accent transition-colors"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Instagram" className="text-background/80 hover:text-accent transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
          <div className="text-sm text-background/60">
            <p>© {currentYear} Apostle Godwin BANTAR Ministry. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
