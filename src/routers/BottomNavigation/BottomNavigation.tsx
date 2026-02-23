import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useRef, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColorMode } from 'native-base';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { HomeStack, SettingsStack } from './stacks';
import { colors } from '../../styles';

const Tab = createBottomTabNavigator();

const TabArr = [
  {
    route: 'Home',
    label: 'Home',
    icon: 'home',
    component: HomeStack,
    color: '#00a86b',
    alphaClr: '#ccf2e3',
  },
  {
    route: 'Settings',
    label: 'Settings',
    icon: 'settings',
    component: SettingsStack,
    color: '#665EE0',
    alphaClr: '#e0deff',
  },
];

const TabButton = ({ item, onPress, accessibilityState }: any) => {
  const focused = accessibilityState.selected;
  const viewRef = useRef(null);
  const textViewRef = useRef(null);

  useEffect(() => {
    if (focused) {
      viewRef.current?.animate({ 0: { scale: 0 }, 1: { scale: 1 } });
      textViewRef.current?.animate({ 0: { scale: 0 }, 1: { scale: 1 } });
    } else {
      viewRef.current?.animate({ 0: { scale: 1 }, 1: { scale: 0 } });
      textViewRef.current?.animate({ 0: { scale: 1 }, 1: { scale: 0 } });
    }
  }, [focused]);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={[styles.container, { flex: focused ? 1 : 0.9 }]}
    >
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Animatable.View
          ref={viewRef}
          style={[StyleSheet.absoluteFillObject, { backgroundColor: item.color, borderRadius: 16 }]}
        />
        <View style={[styles.btn, { backgroundColor: focused ? null : item.alphaClr }]}>
          <Icon name={item.icon} size={24} color={focused ? 'white' : item.color} />
          <Animatable.View ref={textViewRef}>
            {focused && (
              <Text style={{ color: 'white', paddingHorizontal: 8, fontWeight: 'bold' }}>
                {item.label}
              </Text>
            )}
          </Animatable.View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function BottomNavigation() {
  const { colorMode } = useColorMode();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colorMode === 'dark' ? '#000' : '#fff' }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            height: 50,
            position: 'absolute',
            borderRadius: 9,
            backgroundColor: colorMode === 'dark' ? '#272729' : '#fff',
            elevation: 8,
          },
        }}
      >
        {TabArr.map((item, index) => (
          <Tab.Screen
            key={index}
            name={item.route}
            component={item.component}
            options={{
              tabBarShowLabel: false,
              tabBarButton: (props) => <TabButton {...props} item={item} />,
            }}
          />
        ))}
      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 12,
  },
});
