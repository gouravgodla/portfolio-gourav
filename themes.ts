import type { Theme } from './types';

export const THEMES: Theme[] = [
   {
    name: 'Dracula',
    type: 'dark',
    colors: {
      primary: '#bd93f9',
      background: '#282a36',
      card: '#383a59',
      cardBorder: '#44475a',
      textPrimary: '#f8f8f2',
      textSecondary: '#bd93f9',
      textAccent: '#50fa7b',
    },
  },
  {
    name: 'Default Dark',
    type: 'dark',
    colors: {
      primary: '#0ea5e9', // sky-500
      background: '#0f172a', // slate-900
      card: '#1e293b', // slate-800
      cardBorder: '#334155', // slate-700
      textPrimary: '#f8fafc', // slate-50
      textSecondary: '#94a3b8', // slate-400
      textAccent: '#0ea5e9', // sky-500
    },
  },
  {
    name: 'Crimson Night',
    type: 'dark',
    colors: {
      primary: '#f43f5e', // rose-500
      background: '#1f0e13',
      card: '#2d151c',
      cardBorder: '#4a232e',
      textPrimary: '#fce7f3', // rose-50
      textSecondary: '#e7c6d4',
      textAccent: '#f43f5e',
    },
  },
  {
    name: 'Emerald Forest',
    type: 'dark',
    colors: {
      primary: '#22c55e', // green-500
      background: '#0f1712',
      card: '#1a2e24',
      cardBorder: '#294a3a',
      textPrimary: '#f0fdf4', // green-50
      textSecondary: '#d1fae5', // green-100
      textAccent: '#22c55e',
    },
  },
  {
    name: 'Royal Purple',
    type: 'dark',
    colors: {
      primary: '#a855f7', // purple-500
      background: '#161122',
      card: '#251b3a',
      cardBorder: '#3b295a',
      textPrimary: '#f5f3ff', // violet-50
      textSecondary: '#ddd6fe', // violet-200
      textAccent: '#a855f7',
    },
  },
  {
    name: 'Golden Hour',
    type: 'dark',
    colors: {
      primary: '#f59e0b', // amber-500
      background: '#1c1303',
      card: '#2e2005',
      cardBorder: '#4d360c',
      textPrimary: '#fefce8', // yellow-50
      textSecondary: '#fef3c7', // amber-100
      textAccent: '#f59e0b',
    },
  },
  {
    name: 'Oceanic Blue',
    type: 'dark',
    colors: {
      primary: '#3b82f6', // blue-500
      background: '#0a101d',
      card: '#111827', // gray-900
      cardBorder: '#1f2937', // gray-800
      textPrimary: '#eff6ff', // blue-50
      textSecondary: '#dbeafe', // blue-100
      textAccent: '#3b82f6',
    },
  },
  {
    name: 'Cyberpunk Neon',
    type: 'dark',
    colors: {
      primary: '#d946ef', // fuchsia-500
      background: '#000000',
      card: '#1d0f2b',
      cardBorder: '#3b1c55',
      textPrimary: '#f5dff0',
      textSecondary: '#7d2a5a',
      textAccent: '#06b6d4', // cyan-500
    },
  },
  {
    name: 'Graphite & Amber',
    type: 'dark',
    colors: {
      primary: '#f59e0b', // amber-500
      background: '#1c1c1c',
      card: '#2a2a2a',
      cardBorder: '#404040',
      textPrimary: '#ffffff',
      textSecondary: '#a3a3a3',
      textAccent: '#f59e0b',
    },
  },
  {
    name: 'Mint Chocolate',
    type: 'dark',
    colors: {
      primary: '#6ee7b7', // teal-300
      background: '#2f1d19',
      card: '#442a24',
      cardBorder: '#5c3a32',
      textPrimary: '#f0fdf4',
      textSecondary: '#d4e4db',
      textAccent: '#6ee7b7',
    },
  },
  {
    name: 'Slate & Rose',
    type: 'dark',
    colors: {
      primary: '#fb7185', // rose-400
      background: '#334155', // slate-700
      card: '#475569', // slate-600
      cardBorder: '#64748b', // slate-500
      textPrimary: '#f8fafc', // slate-50
      textSecondary: '#cbd5e1', // slate-300
      textAccent: '#fb7185',
    },
  },
  {
    name: 'Arctic Light',
    type: 'light',
    colors: {
      primary: '#0ea5e9', // sky-500
      background: '#f0f9ff', // sky-50
      card: '#ffffff',
      cardBorder: '#e0f2fe', // sky-100
      textPrimary: '#0c4a6e', // sky-900
      textSecondary: '#0369a1', // sky-700
      textAccent: '#0284c7', // sky-600
    },
  },
  {
    name: 'Paper White',
    type: 'light',
    colors: {
      primary: '#4f46e5', // indigo-600
      background: '#ffffff',
      card: '#f9fafb', // gray-50
      cardBorder: '#f3f4f6', // gray-100
      textPrimary: '#111827', // gray-900
      textSecondary: '#6b7280', // gray-500
      textAccent: '#4f46e5',
    },
  },
  {
    name: 'Solarized Light',
    type: 'light',
    colors: {
      primary: '#268bd2',
      background: '#fdf6e3',
      card: '#eee8d5',
      cardBorder: '#dcd5c2',
      textPrimary: '#586e75',
      textSecondary: '#839496',
      textAccent: '#2aa198',
    },
  },
  {
    name: 'Solarized Dark',
    type: 'dark',
    colors: {
      primary: '#268bd2',
      background: '#002b36',
      card: '#073642',
      cardBorder: '#0c4350',
      textPrimary: '#93a1a1',
      textSecondary: '#657b83',
      textAccent: '#2aa198',
    },
  },
 
  {
    name: 'Nord',
    type: 'dark',
    colors: {
      primary: '#88c0d0',
      background: '#2e3440',
      card: '#3b4252',
      cardBorder: '#4c566a',
      textPrimary: '#eceff4',
      textSecondary: '#d8dee9',
      textAccent: '#81a1c1',
    },
  },
  {
    name: 'Gruvbox Dark',
    type: 'dark',
    colors: {
      primary: '#fe8019',
      background: '#282828',
      card: '#3c3836',
      cardBorder: '#504945',
      textPrimary: '#ebdbb2',
      textSecondary: '#bdae93',
      textAccent: '#fabd2f',
    },
  },
  {
    name: 'Monokai',
    type: 'dark',
    colors: {
      primary: '#f92672',
      background: '#272822',
      card: '#3e3d32',
      cardBorder: '#75715e',
      textPrimary: '#f8f8f2',
      textSecondary: '#a6e22e',
      textAccent: '#66d9ef',
    },
  },
  {
    name: 'Sakura Sunset',
    type: 'light',
    colors: {
      primary: '#ff79c6',
      background: '#fff0f5',
      card: '#ffffff',
      cardBorder: '#ffe4e1',
      textPrimary: '#5c3c4f',
      textSecondary: '#b48a9a',
      textAccent: '#ff57a3',
    },
  },
];