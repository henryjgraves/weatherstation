import { render, screen, fireEvent } from '@testing-library/react';
import { useNavigate, MemoryRouter } from 'react-router-dom';
import BackToDashboard from '../../src/components/BackToDashboard';
import { describe, test, vi, beforeEach, expect } from 'vitest';

// ======================================================================
// 🧪 MOCKING ENVIRONMENT FOR STABLE TESTING
// ======================================================================

// 1. Mock global browser objects to prevent ReferenceError
global.document = {
  querySelector: vi.fn(),
  getElementById: vi.fn(),
};
global.window = {
  scrollTo: vi.fn(),
};

// 2. Mock react-router-dom to provide a controlled, stable context
vi.mock('react-router-dom', () => ({
  // Provide a functional mock for MemoryRouter
  MemoryRouter: ({ children }) => <>{children}</>,
  // Mock useNavigate to return a controllable mock function
  useNavigate: vi.fn(),
}));

// 3. Get references to the mocked functions
const mockNavigate = vi.fn();
useNavigate = vi.fn(() => mockNavigate); // Use the mocked useNavigate hook

// ======================================================================

describe('BackToDashboard', () => {
  beforeEach(() => {
    // Reset mocks before each test
    mockNavigate.mockClear();
  });

  // Helper wrapper function to provide the necessary router context
  const renderComponent = (Component) => {
    // Wrapping the component in MemoryRouter is crucial for hooks like useNavigate
    return render(
      <MemoryRouter>
        <Component />
      </MemoryRouter>,
    );
  };

  test('renders the back button correctly', () => {
    renderComponent(BackToDashboard);

    // Assert that the button text is visible
    expect(
      screen.getByRole('button', { name: /&larr; back to dashboard/i }),
    ).toBeInTheDocument();
  });

  test('navigates to the dashboard when the button is clicked', () => {
    renderComponent(BackToDashboard);

    // Find the button and simulate click
    const backButton = screen.getByRole('button', {
      name: /&larr; back to dashboard/i,
    });
    fireEvent.click(backButton);

    // Assert that the navigate function was called with the correct path
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });
});
