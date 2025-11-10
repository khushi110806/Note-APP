import {createSlice} from '@reduxjs/toolkit';

export interface commonState {
  openInput : boolean,
}

const initialState: commonState = {
    openInput : false
}

export const commonSlice = createSlice({
    name: 'common',
    initialState,
    reducers: {
      handleAction: (state , action) => {
        state.openInput = action.payload;
      },
    },
  });

  export const {handleAction} = commonSlice.actions;

  export default commonSlice.reducer;