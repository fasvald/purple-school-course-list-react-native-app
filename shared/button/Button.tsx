import {
  Pressable,
  Text,
  StyleSheet,
  PressableProps,
} from 'react-native';
import { Colors } from '../constants/colors';

interface ButtonProps extends PressableProps {
  title: string;
}

export function Button({ title, style, ...props }: ButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        typeof style === 'function' ? style({ pressed }) : style,
      ]}
      {...props}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const fontSize = 18;

const styles = StyleSheet.create({
  button: {
    width: 280,
    height: 58,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: Colors.primaryHover,
  },
  text: {
    color: Colors.white,
    fontFamily: "Fira Sans",
    fontSize: fontSize,
    lineHeight: fontSize * 1.2,
    includeFontPadding: false, // Android specific fix
    textAlignVertical: 'center', // Helps center text within the line height
    fontWeight: 400,
  },
});
