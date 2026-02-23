/* eslint-disable prettier/prettier */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from 'native-base';

const DataNotFound = ({ message = "No data found." }) => {
  return (
    <View style={styles.container}>
      {/* Optional Icon */}
      {/* <Icon name="alert-circle" type="Feather" style={styles.icon} /> */}
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default DataNotFound;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  icon: {
    fontSize: 50,
    color: '#aaa',
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    color: '#777',
    textAlign: 'center',
  },
});
