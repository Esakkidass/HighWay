import React, { useEffect, useState } from 'react';
import { Modal, Button, Text, VStack, HStack, Box, Divider } from 'native-base';
import { Image, SafeAreaView, ScrollView, ToastAndroid } from 'react-native';
import parkedVehicleView from '../../apis/parkedVehiclesView';
import LoadingOverlay from '../LoadingOverlay';
import helmetSeatBeltView from '../../apis/helmetSeatBeltView';
import overSpeedCatcherView from '../../apis/OverSpeedCatcherView';

interface Vehicle {
  //   vName: string;
  //   vType: string;
  //   vNumber: string;
  //   vColor: string;
  //   vDestination: string;
  //   direction: string;
  //   driverName: string;
  //   dlNumber: string;
  //   driverNumber: string;
  //   actionTaken?: string;
  //   echallandetails?: string;
  //   indate: string;
  //   geoLat: string | number;
  //   geoLon: string | number;
  //   carImg?: string;
  //   driverImg?: string;
  geoLat?: string;
  geoLon?: string;
  direction?: number;
  sosid?: string;
  vType?: string;
  echallandetails?: string;
  vName?: string;
  vNumber?: string;
  vColor?: string;
  driverName?: string;
  dlNumber?: string;
  driverNumber?: string;
  vDestination?: string;
  actionTaken?: string;
  carImg?: string;
  driverImg?: string;
}

interface Props {
  OverSpeedshowCatcherModal: boolean;
  setOverSpeedshowCatcherModal: (value: boolean) => void;
  id?: string | number;
}

const OverSpeedshowCatcherModal: React.FC<Props> = ({ OverSpeedshowCatcherModal, setOverSpeedshowCatcherModal, id }) => {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (id) {
      fetchVehicleById(id);
    } else {
      // ToastAndroid.show('Vehicle ID is missing', ToastAndroid.SHORT);
      setIsLoading(false);
      setVehicle(null);
    }
  }, [id]);

  const fetchVehicleById = async (vehicleId: string | number) => {
    setIsLoading(true);
    try {
      const [status, res] = await overSpeedCatcherView(String(vehicleId));
      const vehicleData = Array.isArray(res.data.list) ? res.data.list[0] : res.data.list;
      // console.log('Extracted Vehicle Data:', vehicleData);
      if (status === 200 && res.success) {
        setVehicle(vehicleData);
      } else {
        setVehicle(null);
        ToastAndroid.show('No vehicle data found', ToastAndroid.SHORT);
      }
    } catch (error) {
      ToastAndroid.show(`${error}`, ToastAndroid.SHORT);
      setVehicle(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={OverSpeedshowCatcherModal} onClose={() => setOverSpeedshowCatcherModal(false)} avoidKeyboard>
      <Modal.Content maxWidth="100%" width="90%" maxHeight="80%">
        <Modal.CloseButton />
        <Modal.Header>Over Speed Catcher page</Modal.Header>
        <Modal.Body p={0}>
          <SafeAreaView style={{ flex: 1 }}>
            {isLoading ? (
              <LoadingOverlay isLoading={isLoading} label="Fetching parked vehicle..." />
            ) : vehicle ? (
              <ScrollView contentContainerStyle={{ padding: 16 }}>
                <Box>
                  <Text
                    fontSize="lg"
                    textAlign="center"
                    style={{ fontFamily: 'Poppins-SemiBold', marginBottom: 12 }}
                  >
                    {vehicle.vName} ({vehicle.vType})
                  </Text>

                  <VStack space={3}>
                    {[
                      { label: 'Registration No', value: vehicle.vNumber },
                      { label: 'Color', value: vehicle.vColor },
                      { label: 'Destination', value: vehicle.vDestination },
                      { label: 'Direction', value: vehicle.direction },
                      { label: 'Driver Name', value: vehicle.driverName },
                      { label: 'DL Number', value: vehicle.dlNumber },
                      { label: 'Contact', value: vehicle.driverNumber },
                      { label: 'Action Taken', value: vehicle.actionTaken || 'N/A' },
                      { label: 'E-Challan', value: vehicle.echallandetails || 'N/A' },
                      { label: 'Date', value: vehicle.indate },
                      {
                        label: 'Location',
                        value: `${vehicle.geoLat}, ${vehicle.geoLon}`,
                        isLongText: true,
                      },
                    ].map(({ label, value, isLongText }, idx) => (
                      <React.Fragment key={idx}>
                        <HStack justifyContent="space-between" alignItems="center">
                          <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{label}:</Text>
                          <Text
                            style={{
                              fontFamily: 'Poppins-SemiBold',
                              flexShrink: 1,
                              flexWrap: 'wrap',
                              maxWidth: '65%',
                              textAlign: 'right',
                            }}
                            numberOfLines={isLongText ? undefined : 1}
                            ellipsizeMode={isLongText ? 'tail' : 'middle'}
                          >
                            {value}
                          </Text>
                        </HStack>
                        <Divider />
                      </React.Fragment>
                    ))}

                    {(vehicle.carImg || vehicle.driverImg) && (
                      <HStack justifyContent="space-around" alignItems="center" mt={6}>
                        {vehicle.carImg && (
                          <VStack alignItems="center" space={2}>
                            <Text bold>Car Image</Text>
                            <Image
                              source={{ uri: vehicle.carImg }}
                              alt="Car Image"
                              style={{
                                width: 150,
                                height: 150,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: '#ccc',
                              }}
                            />
                          </VStack>
                        )}

                        {vehicle.driverImg && (
                          <VStack alignItems="center" space={2}>
                            <Text bold>Driver Image</Text>
                            <Image
                              source={{ uri: vehicle.driverImg }}
                              alt="Driver Image"
                              style={{
                                width: 150,
                                height: 150,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: '#ccc',
                              }}
                            />
                          </VStack>
                        )}
                      </HStack>
                    )}
                  </VStack>
                </Box>
              </ScrollView>
            ) : (
              <Box flex={1} justifyContent="center" alignItems="center">
                <Text>No vehicle data available.</Text>
              </Box>
            )}
          </SafeAreaView>
        </Modal.Body>
        <Modal.Footer>
          <HStack justifyContent="flex-end" px={4} py={2}>
            <HStack justifyContent="flex-end" px={4} py={2}>
              <Button
                colorScheme="primary"
                bg="primary.0"
                ml="auto"
                borderRadius={10}
                width={100}
                onPress={() => setOverSpeedshowCatcherModal(false)}    // fixed width in pixels
                // fixed height in pixels
                _text={{ fontFamily: 'Poppins-SemiBold', color: 'white', fontSize: 12 }}
              >
                Cancel
              </Button>

            </HStack>

          </HStack>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
};

export default OverSpeedshowCatcherModal;
