import { useColorMode } from 'native-base';
import React, { useState } from 'react';
import { StyleSheet, View, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface DropDownProps {
  maintitle: string;
  listItem: any[];
  onSelect: (selectedItem: { id: string; name: string; color?: string } | null) => void;
  placeholder?: string;
  itemKey?: string;
  _itemName?: string;
  _style?: object;
  astrict?: boolean;
  isDropdownDisabled?: boolean;
  customRenderItem?: (item: any) => React.JSX.Element;
}

const DropDown = ({
  maintitle,
  placeholder,
  _itemName,
  listItem = [],
  _style = {},
  astrict = true,
  isDropdownDisabled = false,
  customRenderItem,
  ...props
}: DropDownProps) => {
  const [visible, setVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState<any>(null);

  const { colorMode } = useColorMode?.() || { colorMode: 'light' };
  const isDarkMode = colorMode === 'dark';

  const openMenu = () => {
    if (!isDropdownDisabled) {
      setVisible(true);
    }
  };
  const closeMenu = () => setVisible(false);

  const handleOptionSelect = (option: { id: string; name: string; color?: string }) => {
    setSelectedOption(option);
    props?.onSelect(option);
    closeMenu();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={openMenu} disabled={isDropdownDisabled}>
        <View style={styles.labelContainer}>
          <Text style={[styles.label, { color: isDarkMode ? 'white' : 'black' }]}>
            {maintitle}
          </Text>
          {astrict && <Text style={styles.astrict}> *</Text>}
        </View>

        <View
          style={[
            styles.button,
            { backgroundColor: isDropdownDisabled ? '#d3d3d3' : 'white' },
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              { color: selectedOption ? 'black' : 'grey', maxWidth: '90%' },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {selectedOption?.name ?? placeholder ?? 'Select'}
          </Text>
          <Icon
            name="arrow-drop-down"
            size={24}
            color={isDropdownDisabled ? 'grey' : 'black'}
          />
        </View>
      </TouchableOpacity>

      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={closeMenu}
      >
        <TouchableOpacity style={styles.modalOverlay} onPress={closeMenu}>
          <View style={styles.modalContent}>
            <ScrollView contentContainerStyle={{ paddingVertical: 4 }} showsVerticalScrollIndicator={true}>
            {Array.isArray(listItem) &&
              listItem.map((item, index) => (
                <View key={index}>
                  <TouchableOpacity
                    onPress={() => handleOptionSelect(item)}
                    style={styles.fullTouchArea}
                  >
                    {customRenderItem ? (
                      customRenderItem(item)
                    ) : (
                      <View style={styles.dropdownItemContent}>
                        {item.color && (
                          <View
                            style={[styles.colorSwatch, { backgroundColor: item.color }]}
                          />
                        )}
                        <Text style={styles.dropdownItemText}>{item.name}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                  {index < listItem.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))}
              </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default DropDown;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  label: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    marginRight: 2,
  },
  astrict: {
    fontSize: 16,
    color: 'red',
  },
  button: {
    height: 45,
    borderRadius: 5,
    borderWidth: 0.4,
    borderColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  buttonText: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    flex: 1,
    flexWrap: 'wrap',
    marginRight: 5,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    width: '90%',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    overflow: 'hidden',
  },
  fullTouchArea: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  dropdownItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    flexWrap: 'wrap',
  },
  dropdownItemText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    color: 'black',
    flex: 1,
    flexWrap: 'wrap',
    textAlign: 'left',
  },
  colorSwatch: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0', // Gray 500
    marginHorizontal: 12,
  },
});
