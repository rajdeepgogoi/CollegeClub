import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { getApprovedEvents } from '../../api/memberApi';

export default function MemberHome(){
  const nav = useNavigation();
  const { data: events = [] } = useQuery({ queryKey:['approvedEvents'], queryFn:getApprovedEvents });
  const [selectedDate, setSelectedDate] = useState('');

  const markedDates = events.reduce((acc:any, e:any)=>{
    const date = (e.date || e.startAt || e.startAt).split('T')[0];
    acc[date] = {marked:true, dotColor:'#1976D2'};
    return acc;
  },{});

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:22,fontWeight:'700',marginBottom:8}}>Upcoming Events</Text>

      <Calendar onDayPress={day=>setSelectedDate(day.dateString)} markedDates={markedDates} />

      <FlatList data={events.filter((e:any)=>!selectedDate || (e.date || e.startAt || '').startsWith(selectedDate))}
        keyExtractor={i=>i.id}
        renderItem={({item})=> (
          <TouchableOpacity onPress={()=>nav.navigate('EventDetails' as never, {event:item} as never)}
            style={{padding:12,marginTop:12,borderRadius:8,backgroundColor:'#E3F2FD'}}>
            <Text style={{fontWeight:'600',fontSize:16}}>{item.title}</Text>
            <Text>{new Date(item.date || item.startAt).toLocaleString()}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
