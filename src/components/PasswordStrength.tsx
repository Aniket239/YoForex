import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { CommonTheme, DarkTheme, LightTheme } from '../styles/Theme';
import { useTheme } from '../hooks/ThemeContext';
import { FontSize } from '../styles/FontSize';

const PasswordStrength = ({ passwordStrengthValues }: any) => {
    const { theme, font } = useTheme();
    const isDark = theme === 'dark';
    const themeStyles = isDark ? DarkTheme : LightTheme;
    const styles = StyleSheet.create({
        passwordCriteriaTextHeader: {
            fontFamily: font,
            fontSize: FontSize.medium,
            color: themeStyles.text,
        },
        passwordCriteriaText: {
            fontFamily: font,
            fontSize: FontSize.medium,
            color: themeStyles.text,
            opacity: 0.8,
        },
    });
    return (
        <View>
            <Text allowFontScaling={false} style={styles.passwordCriteriaTextHeader}>Password must:</Text>
            <Text allowFontScaling={false} style={[styles.passwordCriteriaText, passwordStrengthValues?.minLength && { color: themeStyles.success }]}>• Be at least 8 characters</Text>
            <Text allowFontScaling={false} style={[styles.passwordCriteriaText, passwordStrengthValues?.hasSpecialChar && { color: themeStyles.success }]}>• Include 1 special character</Text>
            <Text allowFontScaling={false} style={[styles.passwordCriteriaText, passwordStrengthValues?.hasUpperCase && passwordStrengthValues?.hasLowerCase && { color: themeStyles.success }]}>• Use upper & lower case letters</Text>
            <Text allowFontScaling={false} style={[styles.passwordCriteriaText, passwordStrengthValues?.hasNumber && { color: themeStyles.success }]}>• Include 1 number</Text>
        </View>
    );
};

export default PasswordStrength;

