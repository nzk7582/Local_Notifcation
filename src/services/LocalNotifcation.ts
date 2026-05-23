import notifee, { AndroidImportance, TriggerType } from '@notifee/react-native';

export async function intiNotification () {
    await notifee.requestPermission();
    await notifee.createChannel({
        id:'default',
        name:"default",
        importance:AndroidImportance.HIGH
    })
}

export async function showLocalNotifcation (){
    await notifee.displayNotification({
        title:'App Stack Eng',
        body:'Hello how are you',
        android:{
            channelId:'default',
            smallIcon:"ic_launcher"
        }
    })
}


export async function timerNotifcation () {
    await notifee.createTriggerNotification({
        title:'My App Notification',
        body:'hello your time is come',
        android:{
            channelId:'default'
        }
    },

{

    type:TriggerType.TIMESTAMP,
    timestamp: Date.now() + 100
}
)
    
}