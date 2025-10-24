import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdminDashboard from '../../screens/Admin/AdminDashboard';
import PendingClubs from '../../screens/Admin/PendingClubs';
import PendingEvents from '../../screens/Admin/PendingEvents';

const Stack = createNativeStackNavigator();

export default function AdminStack(){
  return (
    <Stack.Navigator initialRouteName="AdminDashboard" screenOptions={{headerShown:false}}>
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="PendingClubs" component={PendingClubs} />
      <Stack.Screen name="PendingEvents" component={PendingEvents} />
    </Stack.Navigator>
  );
}
