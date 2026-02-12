import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native'

export default function add(){
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [allSnack, setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    }, [])

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
    }

    async function addSnack() {
        const snack = {
            snackName :name,
            snackPrice :price
        }
        console.log(snack)

        const newSnack = [...allSnack, snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))

        setName("")
        setPrice("")
    }

    return(
        <View>
            <Text>เพิ่มข้อมูล {name} {price}</Text>
            <TextInput style={myStyle.i} value={name} onChangeText={setName}/>
            <TextInput style={myStyle.i} value={price} onChangeText={setPrice}/>

            <TouchableOpacity onPress={addSnack}>
                <Text>บันทึก</Text>
            </TouchableOpacity>
            
        </View>
    )
}

const myStyle = StyleSheet.create({
    i:{
        width:"80%",
        borderWidth:1
    }
})
