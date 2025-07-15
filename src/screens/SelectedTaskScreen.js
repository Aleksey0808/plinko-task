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

const SelectedTaskScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { tasks, toggleTaskCompletion, updateTask } = useTasks();
  const { category, categoryKey } = route.params || {}; 
  const { title = 'Unknown', task = [] } = category || {};
  const [randomTask, setRandomTask] = useState(null);
  const [date, setDate] = useState(null);

  const imageBoard = () => {
    if (title === 'Work') {
      return {
        board: require('../../assets/selectedTask/board1.png'),
        ball: require('../../assets/selectedTask/ball1.png'),
      };
    } else if (title === 'Health') {
      return {
        board: require('../../assets/selectedTask/board2.png'),
        ball: require('../../assets/selectedTask/ball2.png'),
      };
    } else if (title === 'Home') {
      return {
        board: require('../../assets/selectedTask/board3.png'),
        ball: require('../../assets/selectedTask/ball3.png'),
      };
    } else if (title === 'Study') {
      return {
        board: require('../../assets/selectedTask/board4.png'),
        ball: require('../../assets/selectedTask/ball4.png'),
      };
    } else {
      return {
        board: require('../../assets/selectedTask/board5.png'),
        ball: require('../../assets/selectedTask/ball5.png'),
      };
    }
  };

  useEffect(() => {
    if (!task || task.length === 0) {
      setRandomTask(null);
      setDate(null);
      return;
    }
    const uncompletedTasks = task.filter(task => !task.completed);
    if (uncompletedTasks.length === 0) {
      setRandomTask(null);
      setDate(null);
      return;
    }
    const randomIndex = Math.floor(Math.random() * uncompletedTasks.length);
    const selectedTask = {
      ...uncompletedTasks[randomIndex],
      selectedDate: new Date().toLocaleDateString('en-US', {
        timeZone: 'Europe/Bucharest',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      selectedTime: new Date().toLocaleTimeString('en-US', {
        timeZone: 'Europe/Bucharest',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      }),
    };
    setRandomTask(selectedTask);
    setDate(selectedTask.selectedDate);
    if (categoryKey && selectedTask.id) {
      updateTask(categoryKey, selectedTask.id, {
        selectedDate: selectedTask.selectedDate,
        selectedTime: selectedTask.selectedTime,
      });
    }
  }, [task]);

  const images = imageBoard();

  return (
    <ImageBackground
      source={require('../../assets/task/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        <Text style={[styles.textDate, { fontFamily: fonts.regular }]}>{date || 'No Date'}</Text>
        <ImageBackground source={images.board} style={styles.board}>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>{title}</Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            {randomTask?.text || 'No Task Available'}
          </Text>
          <Image source={images.ball} style={styles.ball} />
        </ImageBackground>
        <TouchableOpacity
          style={styles.buttonDone}
          onPress={() => {
            if (randomTask && categoryKey) {
              toggleTaskCompletion(categoryKey, randomTask.id);
              setRandomTask({ ...randomTask, completed: true });
            }
          }}
        >
          <Image
            source={
              randomTask?.completed
                ? require('../../assets/selectedTask/doneOn.png')
                : require('../../assets/selectedTask/doneOff.png')
            }
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonTask}
          onPress={() => {
            navigation.navigate('Task', { type: false });
          }}
        >
          <Image source={require('../../assets/selectedTask/buttonTask.png')} />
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
  },
  textDate: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  board: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    height: 350,
    width: 300,
    gap: 20,
  },
  title: {
    fontSize: 28,
    color: '#bb7206',
    textAlign: 'center',
  },
  text: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
  ball: {
    height: 100,
    width: 100,
  },
  buttonDone: {
    marginTop: 20,
  },
  buttonTask: {
    marginTop: 40,
  },
});

export default SelectedTaskScreen;