import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Filter, Grid, List } from 'lucide-react';
import { GalleryItem } from '@shared/schema';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Gallery from '@/components/Gallery';
import Lightbox from '@/components/Lightbox';

export default function GalleryPage() {
  const [selectedService, setSelectedService] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'masonry' | 'grid'>('masonry');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const { data: galleryItems = [], isLoading } = useQuery<GalleryItem[]>({
    queryKey: ['/api/gallery'],
  });

  // Filter items based on selected service
  const filteredItems = selectedService === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.service === selectedService);

  // Get unique services for filter dropdown
  const services = ['all', ...Array.from(new Set(galleryItems.map(item => item.service)))];

  const openLightbox = (item: GalleryItem) => {
    setSelectedImage(item);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  if (isLoading) {
    return (
      <div className="pt-16 min-h-screen">
        {/* Hero Section Skeleton */}
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded mb-6 mx-auto max-w-md"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 mx-auto max-w-2xl"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mx-auto max-w-xl"></div>
            </div>
          </div>
        </section>
        
        {/* Gallery Skeleton */}
        <section className="py-20 bg-white dark:bg-primary-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse masonry-grid">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="masonry-item">
                  <div className={`bg-gray-200 dark:bg-gray-700 rounded-xl ${
                    i % 3 === 0 ? 'h-80' : i % 2 === 0 ? 'h-64' : 'h-96'
                  }`} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mb-6 text-gray-900 dark:text-white">
            Our <span className="bg-gradient-to-r from-accent-500 to-accent-600 bg-clip-text text-transparent">Gallery</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore our complete portfolio of wedding, pre-wedding, commercial, and cinematic photography work.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-1">{galleryItems.length}+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-1">{services.length - 1}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Services</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-1">100+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-1">5+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Controls */}
      <section className="py-8 bg-gray-50 dark:bg-primary-900 border-b border-gray-200 dark:border-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="Wedding Photography">Wedding Photography</SelectItem>
                  <SelectItem value="Pre-Wedding Photography">Pre-Wedding Photography</SelectItem>
                  <SelectItem value="Commercial Photography">Commercial Photography</SelectItem>
                  <SelectItem value="Cinematic Film">Cinematic Film</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'masonry' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('masonry')}
                className="px-3"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="px-3"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {filteredItems.length} {filteredItems.length === 1 ? 'image' : 'images'}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 dark:bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter className="h-12 w-12 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No images found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Try adjusting your filter to see more results.
              </p>
              <Button onClick={() => setSelectedService('all')}>
                Show All Images
              </Button>
            </div>
          ) : (
            <div className={viewMode === 'masonry' ? 'masonry-grid' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'}>
              {filteredItems.map((item) => (
                <div 
                  key={item.id} 
                  className={viewMode === 'masonry' ? 'masonry-item' : 'group cursor-pointer'}
                  onClick={() => openLightbox(item)}
                >
                  <div className="group cursor-pointer relative overflow-hidden rounded-xl">
                    <img 
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                      <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center p-4">
                        <h3 className="font-semibold text-lg mb-1">{item.caption}</h3>
                        <p className="text-sm text-gray-200 mb-1">{item.location}</p>
                        <p className="text-xs text-gray-300">{item.service}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        image={selectedImage}
      />
    </div>
  );
}
