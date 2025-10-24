// src/screens/Auth/OTPVerification.tsx
import React from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function OTPVerification(){
  const route: any = useRoute();
  const nav = useNavigation();
  const { tempId, role, signupPayload } = route.params || {};
  const [otp, setOtp] = React.useState('');

  async function submit(){
    try{
      // call server to verify OTP: POST /auth/verify-otp { tempId, otp }
      // on success for admin: server finishes creating college, returns uniqueCollegeKey
      // create Firebase user, user doc with role 'admin' and collegeId
      Alert.alert('Success','OTP verified (stub)');
      nav.navigate('SignIn' as any);
    }catch(err){
      Alert.alert('Error','Invalid OTP');
    }
  }

  return (
    <View style={{flex:1,padding:16,justifyContent:'center'}}>
      <Text style={{fontSize:18,fontWeight:'600',marginBottom:8}}>Enter 6-digit OTP</Text>
      <TextInput value={otp} onChangeText={setOtp} keyboardType="number-pad" placeholder="123456" style={{borderWidth:1,padding:12,marginBottom:12}} />
      <Button title="Verify" onPress={submit} />
      <Text style={{marginTop:12}}>OTP sent to the college email you provided.</Text>
    </View>
  );
}
