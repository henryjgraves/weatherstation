import {
  render,
  screen,
  fireEvent,
  describe,
  test,
} from '@testing-library/react';
import { useNavigate } from 'react-router-dom';
import BackToDashboard from '../../src/components/BackToDashboard';

// Mock the useNavigate hook using vitest's vi.mock
vi.mock('react-router-dom', () => ({
  useNavigate: vi.fn(),
}));

describe('BackToDashboard', () => {
  test('renders the back button correctly', () => {
    // Mock the navigate function
    const mockNavigate = vi.fn();
    // Cast the mocked hook to the function we need to control
    const navigate = useNavigate();
    // Manually setting up the mock return value for clarity in the test
    (navigate as any) = mockNavigate;

    render(<BackToDashboard />);

    // Assert that the button text is visible
    expect(
      screen.getByRole('button', { name: /&larr; back to dashboard/i }),
    ).toBeInTheDocument();
  });

  test('navigates to the dashboard when the button is clicked', () => {
    // Mock the navigate function
    const mockNavigate = vi.fn();
    const navigate = useNavigate();
    // Manually setting up the mock return value for clarity in the test
    (navigate as any) = mockNavigate;

    render(<BackToDashboard />);

    // Find the button and simulate click
    const backButton = screen.getByRole('button', {
      name: /&larr; back to dashboard/i,
    });
    fireEvent.click(backButton);

    // Assert that the navigate function was called with the correct path
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });
});
