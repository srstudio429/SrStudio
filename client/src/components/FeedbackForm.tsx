import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { submitFeedback } from '@/lib/formHandlers';
import { insertReviewSchema } from '@shared/schema';
import { useToast } from '@/hooks/use-toast';

const feedbackFormSchema = insertReviewSchema;
type FeedbackFormData = z.infer<typeof feedbackFormSchema>;

export default function FeedbackForm() {
  const [selectedRating, setSelectedRating] = useState(5);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      name: '',
      service: '',
      rating: 5,
      testimonial: '',
    },
  });

  const mutation = useMutation({
    mutationFn: submitFeedback,
    onSuccess: () => {
      toast({
        title: "Thank you for your feedback!",
        description: "Your review has been submitted and will be published after approval.",
      });
      form.reset();
      setSelectedRating(5);
      // Optionally invalidate reviews query if needed
      queryClient.invalidateQueries({ queryKey: ['/api/reviews'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "There was an error submitting your feedback. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FeedbackFormData) => {
    mutation.mutate({ ...data, rating: selectedRating });
  };

  const renderStars = () => {
    return Array.from({ length: 5 }).map((_, i) => (
      <button
        key={i}
        type="button"
        className={`text-2xl transition-colors ${
          i < selectedRating ? 'text-accent-500' : 'text-gray-300 hover:text-accent-500'
        }`}
        onClick={() => setSelectedRating(i + 1)}
      >
        <Star className="h-6 w-6 fill-current" />
      </button>
    ));
  };

  return (
    <div className="bg-white dark:bg-primary-800 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
      <h3 className="text-2xl font-semibold font-heading mb-6 text-gray-900 dark:text-white text-center">
        Share Your Experience
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-8">
        Had a great experience with SR Studio? We'd love to hear from you!
      </p>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Service Used</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Pre-Wedding Photography">Pre-Wedding Photography</SelectItem>
                      <SelectItem value="Wedding Photography">Wedding Photography</SelectItem>
                      <SelectItem value="Commercial Photography">Commercial Photography</SelectItem>
                      <SelectItem value="Cinematic Film">Cinematic Film</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <div>
            <FormLabel>Rating</FormLabel>
            <div className="flex space-x-2 mt-2">
              {renderStars()}
            </div>
          </div>
          
          <FormField
            control={form.control}
            name="testimonial"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Review</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Share your experience with SR Studio..."
                    rows={4}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="text-center">
            <Button 
              type="submit" 
              disabled={mutation.isPending}
              className="bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <Heart className="mr-2 h-5 w-5" />
              {mutation.isPending ? 'Submitting...' : 'Submit Review'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
