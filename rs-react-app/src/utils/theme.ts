import { useTheme } from '../context/useTheme';

export function useThemeClasses() {
  const { theme } = useTheme();

  const classes = {
    card: {
      bg:
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700'
          : 'bg-white border-gray-300',
      hoverBorder:
        theme === 'dark' ? 'hover:border-gray-500' : 'hover:border-gray-400',
      overlayHover: theme === 'dark' ? 'bg-black/20' : 'bg-black/10',
      bodyBg: theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100',
      textPrimary: theme === 'dark' ? 'text-gray-100' : 'text-gray-900',
      textSecondary: theme === 'dark' ? 'text-gray-400' : 'text-gray-600',
    },
    header: {
      bg: theme === 'dark' ? 'bg-gray-900/90' : 'bg-white/90',
      button:
        theme === 'dark'
          ? 'bg-gray-700 text-gray-100 hover:bg-gray-600'
          : 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    },
    mainBg: theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50',
    text: {
      primary: theme === 'dark' ? 'text-gray-100' : 'text-gray-900',
      secondary: theme === 'dark' ? 'text-gray-400' : 'text-gray-600',
    },
  };

  return classes;
}
