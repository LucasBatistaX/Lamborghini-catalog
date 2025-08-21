import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E20',
    width:'100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraBox:{
    position:'relative',
    width:350,
    height:'90%',
    overflow:'hidden',
    borderWidth: 2,
    borderColor:'#fff',
    borderRadius:10
  },
  triangleCorner:{
    position:'absolute',
    width:0,
    height:0,
    borderStyle:'solid',
    borderTopWidth: 20,
    borderTopColor:'white',
    borderRightWidth: 20,
    borderRightColor: 'transparent'
  },
  topRight:{
    top:0,
    right:0,
    transform:[{rotate:'90deg'}]
  },
    BottomLeft:{
    bottom:0,
    left:0,
    transform:[{rotate:'-90deg'}]
  },
    BottomRight:{
    bottom:0,
    right:0,
    transform:[{rotate:'180deg'}]
  }
});