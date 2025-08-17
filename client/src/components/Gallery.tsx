import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { GalleryItem } from '@shared/schema';
import Lightbox from './Lightbox';

interface GalleryProps {
  featured?: boolean;
  className?: string;
}

export default function Gallery({ featured = false, className = "" }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const { data: galleryItems = [], isLoading } = useQuery<GalleryItem[]>({
    queryKey: featured ? ['/api/gallery/featured'] : ['/api/gallery'],
  });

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
      <div className={`animate-pulse ${className}`}>
        <div className="masonry-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="masonry-item">
              <div className={`bg-gray-200 dark:bg-gray-700 rounded-xl ${
                i % 3 === 0 ? 'h-80' : i % 2 === 0 ? 'h-64' : 'h-96'
              }`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`masonry-grid ${className}`}>
        {galleryItems.map((item) => (
          <div key={item.id} className="masonry-item">
            <div 
              className="group cursor-pointer"
              onClick={() => openLightbox(item)}
            >
              <img 
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-xl flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                  <h3 className="font-semibold text-lg mb-1">{item.caption}</h3>
                  <p className="text-sm">{item.location}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        image={selectedImage}
      />
    </>
  );
}
