import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: {
      palette: {
        background: { default: '#f8fafc', paper: '#ffffff' },
      },
    },
    dark: {
      palette: {
        background: { default: '#232426', paper: '#2a2a2a' },
      },
    },
  },
  shape: { borderRadius: 10 },
});

export default theme;