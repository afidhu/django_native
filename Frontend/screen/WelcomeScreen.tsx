import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'

const WelcomeScreen = ({navigation}) => {
useEffect(()=>{
  setTimeout(()=>{
 navigation.navigate('Home')
  },2000)
})






    // const navigation =useNavigation()
  return (
    <View style={{flex:1, justifyContent:'center', margin:'auto'}} >
      <View>
        <View>
            <TouchableOpacity>
            <Image style={allsty.img} source={require('../assets/images/3.jpg')}  />
            </TouchableOpacity>
        </View>
        <View>
            <TouchableOpacity onPress={()=>navigation.navigate('Home')}  >
                <Text style={allsty.txt} >Get start</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default WelcomeScreen

const allsty = StyleSheet.create({
    img:{
        width:300,
        height:300,
        borderRadius:40,
        borderWidth:2,
        backgroundColor:'white',
        elevation:80,
        marginBottom:9,
        marginTop:0

    },
    txt:{
        backgroundColor:'green',
        width:150,
        justifyContent:'center',
        marginVertical:60,
        marginHorizontal:60,
        borderRadius:10,
        borderWidth:2,
        fontWeight:'bold',
        fontSize:30,
        textAlign:'center'
    }
})