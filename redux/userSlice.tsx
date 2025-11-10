import {createSlice} from '@reduxjs/toolkit';

export interface userState {
  user: {
    username: string;
    email: string;
    password: string;
    isLoggedIn: boolean;
  };
  Loading: boolean;
  error: string;

}

const initialState: userState = {
    user:{
        username: '',
        email: '',
        password: '',
        isLoggedIn:true,
    },
  Loading: false,
  error: '',
 
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    Login: (state) => {
      state.user.isLoggedIn = true;
    },
    setLoginState: (state , action)=>{
      state.user.isLoggedIn  = action.payload;  
    },
    SignUp: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const {Login, SignUp ,setLoginState} = userSlice.actions;

export default userSlice.reducer;
