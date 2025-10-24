import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { createClub } from '../../api/memberApi';

export default function CreateClub(){
  const [name,setName] = useState('');
  const [desc,setDesc] = useState('');

  async function handleSubmit(){
    await createClub(name,desc);
    Alert.alert('Submitted for approval');
  }

  return (
    <View style={{flex:1,padding:16}}>
      <TextInput placeholder="Club Name" style={{borderWidth:1,marginBottom:8,padding:8}} value={name} onChangeText={setName} />
      <TextInput placeholder="Description" style={{borderWidth:1,marginBottom:8,padding:8}} value={desc} onChangeText={setDesc} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
