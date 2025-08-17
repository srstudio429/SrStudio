import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Shield, Plus, Edit, Trash2, Eye, EyeOff, Star, Check, X } from 'lucide-react';
import { Review } from '@shared/schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

export default function AdminReviews() {
  const [passphrase, setPassphrase] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [showApproved, setShowApproved] = useState(true);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check if passphrase is stored in sessionStorage
  useEffect(() => {
    const storedPassphrase = sessionStorage.getItem('admin_passphrase');
    if (storedPassphrase) {
      setPassphrase(storedPassphrase);
      setIsAuthenticated(true);
    }
  }, []);

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ['/api/admin/reviews', { passphrase }],
    enabled: isAuthenticated,
  });

  const authenticateMutation = useMutation({
    mutationFn: async (inputPassphrase: string) => {
      const response = await apiRequest('GET', `/api/admin/reviews?passphrase=${encodeURIComponent(inputPassphrase)}`);
      return response.json();
    },
    onSuccess: (data) => {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_passphrase', passphrase);
      queryClient.setQueryData(['/api/admin/reviews', { passphrase }], data);
      toast({
        title: "Authentication successful",
        description: "Welcome to the admin panel.",
      });
    },
    onError: () => {
      toast({
        title: "Authentication failed",
        description: "Invalid passphrase. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateReviewMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Review> }) => {
      const response = await apiRequest('PATCH', `/api/admin/reviews/${id}?passphrase=${encodeURIComponent(passphrase)}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/reviews'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reviews'] });
      setEditingReview(null);
      toast({
        title: "Review updated",
        description: "The review has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteReviewMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest('DELETE', `/api/admin/reviews/${id}?passphrase=${encodeURIComponent(passphrase)}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/reviews'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reviews'] });
      toast({
        title: "Review deleted",
        description: "The review has been deleted successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passphrase.trim()) return;
    authenticateMutation.mutate(passphrase);
  };

  const handleApprove = (id: string, approved: boolean) => {
    updateReviewMutation.mutate({ id, updates: { approved } });
  };

  const handleEdit = (review: Review) => {
    setEditingReview(review);
  };

  const handleSaveEdit = () => {
    if (!editingReview) return;
    
    updateReviewMutation.mutate({
      id: editingReview.id,
      updates: {
        name: editingReview.name,
        service: editingReview.service,
        rating: editingReview.rating,
        testimonial: editingReview.testimonial,
      },
    });
  };

  const handleDelete = (id: string) => {
    deleteReviewMutation.mutate(id);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-accent-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const filteredReviews = showApproved 
    ? reviews.filter(review => review.approved) 
    : reviews.filter(review => !review.approved);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center bg-gray-50 dark:bg-primary-900">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold">Admin Access</CardTitle>
            <p className="text-gray-600 dark:text-gray-300">
              Enter the admin passphrase to manage reviews
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAuthenticate} className="space-y-4">
              <div>
                <Input
                  type="password"
                  placeholder="Enter passphrase"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  className="w-full"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={authenticateMutation.isPending || !passphrase.trim()}
              >
                {authenticateMutation.isPending ? 'Authenticating...' : 'Access Admin Panel'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-lg h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-2">
                Review Management
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Manage and moderate customer reviews
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setIsAuthenticated(false);
                sessionStorage.removeItem('admin_passphrase');
              }}
            >
              Logout
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-accent-500">{reviews.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Total Reviews</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-500">
                  {reviews.filter(r => r.approved).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Approved</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-yellow-500">
                  {reviews.filter(r => !r.approved).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Pending</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-accent-500">
                  {reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : '0.0'}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Avg Rating</div>
              </CardContent>
            </Card>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-4">
            <Button
              variant={showApproved ? 'default' : 'outline'}
              onClick={() => setShowApproved(true)}
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              Approved ({reviews.filter(r => r.approved).length})
            </Button>
            <Button
              variant={!showApproved ? 'default' : 'outline'}
              onClick={() => setShowApproved(false)}
              className="flex items-center gap-2"
            >
              <EyeOff className="h-4 w-4" />
              Pending ({reviews.filter(r => !r.approved).length})
            </Button>
          </div>
        </div>

        {/* Reviews Grid */}
        {filteredReviews.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="text-gray-500 dark:text-gray-400 mb-4">
                No {showApproved ? 'approved' : 'pending'} reviews found.
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <Card key={review.id} className="relative">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg font-semibold">{review.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex">{renderStars(review.rating)}</div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {review.rating}/5
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                        {review.service}
                      </p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      review.approved 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {review.approved ? 'Approved' : 'Pending'}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    "{review.testimonial}"
                  </p>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                    {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'No date'}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {review.approved ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleApprove(review.id, false)}
                        className="flex-1"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Unapprove
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleApprove(review.id, true)}
                        className="flex-1"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                    )}
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(review)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Review</DialogTitle>
                        </DialogHeader>
                        {editingReview && editingReview.id === review.id && (
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium mb-1">Name</label>
                              <Input
                                value={editingReview.name}
                                onChange={(e) => setEditingReview({
                                  ...editingReview,
                                  name: e.target.value
                                })}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">Service</label>
                              <Input
                                value={editingReview.service}
                                onChange={(e) => setEditingReview({
                                  ...editingReview,
                                  service: e.target.value
                                })}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">Rating</label>
                              <Input
                                type="number"
                                min="1"
                                max="5"
                                value={editingReview.rating}
                                onChange={(e) => setEditingReview({
                                  ...editingReview,
                                  rating: parseInt(e.target.value)
                                })}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">Testimonial</label>
                              <Textarea
                                value={editingReview.testimonial}
                                onChange={(e) => setEditingReview({
                                  ...editingReview,
                                  testimonial: e.target.value
                                })}
                                rows={4}
                              />
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" onClick={() => setEditingReview(null)}>
                                Cancel
                              </Button>
                              <Button onClick={handleSaveEdit} disabled={updateReviewMutation.isPending}>
                                {updateReviewMutation.isPending ? 'Saving...' : 'Save Changes'}
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Review</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this review? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(review.id)}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
