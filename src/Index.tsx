import { StyleSheet, View } from 'react-native'
import React from 'react'
import { createNavigationContainerRef, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Account from './pages/Account';
import Home from './pages/Home';
import OTP from './pages/OTP';
import LoginSignup from './pages/LoginSignup';

const navigationRef = createNavigationContainerRef<any>();
const Stack = createStackNavigator();
const Index = () => {
    return (
        <View style={{ flex: 1 }}>
            <NavigationContainer ref={navigationRef} >
                <Stack.Navigator initialRouteName='LoginSignup' screenOptions={{headerShown: false}}>
                    <Stack.Screen name="Home" component={Home} />
                    <Stack.Screen name="LoginSignup" component={LoginSignup} />
                    <Stack.Screen name="OTP" component={OTP} />
                    <Stack.Screen name="Account" component={Account} />
                </Stack.Navigator>
            </NavigationContainer>
        </View>
    )
}

export default Index

const styles = StyleSheet.create({})