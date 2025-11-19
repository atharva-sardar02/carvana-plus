import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';

export default function HomePage() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Carvana Clone</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Full-stack e-commerce platform for used car sales
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {user ? `Welcome, ${user.displayName || user.email}!` : 'Welcome to Carvana Clone'}
              </CardTitle>
              <CardDescription>
                {user 
                  ? 'You are signed in. Authentication system is working!'
                  : 'Sign in to access all features'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {user ? (
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-medium">Account Details</p>
                    <p className="text-sm text-muted-foreground">Email: {user.email}</p>
                    {user.displayName && (
                      <p className="text-sm text-muted-foreground">Name: {user.displayName}</p>
                    )}
                  </div>
                  <Button onClick={handleSignOut} variant="outline" className="w-full">
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="flex gap-4 justify-center">
                  <Link to="/signin">
                    <Button>Sign In</Button>
                  </Link>
                  <Link to="/signup">
                    <Button variant="outline">Sign Up</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>PR #3 Complete</CardTitle>
              <CardDescription>Authentication System ✅</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-left">
                <h3 className="font-semibold text-sm">Implemented Features:</h3>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Email/Password Authentication</li>
                  <li>Google OAuth Sign-In</li>
                  <li>Protected Routes</li>
                  <li>Auth Context & State Management</li>
                  <li>Form Validation with Zod</li>
                  <li>Toast Notifications</li>
                  <li>Loading States</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

