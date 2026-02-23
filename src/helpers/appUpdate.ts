// /* eslint-disable prettier/prettier */
// import { Alert, Platform } from 'react-native';
// import RNFS from 'react-native-fs';
// import config from '../config';
// import { requestStoragePermission } from '../permissions/storage';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import FileViewer from 'react-native-file-viewer';

// /**
//  * Custom hook to request storage permission on mount.
//  */
// const checkAndRequestStoragePermission = async () => {
// 	try {
// 		const isPermissionGranted = await requestStoragePermission();
// 		return isPermissionGranted;
// 	} catch (error) {
// 		console.error('Failed to request storage permission:', error);
// 		return false;
// 	}
// };
// checkAndRequestStoragePermission();

// /**
//  * Compares two version strings.
//  * @param {string} currentVersion - The current version of the app.
//  * @param {string} latestVersion - The latest version available.
//  * @returns {number} - Returns -1 if currentVersion is older, 1 if newer, or 0 if equal.
//  */
// function compareVersions(currentVersion: string, latestVersion: string): number {
// 	const parts1 = currentVersion.split('.').map(Number);
// 	const parts2 = latestVersion.split('.').map(Number);

// 	for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
// 		const part1 = parts1[i] || 0;
// 		const part2 = parts2[i] || 0;

// 		if (part1 < part2) { return -1; }
// 		if (part1 > part2) { return 1; }
// 	}

// 	return 0;
// }

// /**
//  * Downloads and installs the APK from the given URL.
//  * @param {string} downloadUrl - The URL to download the APK from.
//  */

// const downloadAndInstallApk = async (downloadUrl: string, latestVersion: string, setIsInstalling: (installing: boolean) => void) => {
//     console.log('Starting APK download from:', downloadUrl);
//     try {
//         setIsInstalling(true);
//         const downloadDir = `${RNFS.DocumentDirectoryPath}/thayumanavar_rn_app`;
//         const apkPath = `${downloadDir}/thayumanavar_rn_app.apk`;
// 		const mimeType = 'application/vnd.android.package-archive';

//         const directoryExists = await RNFS.exists(downloadDir);
//         if (!directoryExists) {
//             await RNFS.mkdir(downloadDir);
//         }
//         const downloadOptions = {
//             fromUrl: downloadUrl,
//             toFile: apkPath,
//             background: true,
//         };
//         const downloadResult = await RNFS.downloadFile(downloadOptions).promise;
//         if (downloadResult.statusCode === 200) {
//             console.log('APK downloaded successfully to:', apkPath,mimeType);
//            await promptInstall(apkPath);
//             await updateVersionInConfig(latestVersion);
//         } else {
//             console.error('Failed to download APK, status code:', downloadResult.statusCode);
//         }
//     } catch (error) {
//         console.error('Download error:', error);
//         Alert.alert('Download Error', `Failed to download APK: ${error.message}`);
//     } finally {
//         setIsInstalling(false);
//     }
// };

// /**
//  * Prompts the user to install the downloaded APK.
//  * @param {string} filePath - The file path to the downloaded APK.
//  * @param {string} mimeType - The MIME type of the APK file.
//  */

// const promptInstall = async (filePath: string) => {

//     if (Platform.OS === 'android') {
//         try {
//             await FileViewer.open(filePath, { showOpenWithDialog: true, displayName: 'thayumanavar_rn_app.apk' });
//             console.log('APK installation prompt successful.');
//         } catch (error) {
//             console.error('Error opening APK file:', error);
//             Alert.alert('Error', `Failed to open file: ${error.message}`);
//         }
//     } else {
//         Alert.alert('Not Supported', 'File installation is only supported on Android.');
//     }
// };


// /**
//  * Checks for app version updates and prompts the user to update if necessary.
//  */
// export const handleAppVersionCheck = async (setIsInstalling: (installing: boolean) => void) => {
// 	try {
// 		const response = await api.appUpdates();
// 		const [, responseBody] = response;
// 		const { data } = responseBody;
// 		const { version: latestVersion, apk: downloadUrl } = data;
//         let PrevVersion = await AsyncStorage.getItem('appVersion') || '2.0.1';
// 		//console.log('------------------------ handleAppVersionCheck ---> ',config.version,latestVersion,PrevVersion);
// 		if (compareVersions(PrevVersion , latestVersion) === -1) {
// 			Alert.alert(
// 				`New Update Available - v${latestVersion}`,
// 				`You are using version ${PrevVersion}. Please update the app to version ${latestVersion}.`,
// 				[
// 					{
// 						text: 'Update',
// 						onPress: async () => {
// 							await downloadAndInstallApk(downloadUrl,latestVersion ,setIsInstalling );
// 						},
// 					},
// 				]
// 			);
// 		}
// 	} catch (error) {
// 		console.error('Failed to check for app updates:', error);
// 	}
// };

// /**
//  * Periodically checks for app updates.
//  * @param {number} intervalInSeconds - Interval in seconds for periodic checks.
//  */
// const checkAppBuildVersionPeriodically = async  (setIsInstalling: (installing: boolean) => void) => {
// 	return setInterval(async () => {
// 		try {
// 			const response = await api.appUpdates();
// 			const [, responseBody] = response;
// 			const { data } = responseBody;
// 			const { version: latestVersion, apk: downloadUrl } = data;
// 			if (compareVersions(config.version, latestVersion) === -1) {
// 				Alert.alert(
// 					'New Update Available',
// 					'Please update the app to continue using the latest features.',
// 					[
// 						{
// 							text: 'Update',
// 							onPress: async () => {
// 								await downloadAndInstallApk(downloadUrl,latestVersion,setIsInstalling);
// 							},
// 						},
// 					]
// 				);
// 			}
// 		} catch (error) {
// 			console.error('Failed to check for periodic app updates:', error);
// 		}
// 	},);
// };
// // const appUpdate = {
// // 	checkAppBuildVersion: handleAppVersionCheck,
// // 	checkAppBuildVersionPeriodically,
// // };
// const appUpdate = {
//     checkAppBuildVersion: (setIsInstalling: (installing: boolean) => void) => handleAppVersionCheck(setIsInstalling),
// 	//checkAppBuildVersionPeriodically,s
// };

// const updateVersionInConfig = async (newVersion: string) => {
//     try {
//         await AsyncStorage.setItem('appVersion', newVersion);
//         console.log('Version updated in AsyncStorage:', newVersion);
//         config.version = newVersion;
//     } catch (error) {
//         console.error('Error updating version in config:', error);
//     }
// };

// export default appUpdate;
