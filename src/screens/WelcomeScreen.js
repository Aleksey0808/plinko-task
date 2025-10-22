import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: require('../../assets/newElements/title.png'),
      text: (
            <>
              Turn everyday tasks into a playful surprise. {'\n\n'} 
              Drop a ball, get a random task — and make real progress with less stress. {'\n\n'} 
              Make productivity fun again!
            </>
          ),
    },
    {
      title: require('../../assets/welcome/title2.png'),
      text: (
        <>
          -Tap “Drop Ball” {'\n\n'} 
          -It falls into a random category (like Health or Study) {'\n\n'} 
          -You get a small, doable task {'\n\n'} 
          -Complete it and track your progress
        </>
      ),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

    const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1); 
    } else {
      navigation.navigate('Home'); 
    }
  };

  return (
      <ImageBackground
        source={require('../../assets/newElements/welcome.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperText}>
          <Image source={stepsData[step].title} style={styles.title} />
          <Text style={[styles.stepText, {fontSize: height <= 620 ? 15 : 25, fontFamily: fonts.regular }]}>{stepsData[step].text}</Text>
        </View>
        <View style={styles.buttonWrapper}>
          {step > 0 ?
           <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleBack();
           }}>
            <Image source={require('../../assets/welcome/back.png')} />
          </TouchableOpacity>
          :
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleBack();
           }}>
            
          </TouchableOpacity>
          }
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleNext();
           }}>
            <Image source={require('../../assets/welcome/next.png')} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
  },
  container: {
    flex: 1,
    // justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    marginVertical: 40,
  },
  stepText: {
    color: '#fff',
    fontWeight: 900,
    textAlign: 'center',
    marginHorizontal: 40,
  },
  wrapperText: {
    alignItems: 'center',
    // marginHorizontal: 20,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    zIndex: 999,
    marginTop: 'auto',
    marginBottom: 60,
  },
  nextButton: {

  },
});

export default WelcomeScreen;