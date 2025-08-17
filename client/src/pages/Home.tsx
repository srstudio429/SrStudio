import HeroInteractive from '@/components/HeroInteractive';
import Gallery from '@/components/Gallery';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import ServiceCard from '@/components/ServiceCard';
import { Heart, Briefcase, Video, Camera } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Home() {
  const services = [
    {
      title: 'Pre-Wedding',
      description: 'Romantic and intimate pre-wedding sessions that capture your love story in beautiful locations.',
      icon: Heart,
      href: '/services/pre-wedding',
      gradient: 'bg-gradient-to-br from-pink-500 to-purple-600',
    },
    {
      title: 'Wedding',
      description: 'Complete wedding day coverage from getting ready to the final dance, capturing every precious moment.',
      icon: Camera,
      href: '/services/wedding',
      gradient: 'bg-gradient-to-br from-accent-500 to-orange-600',
    },
    {
      title: 'Commercial',
      description: 'Professional corporate events, product photography, and brand storytelling for businesses.',
      icon: Briefcase,
      href: '/services/commercial',
      gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    },
    {
      title: 'Cinematic Film',
      description: 'Epic cinematic films that tell your story with dramatic visuals and emotional depth.',
      icon: Video,
      href: '/services/cinematic',
      gradient: 'bg-gradient-to-br from-red-500 to-pink-600',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <HeroInteractive />

      {/* Services Summary */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From intimate pre-wedding shoots to grand wedding celebrations, we offer comprehensive photography and videography services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
              Featured Work
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A curated selection of our finest photography and videography work
            </p>
          </div>
          
          <Gallery featured className="mb-12" />
          
          <div className="text-center">
            <Link href="/gallery">
              <Button className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
                View Full Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
              Client Reviews
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              What our clients say about their experience with SR Studio
            </p>
          </div>
          
          <TestimonialCarousel />
        </div>
      </section>
    </div>
  );
}
