import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Modal,
    PermissionsAndroid,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Box, Button, Icon, useColorMode } from 'native-base';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
    launchCamera,
    launchImageLibrary,
    CameraOptions,
    ImageLibraryOptions,
} from 'react-native-image-picker';
import { colors } from '../../styles';

interface UploadButtonWithModalProps {
    onUpload?: (uri: string | null) => void;
    tittle?: string;
    asterisk?: boolean;
     required?: boolean;
}

const UploadButtonWithModal: React.FC<UploadButtonWithModalProps> = ({ onUpload, tittle, required  }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    const requestCameraPermission = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: 'Camera Permission',
                    message: 'App needs access to your camera',
                    buttonPositive: 'OK',
                }
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };

    const handlePick = (
        picker: typeof launchCamera | typeof launchImageLibrary,
        options: CameraOptions | ImageLibraryOptions,
        defaultName: string
    ) => {
        setUploading(true);
        picker(options, response => {
            setUploading(false);
            setModalVisible(false);
            if (response.assets && response.assets.length > 0) {
                const file = response.assets[0];
                const uri = file.uri || '';
                const name = file.fileName || uri.split('/').pop() || defaultName;
                setImageUri(uri);
                setFileName(name);
                if (onUpload && uri) {
                    onUpload(uri);
                }
            }
        });
    };

    const handleGalleryPick = () => {
        const options: ImageLibraryOptions = {
            mediaType: 'photo',
            quality: 0.7,
        };
        handlePick(launchImageLibrary, options, 'Unnamed File');
    };

    const handleCameraPick = async () => {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) { return; }

        const options: CameraOptions = {
            mediaType: 'photo',
            quality: 0.8,
            saveToPhotos: true,
        };
        handlePick(launchCamera, options, 'Captured Photo');
    };

    const handleDelete = () => {
        setImageUri(null);
        setFileName(null);
        if (onUpload) {
            onUpload(null);
        }
    };

    return (
        <Box alignItems="center" mt={4} width={'100%'}>
            {tittle && (
                <Text
                    style={{
                        alignSelf: 'flex-start',
                        fontSize: 12,
                        fontFamily: 'Poppins-SemiBold',
                        color: 'black',
                        marginBottom: 6,
                        marginLeft: 8,
                    }}
                >
                    {tittle}
                </Text>
            )}

            <View style={{ position: 'relative', width: 'auto' }}>
                {required  && (
                    <Text style={styles.asterisk}>*</Text>
                )}
                <Text
                    style={{
                        alignSelf: 'flex-start',
                        fontSize: 10, fontFamily: 'Poppins-Regular',
                        color: 'blue.600',
                        marginLeft: 20,
                    }}
                >
                    Max size of 2MB
                </Text>
                <Button
                    onPress={() => setModalVisible(true)}
                    borderColor={'black'}
                    // borderWidth={2}
                    borderRadius="lg"
                    variant="outline"
                    px={6}
                    py={3}
                    marginBottom={5}
                    leftIcon={
                        <Icon
                            as={MaterialIcons}
                            name="cloud-upload"
                            size="md"
                            color={'blue.600'}
                        />
                    }
                    _text={{
                        fontFamily: 'Poppins-SemiBold',
                        fontSize: 'md',
                        color: 'blue.600',
                    }}
                    bgColor={'white'}
                >
                    Upload
                </Button>

            </View>

            {/* <View style={{ marginTop: 12 }}>
                {uploading ? (
                    <ActivityIndicator size="small" color={'blue.600'} />
                ) : fileName ? (
                    <Text style={[styles.fileName, { color: '#3A59D1' }]}>📎 {fileName}</Text>
                ) : null}
            </View> */}

            {imageUri && (
                <View style={styles.imagePreviewContainer}>
                    <Image
                        source={{ uri: imageUri }}
                        style={styles.previewImage}
                        resizeMode="cover"
                    />
                    <TouchableOpacity style={styles.deleteIcon} onPress={handleDelete}>
                        <Text style={styles.deleteText}>✕</Text>
                    </TouchableOpacity>
                </View>
            )}

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View
                        style={[
                            styles.modalContainer,
                            { backgroundColor: 'white' },
                        ]}
                    >
                        <Text
                            style={[
                                styles.modalTitle,
                                { color: 'black' },
                            ]}
                        >
                            Select Upload Option
                        </Text>

                        <TouchableOpacity style={styles.optionButton} onPress={handleGalleryPick}>
                            <MaterialIcons name="photo-library" size={24} color="blue" />
                            <Text style={styles.optionText}>Upload from Gallery</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.optionButton} onPress={handleCameraPick}>
                            <MaterialIcons name="photo-camera" size={24} color="blue" />
                            <Text style={styles.optionText}>Capture with Camera</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setModalVisible(false)}
                            style={styles.cancelButton}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </Box>
    );
};

export default UploadButtonWithModal;

const styles = StyleSheet.create({
    fileName: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    asterisk: {
        position: 'absolute',
        top: -20,
        right: -8,
        color: 'red',
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalContainer: {
        width: '85%',
        padding: 20,
        borderRadius: 10,
        elevation: 5,
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 18,
        fontFamily: 'Poppins-SemiBold',
        marginBottom: 20,
    },
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E3F2FD',
        padding: 10,
        borderRadius: 8,
        marginVertical: 10,
        width: '100%',
    },
    optionText: {
        marginLeft: 10,
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        color: '#0D47A1',
    },
    cancelButton: {
        marginTop: 20,
    },
    cancelText: {
        color: 'red',
        fontSize: 16,
        fontWeight: '600',
    },
    imagePreviewContainer: {
        marginTop: 10,
        position: 'relative',
        width: 100,
        height: 100,
        marginBottom: 20,
    },
    previewImage: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
    },
    deleteIcon: {
        position: 'absolute',
        top: -10,
        right: -10,
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 5,
        paddingVertical: 2,
        elevation: 3,
    },
    deleteText: {
        color: 'red',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
