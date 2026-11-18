import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META } from '../../constants/eventMeta';

interface Props {
  photoUri?: string;
  size?: number;
  /** Hundens färg (för bilden som saknas). */
  accent?: string;
}

/** Rund profilbild; paw-ikon om bild saknas. */
export function DogAvatar({ photoUri, size = 72, accent }: Props) {
  const box = { width: size, height: size, borderRadius: size / 2 };
  if (photoUri) {
    return <Image source={{ uri: photoUri }} style={[styles.image, box]} accessibilityLabel="Bild på hunden" />;
  }
  return (
    <View
      style={[styles.placeholder, box, accent ? { backgroundColor: `${accent}26` } : null]}
      accessibilityLabel="Ingen bild vald"
    >
      <MaterialCommunityIcons name="paw" size={size * 0.46} color={accent ?? EVENT_META.walk.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: { backgroundColor: EVENT_META.walk.tint },
  placeholder: {
    backgroundColor: EVENT_META.walk.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
