import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import * as Yup from 'yup';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { SignUp } from '../../redux/userSlice';
import Toast from 'react-native-toast-message';


const SignUpForm = ({navigation} : any) => {
  
  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .required('Name is required')
      .min(3, 'Name must be at least 3 characters long'),
    email: Yup.string()
      .required('Email is required')
      .email('Email is not valid'),
    password: Yup.string()
      .required('Password is required')
      .min(8, 'Password must be at least 8 characters long'),
  });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: {errors},
  } = useForm({
    resolver: yupResolver(validationSchema),
  });


  const handleFormSubmit = async (data: any) => {
    const userData = {
      username: data.username,
      email: data.email,
      password: data.password,
      isLoggedIn: false,
    }
    try{
      if(data){
        await AsyncStorage.setItem('userData' , JSON.stringify(userData));
        dispatch(SignUp(userData));
      }else{
        console.log('data is not available');
      }
    }catch(error){
      console.error(error);
    }

    reset();
    Toast.show({
      type: 'success',
      text1: 'signed up successfully',
      visibilityTime:2000,
    });
    setTimeout(()=>{
      navigation.navigate('Login')
    },1000);
  };

  React.useEffect(() => {
    register('username');
    register('email');
    register('password');
  }, [register ]);

  return (
    <View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          onChangeText={text => setValue('username', text)}
          placeholderTextColor={'black'}
        />
        {errors.username && (
          <Text style={{color: 'red'}}>{errors?.username?.message}</Text>
        )}
      </View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Email address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter email"
          keyboardType="email-address"
          onChangeText={text => setValue('email', text)}
          placeholderTextColor={'black'}
        />
        {errors.email && (
          <Text style={{color: 'red'}}>{errors?.email?.message}</Text>
        )}
      </View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Password"
          {...register('password')}
          onChangeText={text => setValue('password', text)}
          secureTextEntry
          placeholderTextColor={'black'}
        />
        {errors.password && (
          <Text style={{color: 'red'}}>{errors?.password?.message}</Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit(handleFormSubmit)}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignUpForm;

const styles = StyleSheet.create({
  formGroup: {
    marginBottom: 15,
    height: 80,
    color:'black',
  },
  label: {
    marginBottom: 5,
    fontSize: 16,
    color:'black'
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
    color:'black',
  },
  button: {
    backgroundColor: '#669bbc',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },


});
