import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, ShoppingBag, MessageSquare, TrendingUp } from 'lucide-react';
import { getAllVehicles, getAllOrders, getAllInquiries } from '@/lib/firestore';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalVehicles: 0,
    availableVehicles: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalInquiries: 0,
    newInquiries: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      
      const [vehicles, orders, inquiries] = await Promise.all([
        getAllVehicles(),
        getAllOrders(),
        getAllInquiries(),
      ]);

      setStats({
        totalVehicles: vehicles.length,
        availableVehicles: vehicles.filter(v => v.status === 'available').length,
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        totalInquiries: inquiries.length,
        newInquiries: inquiries.filter(i => i.status === 'new').length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Vehicles',
      value: stats.totalVehicles,
      subtitle: `${stats.availableVehicles} available`,
      icon: Car,
      color: 'text-blue-600',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      subtitle: `${stats.pendingOrders} pending`,
      icon: ShoppingBag,
      color: 'text-green-600',
    },
    {
      title: 'Inquiries',
      value: stats.totalInquiries,
      subtitle: `${stats.newInquiries} new`,
      icon: MessageSquare,
      color: 'text-purple-600',
    },
    {
      title: 'Revenue',
      value: '$0',
      subtitle: 'Demo mode',
      icon: TrendingUp,
      color: 'text-orange-600',
    },
  ];

  if (loading) {
    return (
      <div>
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-3">
                <div className="h-4 bg-muted rounded w-1/2 mb-2" />
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-muted rounded w-1/3 mb-2" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/admin/vehicles/new"
              className="p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <Car className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-semibold">Add New Vehicle</h3>
              <p className="text-sm text-muted-foreground">List a new vehicle for sale</p>
            </a>
            <a
              href="/admin/orders"
              className="p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <ShoppingBag className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-semibold">Manage Orders</h3>
              <p className="text-sm text-muted-foreground">View and update orders</p>
            </a>
            <a
              href="/admin/inquiries"
              className="p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <MessageSquare className="h-8 w-8 mb-2 text-primary" />
              <h3 className="font-semibold">View Inquiries</h3>
              <p className="text-sm text-muted-foreground">Respond to customer inquiries</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


