import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query';

import { Colors } from "@/constants/theme";
import { useTheme } from "@/presentation/theme/hooks/use-theme";

SplashScreen.preventAutoHideAsync();

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    }
  }
})

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const backgroundColor = useTheme().background;
  
  const [ loaded ] = useFonts({
    KanitRegular: require('../../assets/fonts/Kanit-Regular.ttf'),
    KanitBold: require('../../assets/fonts/Kanit-Bold.ttf'),
    KanitThin: require('../../assets/fonts/Kanit-Thin.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hide();
    }
  }, [loaded]);
  
  if( !loaded ) {
    return null;
  }
  
  return (
    <GestureHandlerRootView style={{ backgroundColor: backgroundColor, flex: 1 }}>
      <QueryClientProvider client={ queryClient }>
        <ThemeProvider value={colorScheme === 'dark' ? MyDarkTheme : DefaultTheme}>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          >

          </Stack>
        </ThemeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

// Solucion para que el tema dark quede como en el ejemplo
const MyDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    ...Colors.dark
  },
};