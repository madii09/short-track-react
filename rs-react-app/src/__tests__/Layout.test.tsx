import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Layout from '../pages/Layout';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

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
