import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  FlatList,
} from 'react-native';
import { useTasks } from '../context/TaskContext';
import { useFont } from '../context/FontContext';

const AddTaskModal = ({ visible, onSave, onClose }) => {
  const fonts = useFont();
  const { tasks } = useTasks();
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(Object.keys(tasks)[0] || '');

  const categories = Object.keys(tasks).map((key) => ({
    key,
    title: tasks[key][0]?.title || key, 
  }));

  const handleSave = () => {
    if (text.trim() && selectedCategory) {
      onSave(text, selectedCategory);
      setText('');
      setSelectedCategory(Object.keys(tasks)[0] || '');
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              <Text style={[styles.title, {fontFamily: fonts.regular }]}>Add New Task</Text>

              <TextInput
                style={styles.input}
                value={text}
                onChangeText={setText}
                placeholder="Enter task text"
                placeholderTextColor="#fff"
              />

              <Text style={[styles.subtitle, {fontFamily: fonts.regular }]}>Select Category:</Text>
              <FlatList
                data={categories}
                keyExtractor={(item) => item.key}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryList}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.categoryButton,
                      item.key === selectedCategory && styles.categoryButtonSelected,
                    ]}
                    onPress={() => setSelectedCategory(item.key)}
                  >
                    <Text
                      style={[
                        styles.categoryButtonText, {fontFamily: fonts.regular },
                        item.key === selectedCategory && styles.categoryButtonTextSelected,
                      ]}
                    >
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                )}
              />

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={[styles.saveButtonText,{fontFamily: fonts.regular }]}>Save</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: 'rgba(5, 1, 100, 0.9)',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#fff',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    marginBottom: 15,
    color: '#fff',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  subtitle: {
    alignSelf: 'flex-start',
    marginBottom: 16,
    color: '#fff',
  },
  categoryList: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#eee',
    borderRadius: 20,
    marginHorizontal: 5,
  },
  categoryButtonSelected: {
    backgroundColor: '#4CAF50',
  },
  categoryButtonText: {
    color: '#000',
  },
  categoryButtonTextSelected: {
    color: '#fff',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  saveButtonText: {
    color: '#fff',
  },
});

export default AddTaskModal;
