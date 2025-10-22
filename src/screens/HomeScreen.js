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

const HomeScreen = ({ navigation, route }) => {
  const { tasks } = useTasks();
  const fonts = useFont();

  const [taskBall, setTaskBall] = useState(route.params?.type || false)
  const [taskCategory, setTaskCategory] = useState('')

  const getRandomItem = () => {
    if (!tasks || Object.keys(tasks).length === 0) return null;
    const categoryKeys = Object.keys(tasks);
    const randomIndex = Math.floor(Math.random() * categoryKeys.length);
    const randomCategoryKey = categoryKeys[randomIndex];
    // console.log('random', tasks[randomCategoryKey][0])
    
      navigation.navigate('SelectedTask', {
      category: tasks[randomCategoryKey][0],
      categoryKey: randomCategoryKey, 
    });
  }

  return (
    <ImageBackground
      source={require('../../assets/newElements/home.png')}
      style={styles.background}
    >
      {/* <View style={styles.header}>
        <Text style={[styles.title, {fontFamily: fonts.regular }]}>Welcome to TaskPlink!</Text>
      </View> */}
      <SafeAreaView style={styles.container}>
           <TouchableOpacity
           style={styles.button}
              onPress={() => {
                 getRandomItem();
              }}
            >
              <Text style={[styles.textButton, {fontFamily: fonts.regular }]}>Get Your Task </Text>
              <Image 
                style={{position: 'absolute'}}
                source={require('../../assets/newElements/button.png')}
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
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButton: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    zIndex: 999,
    marginBottom: 4,
  },
});

export default HomeScreen;