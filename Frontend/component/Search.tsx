import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'
import axios from 'axios';
import { SlideInRight } from 'react-native-reanimated';

const Search = () => {
    const [searchproduct, setsearchproduct] = useState('')
    const [Optainproduct, setoptainproduct] = useState([])
    // console.log(Optainproduct.price)


    // useEffect(() => {
    //     if (searchproduct.length < 1) {
    //       setoptainproduct([]);
    //       return;
    //     }

    //     const timer = setTimeout(() => {
    //       axios
    //         .get(`http://172.16.245.28:8000/products/`, {
    //           params: { product_name__icontains: searchproduct },
    //         })
    //         .then((resp) => {
    //           setoptainproduct(resp.data);
    //           console.log(resp.data);
    //         })
    //         .catch((err) => console.log("Error to get data: " + err));
    //     }, 500); 
    //     return () => clearTimeout(timer);
    //   }, [searchproduct]);




    /////////////////////////////////// this is alternative///////////////////////

    const searchProductsHanhle = (searchproduct) => {
        if (searchproduct.length < 1) {
            setoptainproduct([])
        }
        else {



            axios
                .get(`http://192.168.6.103:8000/product_search/${searchproduct}`)
                .then((resp) => {
                    if (resp.data.products < 1) {
                        return []
                    }
                    else {


                        setoptainproduct(resp.data.products);
                        console.log(resp.data.products.price);
                    }
                })
                .catch((err) => console.log("Error to get data: " + err));

        }

    }



    useEffect(() => {
        searchProductsHanhle(searchproduct)
    }, [searchproduct])

    return (
        <View >
            <Text>Search</Text>
            <View style={{ marginHorizontal: 100 }} >
                <TextInput style={styles.inp}
                    placeholder='Search product'
                    value={searchproduct}
                    onChangeText={setsearchproduct}
                />
                <TouchableOpacity onPress={() => searchProductsHanhle(searchproduct)} >
                    <Text>search</Text>
                </TouchableOpacity>
            </View>

            <View style={{ marginHorizontal: 100, justifyContent: 'center' }} >
                <Text>RRRRRRRRRRRRRR</Text>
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
            </View>
        </View>
    )
}

export default Search

const styles = StyleSheet.create({
    inp: {
        width: 200,
        backgroundColor: 'green',

    }
})