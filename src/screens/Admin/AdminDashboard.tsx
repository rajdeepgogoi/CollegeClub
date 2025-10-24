import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function AdminDashboard(){
  const nav = useNavigation();
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text style={{fontSize:24,fontWeight:'700',marginBottom:24}}>Admin Dashboard</Text>
      <TouchableOpacity onPress={()=>nav.navigate('PendingClubs' as never)} style={{padding:16,backgroundColor:'#1976D2',borderRadius:8,marginBottom:12}}>
        <Text style={{color:'#fff'}}>Review Pending Clubs</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>nav.navigate('PendingEvents' as never)} style={{padding:16,backgroundColor:'#388E3C',borderRadius:8}}>
        <Text style={{color:'#fff'}}>Review Pending Events</Text>
      </TouchableOpacity>
    </View>
  );
}
