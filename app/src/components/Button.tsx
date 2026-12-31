import type { ButtonHTMLAttributes } from 'react';

// Define the props for the Button component
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Applies primary styling (e.g., blue) */
  primary?: boolean;
  /** Applies secondary styling (e.g., gray) */
  secondary?: boolean;
  /** Applies danger styling (e.g., red) */
  danger?: boolean;
  /** Applies warning styling (e.g., orange) */
  warning?: boolean;
  /** Applies success styling (e.g., green) */
  success?: boolean;
}

/**
 * A reusable Button component with predefined styling options using Tailwind CSS.
 * @param props - Component props including styling props and standard button attributes.
 */
const Button: React.FC<ButtonProps> = ({
  children,
  className = '',
  onClick,
  primary = false,
  secondary = false,
  danger = false,
  warning = false,
  success = false,
  ...rest
}) => {
  // Define base styles for all buttons
  const baseStyles =
    'px-4 py-2 rounded-lg font-medium transition duration-150 ease-in-out shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2';

  // Determine the active style class using Tailwind utility classes
  let styleClass = '';
  if (primary) {
    // Blue primary style
    styleClass = 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500';
  } else if (secondary) {
    // Gray secondary style
    styleClass =
      'bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-500';
  } else if (danger) {
    // Red danger style
    styleClass = 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500';
  } else if (warning) {
    // Yellow warning style
    styleClass =
      'bg-yellow-500 hover:bg-yellow-600 text-gray-900 focus:ring-yellow-500';
  } else if (success) {
    // Green success style
    styleClass =
      'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500';
  } else {
    // Default style if no specific prop is passed
    styleClass = 'bg-indigo-500 hover:bg-indigo-600 text-white';
  }

  // Combine classes: [baseStyles] + [styleClass] + [custom className]
  // We combine base styles and the specific style class first, then append custom classes.
  const combinedClassName = `${baseStyles} ${styleClass} ${className}`.trim();

  return (
    <button className={combinedClassName} onClick={onClick} {...rest}>
      {children}
    </button>
  );
};

export default Button;
