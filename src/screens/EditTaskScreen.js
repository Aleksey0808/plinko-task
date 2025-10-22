import React, { useState } from 'react';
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
import EditModal from '../components/EditModal';
import AddTaskModal from '../components/AddTaskModal';

const { width } = Dimensions.get('window');

const EditTaskScreen = ({ navigation }) => {
  const { tasks, editTask, deleteTask, addTask } = useTasks();
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false); 
  const [currentTask, setCurrentTask] = useState(null);
  const [currentCategoryKey, setCurrentCategoryKey] = useState('');

  const ballImages = [
    {id: 1, image: require('../../assets/newHistory/ball1.png')},
    {id: 2, image: require('../../assets/newHistory/ball2.png')},
    {id: 3, image: require('../../assets/newHistory/ball3.png')},
    {id: 4, image: require('../../assets/newHistory/ball4.png')},
    {id: 5, image: require('../../assets/newHistory/ball5.png')},
    {id: 6, image: require('../../assets/newHistory/ball6.png')},
  ]

  const allTasks = Object.keys(tasks).reduce((acc, categoryKey) => {
    const category = tasks[categoryKey][0];
    const tasksWithCategory = category.task.map(task => ({
      ...task,
      categoryKey,
      categoryTitle: category.title,
    }));
    return [...acc, ...tasksWithCategory];
  }, []);

  const renderTask = ({ item }) => {
    const imageIndex = item.id <= 6 && item.id >= 1 ? item.id - 1 : 0;
    return(
    <View style={styles.taskItem}>
      <Image style={styles.ballImages} source={ballImages[imageIndex].image} />
      <View style={styles.taskDetails}>
        <Text style={[styles.taskText, { fontFamily: fonts.regular }]}>
          {item.text}
        </Text>
        <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
          {item.categoryTitle}
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={() => {
            setCurrentTask(item);
            setCurrentCategoryKey(item.categoryKey);
            setModalVisible(true);
          }}
        >
          <Image source={require('../../assets/edit/edit.png')} style={styles.buttonImage} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            deleteTask(item.categoryKey, item.id);
          }}
        >
          <Image source={require('../../assets/edit/delete.png')} style={styles.buttonImage} />
        </TouchableOpacity>
      </View>
    </View>
    )
  };

  const handleSave = (newText) => {
    if (newText.trim() && currentTask && currentCategoryKey) {
      editTask(currentCategoryKey, currentTask.id, newText);
      setModalVisible(false);
    }
  };

  const handleAddTask = (text, categoryKey) => {
    if (text.trim() && categoryKey) {
      addTask(categoryKey, text);
      setAddModalVisible(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/newElements/bg3.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title={'Edit Tasks'} />
      <SafeAreaView style={styles.container}>
        <FlatList
          data={allTasks}
          renderItem={renderTask}
          keyExtractor={(item) => `${item.categoryKey}-${item.id}`}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
              No tasks available
            </Text>
          }
          contentContainerStyle={styles.listContainer}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            setAddModalVisible(true);
          }}
        >
          <Image source={require('../../assets/edit/add.png')} />
          <Text style={[styles.addText, {fontFamily: fonts.regular }]}>Add Category</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.save}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Image source={require('../../assets/edit/save.png')} />
        </TouchableOpacity>
        <EditModal
          visible={modalVisible}
          initialText={currentTask?.text || ''}
          onSave={handleSave}
          onClose={() => setModalVisible(false)}
        />
        <AddTaskModal
          visible={addModalVisible}
          onSave={handleAddTask}
          onClose={() => setAddModalVisible(false)}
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
    gap: 20,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#17171799',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    width: width * 0.9,
  },
  taskDetails: {
    flex: 1,
  },
  taskText: {
    fontSize: 18,
    color: '#fff',
  },
  categoryText: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  buttonImage: {
  },
  addButton: {
    flexDirection: 'row',
    gap: 10,
    // marginBottom: 140,
  },
  addText: {
    fontSize: 26,
    color: '#fff',
  },
  save: {
    marginTop: 'auto',
    marginBottom: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
  ballImages: {
    marginRight: 10,
  },
});

export default EditTaskScreen;