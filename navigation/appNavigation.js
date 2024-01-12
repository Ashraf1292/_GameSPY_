import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../src/screen/Home';
import Login from '../src/screen/Login';
import Signup from '../src/screen/Signup';

const Stack = createNativeStackNavigator();


export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen name="gamespy ©" options={{headerShown: true}} component={Home} />
        <Stack.Screen name="Login" options={{headerShown: true}} component={Login} />
        <Stack.Screen name="Signup" options={{headerShown: true}} component={Signup} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}