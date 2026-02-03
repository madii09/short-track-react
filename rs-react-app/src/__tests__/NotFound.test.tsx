import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NotFound from '../pages/NotFound';
import { MemoryRouter } from 'react-router-dom';

describe('NotFound Page', () => {
  it('renders 404 heading, description, and back link', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );

    const heading = screen.getByRole('heading', { name: /404/i });
    expect(heading).toBeInTheDocument();

    const description = screen.getByText(
      /Sorry, the page you are looking for does not exist/i
    );
    expect(description).toBeInTheDocument();

    const backLink = screen.getByRole('link', { name: /go back home/i });
    expect(backLink).toBeInTheDocument();
    expect(backLink).toHaveAttribute('href', '/');
  });
});
