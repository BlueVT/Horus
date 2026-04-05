import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, useColorScheme, Image, ActivityIndicator } from 'react-native';
import { Colors } from '../../constants/Colors';
import { register } from '../api/authContext';
import { useRouter } from 'expo-router';

export default function SignUpScreen() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];
  const router = useRouter();

  const handleInputChange = (field: keyof typeof form, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const handleSignUp = async () => {
    const { email, password } = form;

    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    const name = email.split('@')[0];

    setLoading(true);
    try {
      await register({ email, password, name });
      Alert.alert('Account Created', `Welcome, ${name}!`);
      router.push({ pathname: '/(screens)/signIn' });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: '#ffdbb6' }]}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
      />
      <Text style={[styles.title, { color: '#11181C' }]}>Sign Up</Text>
      {['Email', 'Password'].map((placeholder, index) => (
        <TextInput
          key={index}
          style={[
            styles.input,
            { backgroundColor: theme.textarea, color: '#11181C' },
          ]}
          placeholder={placeholder}
          onChangeText={(value) =>
            handleInputChange(
              placeholder.toLowerCase() as keyof typeof form,
              value
            )
          }
          value={form[placeholder.toLowerCase() as keyof typeof form]}
          secureTextEntry={placeholder === 'Password'}
          keyboardType={placeholder === 'Email' ? 'email-address' : 'default'}
          autoCapitalize={placeholder === 'Email' ? 'none' : 'sentences'}
        />
      ))}

      {loading ? (
        <ActivityIndicator size="large" color={'#11181C'} />
      ) : (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#11181C' }]}
          onPress={handleSignUp}
        >
          <Text style={[styles.buttonText, { color: '#ffffff' }]}>Sign Up</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={() => router.push({ pathname: '/(screens)/signIn' })}
      >
        <Text style={[styles.footerText, { color: '#11181C' }]}>
          Already have an account? Sign in here.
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
    width: 100,
    height: 100,
    resizeMode: 'contain',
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
