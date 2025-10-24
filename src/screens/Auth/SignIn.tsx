// src/screens/Auth/SignIn.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SignIn(){
  const nav = useNavigation();
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text style={{fontSize:24,fontWeight:'700',marginBottom:24}}>CollegeClub</Text>
      <TouchableOpacity onPress={()=>{/* TODO: Google sign-in logic */}} style={{padding:12,backgroundColor:'#4285F4',borderRadius:8}}>
        <Text style={{color:'#fff'}}>Continue with Google</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>nav.navigate('SignUpMember' as any)} style={{marginTop:12}}>
        <Text>Sign up (Member)</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>nav.navigate('SignUpAdmin' as any)} style={{marginTop:6}}>
        <Text>Sign up (Admin)</Text>
      </TouchableOpacity>
    </View>
  );
}
