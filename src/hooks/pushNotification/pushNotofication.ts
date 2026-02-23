import {useState, useRef} from 'react';
import {Animated} from 'react-native';

const usePushNotification = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [color, setColor] = useState<string>('red');
  const slideAnim = useRef(new Animated.Value(100)).current;

  const showNotification = (msg: string, bgColor: string = 'red') => {
    setMessage(msg);
    setColor(bgColor);

       Animated.timing(slideAnim, {
         toValue: 0,
         duration: 950,
         useNativeDriver: true,
       }).start();

       setTimeout(() => {
         Animated.timing(slideAnim, {
           toValue: 100,
           duration: 1700,
           useNativeDriver: true,
         }).start(() => setMessage(''));
       }, 3000);
  };

  return {message, color, slideAnim, showNotification};
};

export default usePushNotification;
