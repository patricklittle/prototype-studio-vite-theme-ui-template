import type { Theme } from 'theme-ui';
import { base } from '@theme-ui/presets';

export const theme: Theme = {
  ...base,
  config: {
    initialColorModeName: 'light',
    useColorSchemeMediaQuery: true,
  },
  colors: {
    ...base.colors,
    text: '#111827',
    background: '#f8fafc',
    primary: '#635bff',
    secondary: '#14b8a6',
    muted: '#eef2ff',
    highlight: '#fff7ed',
    modes: {
      dark: {
        text: '#f8fafc',
        background: '#0f172a',
        primary: '#a5b4fc',
        secondary: '#5eead4',
        muted: '#1e293b',
        highlight: '#312e81',
      },
    },
  },
  fonts: {
    body: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    heading:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  styles: {
    ...base.styles,
    root: {
      minHeight: '100vh',
      bg: 'background',
      color: 'text',
      fontFamily: 'body',
    },
  },
  buttons: {
    primary: {
      bg: 'primary',
      borderRadius: 999,
      color: 'white',
      cursor: 'pointer',
      fontWeight: 700,
      px: 4,
      py: 3,
      transition: 'transform 160ms ease, box-shadow 160ms ease',
      '&:hover': {
        transform: 'translateY(-1px)',
        boxShadow: '0 16px 40px rgb(99 91 255 / 0.25)',
      },
    },
    secondary: {
      bg: 'muted',
      borderRadius: 999,
      color: 'primary',
      cursor: 'pointer',
      fontWeight: 700,
      px: 4,
      py: 3,
    },
  },
  cards: {
    primary: {
      bg: 'background',
      border: '1px solid',
      borderColor: 'muted',
      borderRadius: 24,
      boxShadow: '0 24px 80px rgb(15 23 42 / 0.08)',
      p: 4,
    },
  },
};
