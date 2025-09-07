/* eslint-disable react-hooks/exhaustive-deps */
import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { loginOtpController, signupController, verifyLoginOtpController, verifySignupController } from '../controllers/AuthController';
import Navbar from '../components/Navbar';
import { useTheme } from '../hooks/ThemeContext';
import { CommonTheme, DarkTheme, LightTheme } from '../styles/Theme';
import { FontSize } from '../styles/FontSize';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { OtpInput } from "react-native-otp-entry";
import CustomButton from '../components/CustomButton';
import RNSecureStorage, { ACCESSIBLE } from 'rn-secure-storage';
import { useToast } from '../hooks/ToastContext';
import { useDispatch } from 'react-redux';
import { login } from '../redux/slices/authSlice';
import { useNavigation } from '@react-navigation/native';

const OTP = ({ route }: any) => {
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(30);

  const email = route?.params?.email;
  const password = route?.params?.password;
  const fullName = route?.params?.fullName;
  const phone = route?.params?.phone;
  const source = route?.params?.source;
  console.log(source);
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const { theme } = useTheme();
  const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
  const navigation = useNavigation();

  useEffect(() => {
    if (timer === 0) return; // don't run when timer is zero

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval); // stop when it hits 0
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);


  // useEffect(() => {
  //   sendOTP();
  // }, [])

  const sendOTP = async () => {
    if (source === 'SIGNUP') {
      const signupResponse = await signupController(fullName, email, phone, password);
      console.log(signupResponse);
      if (signupResponse?.status === 201 || signupResponse?.status === 200) {
        setTimer(30);
      }
      else if (signupResponse?.status === 400) {
        showToast(signupResponse?.data?.detail?.error);
        navigation.goBack();
      }
    }
    else {
      const signupResponse = await loginOtpController(phone);
      console.log(signupResponse);
      if (signupResponse?.status === 201 || signupResponse?.status === 200) {
        setTimer(30);
      }
      else if (signupResponse?.status === 404) {
        showToast(signupResponse?.data?.detail?.error);
        navigation.goBack();
      }
    }
  }

  const verify = async (otpText: string) => {
    if (!otpText) {
      setOtpError('OTP is required');
      return
    }
    if (otpText.length < 4) {
      setOtpError('OTP must be 4 digits');
      return
    }
    if (source === 'SIGNUP') {
      const signupResponse = await verifySignupController(phone, otpText);
      console.log(signupResponse);
      if (signupResponse?.status === 200) {
        RNSecureStorage.setItem("token", signupResponse?.data?.access_token, { accessible: ACCESSIBLE.WHEN_UNLOCKED }).then((res) => {
          console.log(res);
        }).catch((err) => {
          console.log(err);
        });
        showToast('Welcome to YoForex AI');
        dispatch(login());
      }
      else{
        showToast(signupResponse?.data?.detail?.error);
      }
    }
    else {
      const loginResponse = await verifyLoginOtpController(phone, otpText);
      console.log(loginResponse);
      if (loginResponse?.status === 200) {
        RNSecureStorage.setItem("token", loginResponse?.data?.access_token, { accessible: ACCESSIBLE.WHEN_UNLOCKED }).then((res) => {
          console.log(res);
        }).catch((err) => {
          console.log(err);
        });
        showToast('Welcome to YoForex AI');
        dispatch(login());
      }
      else{
        showToast(loginResponse?.data?.detail?.error);
      }
    }
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: themeStyles.background,
    },
    topContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: responsiveHeight(4),
      marginBottom: responsiveHeight(2),
      paddingHorizontal: responsiveWidth(5),
    },
    title: {
      color: themeStyles.text,
      fontSize: FontSize.heading,
      fontWeight: '500',
      marginBottom: responsiveHeight(1),
    },
    subtitle: {
      color: themeStyles.text,
      fontSize: FontSize.subHeading,
      textAlign: 'center',
    },
    otpInputContainer: {
      width: responsiveWidth(80),
      marginHorizontal: 'auto',
      justifyContent: 'center',
      alignItems: 'center',
    },
    otpContainer: {
      marginVertical: responsiveHeight(2),
      width: responsiveWidth(80),
      marginHorizontal: 'auto',
      justifyContent: 'center',
      alignItems: 'center',
      gap: responsiveWidth(4),
    },
    pinCodeContainer: {
      borderRadius: 12,
      width: responsiveWidth(12),
      height: responsiveWidth(12),
      borderColor: themeStyles.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    pinCodeText: {
      color: themeStyles.text,
      fontSize: FontSize.heading,
    },
    placeholderText: {
      color: themeStyles.placeholder,
      marginTop: responsiveHeight(0.8),
      fontSize: FontSize.largeHeading,
    },
    focusStick: {
      color: CommonTheme.primary,
      width: 2,
    },
    activePinCodeContainer: {
      borderColor: CommonTheme.primary,
    },
    filledPinCodeContainer: {
      borderColor: CommonTheme.green,
    },
    buttonContainer: {
      marginVertical: responsiveWidth(2.5),
      width: '100%',
    },
    resentOtpText: {
      color: themeStyles.text,
      fontSize: FontSize.medium,
    },
    resentOtpHighlightText: {
      color: CommonTheme.primary,
    },
    errorText: {
      fontSize: FontSize.inputFields,
      color: themeStyles.error,
      marginBottom: responsiveWidth(1),
    }
  })

  return (
    <>
      <Navbar title='OTP' themeToggle />
      <View style={styles.container}>
        <View style={styles.topContainer}>
          <Text allowFontScaling={false} style={styles.title}>OTP Verification</Text>
          <Text allowFontScaling={false} style={styles.subtitle}>Enter the OTP sent to your WhatsApp number {phone}</Text>
        </View>
        <View style={styles.otpInputContainer}>
          <OtpInput
            numberOfDigits={4}
            focusColor="green"
            autoFocus={false}
            hideStick={true}
            // placeholder="******"
            blurOnFilled={true}
            disabled={false}
            type="numeric"
            secureTextEntry={false}
            focusStickBlinkingDuration={500}
            onFocus={() => console.log("Focused")}
            onBlur={() => console.log("Blurred")}
            onTextChange={(text) => { setOtp(text); setOtpError('') }}
            onFilled={(text) => verify(text)}
            textInputProps={{
              accessibilityLabel: "One-Time Password",
            }}
            textProps={{
              accessibilityRole: "text",
              accessibilityLabel: "OTP digit",
              allowFontScaling: false,
            }}
            theme={{
              containerStyle: styles.otpContainer,
              pinCodeContainerStyle: styles.pinCodeContainer,
              pinCodeTextStyle: styles.pinCodeText,
              focusStickStyle: styles.focusStick,
              focusedPinCodeContainerStyle: styles.activePinCodeContainer,
              placeholderTextStyle: styles.placeholderText,
              filledPinCodeContainerStyle: styles.filledPinCodeContainer,
            }}
          />
          {otpError &&
            <Text style={styles.errorText} allowFontScaling={false}>{otpError}</Text>
          }
          <View style={styles.buttonContainer}>
            <CustomButton title={'Verify OTP'} onPress={() => { verify(otp) }} icon={require('../assets/images/back.png')} />
          </View>
          {timer > 0 ? (
            // show countdown while disabled
            <Text allowFontScaling={false} style={styles.resentOtpText}>
              Resend code in {timer}s
            </Text>
          ) : (
            // once timer hits 0, allow resend
            <Pressable onPress={sendOTP}>
              <Text allowFontScaling={false} style={styles.resentOtpText}>
                Didn't receive OTP?{' '}
                <Text allowFontScaling={false} style={styles.resentOtpHighlightText}>
                  Resend Code
                </Text>
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </>
  )
}

export default OTP
