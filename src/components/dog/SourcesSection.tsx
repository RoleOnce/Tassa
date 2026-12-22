import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { DISCLAIMER, SOURCES } from '../../data/puppyGuide';
import { spacing, type Theme } from '../../theme';
import { useStyles } from '../../context/ThemeContext';

/** Förbehåll och källor för valpguiden. */
export function SourcesSection() {
  const styles = useStyles(makeStyles);
  return (
    <View style={styles.container}>
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
      <Text style={styles.heading}>Källor</Text>
      {SOURCES.map((source) => (
        <Pressable
          key={source.url}
          onPress={() => void Linking.openURL(source.url)}
          accessibilityRole="link"
          accessibilityLabel={`${source.title}, ${source.publisher}`}
        >
          <Text style={styles.link}>{source.title}</Text>
          <Text style={styles.publisher}>{source.publisher}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  container: { gap: spacing.sm, paddingTop: spacing.sm },
  disclaimer: { fontSize: 13, lineHeight: 19, color: colors.textMuted },
  heading: { fontSize: 13, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: spacing.sm },
  link: { fontSize: 14, fontWeight: '600', color: colors.text, textDecorationLine: 'underline' },
  publisher: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.xs },
});
