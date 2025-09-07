import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonTheme } from '../styles/Theme';

// Define the shape of the context value
interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: (selectedTheme: ThemeMode) => Promise<void>;
  themeSelected: ThemeMode;
  accentColor: string;
  toggleAccentColor: (color: string) => Promise<void>;
  font: string;
  changeFont: (font: string) => Promise<void>;
  brandName: string;
  changeBrandName: (font: string) => Promise<void>;
}

type ThemeMode = 'light' | 'dark' | 'system';

// Define the provider prop types
interface ThemeProviderProps {
  children: ReactNode;
}

// Create context with a default `undefined` value
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>('system');
  const [accentColor, setAccentColor] = useState<string>(CommonTheme?.primary);
  const [themeSelected, setThemeSelected] = useState<ThemeMode>('system');
  const [font, setFont] = useState<string>('Satoshi');
  const [brandName, setBrandName] = useState<string>('MetricDash.io');
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    const initializePreferences = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem('themeMode');
        const systemTheme: ColorSchemeName = Appearance.getColorScheme() || 'light';

        if (storedTheme) {
          setThemeSelected(storedTheme as ThemeMode);
          setTheme(storedTheme === 'system' ? (systemTheme as ThemeMode) : (storedTheme as ThemeMode));
        } else {
          setThemeSelected('system');
          await AsyncStorage.setItem('themeMode', 'system');
          setTheme(systemTheme as ThemeMode);
        }

        const storedAccentColor = await AsyncStorage.getItem('accentColor') || CommonTheme.primary;
        const storedFont = await AsyncStorage.getItem('font') || 'Satoshi';

        setAccentColor(storedAccentColor);
        setFont(storedFont);

        setIsReady(true);
      } catch (error) {
        console.error('Error loading preferences', error);
      }
    };

    initializePreferences();
  }, []);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      AsyncStorage.getItem('themeMode').then((storedTheme) => {
        if (storedTheme === 'system') {
          setTheme((colorScheme || 'light') as ThemeMode);
          setThemeSelected((colorScheme || 'light') as ThemeMode);
        }
      });
    });

    return () => subscription.remove();
  }, []);

  const toggleTheme = async (selectedTheme: ThemeMode): Promise<void> => {
    setThemeSelected(selectedTheme);
    try {
      if (selectedTheme === 'system') {
        const systemTheme: ColorSchemeName = Appearance.getColorScheme() || 'light';
        setTheme(systemTheme as ThemeMode);
        await AsyncStorage.setItem('themeMode', 'system');
      } else {
        setTheme(selectedTheme);
        await AsyncStorage.setItem('themeMode', selectedTheme);
      }
    } catch (error) {
      console.error('Error saving theme to AsyncStorage:', error);
    }
  };

  const toggleAccentColor = async (selectedAccentColor: string): Promise<void> => {
    setAccentColor(selectedAccentColor);
    try {
      await AsyncStorage.setItem('accentColor', selectedAccentColor);
    } catch (error) {
      console.error('Error saving accent color to AsyncStorage:', error);
    }
  };

  const changeFont = async (selectedFont: string): Promise<void> => {
    setFont(selectedFont);
    try {
      await AsyncStorage.setItem('font', selectedFont);
    } catch (error) {
      console.error('Error saving font to AsyncStorage:', error);
    }
  };

  const changeBrandName = async (brandNameData: string): Promise<void> => {
    setBrandName(brandNameData);
    try {
      await AsyncStorage.setItem('brandName', brandNameData);
    } catch (error) {
      console.error('Error saving font to AsyncStorage:', error);
    }
  };

  if (!isReady) { return null; }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        themeSelected,
        accentColor,
        toggleAccentColor,
        font,
        changeFont,
        brandName,
        changeBrandName,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
