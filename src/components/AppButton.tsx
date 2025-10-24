import React from 'react';
import { Button } from 'react-native-paper';

export default function AppButton({label,onPress,mode='contained',style}:{label:string,onPress:()=>void,mode?:'text'|'contained'|'outlined',style?:any}){
  return (
    <Button mode={mode} onPress={onPress} style={[{borderRadius:12,marginVertical:8},style]}>
      {label}
    </Button>
  );
}
