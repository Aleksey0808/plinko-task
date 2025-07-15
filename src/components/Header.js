import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ navigation, title }) => {
  const fonts = useFont();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() =>  {
          navigation.goBack()
          }
        }>
          <Image source={require('../../assets/header/back.png')} />
      </TouchableOpacity>
      {title ?
      <>
        <Text style={[styles.title, {fontFamily: fonts.regular }]}>{title}</Text>
        <TouchableOpacity style={{padding: 20}}>
          
      </TouchableOpacity>
      </>
      :
      <TouchableOpacity onPress={() =>  {
          navigation.navigate('Welcome');
          }
        }>
          <Image source={require('../../assets/header/rules.png')} />
      </TouchableOpacity>
    }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999,
    marginTop: 40,
    padding: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 30,
    color: '#fff',
    textAlign: 'center',
  },
});

export default Header;
