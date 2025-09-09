import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    justifyContent: 'center'
  },
  cameraBox: {
    position: "relative",
    borderWidth: 2.5,
    borderColor: '#FFF',
    borderRadius: 10,
    height: '90%',
    width: 350,
    overflow: 'hidden'
  },
  triangleCorner: {
    position: "absolute",
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopWidth: 25,
    borderTopColor: '#FFF',
    borderRightWidth: 50,
    borderRightColor: 'transparent',

  }, topRight: {
    transform: [{ scaleX: -1 }],
    top: 0,
    right: 0,
  }, bottomRight: {
    transform: [{ rotate: '180deg' }],
    bottom: 0,
    right: 0,
  }, bottomLeft: {
    transform: [{ scaleY: -1 }],
    bottom: 0,
    left: 0,
  }
});