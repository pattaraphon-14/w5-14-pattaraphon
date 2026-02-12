import {View, Text, FlatList, TouchableOpacity} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'


type Snack = 
    { 
        snackName: string,
        sncakPrice: string
    }

export default function Home(){

    const [allSnack, setAllSnack] = useState<Snack[]>([])

    useEffect(()=>{
        loadSnack()
    }, [allSnack])

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
    }

    async function RemoveSnack(index: number) {
        return async()=>{
            const newSnack = allSnack.filter((_, i) => i !== index)
            setAllSnack(newSnack)
            await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        }
    }

    return(
        <View>
            <Text>หน้าแรก</Text>

            <FlatList
                data={allSnack}
                keyExtractor={(_, i) => i.toString() }
                renderItem={({ item,index }) => (
                    <View>
                        <Text>: {item.snackName.toString()}</Text>
                        <Text>: {item.sncakPrice.toString()}</Text>
                        <TouchableOpacity onPress={()=> RemoveSnack(index)}>
                            <Text style={{color:"red"}}>ลบ</Text>
                        </TouchableOpacity>
                        <Text>-------------------</Text>
                    </View>
                )}

            />
        </View>
    )
}

