import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { FlatList, ScrollView } from 'react-native-gesture-handler'

const Category = () => {

        const[product_category, setcategoryData]=useState([])

        useEffect(()=>{
        axios
        .get(`http://172.16.245.28:8000/category/`)
        .then((resp)=>{
            
            setcategoryData(resp.data)
            console.log(resp.data)
        })
        .catch((err)=>console.log("eoeee at detail"+err))
    
    },[])
    


  return (
    <View>
    
      <View style={styles.pv}>
    
                                <FlatList
                                     horizontal
                                    data={product_category}
                                    renderItem={({ item }) => {
                                        return (
                                            <ScrollView  >
                                            <TouchableOpacity style={styles.scro}  onPress={()=>navigation.navigate("Detail", {Id:item.id})} >
                                          
                                                    <View style={styles.txt} >
                                                        <Text style={styles.t} >{item.catg_name}</Text>
                                                     
                                                    </View>
    
    
    
    
    
                                                </TouchableOpacity>
    
                                            </ScrollView>
    
    
    
                                        )
                                    }}
                                  
                                />
    
                            </View>
    </View>
  )
}

export default Category

const styles = StyleSheet.create({
    inp: {
        backgroundColor: 'green',
        borderRadius: 10,
        borderWidth: 2,
        width: 300,
        borderColor: "plum"

    },
    item: {
        alignItems: 'center',
        flexDirection: 'row',
        padding: 10,
        alignContent: 'center',
        justifyContent: 'space-between',

    },
    sv: {
        // justifyContent: 'center',
        margin: 'auto',
        // backgroundColor: 'red',
        width: 350,
        marginTop: 2,
        marginBottom: 4,
        backgroundColor: "white",
        color: 'white'

    },
    pv: {
        justifyContent: 'center',
        // backgroundColor:'red',
        alignItems: 'center',

    },
    scro: {
        justifyContent: 'space-between',
        alignItems: 'center'


    },
    img: {
        width: 180,
        height: 140,
        backgroundColor: 'white',
        elevation: 20,
        borderRadius: 20,
        borderWidth: 2,
        justifyContent: 'space-around',
        // margin: 'auto',
        marginHorizontal: 10
    },
    txt: {
        alignItems: 'baseline',
        alignContent: 'space-between',
        marginTop: 5,
        marginBottom: 5

    },
    t: {
        marginTop: 5,
        justifyContent: 'space-between',
        fontSize: 20,
        fontWeight: 'bold',
        padding:10,
        borderRadius:15,
        borderWidth:2,
        alignItems:'center',
        marginHorizontal:10,
        marginBottom:5,
        backgroundColor:'midnightblue',
        color:'white',
        elevation:20
    
        
        
    }
})
