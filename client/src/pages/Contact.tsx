import { Phone, Instagram, Mail, MapPin } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import FeedbackForm from '@/components/FeedbackForm';

export default function Contact() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
            Get In <span className="bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Ready to capture your special moments? Let's discuss your photography needs and create something beautiful together.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white dark:bg-primary-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold font-heading mb-6 text-gray-900 dark:text-white">Contact Details</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-accent-500 to-accent-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Phone className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                      <a href="tel:9893822429" className="text-lg font-semibold text-gray-900 dark:text-white hover:text-accent-500 transition-colors">
                        9893822429
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Instagram className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Instagram</p>
                      <a href="https://instagram.com/sr.studio_8827" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-gray-900 dark:text-white hover:text-accent-500 transition-colors">
                        @sr.studio_8827
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Mail className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                      <a href="mailto:contact@srstudio.com" className="text-lg font-semibold text-gray-900 dark:text-white hover:text-accent-500 transition-colors">
                        contact@srstudio.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <MapPin className="text-white h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">Mumbai, India</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Map */}
              <div className="bg-white dark:bg-primary-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold font-heading mb-4 text-gray-900 dark:text-white">Find Us</h3>
                <div className="w-full h-64 bg-gray-200 dark:bg-primary-700 rounded-xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1567157577867-05ccb1388e66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                    alt="Mumbai cityscape" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Based in Mumbai, serving clients across India
                </p>
              </div>
            </div>
            
            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Feedback Form Section */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeedbackForm />
        </div>
      </section>
    </div>
  );
}
