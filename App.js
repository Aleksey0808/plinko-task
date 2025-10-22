
import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { navigationRef, replace } from './navigationRef';
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontProvider } from "./src/context/FontContext";
import { TaskProvider } from "./src/context/TaskContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
// import TaskScreen from "./src/screens/TaskScreen";
import SelectedTaskScreen from "./src/screens/SelectedTaskScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import EditScreen from "./src/screens/EditScreen";
import EditCategoriesScreen from "./src/screens/EditCategoriesScreen";
import EditTaskScreen from "./src/screens/EditTaskScreen";
import SettingScreen from "./src/screens/SettingScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const history = require("./assets/tab/history.png");
const edit = require("./assets/tab/edit.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconOpacity = focused ? 1 : 0.6;

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "History") {
            icon = history;
          } else if (route.name === "Edit") {
            icon = edit;
          } else if (route.name === "Setting") {
            icon = settings;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={styles.icon} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Edit" component={EditScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Setting" component={SettingScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
  
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };
  
    Linking.getInitialURL().then(handleDeepLink);
  
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });
  
    return () => subscription.remove();
  }, []);

  return (
    <FontProvider>
      <TaskProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar 
              barStyle="light-content" 
              backgroundColor="transparent" 
              translucent 
            />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          {/* <Tab.Screen name="Task" component={TaskScreen} options={{ headerShown: false }} /> */}
          <Tab.Screen name="SelectedTask" component={SelectedTaskScreen} options={{ headerShown: false }} />
          <Tab.Screen name="EditCategories" component={EditCategoriesScreen} options={{ headerShown: false }} />
          <Tab.Screen name="EditTask" component={EditTaskScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      </TaskProvider>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#01864880',
    position: "absolute",
    height: 90,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: 70, 
    marginTop: 40,
  },
  iconBackground: {
    borderRadius: 52, 
    padding: 4,
  },
  icon: {
    color: '#fff',
    resizeMode: "contain",
  },
});
