import { Animated, BackHandler, Easing, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useRef, useCallback } from 'react'
import { useTheme } from '../hooks/ThemeContext';
import { DarkTheme, LightTheme } from '../styles/Theme';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { FontSize } from '../styles/FontSize';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import CustomButton from '../components/CustomButton';

const Home = () => {

  const { theme, toggleTheme } = useTheme();
  const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const rotation = useRef(new Animated.Value(theme === 'light' ? 0 : 1)).current;

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handleThemeToggle = () => {
    const toValue = theme === 'light' ? 1 : 0;
    Animated.timing(rotation, {
      toValue,
      duration: 400,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      toggleTheme(theme === 'light' ? 'dark' : 'light');
    });
  };

  // ✅ Exit app on back press when Home is focused
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          BackHandler.exitApp();
          return true;
        }
      );

      return () => subscription.remove(); // ✅ correct cleanup
    }, [])
  );


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: themeStyles.background,
      paddingTop: insets.top + responsiveHeight(1),
      paddingHorizontal: responsiveWidth(3),
    },
    title: {
      fontSize: FontSize.largeHeading,
      color: themeStyles.text,
      fontWeight: '900',
      textAlign: 'center'
    },
    themeButton: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-end',
      gap: responsiveWidth(1),
      borderRadius: 5,
      borderColor: themeStyles.border,
      borderWidth: 0.5,
      paddingHorizontal: responsiveWidth(2),
      paddingVertical: responsiveWidth(2),
      marginBottom: responsiveHeight(1),
    },
    themeText: {
      color: themeStyles.text,
      fontSize: FontSize.medium,
      marginBottom: responsiveHeight(0.2),
      textTransform: 'capitalize',
      paddingRight: responsiveWidth(1),
    },
    themeIcon: {
      width: responsiveWidth(3.5),
      height: responsiveWidth(3.5),
      resizeMode: 'contain',
      tintColor: themeStyles.textSecondary,
    },
  })

  return (
    <View style={styles.container}>
      <View>
        <Pressable style={styles.themeButton} onPress={handleThemeToggle}>
          <Animated.Image
            style={[
              styles.themeIcon,
              { transform: [{ rotate: rotateInterpolate }] },
            ]}
            source={
              theme === 'light'
                ? require('../assets/images/light.png')
                : require('../assets/images/dark.png')
            }
          />
        </Pressable>
      </View>
      <Text allowFontScaling={false} style={styles.title}>YoForex AI</Text>
      <CustomButton title="Profile" onPress={() => {navigation.navigate('Account') }} />
      {/* <CustomButton title="Logout" onPress={() => { }} buttonType='secondary'/> */}
    </View>
  )
}

export default Home;
