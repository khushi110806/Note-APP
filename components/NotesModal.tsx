import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {TextInput} from 'react-native';
import {KeyboardAvoidingView} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {handleAction} from '../redux/commonSlice';
import {currentDate, getNotes} from '../redux/actions';
import { createNote, updateNoteAction } from '../redux/noteSlice';
import Toast from 'react-native-toast-message';


interface NotesCardProps {
  initialNote?: any;
  mode:string;
}

const NotesModal:React.FC<NotesCardProps>=({initialNote , mode}) => {
  const [input, setInput] = useState<string>(initialNote || '');
  const dispatch = useDispatch();

  async function generateId() {
    const data = JSON.parse((await AsyncStorage.getItem('notes')) || '[]');

    if (data.length === 0){
      return 1;
    } else {
      const lastItem = data[data.length - 1];
      return lastItem.id ? lastItem.id + 1 : 1;
    }
  }

  const closeInput = (action:boolean) => {
    setInput(' ');
    dispatch(handleAction(action));
  };

  const handleSubmit = async () => {
    const notes = await getNotes();

    if (input.trim()==""){
      dispatch(handleAction(false));
      return;
    }
    else if(mode==='update') {
      const data = {
        id:initialNote.id,
        note: input,
        date: currentDate(),
        updated: true
      }  
      try{
            const updatedNotes = notes.map((note: any)=>{
              if (note.id === initialNote.id){ 
                return {
                  ...note,
                  note: input,
                };
              }
              return note;
            });
            await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
            dispatch(updateNoteAction(data));
            Toast.show({
              type: 'success',
              text1: 'Note updated Successfully',
              visibilityTime:2000,
            });
            setTimeout(()=>{
              dispatch(handleAction(false));
            },2000)
      }catch(e){
        console.log('error while updating note');
      }
    } 
    else {
      const data = {
        note: input,
        id: await generateId(),
        date: currentDate(),
        updated: false,
      };
      try {
        const updatedNotes = [...notes, data];
        await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
        Toast.show({
          type: 'success',
          text1: 'Note created Successfuly',
          visibilityTime:1500,
        });
        dispatch(createNote(data));
        setTimeout(()=>{
          dispatch(handleAction(false));
        },2000)
      } catch (e) {
        console.log('error during storing', e);
      }
    }
  };

  useEffect(()=>{
      if(mode==='update'){
        if(initialNote){
          setInput(initialNote.note);
        }
      }
  },[initialNote]);

  return (
    <>
      <View
        style={{
          backgroundColor: 'white',
          padding: 5,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#669bbc',
            padding: 8,
            paddingHorizontal: 30,
            alignItems: 'center',
            borderRadius: 5,
          }}
          onPress={() => closeInput(false)}>
          <Text style={{color: 'white'}}>⬅Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: '#669bbc',
            padding: 8,
            paddingHorizontal: 30,
            alignItems: 'center',
            borderRadius: 5,
          }}
          onPress={() => handleSubmit()}>
          <Text style={{color: 'white'}}>Save</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <TextInput
          style={styles.textInput}
          placeholder="Type your note here..."
          value={input}
          onChangeText={setInput}
          multiline={true}
          numberOfLines={100}
          textAlignVertical="top"
        />
      </View>
    </>
  );
};

export default NotesModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#669bbc',
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    padding: 30,
  },
  textInput: {
    marginTop: 1,
    borderColor: 'gray',
    backgroundColor: 'white',
    marginLeft: 20,
    marginRight: 20,
    color:'black',
    width:300,
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#669bbc',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
