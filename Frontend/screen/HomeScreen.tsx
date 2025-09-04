// Only import react-native-gesture-handler on native platforms
import 'react-native-gesture-handler';
import { Button, FlatList, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import WelcomeScreen from './WelcomeScreen';
import Search from '@/component/Search';
import Products from '@/component/Products';



const HomeScreen = () => {
  return (
   
   
    <View style={{flex:1}}>
      <View>
        
      
         <Products/>
      </View>
      

    </View>

  )
}

export default HomeScreen

const styles = StyleSheet.create({})