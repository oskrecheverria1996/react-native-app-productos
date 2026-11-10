import Ionicons, { IoniconsIconName } from '@react-native-vector-icons/ionicons';
import { useRef, useState } from 'react';
import { StyleProp, StyleSheet, TextInput, TextInputProps, View, ViewStyle } from "react-native";
import { useTheme } from '../hooks/use-theme';

// interface Props extends TextInputProps { // Se cambia para poder poner style en <View>
interface Props extends Omit<TextInputProps, 'style'> {
  // icon?: keyof typeof Ionicons.glyphmap
  icon?: IoniconsIconName;
  style?: StyleProp<ViewStyle>;
}

const ThemedTextInput = ({icon, style, ...rest }: Props) => {

  const primaryColor = useTheme().primary;
  const textColor = useTheme().text;

  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef<TextInput>(null);

  return (
    <View 
      style={[{
        ...styles.border,
        // TODO: Cambiar si tiene el foco el input
        borderColor: isActive ? primaryColor: '#CCC', 
      }, style]}
      onTouchStart={() => inputRef.current?.focus()}
    >

      {
        icon && (
          <Ionicons
            name={icon}
            size={24}
            color={textColor}
            style={{ marginRight: 10 }}
          />
        )
      }

      <TextInput
        ref={inputRef}
        placeholderTextColor="#5C5C5C"
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        style={{
          color: textColor,
          marginRight: 10,
          flex: 1,
        }}
        { ...rest }
      />
    </View>
  )
}

export default ThemedTextInput;

const styles = StyleSheet.create({
  border: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  }
})