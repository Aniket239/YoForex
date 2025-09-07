/* eslint-disable react-hooks/exhaustive-deps */
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createNavigationContainerRef, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Account from './pages/Account';
import Home from './pages/Home';
import OTP from './pages/OTP';
import LoginSignup from './pages/LoginSignup';
import RNSecureStorage from 'rn-secure-storage';
import { getUserDetailsController } from './controllers/AuthController';
import { useTheme } from './hooks/ThemeContext';
import { CommonTheme, DarkTheme, LightTheme } from './styles/Theme';
import { FontSize } from './styles/FontSize';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { useDispatch, useSelector } from 'react-redux';
import { login } from './redux/slices/authSlice';

const navigationRef = createNavigationContainerRef<any>();
const Stack = createStackNavigator();

const Loader = () => {
    const { theme } = useTheme();
    const themeStyles = theme === 'dark' ? DarkTheme : LightTheme;
    const styles = StyleSheet.create({
        title: {
            fontSize: FontSize.largeHeading,
            color: themeStyles.text,
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: responsiveHeight(2),
        },
    })
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: themeStyles.background }}>
            <Text allowFontScaling={false} style={styles.title}>YoForex AI</Text>
            <ActivityIndicator size="large" color={CommonTheme.primary} />
        </View>
    )
};

const Index = () => {
    const isLoggedIn = useSelector((state: any) => state.auth.isLoggedIn);
    const [loading, setLoading] = useState(true);
    // const [isLoggedIn, setIsLoggedIn] = useState(false);
    const dispatch = useDispatch();
    useEffect(() => {
        getToken();
    }, []);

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
            console.log('====================================');
            console.log(userDetailsResponse);
            console.log('====================================');
            if (userDetailsResponse?.status === 200) {
                dispatch(login());
            }
        }
        setLoading(false);
    };

    if (loading) {
        return <Loader />; // show loader until we know login status
    }

    return (
        <View style={{ flex: 1 }}>
            <NavigationContainer ref={navigationRef}>
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    {isLoggedIn ? (
                        <>
                            <Stack.Screen name="Home" component={Home} />
                            <Stack.Screen name="Account" component={Account} />
                        </>
                    ) : (
                        <>
                            <Stack.Screen name="LoginSignup" component={LoginSignup} />
                            <Stack.Screen name="OTP" component={OTP} />
                        </>
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </View>
    );
};

export default Index;
