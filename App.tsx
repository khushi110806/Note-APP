import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {DrawerContentScrollView, DrawerItemList, createDrawerNavigator} from '@react-navigation/drawer';
import Login from './components/login/Login';
import SignUp from './components/signUp/SignUp';
import Notes from './components/Notes';
import {store} from './redux/store';
import {Provider} from 'react-redux';
import Toast from 'react-native-toast-message';
import {taostConfig} from './redux/actions';
import SplashScreen from './components/splashScreen';

function App(): React.JSX.Element {
  const drawer = createDrawerNavigator();

  return (
    <>
     <StatusBar backgroundColor={'#669bbc'}/>
      <Provider store={store}>
        <NavigationContainer>
          <drawer.Navigator initialRouteName="Splash" screenOptions={{drawerActiveBackgroundColor: '#669bbc', drawerActiveTintColor:'white' , drawerType:'front' }}>
            <drawer.Screen
              name="Splash"
              component={SplashScreen}
              options={{
                drawerIcon: ()=>null,
                drawerLabel: ()=>null,
                headerShown: false,
              }}  
            />
            <drawer.Screen name="Login" component={Login} />
            <drawer.Screen name="SignUp" component={SignUp} />
            <drawer.Screen name="Notes" component={Notes} />
          </drawer.Navigator>
        </NavigationContainer>
      </Provider>
      <Toast config={taostConfig} />
    </>
  );
}

const styles = StyleSheet.create({});

export default App;
