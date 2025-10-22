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
import EditModal from '../components/EditModal';

const { width } = Dimensions.get('window');

const EditCategoriesScreen = ({ navigation }) => {
  const { tasks, deleteCategory, editCategory, addCategory } = useTasks(); 
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null); 
  const [currentCategoryKey, setCurrentCategoryKey] = useState('')
  const [addModalVisible, setAddModalVisible] = useState(false); 

    const ballImages = [
      {id: 1, image: require('../../assets/newHistory/ball1.png')},
      {id: 2, image: require('../../assets/newHistory/ball2.png')},
      {id: 3, image: require('../../assets/newHistory/ball3.png')},
      {id: 4, image: require('../../assets/newHistory/ball4.png')},
      {id: 5, image: require('../../assets/newHistory/ball5.png')},
      {id: 6, image: require('../../assets/newHistory/ball6.png')},
  ]

  const handleAddCategory = (title) => {
  if (title.trim()) {
    addCategory(title);
    setAddModalVisible(false);
  }
};

  const renderCategory = ({ item }) => {
      const imageIndex = item.id <= 6 && item.id >= 1 ? item.id - 1 : 0;
    return(
    <View style={styles.categoryItem}>
       <Image style={styles.ballImages} source={ballImages[imageIndex].image} />
      <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
        {item.title}
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={() => {
            setCurrentCategory(item);
            setCurrentCategoryKey(item.key);
            setModalVisible(true)
          }}
        >
          <Image source={require('../../assets/edit/edit.png')} style={styles.buttonImage} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            deleteCategory(item.key);
          }}
        >
          <Image source={require('../../assets/edit/delete.png')} style={styles.buttonImage} />
        </TouchableOpacity>
      </View>
    </View>
    )
  };

  const handleSave = (newTitle) => {
    if (newTitle.trim() && currentCategory && currentCategoryKey) {
      editCategory(currentCategoryKey, newTitle); 
      setModalVisible(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/newElements/bg2.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title={'Edit Categories'} />
      <SafeAreaView style={styles.container}>
        <View style={{flex: 1, alignItems: 'center'}}>
        <FlatList
          data={Object.keys(tasks).map((key) => ({
            ...tasks[key][0],
            key,
          }))}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false} 
          horizontal={false}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
              No categories available
            </Text>
          }
          contentContainerStyle={styles.listContainer}
        />
        </View>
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
      </SafeAreaView>
      <EditModal
        visible={modalVisible}
        initialText={currentCategory?.title || ''}
        onSave={handleSave}
        onClose={() => setModalVisible(false)}
      />
      <EditModal
        visible={addModalVisible}
        onSave={handleAddCategory}
        onClose={() => setAddModalVisible(false)}
      />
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
    paddingBottom: 20,
    width: width,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#17171799',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    width: width * 0.9,
  },
  categoryText: {
    fontSize: 18,
    color: '#fff',
    flex: 1,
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
    marginBottom: 80,
  },
  addText: {
    fontSize: 26,
    color: '#fff',
  },
  save: {
    // marginTop: 100,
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

export default EditCategoriesScreen;