import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Layout from '../pages/Layout';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

vi.mock('../context/useTheme', () => ({
  useTheme: () => ({
    theme: 'light',
  }),
}));

describe('Layout', () => {
  it('renders children via Outlet', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<div>Child Component Content</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Child Component Content')).toBeInTheDocument();
  });
});
