import React, { useState } from 'react';
import HomeScreen from '../../screens/HomeScreen';
import ProfileScreen from '../../screens/ProfileScreen';

export default function App() {
  const [screen, setScreen] = useState<'home' | 'profile'>('home');

  return screen === 'home' ? (
    <HomeScreen goToProfile={() => setScreen('profile')} />
  ) : (
    <ProfileScreen goBack={() => setScreen('home')} />
  );
}