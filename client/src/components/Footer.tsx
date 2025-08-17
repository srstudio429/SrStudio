import { Link } from 'wouter';
import { Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold font-heading mb-4 bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">
              SR Studio
            </h3>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
              Capturing life's most precious moments with artistic vision and technical excellence. 
              Specializing in wedding, pre-wedding, commercial, and cinematic photography.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/sr.studio_8827" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-500 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-500 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-500 transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
              <a href="https://wa.me/919893822429" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-500 transition-colors">
                <MessageCircle className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-300 hover:text-accent-500 transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent-500 transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="text-gray-300 hover:text-accent-500 transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-accent-500 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services/pre-wedding" className="text-gray-300 hover:text-accent-500 transition-colors">Pre-Wedding Photography</Link></li>
              <li><Link href="/services/wedding" className="text-gray-300 hover:text-accent-500 transition-colors">Wedding Photography</Link></li>
              <li><Link href="/services/commercial" className="text-gray-300 hover:text-accent-500 transition-colors">Commercial Photography</Link></li>
              <li><Link href="/services/cinematic" className="text-gray-300 hover:text-accent-500 transition-colors">Cinematic Films</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} SR Studio. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-accent-500 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-accent-500 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-accent-500 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
