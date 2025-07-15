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

const EditScreen = ({ navigation }) => {
  const { tasks } = useTasks();
  const fonts = useFont();

  return (
    <ImageBackground
      source={require('../../assets/history/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title={'Edit'} />
      <SafeAreaView style={styles.container}>
        <TouchableOpacity
            onPress={() => {
              navigation.navigate('EditCategories');
            }}
          >
            <Image 
              source={require('../../assets/edit/categories.png')}
            />
        </TouchableOpacity>
            <TouchableOpacity
                onPress={() => {
                  navigation.navigate('EditTask');
                }}
              >
                <Image 
                  source={require('../../assets/edit/tasks.png')}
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

export default EditScreen;