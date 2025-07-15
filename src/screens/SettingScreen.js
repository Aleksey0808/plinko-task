import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Linking,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '../context/TaskContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const SettingScreen = ({ navigation }) => {

  const handlePolicy = () => {
    Linking.openURL('https://wealthguarder.icu/taskplink-policy');
  };

  const handleTerms = () => {
    Linking.openURL('https://wealthguarder.icu/taskplink-terms');
  };

  return (
    <ImageBackground
      source={require('../../assets/history/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title={'Settings'} />
      <SafeAreaView style={styles.container}>
        <TouchableOpacity
            onPress={() => {
              handlePolicy()
            }}
          >
            <Image 
              source={require('../../assets/setting/privacy.png')}
            />
        </TouchableOpacity>
            <TouchableOpacity
                onPress={() => {
                  handleTerms()
                }}
              >
                <Image 
                  source={require('../../assets/setting/terms.png')}
                />
            </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
    gap: 20,
  },

});

export default SettingScreen;