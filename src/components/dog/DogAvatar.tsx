import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EVENT_META } from '../../constants/eventMeta';
import { useStyles } from '../../context/ThemeContext';
import type { Theme } from '../../theme';

interface Props {
  photoUri?: string;
  size?: number;
  /** Hundens färg (för bilden som saknas). */
  accent?: string;
}

/** Rund profilbild; paw-ikon om bild saknas. */
export function DogAvatar({ photoUri, size = 72, accent }: Props) {
  const styles = useStyles(makeStyles);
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

const makeStyles = ({ tint }: Theme) =>
  StyleSheet.create({
  image: { backgroundColor: tint(EVENT_META.walk) },
  placeholder: {
    backgroundColor: tint(EVENT_META.walk),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
