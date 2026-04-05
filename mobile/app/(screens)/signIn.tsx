import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, useColorScheme, Image, ActivityIndicator} from 'react-native';
import { Colors } from '../../constants/Colors';
import { login } from '../api/authContext';
import { useRouter } from 'expo-router';
import { getProfile, logout } from '../api/authContext';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];
  const router = useRouter();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in both fields.');
      return;
    }
    
    setLoading(true);
    try {
      await login(email, password);
      try {
        const profile = await getProfile();
        switch (profile.role) {
          case 'student': router.push({ pathname: '/(user tabs)/feed' }); break;
          case 'staff': router.push({ pathname: '/(staff tabs)/dashboard' });  break;
          case 'security_official': router.push({ pathname: '/(staff tabs)/dashboard' }); break;
          case 'admin': logout(); Alert.alert("Login Error: can't use admin account."); break;
          default: Alert.alert('Login Error: Failed'); break;
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    } catch (error: any) {
      Alert.alert(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: '#cccccc' }]}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
      />

      <Text style={[styles.title, { color: '#11181C' }]}>Sign In</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.textarea, color: '#11181C' }]}
        placeholder="Email"
        onChangeText={setEmail}
        value={email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextInput
        style={[styles.input, { backgroundColor: theme.textarea, color: '#11181C' }]}
        placeholder="Password"
        onChangeText={setPassword}
        value={password}
        secureTextEntry
      />

      {loading ? (
        <ActivityIndicator size="large" color="#11181C" />
      ) : (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#11181C' }]}
          onPress={handleSignIn}
        >
          <Text style={[styles.buttonText, { color: '#ffffff' }]}>Sign In</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={() => router.push({pathname: '/(screens)/signUp'})}>
        <Text style={[styles.footerText, { color: '#11181C' }]}>
          Don't have an account? Sign up here.
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderRadius: 5,
    borderColor: '#000000',
    borderWidth: 1,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  button: {
    height: 50,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerText: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
  },
});
