import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';


export const checkUser = async (inputData:any) => {
    const userData = await AsyncStorage.getItem('userData');

    const parsedUserData = userData ? JSON.parse(userData): null;

    if(parsedUserData && parsedUserData){
            if(parsedUserData.email == inputData.email && parsedUserData.password == inputData.password){
                console.log('logged in successfully');
            }else{
                console.log('login failed : Invailid credentials');
                return false;
            }
    }else{
        console.log('no userData found');
        return false;
    }
    return true;
}

export const getNotes = async () => {
    try {
      const notes = await AsyncStorage.getItem('notes');
  
      if (notes !== null) {
        const parsedNotes = JSON.parse(notes);
        
        if (Array.isArray(parsedNotes)) {   
            return parsedNotes;
          } else {
            console.error("Stored notes are not in the expected array format.");
            return []; 
          }
      } else {
        console.log("No notes available");
        return [];
      }
    } catch (error) {
      console.error('Error retrieving notes:', error);
      return []; 
    }
  };

  export const taostConfig = {
    success: (props: any) => (
      <BaseToast
        {...props}
        style={{ borderLeftColor: '#669bbc' }}
        text1Style={{
          fontSize: 15,
          fontWeight: '400',
        }}
      />
    ),
  }

  export const currentDate = () =>{
    const date = new Date();

    const month = date.getMonth();
    const currentDate = date.getDate();
    const year = date.getFullYear();

    let formatedDate = `${currentDate}-${month}-${year}`;
    return formatedDate;
  }