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
import Header from '../components/Header';
import { useTasks } from '../context/TaskContext'; 

const { width } = Dimensions.get('window');

const TaskScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { tasks } = useTasks();
  const [taskBall, setTaskBall] = useState(route.params?.type || false)
  const [taskCategory, setTaskCategory] = useState('')

  const getRandomItem = () => {
   if (!tasks || Object.keys(tasks).length === 0) return null;
    const categoryKeys = Object.keys(tasks);
    const randomIndex = Math.floor(Math.random() * categoryKeys.length);
    const randomCategoryKey = categoryKeys[randomIndex];
    setTaskBall(true)
    setTaskCategory(randomCategoryKey)
    console.log('random', tasks[randomCategoryKey][0])
   
      const timer = setTimeout(() => {
        navigation.navigate('SelectedTask', {
        category: tasks[randomCategoryKey][0],
        categoryKey: randomCategoryKey, 
      });
    }, 2000);

    return () => clearTimeout(timer);
  }
  
  return (
    <ImageBackground
      source={require('../../assets/task/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        {!taskBall ?
        <Image source={require('../../assets/task/taskBall.png')} />
        :
        <Image source={require('../../assets/task/taskBallOn.png')} />
      }
        
        <View style={styles.categoriesContainer}>
          {Object.keys(tasks).map((categoryKey) => {
            const category = tasks[categoryKey][0]; 
            console.log('category', category?.title)
            return (
                <ImageBackground
                  key={category.id}
                  source={category.board}
                  style={[styles.categoryImage, {opacity: taskCategory === categoryKey ? 1 : 0.6}]}
                >
                  <Text style={[styles.title, {fontFamily: fonts.regular }]}>{category.title}</Text>
                </ImageBackground>
            );
          })}
        </View>
        <TouchableOpacity
            style={styles.buttonTask}
            onPress={() => {
              getRandomItem()
            }}
          >
            <Image source={require('../../assets/task/task.png')} />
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
  categoriesContainer: {
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center',
    gap: 15, 
  },
  categoryImage: {
    resizeMode: 'contain',
    alignItems: 'center', 
    justifyContent: 'center',
    height: 60,
    width: 60,
  },
  title: {
    color: '#fff',
    fontSize: 16,
  },
  buttonTask: {
    marginTop: 40,
  },
});

export default TaskScreen;