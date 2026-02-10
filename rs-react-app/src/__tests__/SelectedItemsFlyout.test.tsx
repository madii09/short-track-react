import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SelectedItemsFlyout } from '../components/SelectedItemsFlyout';
import { clearAll } from '../redux/selectedItems';
import type { CharacterItem } from '../types/types';
import type { MockedFunction } from 'vitest';
import * as reactRedux from 'react-redux';

vi.mock('../utils/theme', () => ({
  useThemeClasses: () => ({
    card: {
      bg: 'bg',
      hoverBorder: 'hover-border',
      bodyBg: 'body-bg',
      textPrimary: 'text-primary',
    },
  }),
}));

const dispatchMock = vi.fn();

vi.mock('react-redux', async () => {
  const actual =
    await vi.importActual<typeof import('react-redux')>('react-redux');
  return {
    ...actual,
    useDispatch: () => dispatchMock,
    useSelector: vi.fn(),
  };
});

const mockItems: CharacterItem[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    gender: 'Male',
    species: 'Human',
    image: 'https://example.com/rick.png',
  },
  {
    id: 2,
    name: 'Morty Smith',
    gender: 'Male',
    species: 'Human',
    image: 'https://example.com/morty.png',
  },
];

function mockUseSelector(selectedItems: CharacterItem[]) {
  const useSelectorMock = reactRedux.useSelector as MockedFunction<
    typeof reactRedux.useSelector
  >;
  useSelectorMock.mockImplementation((selector) =>
    selector({ selectedItems: { items: selectedItems } } as unknown)
  );
}

describe('SelectedItemsFlyout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when no selected items', () => {
    mockUseSelector([]);

    const { container } = render(<SelectedItemsFlyout />);
    expect(container.firstChild).toBeNull();
  });

  it('renders correctly with selected items', () => {
    mockUseSelector(mockItems);

    render(<SelectedItemsFlyout />);
    expect(screen.getByText('2 selected')).toBeInTheDocument();
    expect(screen.getByText('Unselect all')).toBeInTheDocument();
    expect(screen.getByText('Download')).toBeInTheDocument();
  });

  it('dispatches clearAll when "Unselect all" is clicked', () => {
    mockUseSelector(mockItems);

    render(<SelectedItemsFlyout />);
    fireEvent.click(screen.getByText('Unselect all'));

    expect(dispatchMock).toHaveBeenCalledOnce();
    expect(dispatchMock).toHaveBeenCalledWith(clearAll());
  });

  it('downloads CSV when "Download" is clicked', () => {
    mockUseSelector(mockItems);

    const createObjectURLMock = vi.fn(() => 'blob:url');
    const revokeObjectURLMock = vi.fn();
    vi.stubGlobal('URL', {
      createObjectURL: createObjectURLMock,
      revokeObjectURL: revokeObjectURLMock,
    } as unknown as URL);

    const clickMock = vi.fn();
    const originalCreateElement = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation(
      (tagName: string) => {
        if (tagName === 'a') {
          return {
            href: '',
            download: '',
            click: clickMock,
          } as unknown as HTMLAnchorElement;
        }
        return originalCreateElement(tagName);
      }
    );

    render(<SelectedItemsFlyout />);
    fireEvent.click(screen.getByText('Download'));

    expect(createObjectURLMock).toHaveBeenCalledOnce();
    expect(clickMock).toHaveBeenCalledOnce();
    expect(revokeObjectURLMock).toHaveBeenCalledOnce();
  });
});
