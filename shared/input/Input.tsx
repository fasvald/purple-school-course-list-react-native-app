import { useState } from 'react';
import {
  TextInput,
  View,
  Pressable,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Colors } from '../constants/colors';
import { EyeOpenIcon } from '../icons/EyeOpenIcon';
import { EyeClosedIcon } from '../icons/EyeClosedIcon';

interface InputProps extends TextInputProps {
  containerStyle?: ViewStyle;
  isPassword?: boolean;
}

export function Input({
  style,
  containerStyle,
  isPassword = false,
  ...props
}: InputProps) {
  const [isSecure, setIsSecure] = useState(isPassword);

  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        style={[styles.input, isPassword && styles.inputWithIcon, style]}
        placeholderTextColor={Colors.gray}
        secureTextEntry={isPassword ? isSecure : undefined}
        {...props}
      />
      {isPassword && (
        <Pressable
          style={styles.iconButton}
          onPress={() => setIsSecure(!isSecure)}
          hitSlop={8}
        >
          {isSecure ? <EyeClosedIcon /> : <EyeOpenIcon />}
        </Pressable>
      )}
    </View>
  );
}

const fontSize = 16;

const styles = StyleSheet.create({
  container: {
    width: 280,
    height: 58,
    justifyContent: 'center',
  },
  input: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.violetDark,
    borderRadius: 10,
    paddingHorizontal: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '400',
    lineHeight: fontSize * 1.2,
    includeFontPadding: false,
    textAlignVertical: 'center',
    letterSpacing: 0,
    fontSize: fontSize,
    color: Colors.white,
  },
  inputWithIcon: {
    paddingRight: 50,
  },
  iconButton: {
    position: 'absolute',
    right: 16,
  },
});
