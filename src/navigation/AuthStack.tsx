// src/navigation/AuthStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from '../screens/Auth/SignIn';
import SignUpAdmin from '../screens/Auth/SignUpAdmin';
import SignUpMember from '../screens/Auth/SignUpMember';
import OTPVerification from '../screens/Auth/OTPVerification';

const Stack = createNativeStackNavigator();
export default function AuthStack(){
  return (
    <Stack.Navigator initialRouteName="SignIn" screenOptions={{headerShown:false}}>
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="SignUpAdmin" component={SignUpAdmin} />
      <Stack.Screen name="SignUpMember" component={SignUpMember} />
      <Stack.Screen name="OTPVerification" component={OTPVerification} />
    </Stack.Navigator>
  );
}
