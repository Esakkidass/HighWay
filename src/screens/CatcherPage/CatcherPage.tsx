import React, { useState } from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import {
  Button,
  FormControl,
  VStack,
  Box,
  Row,
  Text,
  Pressable,
} from 'native-base';
import TextInput from '../../components/TextInput';
import CustomDropDown from '../../components/DropDown';
import { useNavigation } from '@react-navigation/native';
import { Header } from '../../components';

const DriverForm = () => {
  const navigation = useNavigation();
  const [sobrietyResult, setSobrietyResult] = useState<{ id: string; name: string } | null>(null);
  const [actionTaken, setActionTaken] = useState<{ id: string; name: string } | null>(null);
  const [vehicleColor, setVehicleColor] = useState<{ id: string; name: string } | null>(null);

  const [driverName, setDriverName] = useState('');
  const [dlNumber, setDlNumber] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [destination, setDestination] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [designation, setDesignation] = useState('');

  const sobrietyOptions = [
    { id: 'passed', name: 'Passed' },
    { id: 'failed', name: 'Failed' },
    { id: 'not_conducted', name: 'Not Conducted' },
  ];

  const actionOptions = [
    { id: 'warning', name: 'Warning' },
    { id: 'fine', name: 'Fine' },
    { id: 'detained', name: 'Detained' },
  ];

  const vehicleColorOptions = [
    { id: 'red', name: 'Red' },
    { id: 'blue', name: 'Blue' },
    { id: 'green', name: 'Green' },
    { id: 'yellow', name: 'Yellow' },
    { id: 'black', name: 'Black' },
    { id: 'gray', name: 'Gray' },
    { id: 'white', name: 'White' },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <ScrollView
        contentContainerStyle={{ padding: 20, flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <VStack space={4}>
          <FormControl isRequired>
            <TextInput
              maintitle="Driver Name"
              label="Enter driver name"
              value={driverName}
              onChangeText={setDriverName}
              asterisk
            />
          </FormControl>

          <FormControl isRequired>
            <TextInput
              maintitle="Driver DL Number"
              label="Enter DL number"
              value={dlNumber}
              onChangeText={setDlNumber}
              asterisk
            />
          </FormControl>

          <FormControl isRequired>
            <TextInput
              maintitle="Contact Number"
              label="Enter contact number"
              value={contactNumber}
              onChangeText={setContactNumber}
              type="phone-pad"
              asterisk
            />
          </FormControl>

          <FormControl isRequired>
            <TextInput
              maintitle="Destination"
              label="Enter destination"
              value={destination}
              onChangeText={setDestination}
              asterisk
            />
          </FormControl>

          <FormControl isRequired>
            <CustomDropDown
              maintitle="Filed Sobriety Test"
              placeholder="Select"
              listItem={sobrietyOptions}
              onSelect={setSobrietyResult}
              astrict
            />
          </FormControl>

          <FormControl isRequired>
            <CustomDropDown
              maintitle="Action Taken"
              placeholder="Select"
              listItem={actionOptions}
              onSelect={setActionTaken}
              astrict
            />
          </FormControl>

          <FormControl isRequired>
            <CustomDropDown
              maintitle="Sector Direction"
              placeholder="Select"
              listItem={actionOptions}
              onSelect={setActionTaken}
              astrict
            />
          </FormControl>
          <FormControl isRequired>
              <Box px={2}>
                <TextInput
                  maintitle="Vehicle Destination"
                  label="Enter designation"
                  value={designation}
                  onChangeText={setDesignation}
                  asterisk
                />
              </Box>
            </FormControl>
          <Row justifyContent="space-between" space={4} mt={4}>
            <FormControl flex={1} isRequired>
              <TextInput
                maintitle="Upload Photo of the Vehicle"
                label="Tap to upload"
                value=""
                onChangeText={() => {}}
                freeze
              />
            </FormControl>

            <FormControl flex={1} isRequired>
              <TextInput
                maintitle="Upload Photo of the Driver"
                label="Tap to upload"
                value=""
                onChangeText={() => {}}
                freeze
              />
            </FormControl>
          </Row>

          <FormControl isRequired>
            <CustomDropDown
              maintitle="Vehicle Type"
              placeholder="Select"
              listItem={actionOptions}
              onSelect={setActionTaken}
              astrict
            />
          </FormControl>

          <FormControl isRequired>
            <CustomDropDown
              maintitle="Vehicle Name"
              placeholder="Select"
              listItem={actionOptions}
              onSelect={setActionTaken}
              astrict
            />
          </FormControl>

          <FormControl isRequired>
            <TextInput
              maintitle="Vehicle Number"
              label="Enter vehicle number"
              value={vehicleNumber}
              onChangeText={setVehicleNumber}
              asterisk
            />
          </FormControl>

          <FormControl isRequired>
            <CustomDropDown
              maintitle="Vehicle Color"
              placeholder="Select"
              listItem={vehicleColorOptions}
              onSelect={setVehicleColor}
              astrict
            />
          </FormControl>

          <Row justifyContent="space-between" mt={5}>
            <Button
              variant="outline"
              colorScheme="primary"
              bg="primary.0"
              onPress={() => navigation.goBack()}
              flex={1}
              mr={2}
            >
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Cancel</Text>
            </Button>
            <Button
              colorScheme="primary"
              bg="primary.0"
              onPress={() => navigation.navigate('CatcherPage')}
              flex={1}
              ml={2}
            >
              <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Submit</Text>
            </Button>
          </Row>

          <Pressable onPress={() => navigation.navigate('VehicleView')} mt={6}>
            <Text fontSize="lg" bold textAlign="center">
              View List
            </Text>
          </Pressable>
        </VStack>
        <Box height={20} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default DriverForm;
