import React from 'react';
import { StyleSheet, View, Text, TextInputProps } from 'react-native';
import { TextInput, useTheme } from 'react-native-paper';

// Define Props Interface
interface CustomTextInputProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  customStyle?: {
    input?: object;
  };
  maintitle: string;
  type?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  asterisk?: boolean;
  showFullValue?: boolean;
  multilineInput?: boolean;
  freeze?: boolean;
  rightIcon?: React.ReactNode;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  value,
  onChangeText,
  maintitle,
  type = 'default',
  asterisk,
  showFullValue = true,
  multilineInput = false,
  freeze = false,
  rightIcon,
  customStyle,
  ...props
}) => {
  const theme = useTheme();
  const isDarkMode = theme.dark;

  return (
    <View style={styles.container}>
      {/* Title */}
      <View style={styles.labelContainer}>
        <Text
          style={[
            styles.maintitle,
            { color: isDarkMode ? '#fff' : '#000' },
          ]}
        >
          {maintitle}
        </Text>
        {asterisk && <Text style={styles.astrict}> *</Text>}
      </View>

      {/* Input */}
      <TextInput
        mode="outlined"
        placeholder={label}
        value={
          showFullValue
            ? value
            : value?.length > 10
            ? value.slice(0, 12) + '...'
            : value
        }
        onChangeText={freeze ? undefined : onChangeText}
        editable={!freeze}
        keyboardType={type}
        multiline={multilineInput}
        numberOfLines={multilineInput ? 3 : 1}
        style={[
          styles.input,
          multilineInput && styles.multiline,
          customStyle?.input,
        ]}
        theme={{
          colors: {
            text: isDarkMode ? '#fff' : '#000',
            placeholder: '#999',
            background: isDarkMode ? '#121212' : '#fff',
          },
        }}
        right={
          rightIcon ? <TextInput.Icon icon={() => rightIcon} /> : undefined
        }
        {...props}
      />
    </View>
  );
};

export default CustomTextInput;


const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  maintitle: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
  },
  astrict: {
    fontSize: 14,
    color: 'red',
    marginLeft: 2,
  },
  input: {
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
  },
  multiline: {
    height: 100,
    textAlignVertical: 'top',
  },
});
