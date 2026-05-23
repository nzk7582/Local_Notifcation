import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import { intiNotification, showLocalNotifcation, timerNotifcation } from './src/services/LocalNotifcation'

const App = () => {

  useEffect(()=>{

intiNotification()

  },[])

  const showNotife = () =>{
    showLocalNotifcation()
  }

  const timeShowNotif = () =>{
    timerNotifcation()
  }


  return (
    <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontSize:32,fontWeight:'700'}}>Local Notifications</Text>

      <TouchableOpacity onPress={()=>showNotife()}>
        <Text>Show Notification</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>timeShowNotif()}>
        <Text>Timer Notification</Text>
      </TouchableOpacity>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})