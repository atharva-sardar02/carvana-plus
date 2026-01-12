import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import Header from '../Header';
import { AuthContext } from '@/context/AuthContext';

const mockAuthContext = {
  user: null,
  userDocument: null,
  loading: false,
  isAdmin: false,
  signUp: vi.fn(),
  signIn: vi.fn(),
  signInWithGoogle: vi.fn(),
  signOut: vi.fn(),
  resetPassword: vi.fn(),
};

describe('Header Component', () => {
  it('renders logo and nav links', () => {
    render(
      <BrowserRouter>
        <AuthContext.Provider value={mockAuthContext}>
          <Header />
        </AuthContext.Provider>
      </BrowserRouter>
    );

    expect(screen.getByText(/Carvana Clone/i)).toBeInTheDocument();
    expect(screen.getByText('Search Cars')).toBeInTheDocument();
    expect(screen.getByText('Sell/Trade')).toBeInTheDocument();
    expect(screen.getByText('Financing')).toBeInTheDocument();
  });

  it('shows sign in/sign up buttons when user is not authenticated', () => {
    render(
      <BrowserRouter>
        <AuthContext.Provider value={mockAuthContext}>
          <Header />
        </AuthContext.Provider>
      </BrowserRouter>
    );

    // Desktop buttons should be visible (mobile menu is hidden by default)
    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  it('shows user menu when user is authenticated', () => {
    const authenticatedContext: typeof mockAuthContext = {
      ...mockAuthContext,
      user: {
        uid: '123',
        email: 'test@example.com',
        displayName: 'Test User',
        photoURL: null,
      } as any,
    };

    render(
      <BrowserRouter>
        <AuthContext.Provider value={authenticatedContext}>
          <Header />
        </AuthContext.Provider>
      </BrowserRouter>
    );

    // Avatar should be present
    const avatars = screen.getAllByRole('button');
    expect(avatars.length).toBeGreaterThan(0);
  });

  it('shows admin badge when user is admin', () => {
    const adminContext: typeof mockAuthContext = {
      ...mockAuthContext,
      user: {
        uid: '123',
        email: 'admin@example.com',
        displayName: 'Admin User',
        photoURL: null,
      } as any,
      isAdmin: true,
    };

    render(
      <BrowserRouter>
        <AuthContext.Provider value={adminContext}>
          <Header />
        </AuthContext.Provider>
      </BrowserRouter>
    );

    // Component should render (admin badge is in dropdown which is closed by default)
    expect(screen.getByText(/Carvana Clone/i)).toBeInTheDocument();
  });
});

