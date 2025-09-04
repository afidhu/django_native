import HomeScreen from "@/screen/HomeScreen";
import ProfileSCreen from "@/screen/ProfileSCreen";
import { StackActions } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import SettingScreen from "@/screen/SettingScreen";
import { Image, StyleSheet, TouchableOpacity } from "react-native";
import WelcomeScreen from "@/screen/WelcomeScreen";
import AntDesign from '@expo/vector-icons/AntDesign';
import Detail from "@/component/Detail";


const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


export default function Index() {

function MyStack(){
  return (
    <Stack.Navigator initialRouteName="Welcome">
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Setting" component={SettingScreen} />
    <Stack.Screen name="Home" component={HomeScreen} options={{headerShadowVisible:false}} />
    <Stack.Screen name="Profile" component={ProfileSCreen}    />
    <Stack.Screen name="Detail" component={Detail}    />
  </Stack.Navigator>
  );
}

function MyTabs() {
  return (
    <Tab.Navigator   screenOptions={{
      headerShown:false
    }} >
      <Tab.Screen name="Homes" component={MyStack}
      options={{
        tabBarIcon:()=>(
          <AntDesign name="home" size={24} color="black" />
        )
      }}
      />
      <Tab.Screen name="Profile" component={ProfileSCreen} />
    </Tab.Navigator>
  );
}

function MyDrawer() {
  return (
    <Drawer.Navigator   >
      <Drawer.Screen name="Home" component={MyTabs}
 options={{
  drawerIcon:()=>(
    <AntDesign name="home" size={24} color="black" />
  ),
  headerTitle:'',
        headerStyle:{
        // backgroundColor:'RED'
        },
  
  headerRight:()=>(
    <TouchableOpacity>
      <Image style={allstyl.img} source={require('../assets/images/3.jpg')} />
    </TouchableOpacity>
  )
}} />
      <Drawer.Screen name="Profile" component={ProfileSCreen} />
      <Drawer.Screen name="Setting" component={SettingScreen} 
      options={{
        drawerIcon:()=>(
          <AntDesign name="setting" size={24} color="black" />
        )
      }}
      />
    </Drawer.Navigator>
  );
}

return(
  <MyDrawer/>

)

}



const allstyl=StyleSheet.create({
  img:{
    width:50,
    height:50,
    marginVertical:15,
    marginTop:30,
    borderRadius:20,
  }
})