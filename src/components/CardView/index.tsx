import { Image, View, Text } from 'react-native';
import Logo from './../../../assets/logo.png'
import { styles } from './styles';

const CardView = () => {
    return (
        <View style={styles.imageContainer}>
            <View style={styles.logoContainer}>
                <Image style={styles.imageLogo} source={Logo} />
            </View>
        </View>
    );
}
export default CardView