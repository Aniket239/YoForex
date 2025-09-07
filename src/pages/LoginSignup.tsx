/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import { Animated, Easing, Image, KeyboardAvoidingView, LayoutChangeEvent, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/ThemeContext'
import { CommonTheme, DarkTheme, LightTheme } from '../styles/Theme'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { FontSize } from '../styles/FontSize'
import InputField from '../components/InputField'
import OrContainer from '../components/OrContainer'
import CustomButton from '../components/CustomButton'
import { checkEmail } from '../helpers/checkEmail'
import { signupController } from '../controllers/AuthController'

const LoginSignup = () => {
    const [selectedSource, setSelectedSource] = useState<'SIGNUP' | 'LOGIN'>('SIGNUP');
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [fullNameError, setFullNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const { theme, toggleTheme } = useTheme();
    const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
    const insets = useSafeAreaInsets();

    const translateX = useRef(new Animated.Value(0)).current
    const [tabWidth, setTabWidth] = useState(0)
    useEffect(() => {
        const index = ['SIGNUP', 'LOGIN'].indexOf(selectedSource);
        Animated.spring(translateX, {
            toValue: index * tabWidth + responsiveWidth(2),
            useNativeDriver: true,
            stiffness: 200,
            damping: 20,
        }).start();
        setPassword('');
        setPasswordError('');
        setEmailError('');
        setFullNameError('');
        setPhoneError('');
    }, [tabWidth, selectedSource]); // <-- add selectedSource

    const onToggleLayout = (e: LayoutChangeEvent) => {
        const totalWidth = e.nativeEvent.layout.width
        setTabWidth((totalWidth / 2) - responsiveWidth(1.5))
    }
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

    // put this inside your component, before the return
    const handleInputChange = (
        text: string,
        setter: React.Dispatch<React.SetStateAction<string>>,
        fieldName: 'fullName' | 'email' | 'phone' | 'password'
    ) => {

        // optional: you can handle side effects or validations here
        switch (fieldName) {
            case 'email':
                console.log('Email updated:', text.trim());
                setEmailError('');
                setter(text.trim());
                break;
            case 'phone':
                console.log('Phone updated:', text.replace(/[^0-9+]/g, ''));
                setter(text.replace(/[^0-9+]/g, ''));
                setPhoneError('');
                break;
            case 'password':
                console.log('Password length:', text.length);
                setPasswordError('');
                setter(text);
                break;
            case 'fullName':
                console.log('Full Name:', text);
                setFullNameError('');
                setter(text);
                break;
            default:
                break;
        }
    };

    const validateForm = () => {
        let isValid = true;

        if (selectedSource === 'SIGNUP') {
            if (!fullName.trim()) {
                setFullNameError('Full name is required');
                isValid = false;
            }
        }

        if (!checkEmail(email)) {
            setEmailError('Valid email is required');
            isValid = false;
        }

        if (selectedSource === 'SIGNUP') {
            if (!password || password.length < 8) {
                setPasswordError('Password must be at least 8 characters');
                isValid = false;
            }
        }

        if (selectedSource === 'SIGNUP') {
            if(!phone) {
                setPhoneError('Phone number is required');
                isValid = false
            }
            else if (phone.length < 13) {
                setPhoneError('Please provide a valid phone number with country code');
                isValid = false;
            }
            else if(!/^\+[0-9]{10,15}$/.test(phone)) {
                setPhoneError('Country code is required');
                isValid = false;
            }
        }


        return isValid;
    };

    const signup = async() => {
        if (validateForm()) {
            console.log('Signup success:', { fullName, email, phone, password });
            const signupResponse = await signupController(fullName, email, phone, password );
            console.log(signupResponse);
        }
    };

    const emailLogin = () => {
        if (validateForm()) {
            console.log('Email login success:', { email, password });
        }
    };

    const phoneLogin = () => {
        if (/^\+?[0-9]{10,15}$/.test(phone)) {
            setPhoneError('');
            console.log('Phone login success:', { phone });
        } else {
            setPhoneError('Valid phone number is required');
        }
    };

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
        // no change to themeIcon style
        themeIcon: {
            width: responsiveWidth(3.5),
            height: responsiveWidth(3.5),
            resizeMode: 'contain',
            tintColor: themeStyles.textSecondary,
        },
        topContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: responsiveWidth(3),
            marginVertical: responsiveHeight(2),
        },
        aiPoweredContainer: {
            backgroundColor: CommonTheme.green,
            borderRadius: 50,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: responsiveWidth(1.5),
            paddingHorizontal: responsiveWidth(2),
            paddingVertical: responsiveWidth(1.5),
            marginBottom: responsiveHeight(1),
        },
        realTimeContainer: {
            backgroundColor: CommonTheme.primary,
            borderRadius: 50,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: responsiveWidth(1.5),
            paddingHorizontal: responsiveWidth(2),
            paddingVertical: responsiveWidth(1.5),
            marginBottom: responsiveHeight(1),
        },
        formContainer: {
            backgroundColor: themeStyles.backgroundSecondary,
            borderRadius: 10,
            padding: responsiveWidth(6)
        },
        topContainerIcon: {
            width: responsiveWidth(4),
            height: responsiveWidth(4),
            resizeMode: 'contain',
            tintColor: DarkTheme.text,
        },
        topContainerText: {
            color: DarkTheme.text,
            fontSize: FontSize.small,
            fontWeight: '800',
            paddingRight: responsiveWidth(1),
        },
        tabsContainer: {
        },
        toggleContainer: {
            flexDirection: 'row',
            backgroundColor: themeStyles.input,
            borderRadius: 12,
            overflow: 'hidden',
            position: 'relative',
            padding: responsiveWidth(2),
        },
        // the sliding highlight
        indicator: {
            position: 'absolute',
            height: '100%',
            margin: 2,
            top: responsiveWidth(1.5),// a little inset so you see the container border
            borderRadius: 10,
            backgroundColor: CommonTheme.primary,
        },
        tabButton: {
            flex: 1,
            paddingVertical: 12,
            alignItems: 'center',
            justifyContent: 'center',
        },
        tabText: {
            fontSize: FontSize.large,
            color: themeStyles.text,
            fontWeight: '800',
        },
        tabTextActive: {
            color: DarkTheme.text,
        },
        bottomContainers: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: responsiveHeight(3),
            paddingHorizontal: responsiveWidth(7),
        },
        bottomText: {
            color: themeStyles.textSecondary,
            fontSize: FontSize.medium,
        },
        bottomContainer: {
            width: '25%',
            justifyContent: 'center',
            alignItems: 'center',
            gap: responsiveHeight(2),
        },
        bottomIcon: {
            width: responsiveWidth(5.5),
            height: responsiveWidth(5.5),
            resizeMode: 'contain',
            // tintColor: themeStyles.textSecondary
        }
    })

    return (
        <>
            {/* <Navbar title='LoginSignup' /> */}
            <View style={styles.container}>
                <KeyboardAvoidingView behavior='padding' style={{ flex: 1 }} >
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View>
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
                        </View>
                        <Text allowFontScaling={false} style={styles.title}>YoForex AI</Text>
                        <View style={styles.topContainer}>
                            <View style={styles.aiPoweredContainer}>
                                <Image style={styles.topContainerIcon} source={require('../assets/images/ai.png')} />
                                <Text style={styles.topContainerText} allowFontScaling={false}>AI-Powered</Text>
                            </View>

                            <View style={styles.realTimeContainer}>
                                <Image style={styles.topContainerIcon} source={require('../assets/images/realTime.png')} />
                                <Text style={styles.topContainerText} allowFontScaling={false}>Real-Time</Text>
                            </View>
                        </View>
                        <View style={styles.formContainer}>
                            <View style={styles.tabsContainer}>
                                <View
                                    style={styles.toggleContainer}
                                    onLayout={onToggleLayout}
                                >
                                    {/* sliding highlight */}
                                    {tabWidth > 0 && (
                                        <Animated.View
                                            style={[
                                                styles.indicator,
                                                {
                                                    width: tabWidth - 4,
                                                    transform: [{ translateX }],
                                                },
                                            ]}
                                        />
                                    )}

                                    <Pressable
                                        style={styles.tabButton}
                                        onPress={() => setSelectedSource('SIGNUP')}
                                    >
                                        <Text
                                            style={[
                                                styles.tabText,
                                                selectedSource === 'SIGNUP' && styles.tabTextActive,
                                            ]}
                                        >
                                            Sign Up
                                        </Text>
                                    </Pressable>

                                    <Pressable
                                        style={styles.tabButton}
                                        onPress={() => setSelectedSource('LOGIN')}
                                    >
                                        <Text
                                            style={[
                                                styles.tabText,
                                                selectedSource === 'LOGIN' && styles.tabTextActive,
                                            ]}
                                        >
                                            Login
                                        </Text>
                                    </Pressable>
                                </View>
                            </View>
                            {selectedSource === 'SIGNUP' ?
                                <View>
                                    <InputField label={'Full Name'} placeholder='Enter your full name' value={fullName} onChange={(text: string) => { handleInputChange(text, setFullName, 'fullName') }} error={!!fullNameError} errorMessage={fullNameError} inputIcon={require('../assets/images/user.png')} />
                                    <InputField label={'Email Address'} placeholder='Enter your email' value={email} onChange={(text: string) => { handleInputChange(text, setEmail, 'email') }} error={!!emailError} errorMessage={emailError} inputIcon={require('../assets/images/email.png')} keyboardType='email-address' />
                                    <InputField label={'WhatsApp Number'} placeholder='E.g +91 1234567890' value={phone} onChange={(text: string) => { handleInputChange(text, setPhone, 'phone') }} error={!!phoneError} errorMessage={phoneError} inputIcon={require('../assets/images/phone.png')} labelIcon={require('../assets/images/whatsapp.png')} keyboardType='phone-pad' maxLength={13} />
                                    <InputField label={'Password'} placeholder= 'Create a strong password' value={password} onChange={(text: string) => { handleInputChange(text, setPassword, 'password') }} error={!!passwordError} errorMessage={passwordError} inputIcon={require('../assets/images/password.png')} secureTextEntry />
                                    <CustomButton title={'Create Account'} onPress={() => { signup() }} icon={require('../assets/images/back.png')} />
                                </View>
                                :
                                <View>
                                    <InputField label={'Email Address'} placeholder='Enter your email' value={email} onChange={(text: string) => { handleInputChange(text, setEmail, 'email') }} error={!!emailError} errorMessage={emailError} inputIcon={require('../assets/images/email.png')} keyboardType='email-address' />
                                    <InputField label={'Password'} placeholder= 'Enter your password' value={password} onChange={(text: string) => { handleInputChange(text, setPassword, 'password') }} error={!!passwordError} errorMessage={passwordError} inputIcon={require('../assets/images/password.png')} secureTextEntry />
                                    <CustomButton title={'Login with email'} onPress={() => { emailLogin() }} icon={require('../assets/images/back.png')} />
                                    <OrContainer />
                                    <InputField label={'WhatsApp Number'} placeholder='E.g +91 1234567890' value={phone} onChange={(text: string) => { handleInputChange(text, setPhone, 'phone') }} error={!!phoneError} errorMessage={phoneError} inputIcon={require('../assets/images/phone.png')} labelIcon={require('../assets/images/whatsapp.png')} keyboardType='phone-pad' maxLength={13} />
                                    <CustomButton title={'Login with OTP'} onPress={() => { phoneLogin() }} icon={require('../assets/images/otp.png')} buttonType='secondary' iconRoatation={0} />
                                </View>
                            }
                        </View>
                        <View style={styles.bottomContainers}>
                            <View style={styles.bottomContainer}>
                                <Image style={[styles.bottomIcon, { tintColor: CommonTheme.green }]} source={require('../assets/images/ai.png')} />
                                <Text allowFontScaling={false} style={styles.bottomText}>AI-Powered</Text>
                            </View>
                            <View style={styles.bottomContainer}>
                                <Image style={[styles.bottomIcon, { tintColor: CommonTheme.primary }]} source={require('../assets/images/realTime.png')} />
                                <Text allowFontScaling={false} style={styles.bottomText}>Real-time</Text>
                            </View>
                            <View style={styles.bottomContainer}>
                                <Image style={[styles.bottomIcon, { tintColor: CommonTheme.yellow }]} source={require('../assets/images/fast.png')} />
                                <Text allowFontScaling={false} style={styles.bottomText}>Fast</Text>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
        </>
    )
}

export default LoginSignup
