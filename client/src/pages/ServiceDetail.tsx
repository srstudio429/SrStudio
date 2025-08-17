import { useParams, Link } from 'wouter';
import { Heart, Briefcase, Video, Camera, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Gallery from '@/components/Gallery';

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>();

  const services = {
    'pre-wedding': {
      title: 'Pre-Wedding Photography',
      subtitle: 'Romantic Love Story Sessions',
      description: 'Capture the excitement and romance of your engagement with our pre-wedding photography sessions. We create intimate and artistic images that tell your unique love story.',
      icon: Heart,
      gradient: 'bg-gradient-to-br from-pink-500 to-purple-600',
      heroImage: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800',
      features: [
        'Consultation and location scouting',
        'Multiple outfit changes allowed',
        'Professional editing and retouching',
        'High-resolution digital gallery',
        'Print-ready files included',
        'Social media optimized versions',
      ],
      packages: [
        {
          name: 'Essential',
          duration: '2 hours',
          locations: '1 location',
          photos: '30-40 edited photos',
          price: 'Contact for pricing',
        },
        {
          name: 'Premium',
          duration: '4 hours',
          locations: '2 locations',
          photos: '60-80 edited photos',
          price: 'Contact for pricing',
        },
        {
          name: 'Luxury',
          duration: '6 hours',
          locations: '3 locations',
          photos: '100+ edited photos',
          price: 'Contact for pricing',
        },
      ],
      process: [
        'Initial consultation to discuss your vision',
        'Location scouting and planning session',
        'Professional photo session',
        'Professional editing and retouching',
        'Digital gallery delivery within 2-3 weeks',
      ],
    },
    'wedding': {
      title: 'Wedding Photography',
      subtitle: 'Complete Wedding Day Coverage',
      description: 'Your wedding day deserves to be captured with the utmost care and attention. Our comprehensive wedding photography service ensures every moment is beautifully documented.',
      icon: Camera,
      gradient: 'bg-gradient-to-br from-accent-500 to-orange-600',
      heroImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800',
      features: [
        'Full day coverage (8-12 hours)',
        'Engagement session included',
        'Second photographer available',
        'Online gallery for easy sharing',
        'Professional wedding album design',
        'Print release for personal use',
      ],
      packages: [
        {
          name: 'Classic',
          duration: '8 hours',
          locations: 'Ceremony & Reception',
          photos: '500+ edited photos',
          price: 'Contact for pricing',
        },
        {
          name: 'Premium',
          duration: '10 hours',
          locations: 'Full day coverage',
          photos: '800+ edited photos',
          price: 'Contact for pricing',
        },
        {
          name: 'Luxury',
          duration: '12 hours',
          locations: 'Multi-day coverage',
          photos: '1000+ edited photos',
          price: 'Contact for pricing',
        },
      ],
      process: [
        'Initial consultation and contract signing',
        'Engagement session (included)',
        'Final timeline review and planning',
        'Wedding day photography coverage',
        'Professional editing and gallery delivery',
      ],
    },
    'commercial': {
      title: 'Commercial Photography',
      subtitle: 'Professional Business Solutions',
      description: 'Elevate your brand with professional commercial photography. From corporate events to product photography, we help businesses tell their story visually.',
      icon: Briefcase,
      gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      heroImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800',
      features: [
        'Corporate event documentation',
        'Product and lifestyle photography',
        'Brand storytelling sessions',
        'Commercial licensing included',
        'Quick turnaround time',
        'Multiple format deliverables',
      ],
      packages: [
        {
          name: 'Basic',
          duration: 'Half day',
          locations: '1 location',
          photos: '25-50 edited photos',
          price: 'Contact for pricing',
        },
        {
          name: 'Professional',
          duration: 'Full day',
          locations: '2 locations',
          photos: '75-100 edited photos',
          price: 'Contact for pricing',
        },
        {
          name: 'Enterprise',
          duration: 'Multi-day',
          locations: 'Multiple locations',
          photos: '150+ edited photos',
          price: 'Contact for pricing',
        },
      ],
      process: [
        'Business consultation and needs assessment',
        'Creative brief and shot list development',
        'Professional photography session',
        'Post-production and editing',
        'Final delivery with commercial licensing',
      ],
    },
    'cinematic': {
      title: 'Cinematic Film',
      subtitle: 'Epic Visual Storytelling',
      description: 'Transform your special moments into cinematic masterpieces. Our film services combine artistic vision with technical excellence to create stunning visual narratives.',
      icon: Video,
      gradient: 'bg-gradient-to-br from-red-500 to-pink-600',
      heroImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800',
      features: [
        'Cinematic storytelling approach',
        'Professional 4K video equipment',
        'Color grading and post-production',
        'Multiple format delivery options',
        'Social media optimized versions',
        'Drone footage (where permitted)',
      ],
      packages: [
        {
          name: 'Highlight',
          duration: '4 hours',
          locations: '1-2 locations',
          photos: '3-5 minute film',
          price: 'Contact for pricing',
        },
        {
          name: 'Documentary',
          duration: '8 hours',
          locations: 'Multiple locations',
          photos: '8-12 minute film',
          price: 'Contact for pricing',
        },
        {
          name: 'Epic',
          duration: '12 hours',
          locations: 'Unlimited locations',
          photos: '15-20 minute film',
          price: 'Contact for pricing',
        },
      ],
      process: [
        'Creative consultation and storyboarding',
        'Pre-production planning and scouting',
        'Cinematic filming session',
        'Professional editing and color grading',
        'Final delivery in multiple formats',
      ],
    },
  };

  const service = services[serviceId as keyof typeof services];

  if (!service) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services">
            <Button>Back to Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 lg:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <div className={`${service.gradient} w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto`}>
              <service.icon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-4">
              {service.title}
            </h1>
            <p className="text-xl mb-6">{service.subtitle}</p>
            <Link href="/services">
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Description */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
              About This Service
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">What's Included</h3>
              <ul className="space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-5 w-5 text-accent-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Our Process</h3>
              <ol className="space-y-3">
                {service.process.map((step, index) => (
                  <li key={index} className="flex items-start text-gray-600 dark:text-gray-300">
                    <span className="bg-accent-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
              Choose Your Package
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Select the package that best fits your needs and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.packages.map((pkg, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-primary-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${
                  index === 1 ? 'transform scale-105 border-2 border-accent-500' : ''
                }`}
              >
                {index === 1 && (
                  <div className="bg-accent-500 text-white text-sm font-semibold px-4 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold font-heading mb-4 text-gray-900 dark:text-white">
                  {pkg.name}
                </h3>
                <div className="space-y-3 mb-6">
                  <p className="text-gray-600 dark:text-gray-300">
                    <strong>Duration:</strong> {pkg.duration}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    <strong>Coverage:</strong> {pkg.locations}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    <strong>Deliverables:</strong> {pkg.photos}
                  </p>
                </div>
                <div className="text-2xl font-bold text-accent-500 mb-6">
                  {pkg.price}
                </div>
                <Link href="/contact">
                  <Button className="w-full bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white">
                    Get Quote
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
              Our Work
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Browse through our portfolio to see examples of our {service.title.toLowerCase()}
            </p>
          </div>
          
          <Gallery />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Contact us today to discuss your {service.title.toLowerCase()} needs and get a personalized quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-4 rounded-full text-lg font-semibold"
              >
                Contact Us
              </Button>
            </Link>
            <Link href="/gallery">
              <Button 
                variant="outline"
                size="lg"
                className="px-8 py-4 rounded-full text-lg font-semibold"
              >
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
