import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '../context/TaskContext'; 

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { tasks } = useTasks();
  const fonts = useFont();
  
  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.background}
    >
      <View style={styles.header}>
        <Text style={[styles.title, {fontFamily: fonts.regular }]}>Welcome to TaskPlink!</Text>
      </View>
      <SafeAreaView style={styles.container}>
           <TouchableOpacity
              onPress={() => {
                navigation.navigate('Task');
              }}
            >
              <Image 
                source={require('../../assets/home/buttonTask.png')}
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
    justifyContent: 'center',
    gap: 20,
    paddingBottom: 60,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    marginTop: 40,
    padding: 20,
  },
  title: {
    fontSize: 40,
    color: '#fff',
    textAlign: 'center',
  },
});

export default HomeScreen;