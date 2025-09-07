import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
    Animated,
    Easing,
} from 'react-native';
import React, { useRef } from 'react';
import { useTheme } from '../hooks/ThemeContext';
import {
    responsiveHeight,
    responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize } from '../styles/FontSize';
import { CommonTheme, DarkTheme, LightTheme } from '../styles/Theme';

type NavbarProps = {
    title: string;
    themeToggle?: boolean;
};

const Navbar = ({
    title,
    themeToggle = false,
}: NavbarProps) => {
    const { theme, font, toggleTheme } = useTheme();
    const themeStyle = theme === 'dark' ? DarkTheme : LightTheme;
    const navigation = useNavigation<any>();
    const insets = useSafeAreaInsets();

    const goBack = () => {
        navigation.goBack();
    };

    // 1. Create an Animated.Value (0 = light, 1 = dark)
    const rotation = useRef(new Animated.Value(theme === 'light' ? 0 : 1))
        .current;

    // 2. Interpolate to degrees
    const rotateInterpolate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    // 3. Handler to both toggle theme and animate
    const handleThemeToggle = () => {
        const toValue = theme === 'light' ? 1 : 0;
        Animated.timing(rotation, {
            toValue,
            duration: 400,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start(() => {
            toggleTheme(theme === 'light' ? 'dark' : 'light');
            // swap the theme only after animation (optional)
        });
    };

    const styles = StyleSheet.create({
        container: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            // alignItems: 'flex-end',
            alignItems: 'center',
            paddingRight: responsiveWidth(5),
            borderBottomColor: themeStyle.border,
            borderBottomWidth: 1,
            backgroundColor: themeStyle.background,
        },
        leftContainer: {
            backgroundColor: themeStyle.background,
            flexDirection: 'row',
            alignItems: 'center',
            gap: responsiveWidth(3),
            paddingHorizontal: responsiveWidth(5),
            paddingTop: insets.top + 10,
            paddingBottom: responsiveHeight(2),
        },
        rightContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: responsiveWidth(4),
            paddingTop: insets.top,
            // paddingBottom: responsiveHeight(1),
        },
        icon: {
            width: responsiveWidth(3.5),
            height: responsiveWidth(3.5),
            resizeMode: 'contain',
            tintColor: themeStyle.text,
        },
        title: {
            fontFamily: `${font} Bold`,
            fontSize: FontSize.large,
            color: themeStyle.text,
            maxWidth: responsiveWidth(50),
        },
        rightIcon: {
            width: responsiveWidth(4),
            height: responsiveWidth(4),
            resizeMode: 'contain',
            tintColor: themeStyle.text,
        },
        cartCount: {
            backgroundColor: CommonTheme.secondary,
            width: responsiveWidth(3.5),
            height: responsiveWidth(3.5),
            borderRadius: 50,
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            top: -responsiveHeight(0.5),
            right: -responsiveWidth(1.5),
            textAlign: 'center',
            fontSize: FontSize.smallText,
            fontFamily: `${font} Bold`,
            color: DarkTheme.text,
        },
        themeButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: responsiveWidth(1),
            borderRadius: 7,
            borderColor: themeStyle.border,
            borderWidth: 1,
            paddingHorizontal: responsiveWidth(2),
            paddingVertical: responsiveWidth(2),
        },
        themeText: {
            color: themeStyle.text,
            fontFamily: `${font} Bold`,
            fontSize: FontSize.medium,
            marginBottom: responsiveHeight(0.2),
            textTransform: 'capitalize',
            paddingRight: responsiveWidth(1),
        },
        // no change to themeIcon style
        themeIcon: {
            width: responsiveWidth(3.5),
            height: responsiveWidth(3.5),
            resizeMode: 'contain',
            tintColor: themeStyle.textSecondary,
        },
    });

    return (
        <View style={styles.container}>
            <Pressable style={styles.leftContainer} onPress={goBack}>
                <Image
                    style={styles.icon}
                    source={require('../assets/images/back.png')}
                />
                <Text style={styles.title} numberOfLines={1} allowFontScaling={false}>
                    {title?.toLocaleUpperCase()}
                </Text>
            </Pressable>

            <View style={styles.rightContainer}>
                {themeToggle && (
                    <Pressable style={styles.themeButton} onPress={handleThemeToggle}>
                        {/* <Text allowFontScaling={false} style={styles.themeText}>
                            {theme}
                        </Text> */}
                        {/* 4. Use Animated.Image and apply the rotation */}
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
                )}
            </View>
        </View>
    );
};

export default Navbar;
