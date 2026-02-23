/* eslint-disable react-native/no-inline-styles */
import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Linking } from 'react-native';
import { Button } from 'native-base';
import Icon from 'react-native-vector-icons/MaterialIcons';
import useDict from '../../hooks/UseDict';

const { height } = Dimensions.get('window');

const Index = ({ versionInfo }) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const buttonOpacity = useRef(new Animated.Value(1)).current;
  const ln = useDict();
  useEffect(() => {
    Animated.timing(translateY, {
      toValue: height / 2 - height * 0.50,
      duration: 2800,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonOpacity, {
          toValue: 0.5,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(buttonOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [translateY, buttonOpacity]);

  const handleLinkPress = () => {
    const url = 'http://tnrsa.tn.gov.in/apk/highwaypatrol_v1.0.0.apk';
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
      {/* <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
                <Icon name="close" size={28} color="#fff" />
            </TouchableOpacity> */}

      {/* Title */}
      <Text style={{ ...styles.title, fontSize: 23, color: '#FFD700' }}>
        Update Available
      </Text>

      <View style={styles.featuresContainer}>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#fff" />
          <Text style={styles.featureText}>{ln('Optimize the App for Faster Usage.')}</Text>
        </View>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#fff" />
          <Text style={styles.featureText}>{ln('Bug Fixes.')}</Text>
        </View>
        <View style={styles.featureItem}>
          <Icon name="check-circle" size={20} color="#fff" />
          <Text style={styles.featureText}>{ln('Improved user experience.')}</Text>
        </View>
      </View>
      <Text style={{ ...styles.text, fontSize: 17, color: '#fff' }}>
        {ln('Current Version:')} <Text style={{ color: '#FFD700' }}>{versionInfo.version}</Text>
      </Text>
      <Text style={{ ...styles.text, fontSize: 17, color: '#fff', marginBottom: 20 }}>
        {ln('New Version:')} <Text style={{ color: '#FFD700' }}>{versionInfo.newVersion}</Text>
      </Text>

      <Animated.View style={{ opacity: buttonOpacity }}>
        <Button onPress={handleLinkPress} style={styles.button}>
          <Text style={{ color: 'black', fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>
            Update Now
          </Text>
        </Button>
      </Animated.View>


      {/* Note */}
      <Text style={{ ...styles.note, color: '#FFD700', marginTop: 32, fontSize: 12 }}>
        {ln('Note: You will be able to use the app only after the update.')}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '67%',
    backgroundColor: '#2781EB',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  closeIcon: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
  },
  title: {
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 20,
  },
  featuresContainer: {
    marginBottom: 20,
    alignItems: 'flex-start',
    width: '90%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    marginLeft: 13,
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
  },
  text: {
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#fff',
    borderRadius: 13,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  note: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default Index;
