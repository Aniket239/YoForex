/* eslint-disable react-hooks/exhaustive-deps */
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import InputField from '../components/InputField'
import CustomButton from '../components/CustomButton'
import { useTheme } from '../hooks/ThemeContext'
import { DarkTheme, LightTheme } from '../styles/Theme'
import { useToast } from '../hooks/ToastContext'
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { getUserDetailsController, logoutController } from '../controllers/AuthController'
import RNSecureStorage from 'rn-secure-storage'
import { useDispatch } from 'react-redux'
import { logout } from '../redux/slices/authSlice'

const Account = () => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [logoutLoading, setLogoutLoading] = useState(false);
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
  const dispatch = useDispatch();

  useEffect(() => {
    getToken();

  }, [])

  const getToken = async () => {
    RNSecureStorage.getItem("token")
      .then((res) => {
        userDetails(res);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const userDetails = async (token: any) => {
    if (token) {
      const userDetailsResponse = await getUserDetailsController(token);
      if (userDetailsResponse?.status === 200) {
        console.log('====================================');
        console.log(userDetailsResponse?.data);
        console.log('====================================');
        setFullName(userDetailsResponse?.data?.name);
        setEmail(userDetailsResponse?.data?.email);
        setPhone(userDetailsResponse?.data?.phone);
      }
    }
    setLoading(false);
  };


  const handleInputChange = (
    text: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
    fieldName: 'fullName' | 'email' | 'phone'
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
      case 'fullName':
        console.log('Full Name:', text);
        setFullNameError('');
        setter(text);
        break;
      default:
        break;
    }
  };

  const userLogout = async () => {
    setLogoutLoading(true);
    const logoutResponse = await logoutController();
    console.log('====================================');
    console.log(logoutResponse);
    console.log('====================================');
    if (logoutResponse?.status === 200) {
      dispatch(logout());
      RNSecureStorage.removeItem("token").then((res) => {
        console.log(res);
      }).catch((err) => {
        console.log(err);
      });
      setLogoutLoading(false);
    }
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: themeStyles.background,
    },
    formContainer: {
      backgroundColor: themeStyles.backgroundSecondary,
      borderRadius: 10,
      paddingHorizontal: responsiveWidth(6),
      paddingTop: responsiveWidth(3),
      paddingBottom: responsiveWidth(6),
    },

  })



  return (
    <>
      <Navbar title='Profile' />
      <View style={styles.container}>
        <KeyboardAvoidingView>
          <ScrollView
            showsVerticalScrollIndicator={false} contentContainerStyle={{
              paddingVertical: responsiveWidth(3),
              paddingHorizontal: responsiveWidth(3),
            }}>
            <View style={styles.formContainer}>
              <InputField label={'Full Name'} placeholder='Enter your full name' value={fullName} onChange={(text: string) => { handleInputChange(text, setFullName, 'fullName') }} error={!!fullNameError} errorMessage={fullNameError} inputIcon={require('../assets/images/user.png')} />
              <InputField label={'Email Address'} placeholder='Enter your email' value={email} onChange={(text: string) => { handleInputChange(text, setEmail, 'email') }} error={!!emailError} errorMessage={emailError} inputIcon={require('../assets/images/email.png')} keyboardType='email-address' />
              <InputField label={'WhatsApp Number'} placeholder='E.g +91 1234567890' value={phone} onChange={(text: string) => { handleInputChange(text, setPhone, 'phone') }} error={!!phoneError} errorMessage={phoneError} inputIcon={require('../assets/images/phone.png')} labelIcon={require('../assets/images/whatsapp.png')} keyboardType='phone-pad' maxLength={13} />
              <CustomButton title={'Logout'} onPress={() => { userLogout() }} icon={require('../assets/images/back.png')} loading={logoutLoading}/>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </>
  )
}

export default Account
