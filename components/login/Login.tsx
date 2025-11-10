import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LoginForm from './LoginForm'

const Login = ({navigation}: any) => {
  return (
    <View style={styles.container}>
        <Text style={styles.heading}>Login</Text>
    <LoginForm navigation={navigation}/>
    <View style={styles.line}></View>
    <View style={styles.bottomText}>
        <Text style={{color:'black'}}>create an account?</Text>
        <Text style={{color:'blue'}} onPress={()=>navigation.navigate('SignUp')}>sign up</Text>
      </View>
    </View>
  )
}

export default Login;

const styles = StyleSheet.create({
    container:{
        justifyContent:'center',
        padding:20, 
        color:'black',  
   },
   bottomText:{
    flexDirection: 'row',
    
  },
   heading:{
       fontSize:20,
       textAlign:'center',
       fontWeight:'bold',   
       color:'black'        
   },
   line: {
    borderBottomColor: 'black', 
    borderBottomWidth: 1,
    marginVertical: 10, 
  },
})