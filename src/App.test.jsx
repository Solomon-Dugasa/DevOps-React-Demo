import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('renders the main DevOps CI/CD Demo heading', () => {
    render(<App />);
    const headingText = screen.getByText(/Master the Art of/i);
    expect(headingText).toBeInTheDocument();
  });

  it('renders the Deploy Project Now button', () => {
    render(<App />);
    const getStartedButton = screen.getByRole('button', { name: /deploy project now/i });
    expect(getStartedButton).toBeInTheDocument();
  });

  it('renders all three key DevOps features', () => {
    render(<App />);
    expect(screen.getByText('Automation')).toBeInTheDocument();
    expect(screen.getByText('Continuous Integration')).toBeInTheDocument();
    expect(screen.getByText('Continuous Deployment')).toBeInTheDocument();
  });
});
