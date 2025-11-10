import { StyleSheet , Text, View} from 'react-native'
import React from 'react';
import SignUpForm from './SignUpForm';

const SignUp = ({navigation}:any) => {
  return (
    <View style={styles.container}>
        <Text style={styles.heading}>Create an account</Text>
        <SignUpForm navigation={navigation}/>
        <View style={styles.line}></View>
        <View style={styles.bottomText}>
        <Text style={{color:'black'}}>Already have an account?</Text>
        <Text style={{color:'blue'}} onPress={()=> navigation.navigate('Login')}>Login</Text>
      </View>
    </View>
  )
}

export default SignUp;

const styles = StyleSheet.create({
    container:{
         justifyContent:'center',
         padding:20, 
         color:'black'  
    },
    heading:{
        fontSize:20,
        textAlign:'center',
        fontWeight:'bold', 
        color:'black', 
        marginBottom:20         
    },
    bottomText:{
      flexDirection: 'row',
      color:'black',
    },
    line: {
      borderBottomColor: 'black', 
      borderBottomWidth: 1,
      marginVertical: 10, 
      color:'black'
    },
})