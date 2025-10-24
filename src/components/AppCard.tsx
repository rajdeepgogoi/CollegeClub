import React from 'react';
import { Card, Text } from 'react-native-paper';

export default function AppCard({title,subtitle,children}:{title:string,subtitle?:string,children?:React.ReactNode}){
  return (
    <Card style={{marginVertical:8,borderRadius:16,elevation:2}}>
      <Card.Content>
        <Text variant="titleMedium" style={{fontWeight:'600'}}>{title}</Text>
        {subtitle && <Text variant="bodySmall" style={{color:'#757575'}}>{subtitle}</Text>}
        {children}
      </Card.Content>
    </Card>
  );
}
