// src/screens/Auth/SignUpMember.tsx
import React from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigation } from '@react-navigation/native';

const MemberSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid').required('Required'),
  password: Yup.string().min(6).required('Required'),
  uniqueCollegeKey: Yup.string().required('Required'),
});

export default function SignUpMember(){
  const nav = useNavigation();
  return (
    <View style={{flex:1,padding:16}}>
      <Formik
        initialValues={{ name:'', email:'', password:'', uniqueCollegeKey:'' }}
        validationSchema={MemberSchema}
        onSubmit={async (values)=>{
          try{
            // validate uniqueCollegeKey with server: POST /auth/validate-college-key
            // if valid -> create user in Firebase Auth and user doc with role 'member'
            Alert.alert('Info','Member signup flow would proceed (stub)');
          }catch(err){
            Alert.alert('Error','Failed to sign up');
          }
        }}
      >{({handleChange, handleSubmit, values})=> (
        <>
          <TextInput placeholder="Full name" value={values.name} onChangeText={handleChange('name')} style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="Email" value={values.email} onChangeText={handleChange('email')} keyboardType="email-address" style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="Password" value={values.password} onChangeText={handleChange('password')} secureTextEntry style={{borderWidth:1,padding:8,marginBottom:8}} />
          <TextInput placeholder="Unique College Key" value={values.uniqueCollegeKey} onChangeText={handleChange('uniqueCollegeKey')} style={{borderWidth:1,padding:8,marginBottom:8}} />
          <Button title="Sign up" onPress={handleSubmit as any} />
        </>
      )}</Formik>
    </View>
  );
}
