import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';

export default function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-100 dark:bg-primary-700 hover:bg-gray-200 dark:hover:bg-primary-600 transition-colors"
    >
      {theme === 'dark' ? (
        <Moon className="h-4 w-4 text-gray-300" />
      ) : (
        <Sun className="h-4 w-4 text-gray-600" />
      )}
    </Button>
  );
}
