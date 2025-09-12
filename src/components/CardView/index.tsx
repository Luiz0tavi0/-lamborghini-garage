import { Image, View, Text, Button } from 'react-native';
import Logo from './../../../assets/logo.png'
import { styles } from './styles';
import Divider from '../Divider';
import { CAR_ASSETS_BASE_URL } from '../../constants/car';
import BuyButton from '../BuyButton';

const CardView = () => {
    const renderLogoBox = () => {
        return (
            <View style={styles.logoContainer}>
                <Image style={styles.imageLogo} source={Logo} />
            </View>
        )
    }

    const renderCarDetails = () => (
        <View style={{ alignItems: 'center' }}>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>MODEL</Text>
        </View>
    )
    const renderCarImage = () => {
        return (
            <Image style={styles.image}
                source={
                    {
                        uri: `${CAR_ASSETS_BASE_URL}${10}.png`

                    }
                } />
        );
    }
    const renderPriceControl = () => (
        <View style={styles.priceLabelContainer}>
            <Button title='<' color={"#01A6B6"} onPress={() => { }} />
            <Text style={styles.priceLabel}>PREÇO</Text>
            <Button title='>' color={"#01A6B6"} onPress={() => { }} />
        </View>
    )

    return (
        <View style={styles.imageContainer}>
            {renderLogoBox()}
            <Divider />
            {renderCarDetails()}
            {renderCarImage()}
            <Divider />
            <BuyButton />
            {renderPriceControl()}
        </View>
    );
}
export default CardView