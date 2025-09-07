import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    TextInputProps,
    Image,
    TouchableOpacity,
    Platform,
    ImageProps,
} from 'react-native';
import { useTheme } from '../hooks/ThemeContext';
import {
    responsiveHeight,
    responsiveWidth,
} from 'react-native-responsive-dimensions';
import { CommonTheme, DarkTheme, LightTheme } from '../styles/Theme';
import { FontSize } from '../styles/FontSize';

export type InputFieldProps = {
    label: string;
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
    keyboardType?: TextInputProps['keyboardType'];
    error: boolean,
    readonly?: boolean,
    inputIcon?: ImageProps
    labelIcon?: ImageProps,
    maxLength?: number,
    errorMessage: string
};

const InputField: React.FC<InputFieldProps> = ({
    label,
    value,
    onChange,
    placeholder,
    secureTextEntry = false,
    keyboardType = 'default',
    error,
    readonly,
    inputIcon,
    labelIcon,
    maxLength,
    errorMessage,
}) => {
    const [passwordHidden, setPasswordHidden] = useState(() => !!secureTextEntry);
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
    const showPassword = () => {
        setPasswordHidden(prev => !prev);
    };

    console.log(label,passwordHidden);
    
    // useEffect(() => {
    //     // Only set initial state when the component is first mounted
    //     if (secureTextEntry) {
    //         setPasswordHidden(true);
    //     }
    // }, []); 

    const styles = StyleSheet.create({
        container: {
            marginVertical: responsiveHeight(1),
        },
        labelContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            // marginTop: responsiveHeight(0.7),
            marginBottom: responsiveHeight(0.7),
            gap: responsiveWidth(2),
        },
        label: {
            color: themeStyles.text,
            fontSize: FontSize.subHeading,
            fontWeight: '900',
        },
        input: {
            borderColor: error ? CommonTheme.error : themeStyles.input,
            borderRadius: 12,
            paddingHorizontal: responsiveWidth(4),
            paddingTop: responsiveHeight(0.6),
            paddingBottom: responsiveHeight(0.6),
            fontWeight: '900',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: themeStyles.input,
        },
        inputIcon: {
            width: responsiveWidth(4),
            height: responsiveWidth(4),
            objectFit: 'contain',
            tintColor: themeStyles.placeholder
        },
        inputField: {
            width: secureTextEntry ? '81%' : '90%',
            fontSize: FontSize.inputFields,
            color: themeStyles.text,
            opacity: readonly ? 0.8 : 1,
        },
        passwordShowHideButton: {
            // width: responsiveWidth(6),
            // height: responsiveWidth(6),
            alignItems: 'center',
            justifyContent: 'center',
        },
        passwordShowHideIcon: {
            width: responsiveWidth(4),
            height: responsiveWidth(4),
            objectFit: 'contain',
            tintColor: themeStyles.placeholder,
        },
    });

    return (
        <View style={styles.container}>
            <View style={styles.labelContainer}>
                {labelIcon &&
                    <Image style={[styles.inputIcon, { tintColor: undefined }]} source={labelIcon} />
                }
                {label ? <Text allowFontScaling={false} style={styles.label}>{label}</Text> : null}
            </View>
            <View style={styles.input}>
                <Image style={styles.inputIcon} source={inputIcon} />
                <TextInput
                    allowFontScaling={false}
                    value={value}
                    style={styles.inputField}
                    onChangeText={onChange}
                    placeholder={placeholder}
                    placeholderTextColor={
                        isDark ? DarkTheme.placeholder : LightTheme.placeholder
                    }
                    secureTextEntry={passwordHidden}
                    keyboardType={keyboardType}
                    readOnly={readonly}
                    maxLength={maxLength || undefined}
                />
                {secureTextEntry &&
                    <TouchableOpacity style={styles.passwordShowHideButton} onPress={showPassword}>
                        <Image style={styles.passwordShowHideIcon} source={passwordHidden ? require('../assets/images/passwordHide.png') : require('../assets/images/passwordShow.png')} />
                    </TouchableOpacity>
                }
            </View>
            {error && <Text allowFontScaling={false} style={{ color: CommonTheme.error, marginTop: responsiveHeight(0.5) }}>{errorMessage}</Text>}
        </View>
    );
};

export default InputField;
