import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { FontSize } from '../styles/FontSize';
import { LightTheme, DarkTheme } from '../styles/Theme';
import { useTheme } from '../hooks/ThemeContext';

const OrContainer = () => {
    const { theme} = useTheme();
    // const theme = 'light';
    const isDark = theme === 'dark';
    const styles = StyleSheet.create({
        orContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: responsiveHeight(1.5),
        },
        orBorder: {
            width: '43%',
            borderBottomWidth: 2,
            borderBottomColor: isDark ? DarkTheme.border : LightTheme.border,
        },
        orText: {
            color: isDark ? DarkTheme.text : LightTheme.text,
            fontSize: FontSize.subHeading,
        },
    });
    return (
        <View style={styles.orContainer}>
            <View style={styles.orBorder} />
            <Text allowFontScaling={false} style={styles.orText}>OR</Text>
            <View style={styles.orBorder} />
        </View>
    );
};

export default OrContainer;
