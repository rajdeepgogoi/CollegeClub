// src/navigation/AppNavigator.tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import AuthStack from './AuthStack';
import AdminStack from './stacks/AdminStack';
import MemberStack from './stacks/MemberStack';
import { useAuthStore } from '../hooks/useAuth';

const Stack = createNativeStackNavigator();
export default function AppNavigator(){
  const user = useAuthStore(s=>s.user);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}}>
        {!user && <Stack.Screen name="Auth" component={AuthStack} />}
        {user?.role === 'admin' && <Stack.Screen name="Admin" component={AdminStack} />}
        {user && user.role !== 'admin' && <Stack.Screen name="Member" component={MemberStack} />}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
