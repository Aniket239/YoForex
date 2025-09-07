/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import { Animated, Easing, Image, KeyboardAvoidingView, LayoutChangeEvent, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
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
import { useNavigation } from '@react-navigation/native'
import { loginOtpController, signupController, verifyEmailLoginController } from '../controllers/AuthController'
import RNSecureStorage, { ACCESSIBLE } from 'rn-secure-storage'
import { useToast } from '../hooks/ToastContext'
import { login } from '../redux/slices/authSlice'
import { useDispatch } from 'react-redux'
import PasswordStrength from '../components/PasswordStrength'
import { checkPasswordStrength } from '../helpers/checkPasswordStrength'

const LoginSignup = () => {
    const [passwordHidden, setPasswordHidden] = useState(true);
    const [signupLoading, setSignupLoading] = useState(false);
    const [loginLoading, setLoginLoading] = useState(false);
    const [phoneLoginLoading, setPhoneLoginLoading] = useState(false);
    const [selectedSource, setSelectedSource] = useState<'SIGNUP' | 'LOGIN'>('SIGNUP');
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [fullNameError, setFullNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordStrengthValues, setPasswordStrengthValues] = useState({});
    const { showToast } = useToast();
    const { theme, toggleTheme } = useTheme();
    const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();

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
    }, [tabWidth, selectedSource]);

    const onToggleLayout = (e: LayoutChangeEvent) => {
        const totalWidth = e.nativeEvent.layout.width
        setTabWidth((totalWidth / 2) - responsiveWidth(1.5))
    }
    const rotation = useRef(new Animated.Value(theme === 'light' ? 0 : 1))
        .current;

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

    const handleInputChange = (
        text: string,
        setter: React.Dispatch<React.SetStateAction<string>>,
        fieldName: 'fullName' | 'email' | 'phone' | 'password'
    ) => {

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
                const passwordStrength = checkPasswordStrength(text);
                console.log('=================== pass strength', passwordStrength);
                setPasswordStrengthValues(passwordStrength);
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
            setEmailError('Please provide a valid email address');
            isValid = false;
        }

        if (selectedSource === 'SIGNUP') {
            const allValid = Object.values(passwordStrengthValues).every(value => value === true);

            if (!password || password.length < 8) {
                setPasswordError('Password must be at least 8 characters');
                isValid = false;
            }
            else if (!allValid) {
                setPasswordError('Password must meet all criterias');
                isValid = false;
            }
        }

        if (selectedSource === 'SIGNUP') {
            if (!phone) {
                setPhoneError('Phone number is required');
                isValid = false
            }
            else if (phone.length < 13) {
                setPhoneError('Please provide a valid phone number with country code');
                isValid = false;
            }
            else if (!/^\+[0-9]{10,15}$/.test(phone)) {
                setPhoneError('Country code is required');
                isValid = false;
            }
        }


        return isValid;
    };

    const signup = async () => {
        setSignupLoading(true);
        if (validateForm()) {
            console.log('Signup success:', { fullName, email, phone, password });
            sendOTP();
        }
        else {
            setSignupLoading(false);
        }
    };

    const emailLogin = async () => {
        setLoginLoading(true);
        if (validateForm()) {
            const loginResponse = await verifyEmailLoginController(email, password);
            console.log(loginResponse);
            if (loginResponse?.status === 200 || loginResponse?.status === 201) {
                RNSecureStorage.setItem("token", loginResponse?.data?.access_token, { accessible: ACCESSIBLE.WHEN_UNLOCKED }).then((res) => {
                    console.log(res);
                }).catch((err) => {
                    console.log(err);
                });
                showToast('Welcome to YoForex AI');
                dispatch(login());
            }
            else {
                showToast(loginResponse?.data?.detail?.error);
                setLoginLoading(false);
            }
        }
        else {
            setLoginLoading(false);
        }
    };

    const phoneLogin = () => {
        setPhoneLoginLoading(true);
        if (!phone) {
            setPhoneError('Phone number is required');
            setPhoneLoginLoading(false);
        }
        else if (phone.length < 13) {
            setPhoneError('Please provide a valid phone number with country code');
            setPhoneLoginLoading(false);
        }
        else if (!/^\+[0-9]{10,15}$/.test(phone)) {
            setPhoneError('Country code is required');
            setPhoneLoginLoading(false);
        }
        else {
            sendOTP();
        }
    };

    const sendOTP = async () => {
        if (selectedSource === 'SIGNUP') {
            const signupResponse = await signupController(fullName, email, phone, password);
            console.log(signupResponse);
            if (signupResponse?.status === 201 || signupResponse?.status === 200) {
                navigation.navigate('OTP', { fullName, email, phone, password, source: selectedSource });
            }
            else {
                showToast(signupResponse?.data?.detail?.error);
            }
        }
        else {
            const signupResponse = await loginOtpController(phone);
            console.log(signupResponse);
            if (signupResponse?.status === 201 || signupResponse?.status === 200) {
                navigation.navigate('OTP', { phone, source: selectedSource });
            }
            else {
                showToast(signupResponse?.data?.detail?.error);
            }
        }
        setSignupLoading(false);
        setLoginLoading(false);
        setPhoneLoginLoading(false);
    }

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: themeStyles.background,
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
        inputContainer: {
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
            borderColor: themeStyles.input,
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
            width: '81%',
            fontSize: FontSize.inputFields,
            color: themeStyles.text,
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
                <KeyboardAvoidingView behavior='padding' style={{ flex: 1 }} keyboardVerticalOffset={-responsiveHeight(2)}>
                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{
                        paddingVertical: insets.top + responsiveHeight(1),
                        paddingHorizontal: responsiveWidth(3),
                    }}>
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
                                    <InputField label={'Full Name'} placeholder='Enter your full name' value={fullName} onChange={(text: string) => { handleInputChange(text, setFullName, 'fullName') }} error={!!fullNameError} errorMessage={fullNameError} inputIcon={require('../assets/images/user.png')} keyboardType='default' />
                                    <InputField label={'Email Address'} placeholder='Enter your email' value={email} onChange={(text: string) => { handleInputChange(text, setEmail, 'email') }} error={!!emailError} errorMessage={emailError} inputIcon={require('../assets/images/email.png')} keyboardType='email-address' />
                                    <InputField label={'WhatsApp Number'} placeholder='E.g +91 1234567890' value={phone} onChange={(text: string) => { handleInputChange(text, setPhone, 'phone') }} error={!!phoneError} errorMessage={phoneError} inputIcon={require('../assets/images/phone.png')} labelIcon={require('../assets/images/whatsapp.png')} keyboardType='phone-pad' maxLength={13} />
                                    <InputField label={'Password'} placeholder='Create a strong password' value={password} onChange={(text: string) => { handleInputChange(text, setPassword, 'password') }} error={!!passwordError} errorMessage={passwordError} inputIcon={require('../assets/images/password.png')} secureTextEntry />
                                    {password?.length > 0 &&
                                        <PasswordStrength passwordStrengthValues={passwordStrengthValues} />
                                    }
                                    <CustomButton title={'Create Account'} onPress={() => { signup() }} icon={require('../assets/images/back.png')} loading={signupLoading} />
                                </View>
                                :
                                <View>
                                    <InputField label={'Email Address'} placeholder='Enter your email' value={email} onChange={(text: string) => { handleInputChange(text, setEmail, 'email') }} error={!!emailError} errorMessage={emailError} inputIcon={require('../assets/images/email.png')} keyboardType='email-address' />
                                    {/* <InputField label={'Password'} placeholder='Enter your password' value={password} onChange={(text: string) => { handleInputChange(text, setPassword, 'password') }} error={!!passwordError} errorMessage={passwordError} inputIcon={require('../assets/images/password.png')} secureTextEntry /> */}
                                    <View style={styles.inputContainer}>
                                        <View style={styles.labelContainer}>
                                            <Text allowFontScaling={false} style={styles.label}>Password</Text>
                                        </View>
                                        <View style={styles.input}>
                                            <Image style={styles.inputIcon} source={require('../assets/images/password.png')} />
                                            <TextInput
                                                allowFontScaling={false}
                                                value={password}
                                                style={styles.inputField}
                                                onChangeText={(text: string) => { handleInputChange(text, setPassword, 'password') }}
                                                placeholder={'Enter your password'}
                                                placeholderTextColor={themeStyles.placeholder}
                                                secureTextEntry={passwordHidden}
                                                keyboardType={'default'}
                                            />
                                            <TouchableOpacity style={styles.passwordShowHideButton} onPress={() => setPasswordHidden(prev => !prev)}>
                                                <Image style={styles.passwordShowHideIcon} source={passwordHidden ? require('../assets/images/passwordHide.png') : require('../assets/images/passwordShow.png')} />
                                            </TouchableOpacity>
                                        </View>
                                        {passwordError && <Text allowFontScaling={false} style={{ color: CommonTheme.error, marginTop: responsiveHeight(0.5) }}>{passwordError}</Text>}
                                    </View>
                                    <CustomButton title={'Login with email'} onPress={() => { emailLogin() }} icon={require('../assets/images/back.png')} loading={loginLoading} />
                                    <OrContainer />
                                    <InputField label={'WhatsApp Number'} placeholder='E.g +91 1234567890' value={phone} onChange={(text: string) => { handleInputChange(text, setPhone, 'phone') }} error={!!phoneError} errorMessage={phoneError} inputIcon={require('../assets/images/phone.png')} labelIcon={require('../assets/images/whatsapp.png')} keyboardType='phone-pad' maxLength={13} />
                                    <CustomButton title={'Login with OTP'} onPress={() => { phoneLogin() }} icon={require('../assets/images/otp.png')} buttonType='secondary' iconRoatation={0} loading={phoneLoginLoading} />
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
