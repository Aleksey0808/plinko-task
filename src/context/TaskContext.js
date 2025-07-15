import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
const [tasks, setTasks] = useState({
  work: [
    {
      id: 1,
      title: 'Work',
      image: require('../../assets/task/work.png'),
      imageOff: require('../../assets/task/workOff.png'),
      board: require('../../assets/task/board1.png'),
      task: [
        { id: 1, text: 'Complete one work task from your to-do list', completed: false },
        { id: 2, text: 'Write down 3 work achievements from today', completed: false },
        { id: 3, text: 'Take a 5-minute break to clear your mind', completed: false },
        { id: 4, text: 'Set one work goal for the week', completed: false },
        { id: 5, text: 'Organize your workspace for 10 minutes', completed: false },
      ],
    },
  ],
  health: [
    {
      id: 2,
      title: 'Health',
      image: require('../../assets/task/health.png'),
      imageOff: require('../../assets/task/healthOff.png'),
      board: require('../../assets/task/board2.png'),
      task: [
        { id: 1, text: 'Do 10 squats', completed: false },
        { id: 2, text: 'Go for a 15-minute walk', completed: false },
        { id: 3, text: 'Drink a glass of water', completed: false },
        { id: 4, text: 'Stretch your back and neck', completed: false },
        { id: 5, text: 'Eat one fruit or vegetable', completed: false },
      ],
    },
  ],
  home: [
    {
      id: 3,
      title: 'Home',
      image: require('../../assets/task/home.png'),
      imageOff: require('../../assets/task/homeOff.png'),
      board: require('../../assets/task/board3.png'),
      task: [
        { id: 1, text: 'Tidy up your desk or table', completed: false },
        { id: 2, text: 'Take out the trash', completed: false },
        { id: 3, text: 'Wipe down kitchen surfaces', completed: false },
        { id: 4, text: 'Organize one drawer', completed: false },
        { id: 5, text: 'Water the plants', completed: false },
      ],
    },
  ],
  study: [
    {
      id: 4,
      title: 'Study',
      image: require('../../assets/task/study.png'),
      imageOff: require('../../assets/task/studyOff.png'),
      board: require('../../assets/task/board4.png'),
      task: [
        { id: 1, text: 'Read 1 page of a book', completed: false },
        { id: 2, text: 'Watch a short educational video', completed: false },
        { id: 3, text: 'Review your notes for 5 minutes', completed: false },
        { id: 4, text: 'Learn 3 new words', completed: false },
        { id: 5, text: 'Summarize what you learned today', completed: false },
      ],
    },
  ],
});

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem('tasks');
        if (storedTasks) {
          setTasks(JSON.parse(storedTasks));
          console.log('Tasks loaded from AsyncStorage:', JSON.parse(storedTasks));
        }
      } catch (error) {
        console.error('Failed to load tasks from AsyncStorage:', error);
      }
    };
    loadTasks();
  }, []);

  useEffect(() => {
    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
        console.log('Tasks saved to AsyncStorage:', tasks);
      } catch (error) {
        console.error('Failed to save tasks to AsyncStorage:', error);
      }
    };
    saveTasks();
  }, [tasks]);

  const addCategory = (title) => {
    const newId = Object.keys(tasks).length + 1;
    const categoryKey = title.toLowerCase().replace(/\s/g, '');
    setTasks((prevTasks) => ({
      ...prevTasks,
      [categoryKey]: [
        {
          id: newId,
          title,
          board: require('../../assets/task/board4.png'),
          task: [],
        },
      ],
    }));
  };

  const deleteCategory = (categoryKey) => {
    setTasks((prevTasks) => {
      const newTasks = { ...prevTasks };
      delete newTasks[categoryKey];
      return newTasks;
    });
  };

const editCategory = (categoryKey, newTitle) => {
  setTasks((prevTasks) => {
    if (!prevTasks[categoryKey]) return prevTasks; 
    return {
      ...prevTasks,
      [categoryKey]: [
        {
          ...prevTasks[categoryKey][0], 
          title: newTitle, 
        },
      ],
    };
  });
};

  const addTask = (categoryKey, text) => {
    setTasks((prevTasks) => {
      const category = prevTasks[categoryKey][0];
      const newTaskId = category.task.length + 1;
      return {
        ...prevTasks,
        [categoryKey]: [
          {
            ...category,
            task: [...category.task, { id: newTaskId, text, completed: false }],
          },
        ],
      };
    });
  };

  const editTask = (categoryKey, taskId, newText) => {
    setTasks((prevTasks) => {
      const category = prevTasks[categoryKey][0];
      return {
        ...prevTasks,
        [categoryKey]: [
          {
            ...category,
            task: category.task.map((task) =>
              task.id === taskId ? { ...task, text: newText } : task
            ),
          },
        ],
      };
    });
  };

  const deleteTask = (categoryKey, taskId) => {
    setTasks((prevTasks) => {
      const category = prevTasks[categoryKey][0];
      return {
        ...prevTasks,
        [categoryKey]: [
          {
            ...category,
            task: category.task.filter((task) => task.id !== taskId),
          },
        ],
      };
    });
  };

  const toggleTaskCompletion = (categoryKey, taskId) => {
    setTasks((prevTasks) => {
      const category = prevTasks[categoryKey][0];
      return {
        ...prevTasks,
        [categoryKey]: [
          {
            ...category,
            task: category.task.map((task) =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            ),
          },
        ],
      };
    });
  };

  const updateTask = (categoryKey, taskId, updates) => {
  setTasks((prevTasks) => {
    const category = prevTasks[categoryKey][0];
    return {
      ...prevTasks,
      [categoryKey]: [
        {
          ...category,
          task: category.task.map((task) =>
            task.id === taskId ? { ...task, ...updates } : task
          ),
        },
      ],
    };
  });
};

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addCategory,
        deleteCategory,
        editCategory,
        addTask,
        editTask,
        deleteTask,
        toggleTaskCompletion,
        updateTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);