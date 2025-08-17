import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Review } from '@shared/schema';
import { Button } from '@/components/ui/button';

export default function TestimonialCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ['/api/reviews'],
  });

  const totalSlides = reviews.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || totalSlides === 0) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-accent-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-2xl p-8 h-64" />
          ))}
        </div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">No reviews available yet.</p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Testimonials container */}
      <div 
        className="overflow-hidden"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }}
        >
          {reviews.map((review) => (
            <div key={review.id} className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
              <div className="bg-gray-50 dark:bg-primary-700 rounded-2xl p-8 h-full">
                {/* Star rating */}
                <div className="flex mb-4">
                  {renderStars(review.rating)}
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed">
                  "{review.testimonial}"
                </p>
                
                <div className="flex items-center">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold text-sm">
                      {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{review.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{review.service}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Navigation buttons */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white dark:bg-primary-700 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-300" />
      </Button>
      
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white dark:bg-primary-700 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300"
        onClick={nextSlide}
      >
        <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-300" />
      </Button>
      
      {/* Dots indicator */}
      <div className="flex justify-center mt-8 space-x-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-accent-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
