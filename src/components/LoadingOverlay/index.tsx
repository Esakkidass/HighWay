import { Box, Center, Spinner, Text, useColorMode } from 'native-base';
import { ColorType } from 'native-base/lib/typescript/components/types';
import React from 'react';
import { ColorValue } from 'react-native';

export interface LoadingOverlayProps {
  isLoading: boolean;
  spinnerColor?: ColorType;
  label?: string;
}

export default function Index(props: LoadingOverlayProps) {
  const { colorMode } = useColorMode();
  const isDarkMode = colorMode === 'dark';

  return props.isLoading ? (
    <Center
      zIndex={10}
      top="0"
      left={0}
      right={0}
      bottom={0}
      position="absolute"
      justifyContent="center"
      // bg="rgba(0,0,0,0.5)"
      backgroundColor={'white'}>
      <Box
        h="24"
        bg={isDarkMode ? 'black' : 'white'}
        w="5/6"
        borderRadius="8"
        shadow="1"
        justifyContent="center"
        alignItems="center"
        overflow="hidden">
        <Box justifyContent="center" flex={1} alignItems="center" flexDirection="row">
          <Spinner
            size="lg"
            color={(props.spinnerColor as ColorValue) || (isDarkMode ? 'white' : 'primary.800')}
          />
          <Text px="6" fontSize="md" color={isDarkMode ? 'white' : 'black'}>
            {props.label || 'Loading....'}
          </Text>
        </Box>
      </Box>
    </Center>
  ) : null;
}
