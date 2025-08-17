import { Camera, Images } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleBackground from './ParticleBackground';
import { Link } from 'wouter';

export default function HeroInteractive() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
      <ParticleBackground />
      
      {/* Hero content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-slide-up">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-heading mb-6">
            <span className="block text-gray-900 dark:text-white">SR Studio</span>
            <span className="block bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">
              Cinematic Photography
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Capturing your most precious moments with artistic vision and technical excellence. 
            Wedding, pre-wedding, commercial and cinematic film services.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Camera className="mr-2 h-5 w-5" />
                Book a Shoot
              </Button>
            </Link>
            <Link href="/gallery">
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-accent-500 text-accent-500 hover:bg-accent-500 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                <Images className="mr-2 h-5 w-5" />
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 dark:bg-gray-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
