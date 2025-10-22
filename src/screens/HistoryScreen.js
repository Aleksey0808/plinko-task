import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '../context/TaskContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const HistoryScreen = ({ navigation }) => {
  const { tasks } = useTasks();
  const fonts = useFont();

  const ballImages = [
    {id: 1, image: require('../../assets/newHistory/ball1.png')},
    {id: 2, image: require('../../assets/newHistory/ball2.png')},
    {id: 3, image: require('../../assets/newHistory/ball3.png')},
    {id: 4, image: require('../../assets/newHistory/ball4.png')},
    {id: 5, image: require('../../assets/newHistory/ball5.png')},
    {id: 6, image: require('../../assets/newHistory/ball6.png')},
  ]

  const historyTasks = Object.keys(tasks).reduce((acc, categoryKey) => {
    const category = tasks[categoryKey][0];
    const tasksWithSelection = category.task
      .filter(task => task.selectedDate && task.selectedTime)
      .map(task => ({
        ...task,
        categoryTitle: category.title, 
      }));
    return [...acc, ...tasksWithSelection];
  }, []);

  const renderTask = ({ item }) => {
    return(
    <View style={styles.taskItem}>
      <Image style={styles.ballImages} source={ballImages[item.id].image} />
      <View style={styles.taskDetails}>
        <Text style={[styles.taskText, { fontFamily: fonts.regular }]}>
          "{item.text}"
        </Text>
        <Text style={[styles.taskTime, { fontFamily: fonts.regular }]}>
          {item.selectedTime}
        </Text>
      </View>
      <Image
        source={
          item.completed
            ? require('../../assets/history/doneOn.png')
            : require('../../assets/history/doneOff.png')
        }
        style={styles.taskImage}
      />
    </View>
    )
  };

  return (
    <ImageBackground
      source={require('../../assets/newElements/bg3.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title={'History'} />
      <SafeAreaView style={styles.container}>
        <FlatList
          data={historyTasks}
          renderItem={renderTask}
          keyExtractor={(item) => `${item.categoryTitle}-${item.id}`}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
              No tasks selected yet
            </Text>
          }
          contentContainerStyle={styles.listContainer}
        />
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
  listContainer: {
    paddingHorizontal: 20,
    // paddingTop: 40,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
    width: width * 0.9,
  },
  ballImages: {
    marginRight: 10,
  },
  taskImage: {
    marginRight: 10,
  },
  taskDetails: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: '#fff',
  },
  taskTime: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 2,
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
});

export default HistoryScreen;