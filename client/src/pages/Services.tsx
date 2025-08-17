import { Heart, Briefcase, Video, Camera, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Services() {
  const services = [
    {
      id: 'pre-wedding',
      title: 'Pre-Wedding Photography',
      description: 'Capture your love story with romantic and intimate pre-wedding sessions in beautiful locations.',
      features: [
        'Consultation and location scouting',
        'Multiple outfit changes',
        'Professional editing and retouching',
        'High-resolution digital gallery',
        'Print-ready files',
      ],
      icon: Heart,
      gradient: 'bg-gradient-to-br from-pink-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    },
    {
      id: 'wedding',
      title: 'Wedding Photography',
      description: 'Complete wedding day coverage capturing every precious moment from getting ready to the final dance.',
      features: [
        'Full day coverage (8-12 hours)',
        'Engagement session included',
        'Second photographer available',
        'Online gallery for sharing',
        'Wedding album design',
      ],
      icon: Camera,
      gradient: 'bg-gradient-to-br from-accent-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    },
    {
      id: 'commercial',
      title: 'Commercial Photography',
      description: 'Professional corporate events, product photography, and brand storytelling for businesses.',
      features: [
        'Corporate event documentation',
        'Product and lifestyle photography',
        'Brand storytelling sessions',
        'Commercial licensing included',
        'Quick turnaround time',
      ],
      icon: Briefcase,
      gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    },
    {
      id: 'cinematic',
      title: 'Cinematic Film',
      description: 'Epic cinematic films that tell your story with dramatic visuals and emotional depth.',
      features: [
        'Cinematic storytelling approach',
        'Professional video equipment',
        'Color grading and post-production',
        'Multiple format delivery',
        'Social media optimized versions',
      ],
      icon: Video,
      gradient: 'bg-gradient-to-br from-red-500 to-pink-600',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
            Our <span className="bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Professional photography and videography services tailored to capture your most important moments with artistic excellence.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`bg-gray-50 dark:bg-primary-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className="relative h-64 lg:h-auto lg:w-1/2">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 ${service.gradient} opacity-20`}></div>
                </div>
                
                <div className="p-8 lg:w-1/2 flex flex-col justify-center">
                  <div className={`${service.gradient} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                    <service.icon className="text-white h-8 w-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold font-heading mb-4 text-gray-900 dark:text-white">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-accent-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link href={`/services/${service.id}`}>
                    <Button className="w-full bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white rounded-lg font-semibold transition-all duration-300 group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
            Ready to Book Your Session?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Let's discuss your photography needs and create something beautiful together.
          </p>
          <Link href="/contact">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
