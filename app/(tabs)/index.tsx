import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { Container } from '~/components/Container';
import { useAuth } from '@clerk/clerk-expo';

export default function Home() {
  const { signOut } = useAuth();
  return (
    <Container>
      <Text>Home</Text>
      <TouchableOpacity onPress={() => signOut()}>
        <Text>Sign out</Text>
      </TouchableOpacity>
    </Container>
  );
}
