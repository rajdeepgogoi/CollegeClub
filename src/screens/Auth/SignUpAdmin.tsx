// src/screens/Auth/SignUpAdmin.tsx
import React from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as Yup from 'yup';

const AdminSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid').required('Required'),
  password: Yup.string().min(6).required('Required'),
  collegeName: Yup.string().required('Required'),
  collegeEmail: Yup.string().email('Invalid').required('Required'),
});

export default function SignUpAdmin(){
  const nav = useNavigation();
  return (
    <View style={{flex:1,padding:16}}>
      <Formik
        initialValues={{ name:'', email:'', password:'', collegeName:'', collegeEmail:'' }}
        validationSchema={AdminSchema}
        onSubmit={async (values)=>{
          try{
            // call server to create temp admin signup and send OTP to values.collegeEmail or values.email
            // API: POST /auth/admin-signup -> { otpSent: true, tempId }
            nav.navigate('OTPVerification' as any, { tempId: 'TEMP_ID', role:'admin', signupPayload: values });
          }catch(err){
            Alert.alert('Error', 'Failed to start signup');
          }
        }}
      >{({handleChange, handleBlur, handleSubmit, values})=> (
        <>
          <TextInput placeholder="Full name" value={values.name} onChangeText={handleChange('name')} style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="Email" value={values.email} onChangeText={handleChange('email')} keyboardType="email-address" style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="Password" value={values.password} onChangeText={handleChange('password')} secureTextEntry style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="College name" value={values.collegeName} onChangeText={handleChange('collegeName')} style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="College email" value={values.collegeEmail} onChangeText={handleChange('collegeEmail')} keyboardType="email-address" style={{borderWidth:1,padding:8,marginBottom:8}} />
          <Button title="Send OTP" onPress={handleSubmit as any} />
        </>
      )}</Formik>
    </View>
  );
}
