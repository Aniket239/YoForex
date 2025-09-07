import React from 'react';
import { Text, StyleSheet, Dimensions, View } from 'react-native';
import Animated, {
    FadeInDown,
    FadeInUp,
    FadeOutDown,
    FadeOutUp,
} from 'react-native-reanimated';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { DarkTheme } from '../styles/Theme';
import { useTheme } from '../hooks/ThemeContext';
import { FontSize } from '../styles/FontSize';

const { width } = Dimensions.get('window');

const fadeInDown = FadeInDown.delay(100).duration(200);
const fadeInUp = FadeInUp.delay(100).duration(200);
const fadeOutUp = FadeOutUp.delay(100).duration(200);
const fadeOutDown = FadeOutDown.delay(100).duration(200);

export const Toast = ({ message, options }: any) => {
    const { theme, font } = useTheme();
    const position = options?.position || 'bottom'; // 👈 fallback to 'bottom'

    const entering = position === 'bottom' ? fadeInDown : fadeInUp;
    const exiting = position === 'bottom' ? fadeOutUp : fadeOutDown;
    const styles = StyleSheet.create({
        toastContainer: {
            position: 'absolute',
            ...(position === 'top'
                ? { top: responsiveHeight(6) }
                : { bottom: responsiveHeight(4) }),
            left: '0%',
            // maxWidth: width * 0.8,
            // padding: 12,
            width: responsiveWidth(100),
            zIndex: 1000,
            flexDirection: 'row',
            gap: responsiveWidth(2),
            alignItems: 'center',
            justifyContent: 'center',
        },
        dataContainer: {
            flexDirection: 'row',
            gap: responsiveWidth(2),
            alignItems: 'center',
            backgroundColor: theme === 'light' ? 'rgba(48, 48, 48, 0.9)' : 'rgba(109, 109, 109, 0.9)',
            borderRadius: 500,
            paddingLeft: responsiveWidth(3),
            paddingRight: responsiveWidth(4),
            paddingVertical: responsiveHeight(1.5),
            maxWidth: width * 0.8,
        },
        toastIconContainer: {
            width: responsiveWidth(7),
            height: responsiveWidth(7),
            backgroundColor: DarkTheme.background,
            borderRadius: 50,
            justifyContent: 'center',
            alignItems: 'center',
        },
        logo:{
            color: DarkTheme.text,
            fontSize: FontSize.mediumText,
            fontWeight: '900',
        },
        toastIcon: {
            width: responsiveWidth(5),
            height: responsiveWidth(5),
            objectFit: 'contain',
        },
        toastText: {
            maxWidth: '85%',
            color: DarkTheme.text,
            fontSize: FontSize.mediumText,
            textAlign: 'left',
            fontFamily: font
        },
    });

    return (
        <Animated.View
            // exiting={FadeOut.duration(300)}
            entering={entering}
            exiting={exiting}
            style={[
                styles.toastContainer,
                // animatedStyle,
            ]}
            pointerEvents="none"
        >
            <View style={styles.dataContainer}>
                <View style={styles.toastIconContainer}>
                    {/* <Image style={styles.toastIcon} source={require('../assets/images/logo-dark.png')} /> */}
                    <Text allowFontScaling={false} style={styles.logo}>YF</Text>
                </View>
                <Text allowFontScaling={false} style={styles.toastText}>{message}</Text>
            </View>
        </Animated.View>
    );
};
