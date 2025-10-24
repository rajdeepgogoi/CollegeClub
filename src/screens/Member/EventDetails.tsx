import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { rsvpEvent } from '../../api/memberApi';

export default function EventDetails(){
  const { params }:any = useRoute();
  const { event } = params;

  async function handleRSVP(){
    await rsvpEvent(event.id);
    Alert.alert('RSVP confirmed!');
  }

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:22,fontWeight:'700'}}>{event.title}</Text>
      <Text>{event.location}</Text>
      <Text>{new Date(event.date || event.startAt).toLocaleString()}</Text>
      <Text style={{marginVertical:12}}>{event.description}</Text>
      <Button title="RSVP" onPress={handleRSVP} />
    </View>
  );
}
