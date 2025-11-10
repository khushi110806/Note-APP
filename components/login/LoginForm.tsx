import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {yupResolver} from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {useForm} from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {checkUser} from '../../redux/actions';
import {useDispatch} from 'react-redux';
import {Login} from '../../redux/userSlice';
import Toast from 'react-native-toast-message';

const LoginForm = ({navigation}: any) => {
  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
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
    formState: {errors},
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const handleFormSubmit = async (data: any) => {
    try {
      const result = await checkUser(data);
      if (result) {
        const user = await AsyncStorage.getItem('userData');
        const parsedUser = user ? JSON.parse(user) : null;
        if (parsedUser) {
          console.log(parsedUser);
          parsedUser.isLoggedIn = true;
          await AsyncStorage.setItem('userData', JSON.stringify(parsedUser));
          dispatch(Login());
          Toast.show({
            type: 'success',
            text1: 'loggedin successfuly',
            visibilityTime: 2000,
          });
          setTimeout(() => {
            navigation.navigate('Notes');
          }, 2000);
        } else {
          Alert.alert('User Not Found !');
        }
      } else {
        Alert.alert('user Not Found !');
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Email address</Text>
        <TextInput
          placeholderTextColor={'black'}
          style={styles.input}
          placeholder="Enter email"
          keyboardType="email-address"
          onChangeText={text => setValue('email', text)}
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
          placeholderTextColor={'black'}
          {...register('password')}
          onChangeText={text => setValue('password', text)}
          secureTextEntry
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

export default LoginForm;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  formGroup: {
    marginBottom: 15,
    height: 80,
    color: 'black',
  },
  label: {
    marginBottom: 5,
    fontSize: 16,
    color: 'black',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: 'black',
  },
  button: {
    backgroundColor: '#669bbc',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});
