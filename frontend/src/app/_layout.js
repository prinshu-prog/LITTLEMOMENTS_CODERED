import '../i18n';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, View, useWindowDimensions } from 'react-native';

import { AppearanceProvider } from '../appearance';
import { SessionProvider } from '../session';
import { applyDefaultFont, fontFiles } from '../theme';

applyDefaultFont(); // DM Sans for every Text that does not choose its own font

import { preloadAssets, usePlayerReady, useVideos, VideoProvider } from '../components/videos';

// keep the native splash screen up until Boot says everything is ready
SplashScreen.preventAutoHideAsync().catch(() => {});

const MAX_WAIT_MS = 2500; // never hang: show the app after this long, ready or not

// Waits for fonts, posters and both videos, then hides the splash screen.
function Boot({ children }) {
  const { intro, story } = useVideos();
  const [fontsLoaded, fontsError] = useFonts(fontFiles);
  const [assetsDone, setAssetsDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const introReady = usePlayerReady(intro);
  const storyReady = usePlayerReady(story);

  useEffect(() => {
    preloadAssets()
      .catch(() => {}) // a failed preload is not fatal: the screens still work
      .finally(() => setAssetsDone(true));
    const timer = setTimeout(() => setTimedOut(true), MAX_WAIT_MS);
    return () => clearTimeout(timer);
  }, []);

  const ready = ((fontsLoaded || fontsError) && assetsDone && introReady && storyReady) || timedOut;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  return ready ? children : null;
}

export default function Layout() {
  const { t } = useTranslation();
  const { width, height } = useWindowDimensions();
  const frameWidth = Math.min(width, height * 9 / 19.5, 430);
  // Appearance and Session are Mayank's providers; the videos and the splash wait are Debangshu's.
  return (
    <AppearanceProvider>
      <SessionProvider>
        <VideoProvider>
          <Boot>
            <StatusBar style="dark" />
            {Platform.OS === 'web' ? (
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F7F5F0' }}>
                <View style={{ width: frameWidth, height: frameWidth * 19.5 / 9, maxHeight: height, overflow: 'hidden' }}>
                  <Stack screenOptions={{ headerShown: false, title: t('appName') }} />
                </View>
              </View>
            ) : <Stack screenOptions={{ headerShown: false, title: t('appName') }} />}
          </Boot>
        </VideoProvider>
      </SessionProvider>
    </AppearanceProvider>
  );
}
