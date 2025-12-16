import { Text, StyleSheet, TextProps, Pressable } from 'react-native';
import { Colors } from '../constants/colors';

interface LinkProps extends TextProps {
  title: string;
}

export function Link({ title, style, ...props }: LinkProps) {
  return (
    <Pressable accessibilityRole="link" style={style} {...props}>
      <Text style={styles.link}>{title}</Text>
    </Pressable>
  );
}

const fontSize = 18;

const styles = StyleSheet.create({
  link: {
    color: Colors.link,
    fontFamily: "Fira Sans",
    fontSize: fontSize,
    fontWeight: 400,
    lineHeight: fontSize * 1.2,
    includeFontPadding: false, // Android specific fix
    textAlignVertical: 'center', // Helps center text within the line height
    textAlign: 'center',
  },
});
