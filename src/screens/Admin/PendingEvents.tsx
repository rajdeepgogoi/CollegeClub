import React from 'react';
import { View, Text, FlatList, Button, Alert } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getPendingEvents, approveEvent, rejectEvent } from '../../api/adminApi';

export default function PendingEvents(){
  const { data: events, refetch } = useQuery({ queryKey:['pendingEvents'], queryFn:getPendingEvents });

  async function handleApprove(id:string){
    await approveEvent(id);
    Alert.alert('Success','Event approved');
    refetch();
  }

  async function handleReject(id:string){
    await rejectEvent(id);
    Alert.alert('Info','Event rejected');
    refetch();
  }

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:20,fontWeight:'600',marginBottom:12}}>Pending Event Requests</Text>
      <FlatList data={events || []} keyExtractor={i=>i.id}
        renderItem={({item})=> (
          <View style={{padding:12,borderWidth:1,borderColor:'#ccc',borderRadius:8,marginBottom:8}}>
            <Text style={{fontSize:16,fontWeight:'500'}}>{item.title}</Text>
            <Text>{item.location}</Text>
            <Text>{new Date(item.startAt || item.date).toLocaleString()}</Text>
            <View style={{flexDirection:'row',marginTop:8,justifyContent:'space-between'}}>
              <Button title="Approve" onPress={()=>handleApprove(item.id)} />
              <Button title="Reject" color="red" onPress={()=>handleReject(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}
