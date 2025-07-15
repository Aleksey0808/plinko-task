import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import {
  useFonts,
  ChangaOne_400Regular,
  ChangaOne_700Bold,
} from '@expo-google-fonts/changa-one';  

const FontContext = createContext();

export const FontProvider = ({ children }) => {
  const [fontsLoaded, error] = useFonts({
    ChangaOne_400Regular,
    // ChangaOne_700Bold,
  });

  if (!fontsLoaded && !error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    console.error('Font loading error:', error);
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'ChangaOne_400Regular',
        // medium: 'ChangaOne_700Bold',
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);