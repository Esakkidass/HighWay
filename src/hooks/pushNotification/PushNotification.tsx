import React from 'react';
import { Text, Animated, StyleSheet, Dimensions } from 'react-native';
const { width  } = Dimensions.get('window');
interface PushNotificationProps {
  message: string | null;
  color: string;
  slideAnim: Animated.Value;
}

const PushNotification: React.FC<PushNotificationProps> = ({
  message,
  color,
  slideAnim,
}) => {
  if (!message) { return null; }

  return (
    <Animated.View
      style={[
        styles.errorCard,
        { backgroundColor: color, transform: [{ translateX: slideAnim }], maxWidth: width * 0.9 },
      ]}>
 <Text style={[styles.errorText]}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  errorCard: {
    position: 'absolute',
    top: 0,
    left: '5%',
    right: '5%',
    padding: 12,
    borderRadius: 10,
    zIndex: 1000,
    elevation: 5,
  },
  errorText: {
    color: 'white',
    fontSize: width * 0.030,
    fontFamily: 'Poppins-SemiBold',
    textAlign:'center',
  },

});

export default PushNotification;
