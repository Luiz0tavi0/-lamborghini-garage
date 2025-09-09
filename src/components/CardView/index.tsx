import { Image, View, Text } from 'react-native';
import Logo from './../../../assets/logo.png'
import { styles } from './styles';
import Divider from '../Divider';

const CardView = () => {
    const renderLogoBox = () => {
        return (
            <View style={styles.logoContainer}>
                <Image style={styles.imageLogo} source={Logo} />
            </View>
        )
    }

    return (
        <View style={styles.imageContainer}>
            {renderLogoBox()}
            <Divider />
        </View>
    );
}
export default CardView