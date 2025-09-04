import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { ScrollView } from 'react-native-gesture-handler';
import Category from './Category';
import { useNavigation } from 'expo-router';

const Products = () => {
    const navigation =useNavigation()
    const [allproduct, setAllproduct] = useState([])


    const [searchproduct, setsearchproduct] = useState('')
    const [Optainproduct, setoptainproduct] = useState([])
// console.log(Optainproduct.image)
    useEffect(() => {
        axios
            .get('http://172.16.245.28:8000/products/')
            .then((resp) => {
                setAllproduct(resp.data)
                console.log(resp.data)
            })
            .catch((error) => console.log("error at get data :" + error))
    }, [])




    //  here serach /////////////////////////////////

    const searchProductsHanhle = (searchproduct) => {
        if (searchproduct.length < 1) {
            setoptainproduct([])
        }
        else {



            axios
                .get(`http://172.16.245.28:8000/product_search/${searchproduct}`)
                .then((resp) => {
                    if (resp.data.products < 1) {
                        return []
                    }
                    else {


                        setoptainproduct(resp.data.products);
                        // console.log(resp.data.products.price);
                    }
                })
                .catch((err) => console.log("Error to get data: " + err));

        }

    }



    useEffect(() => {
        searchProductsHanhle(searchproduct)
    }, [searchproduct])




    return (
        <View  >

            <View style={styles.sv} >
                <View style={styles.item} >
                    <TextInput style={styles.inp}
                        placeholder='Search product'
                        value={searchproduct}
                        onChangeText={setsearchproduct}
                    />
                    <TouchableOpacity onPress={() => searchProductsHanhle(searchproduct)} >
                        <FontAwesome5 name="search" size={24} color="black" />
                    </TouchableOpacity>
                </View>

                {/* <View >
                    <FlatList
                        horizontal
                        data={Optainproduct}
                        renderItem={({ item }) => {
                            return (
                                <View >
                                    <Text>{item.product_name}fghjkm</Text>
                                    <Text>{item.price}</Text>
                                </View>
                            )
                        }}
                    />
                </View> */}
            </View>


            <Category />


            {
                Optainproduct.length > 0 ? (


                    <View style={styles.pv}>

                        <FlatList
                            //  horizontal
                            data={Optainproduct}
                            renderItem={({ item }) => {
                                return (
                                    <ScrollView  >
                                        <TouchableOpacity style={styles.scro}  onPress={()=>navigation.navigate("Detail", {Id:item.id})} >

                                            <View>
                                                <Image source={{ uri: item.image }} style={styles.img} />

                                            </View>


                                            <View style={styles.txt} >
                                                <Text style={styles.t} >{item.product_name}</Text>
                                                <Text style={styles.t} > Price:${item.price}</Text>
                                            </View>





                                        </TouchableOpacity>

                                    </ScrollView>



                                )
                            }}
                            numColumns={2}
                        />

                    </View>

                )
                    : (





                        <View style={styles.pv}>

                            <FlatList
                                //  horizontal
                                data={allproduct}
                                renderItem={({ item }) => {
                                    return (
                                        <ScrollView  >
                                        <TouchableOpacity style={styles.scro}  onPress={()=>navigation.navigate("Detail", {Id:item.id})} >
                                      

                                                <View>
                                                    <Image source={{ uri: item.image }} style={styles.img} />

                                                </View>


                                                <View style={styles.txt} >
                                                    <Text style={styles.t} >{item.product_name}</Text>
                                                    <Text style={styles.t} > Price:${item.price}</Text>
                                                </View>





                                            </TouchableOpacity>

                                        </ScrollView>



                                    )
                                }}
                                numColumns={2}
                            />

                        </View>

                    )



            }
        </View>



    )
}

export default Products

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
        fontWeight: 'bold'
    }
})