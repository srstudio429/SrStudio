import { useEffect } from 'react';
import { X } from 'lucide-react';
import { GalleryItem } from '@shared/schema';
import { Button } from '@/components/ui/button';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  image: GalleryItem | null;
}

export default function Lightbox({ isOpen, onClose, image }: LightboxProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !image) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
        <Button
          variant="ghost"
          size="sm"
          className="absolute -top-12 right-0 text-white hover:text-gray-300"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </Button>
        
        <img 
          src={image.src}
          alt={image.alt}
          className="max-w-full max-h-full object-contain rounded-lg"
        />
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 rounded-b-lg">
          <h3 className="text-white text-xl font-semibold mb-2">{image.caption}</h3>
          <p className="text-gray-300 mb-1">{image.location}</p>
          <p className="text-gray-400 text-sm">{image.service}</p>
        </div>
      </div>
    </div>
  );
}
