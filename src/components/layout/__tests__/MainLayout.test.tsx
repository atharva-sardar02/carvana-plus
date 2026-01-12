import { render, screen } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import MainLayout from '../MainLayout';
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

describe('MainLayout Component', () => {
  it('renders header, main content, and footer', () => {
    render(
      <BrowserRouter>
        <AuthContext.Provider value={mockAuthContext}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<div>Test Content</div>} />
            </Route>
          </Routes>
        </AuthContext.Provider>
      </BrowserRouter>
    );

    // Header should be present (multiple instances of "Carvana Clone" in header and footer)
    const carvanaBranding = screen.getAllByText(/Carvana Clone/i);
    expect(carvanaBranding.length).toBeGreaterThan(0);

    // Main content should be present
    expect(screen.getByText('Test Content')).toBeInTheDocument();

    // Footer should be present
    expect(screen.getByText(/Your trusted platform/i)).toBeInTheDocument();
  });

  it('applies correct layout structure', () => {
    const { container } = render(
      <BrowserRouter>
        <AuthContext.Provider value={mockAuthContext}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<div>Test Content</div>} />
            </Route>
          </Routes>
        </AuthContext.Provider>
      </BrowserRouter>
    );

    const mainElement = container.querySelector('main');
    expect(mainElement).toBeInTheDocument();
  });
});

