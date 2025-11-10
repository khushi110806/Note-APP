import {createSlice} from '@reduxjs/toolkit';

export interface noteState {
  currentNote:object,
  notes:Array<any>,

}

const initialState: noteState = {
    currentNote: {},
    notes:[]
}

export const noteSlice = createSlice({
    name: 'note',
    initialState,
    reducers: {
        fetchNote : (state , action)=>{
            state.notes = action.payload;
        },
        createNote: (state , action) => {
            state.notes.push(action.payload);
        },
        deleteNote: (state , action) => {
            state.currentNote = action.payload;
        },
        updateNoteAction : (state , action) =>{ 
            state.notes = state.notes.map((item)=>{
                if(item.id == action.payload.id){
                    return item = action.payload;
                }
                return item;
            })
        },
        deleteNoteAction : (state, action) => {
            state.notes = state.notes.filter(note=>note.id !== action.payload.id)
        }
    },
  });

  export const {updateNoteAction , deleteNote , createNote , fetchNote , deleteNoteAction} = noteSlice.actions;

  export default noteSlice.reducer;