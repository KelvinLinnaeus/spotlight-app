import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import { styles } from '~/styles/auth.styles';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '~/constants/theme';
import { useRouter } from 'expo-router';
import { useSSO } from '@clerk/clerk-expo';

const Login = () => {
  const router = useRouter();
  const { startSSOFlow } = useSSO();

  const handleGoogleSignIn = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy: 'oauth_google' });

      if (setActive && createdSessionId) {
        setActive({ session: createdSessionId });
        router.push('/(tabs)');
      }
    } catch (error) {
      alert('Something went wrong');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.brandSection}>
        <View>
          <Ionicons name="leaf" size={32} color={COLORS.primary} />
        </View>

        <Text style={styles.appName}>spotlight</Text>
        <Text style={styles.tagline}>don't miss anything</Text>
      </View>

      <View style={styles.illustrationContainer}>
        <Image
          source={require('~/assets/images/auth-bg-1.png')}
          style={styles.illustration}
          resizeMode="cover"
        />
      </View>

      <View style={styles.loginSection}>
        <TouchableOpacity
          onPress={handleGoogleSignIn}
          style={styles.googleButton}
          activeOpacity={0.9}>
          <View style={styles.googleIconContainer}>
            <Ionicons name="logo-google" color={COLORS.surface} />
          </View>
          <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          By continuing, you agree to our Terms and Privacy Policy
        </Text>
      </View>
    </View>
  );
};

export default Login;
