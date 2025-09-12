import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';
; import { AntDesign } from "@expo/vector-icons"

const BuyButton = () => {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button}>
                <AntDesign style={styles.icon} name="shoppingcart" size={24} color="#FFF" />
                <Text style={styles.buttonText}>Buy This</Text>
            </TouchableOpacity>
        </View>
    );
}
export default BuyButton