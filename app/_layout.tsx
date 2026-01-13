import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import '../global.css';
import { ClerkLoaded, ClerkProvider } from '@clerk/clerk-expo';
import { Stack, Slot } from 'expo-router';
import { tokenCache } from '~/cache';
import InitialLayout from '../components/InitialLayout';
import ClerkAndConvexProvider from '~/providers/ClerkAndConvexProvider';

const publishedKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishedKey) {
  throw new Error('Missing public key');
}

export default function RootLayout() {
  return (
    <ClerkAndConvexProvider>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
          <InitialLayout />
        </SafeAreaView>
      </SafeAreaProvider>
    </ClerkAndConvexProvider>
  );
}
