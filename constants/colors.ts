interface GrayScale {
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
}

interface SeniorColors {
  fontSize: {
    small: number;
    regular: number;
    large: number;
    xlarge: number;
  };
  spacing: {
    small: number;
    regular: number;
    large: number;
  };
  background: string;
  text: string;
  textSecondary: string;
  buttonText: string;
  buttonBackground: string;
  buttonSecondary: string;
  contrast: string;
  border: string;
  highlight: string;
  accent: string;
}

interface ColorScheme {
  primary: string;
  primaryLight: string;
  secondary: string;
  danger: string;
  warning: string;
  success: string;
  info: string;
  gray: GrayScale;
  senior: SeniorColors;
}

const Colors: ColorScheme = {
  primary: '#0077cc',
  primaryLight: '#e6f2ff',
  secondary: '#34c759',
  danger: '#ff3b30',
  warning: '#ffcc00',
  success: '#34c759',
  info: '#5ac8fa',
  
  gray: {
    100: '#f7f9fc',
    200: '#e1e1e1',
    300: '#d1d1d1',
    400: '#a1a1a1',
    500: '#666666',
    600: '#333333',
    700: '#222222',
    800: '#111111',
  },
  
  // Specific colors for senior-friendly UI
  senior: {
    fontSize: {
      small: 16,
      regular: 18,
      large: 22,
      xlarge: 26
    },
    spacing: {
      small: 8,
      regular: 16,
      large: 24
    },
    background: '#f7f9fc',
    text: '#333333',
    textSecondary: '#666666',
    buttonText: '#ffffff',
    buttonBackground: '#0077cc',
    buttonSecondary: '#e6f2ff',
    contrast: '#000000',
    border: '#e1e1e1',
    highlight: '#fff3cd',
    accent: '#0077cc'
  }
};

export default Colors;