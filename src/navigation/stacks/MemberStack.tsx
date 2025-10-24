import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MemberHome from '../../screens/Member/MemberHome';
import EventDetails from '../../screens/Member/EventDetails';
import CreateClub from '../../screens/ClubHead/CreateClub';
import CreateEvent from '../../screens/ClubHead/CreateEvent';

const Stack = createNativeStackNavigator();

export default function MemberStack(){
  return (
    <Stack.Navigator initialRouteName="MemberHome" screenOptions={{headerShown:false}}>
      <Stack.Screen name="MemberHome" component={MemberHome} />
      <Stack.Screen name="EventDetails" component={EventDetails} />
      <Stack.Screen name="CreateClub" component={CreateClub} />
      <Stack.Screen name="CreateEvent" component={CreateEvent} />
    </Stack.Navigator>
  );
}
