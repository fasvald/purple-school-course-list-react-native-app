import { Image, StatusBar, StyleSheet, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { Colors } from './shared/constants/colors';
import { Button, Input, Link } from './shared';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Image
          source={require('./assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Input
          containerStyle={styles.input}
          placeholder="Email"
        />
        <Input
          containerStyle={styles.input}
          placeholder="Password"
          isPassword
        />
        <Button
          style={styles.button}
          title='Sign In'
        />
        <Link title='Recover password' />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.black,
  },
  logo: {
    width: 220,
    height: 40,
    marginBottom: 60,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginBottom: 50,
  }
});

export default App;
