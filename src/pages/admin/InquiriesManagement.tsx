import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getAllInquiries, updateInquiry } from '@/lib/firestore';
import type { Inquiry } from '@/types';
import { toast } from 'react-hot-toast';

export default function InquiriesManagement() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      setLoading(true);
      const allInquiries = await getAllInquiries();
      setInquiries(allInquiries);
    } catch (error) {
      console.error('Error loading inquiries:', error);
      toast.error('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (inquiryId: string, newStatus: Inquiry['status']) => {
    try {
      await updateInquiry(inquiryId, { status: newStatus });
      setInquiries(inquiries.map(i => i.id === inquiryId ? { ...i, status: newStatus } : i));
      toast.success('Inquiry status updated');
    } catch (error) {
      console.error('Error updating inquiry:', error);
      toast.error('Failed to update inquiry');
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getStatusColor = (status: Inquiry['status']) => {
    switch (status) {
      case 'new': return 'default';
      case 'responded': return 'secondary';
      case 'closed': return 'default';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <div>
        <h1 className="text-4xl font-bold mb-8">Inquiries Management</h1>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-32 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Inquiries Management</h1>

      {inquiries.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <p className="text-muted-foreground">No inquiries found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <Card key={inquiry.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-semibold text-lg">{inquiry.name}</p>
                    <p className="text-sm text-muted-foreground">{inquiry.email}</p>
                    {inquiry.phone && (
                      <p className="text-sm text-muted-foreground">{inquiry.phone}</p>
                    )}
                  </div>
                  <Badge variant={getStatusColor(inquiry.status)}>
                    {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
                  </Badge>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">
                    Vehicle ID: {inquiry.vehicleId}
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    Submitted: {formatDate(inquiry.createdAt)}
                  </p>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm whitespace-pre-wrap">{inquiry.message}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusUpdate(inquiry.id, 'responded')}
                    disabled={inquiry.status === 'responded'}
                  >
                    Mark as Responded
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusUpdate(inquiry.id, 'closed')}
                    disabled={inquiry.status === 'closed'}
                  >
                    Close
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


