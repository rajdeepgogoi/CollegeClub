import React from 'react';
import { View, Text, FlatList, Button, Alert } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getPendingClubs, approveClub, rejectClub } from '../../api/adminApi';

export default function PendingClubs(){
  const { data: clubs, refetch } = useQuery({ queryKey:['pendingClubs'], queryFn:getPendingClubs });

  async function handleApprove(id:string){
    await approveClub(id);
    Alert.alert('Success','Club approved');
    refetch();
  }

  async function handleReject(id:string){
    await rejectClub(id);
    Alert.alert('Info','Club rejected');
    refetch();
  }

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:20,fontWeight:'600',marginBottom:12}}>Pending Club Requests</Text>
      <FlatList data={clubs || []} keyExtractor={i=>i.id}
        renderItem={({item})=> (
          <View style={{padding:12,borderWidth:1,borderColor:'#ccc',borderRadius:8,marginBottom:8}}>
            <Text style={{fontSize:16,fontWeight:'500'}}>{item.name}</Text>
            <Text>{item.description}</Text>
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
