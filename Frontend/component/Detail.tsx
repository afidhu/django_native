import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Detail = ({route}) => {
    const[product_data, setProductData]=useState([])
    const{Id} =route.params

    useEffect(()=>{
    axios
    .get(`http://172.16.245.28:8000/product_detail/${Id}`)
    .then((resp)=>{
        
        setProductData(resp.data)
        console.log(resp.data)
    })
    .catch((err)=>console.log("eoeee at detail"+err))

},[])



  return (
    <View>
      <View style={styles.pv}>
 
                             
                                         <TouchableOpacity style={styles.scro} >
                                       
 
                                                 <View>
                                                     <Image source={{ uri: product_data.image }} style={styles.img} />
 
                                                 </View>
 
 
                                                 <View style={styles.txt} >
                                                     <Text style={styles.t} >{product_data.product_name}</Text>
                                                     <Text style={styles.t} > Price:${product_data.price}</Text>
                                                 </View>
 
 
 
 
 
                                             </TouchableOpacity>
 
                                       
                         </View>
    </View>
  )
}

export default Detail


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
        width: 270,
        height: 270,
        backgroundColor: 'white',
        elevation: 20,
        borderRadius: 20,
        borderWidth: 2,
        justifyContent: 'space-around',
        margin: 'auto',
        marginHorizontal: 10,
        marginVertical:30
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
        fontWeight: 'bold'
    }
})