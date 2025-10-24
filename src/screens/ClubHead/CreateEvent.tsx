import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { createEvent } from '../../api/memberApi';

export default function CreateEvent(){
  const [title,setTitle] = useState('');
  const [location,setLocation] = useState('');
  const [date,setDate] = useState('');

  async function handleSubmit(){
    await createEvent(title,location,date);
    Alert.alert('Event request sent to Admin');
  }

  return (
    <View style={{flex:1,padding:16}}>
      <TextInput placeholder="Event Title" style={{borderWidth:1,marginBottom:8,padding:8}} value={title} onChangeText={setTitle} />
      <TextInput placeholder="Location" style={{borderWidth:1,marginBottom:8,padding:8}} value={location} onChangeText={setLocation} />
      <TextInput placeholder="Date (YYYY-MM-DD)" style={{borderWidth:1,marginBottom:8,padding:8}} value={date} onChangeText={setDate} />
      <Button title="Request Approval" onPress={handleSubmit} />
    </View>
  );
}
