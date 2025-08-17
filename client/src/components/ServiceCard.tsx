import { ArrowRight, LucideIcon } from 'lucide-react';
import { Link } from 'wouter';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  gradient: string;
}

export default function ServiceCard({ title, description, icon: Icon, href, gradient }: ServiceCardProps) {
  return (
    <Link href={href}>
      <div className="group bg-gray-50 dark:bg-primary-700 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
        <div className={`${gradient} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
          <Icon className="text-white text-2xl h-8 w-8" />
        </div>
        <h3 className="text-2xl font-semibold font-heading mb-4 text-gray-900 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{description}</p>
        <div className="flex items-center text-accent-500 font-medium group-hover:text-accent-600 transition-colors">
          <span>Learn More</span>
          <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
