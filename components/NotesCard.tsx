import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';

const NotesCard = ({note, onTouchStart, onLongTouch}: any) => {
  return (
    <>
      <View style={styles.main}>
        <TouchableOpacity onLongPress={onLongTouch} onPress={onTouchStart}>
          <View style={styles.card}>
            <Text style={{color: 'white', marginLeft: 5}}>{note.note}</Text>
          </View>
        </TouchableOpacity>
        <Text style={{marginLeft:50 , color:'black'}}>
          {note.date}
        </Text>
      </View>
    </>
  );
};

export default NotesCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#669bbc',
    margin: 8,
    padding: 10,
    height: 250,
    width: 170,
  },
  main:{
    flex:1,
    flexDirection:'column',
  },
  created:{
      marginLeft:50,
      color:'black'
  },
  updated: {
      marginLeft:5,
      color:'black'
  }
});
