import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from '../pages/About';
import { MemoryRouter } from 'react-router-dom';

describe('About Page', () => {
  it('renders heading, author, course link, and back button', () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );

    const heading = screen.getByRole('heading', { name: /about/i });
    expect(heading).toBeInTheDocument();

    expect(screen.getByText('Author:')).toBeInTheDocument();
    expect(screen.getByText('Madina Mamatmuradova')).toBeInTheDocument();

    const courseLink = screen.getByRole('link', { name: /visit course/i });
    expect(courseLink).toBeInTheDocument();
    expect(courseLink).toHaveAttribute('href', 'https://rs.school/');
    expect(courseLink).toHaveAttribute('target', '_blank');
    expect(courseLink).toHaveAttribute('rel', 'noopener noreferrer');

    const backLink = screen.getByRole('link', { name: /back to home/i });
    expect(backLink).toBeInTheDocument();
    expect(backLink).toHaveAttribute('href', '/');
  });
});
