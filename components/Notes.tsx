import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../redux/store';
import NotesModal from './NotesModal';
import {handleAction} from '../redux/commonSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getNotes} from '../redux/actions';
import {FlatList} from 'react-native';
import NotesCard from './NotesCard';
import {
  createNote,
  deleteNoteAction,
  fetchNote,
  updateNoteAction,
} from '../redux/noteSlice';
import Toast from 'react-native-toast-message';
import {Login, SignUp, setLoginState} from '../redux/userSlice';

const Notes = ({navigation}: any) => {
  const isLoggedIn = useSelector(
    (state: RootState) => state.User.user.isLoggedIn,
  );
  const openInput = useSelector((state: RootState) => state.common.openInput);
  const notesFromStore = useSelector((state: RootState) => state.note.notes);
  const [editingNote, setEditingNote] = useState('');

  const dispatch = useDispatch();

  const openModal = () => {
    setEditingNote('');
    dispatch(handleAction(true));
  };

  const deleteNotes = async () => {
    await AsyncStorage.removeItem('userData');
  };

  const fetchNotes = async () => {
    const retrievedNotes = await getNotes();
    dispatch(fetchNote(retrievedNotes));
  };

  const checkUser = async () => {
    const user = await AsyncStorage.getItem('userData');
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser && parsedUser.isLoggedIn) {
        dispatch(setLoginState(parsedUser.isLoggedIn));
      }
    } else {
      dispatch(setLoginState(false));
    }
  };

  const handleUpdate = (item: any) => {
    setEditingNote(item);
    dispatch(handleAction(true));
  };

  const deleteNote = async (item: any) => {
    const notes = await getNotes();
    const updatedNotes = notes.filter(content => content.id !== item.id);
    await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
    dispatch(deleteNoteAction(item));
    Toast.show({
      type: 'success',
      text1: 'Note Deleted Successfuly',
      visibilityTime: 2000,
    });
  };

  const handleDelete = async (item: any) => {
    deleteNote(item);
  };

  const longPress = (item: any) => {
    Alert.alert(
      'delete confirmation',
      'Are sure you want to delete this note',
      [
        {
          text: 'cancle',
          style: 'cancel',
        },
        {
          text: 'delete',
          style: 'default',
          onPress: () => handleDelete(item),
        },
      ],
    );
  };

  useEffect(() => {
    fetchNotes();
  }, [updateNoteAction, createNote, deleteNoteAction]);

  useEffect(() => {
    fetchNotes();
    checkUser();
  }, [Login, SignUp, setLoginState]);

  useEffect(() => {
    checkUser();
  }, []);

  return (
    <>
      {isLoggedIn ? (
        openInput ? (
          <>
            {editingNote ? (
              <NotesModal initialNote={editingNote} mode="update" />
            ) : (
              <NotesModal mode="add" />
            )}
          </>
        ) : (
          <View>
            <TouchableOpacity style={styles.button} onPress={() => openModal()}>
              <Text style={styles.buttonText}>Add Note</Text>
            </TouchableOpacity>
            <FlatList
              data={notesFromStore}
              renderItem={({item}) => (
                <NotesCard
                  note={item}
                  onTouchStart={() => handleUpdate(item)}
                  onLongTouch={() => longPress(item)}
                />
              )}
              numColumns={2}
              contentContainerStyle={{
                justifyContent: 'space-between',
                paddingHorizontal: 10,
              }}
              scrollEnabled
            />
          </View>
        )
      ) : (
        <View style={styles.loginAlert}>
          <Text style={{fontSize: 18, marginBottom: 10, color: 'black'}}>
            please login first
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#669bbc',
              paddingHorizontal: 100,
              paddingVertical: 10,
              borderRadius: 5,
            }}
            onPress={() => navigation.navigate('Login')}>
            <Text style={{color: 'white'}}>Login</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};
export default Notes;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#669bbc',
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 11,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  loginAlert: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
