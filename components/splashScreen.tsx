import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'

const SplashScreen = ({navigation}: any) => {
    useEffect(()=>{
        setTimeout(()=>{
            navigation.navigate('Notes');
        },3000);
    })
  return (
    <View style={{flex:1, justifyContent:'center' , alignItems: 'center', backgroundColor:'#fff'}}>
        <Image style={{height:120, width:120}} source={require('../AppIconImage.png')}/>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({})