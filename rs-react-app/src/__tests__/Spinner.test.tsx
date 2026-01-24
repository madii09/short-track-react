import { render } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { Spinner } from '../components/Spinner';

describe('Spinner', () => {
  test('renders loading spinner', () => {
    const { container } = render(<Spinner />);

    expect(container.firstChild).toBeInTheDocument();
  });
});
