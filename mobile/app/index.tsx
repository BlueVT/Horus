import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const Home: React.FC = () => {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  // Once this component mounts, update our flag.
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      router.replace('/(screens)/signIn');
    }
  }, [isMounted, router]);

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Redirecting to Sign In...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default Home;