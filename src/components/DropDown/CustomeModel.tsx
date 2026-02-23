/* eslint-disable prettier/prettier */
// /* eslint-disable prettier/prettier */

// import React, { useState } from 'react';
// import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// const ModelDropDown = ({ maintitle, listItem, onSelect, placeholder }) => {
//   const [visible, setVisible] = useState(false);
//   const [selectedOption, setSelectedOption] = useState(null);

//   const toggleModal = () => setVisible(!visible);

//   const handleOptionSelect = (item) => {
//     setSelectedOption(item);
//     onSelect(item);
//     toggleModal();
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{maintitle}</Text>
//       <TouchableOpacity
//         style={styles.input}
//         onPress={toggleModal}
//       >
//         <Text style={styles.text}>
//           {selectedOption ? selectedOption.name : placeholder || 'Select'}
//         </Text>
//       </TouchableOpacity>

//       {visible && (
//         <Modal transparent={true} animationType="fade" visible={visible} onRequestClose={toggleModal}>
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               {listItem.map((item) => (
//                 <TouchableOpacity
//                   key={item.id}
//                   style={styles.option}
//                   onPress={() => handleOptionSelect(item)}
//                 >
//                   <Text>{item.name}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </View>
//         </Modal>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   input: {
//     padding: 10,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//   },
//   text: {
//     color: '#333',
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   },
//   modalContent: {
//     width: '80%',
//     backgroundColor: 'white',
//     borderRadius: 10,
//     padding: 20,
//   },
//   option: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
// });

// export default ModelDropDown;
