import Ionicons, { IoniconsIconName } from "@react-native-vector-icons/ionicons";
import { Pressable, PressableProps, StyleSheet, Text } from "react-native";
import { useTheme } from "../hooks/use-theme";

interface Props extends PressableProps {
  children: string;
  icon?: IoniconsIconName;
}

const ThemedButton = ({ children, icon, ...rest }: Props) => {

  const primaryColor = useTheme().primary;
  const textColor = useTheme().text;

  return (
    <Pressable
      // https://www.udemy.com/course/react-native-expo/learn/lecture/46231833 => min 4:40
      style={({pressed}) => [
        {
          backgroundColor: pressed ? primaryColor + '90' : primaryColor,
        },
        styles.button
      ]}
      { ...rest }
    >
      <Text style={{ color: 'white' }}>
        { children }
      </Text>
      {
        icon && (
          <Ionicons
            name={icon}
            size={24}
            // color={textColor}
            color="white"
            style={{ marginHorizontal: 5 }}
          />
        )
      }
    </Pressable>
  )
}

export default ThemedButton;

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 5,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center'
  }
})