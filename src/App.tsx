import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { PhoneShell } from './components/PhoneShell';
import { ItemDetailSheet } from './components/ItemDetailSheet';
import { InfoAdminSheet } from './components/InfoAdminSheet';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { HomeFeedPage } from './pages/HomeFeedPage';
import { SearchPage } from './pages/SearchPage';
import { CreateReportPage } from './pages/CreateReportPage';
import { ChatPage } from './pages/ChatPage';
import { ProfilePage } from './pages/ProfilePage';

function AppRouter() {
  const { screen, currentUser } = useApp();

  if (!currentUser && screen !== 'auth') {
    return (
      <>
        <LandingPage />
        <InfoAdminSheet />
      </>
    );
  }

  return (
    <>
      {screen === 'landing' && <LandingPage />}
      {screen === 'auth' && <AuthPage />}
      {screen === 'home' && <HomeFeedPage />}
      {screen === 'search' && <SearchPage />}
      {screen === 'create' && <CreateReportPage />}
      {screen === 'chat' && <ChatPage />}
      {screen === 'profile' && <ProfilePage />}
      <ItemDetailSheet />
      <InfoAdminSheet />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PhoneShell>
        <AppRouter />
      </PhoneShell>
    </AppProvider>
  );
}
