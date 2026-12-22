import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../components/common/Button';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { DogFormModal } from '../components/dog/DogFormModal';
import type { IconName } from '../constants/eventMeta';
import { EVENT_META } from '../constants/eventMeta';
import { useDog } from '../context/DogContext';
import { spacing, type Theme } from '../theme';
import { useStyles, useTheme } from '../context/ThemeContext';

interface Page {
  icon: IconName;
  color: string;
  tint: string;
  title: string;
  text: string;
}

const PAGES: Page[] = [
  {
    icon: 'paw',
    color: EVENT_META.walk.color,
    tint: EVENT_META.walk.tint,
    title: 'Välkommen till Tassa',
    text: 'Håll koll på hundens dag – enkelt, snabbt och på ett ställe.',
  },
  {
    icon: 'gesture-tap',
    color: EVENT_META.meal.color,
    tint: EVENT_META.meal.tint,
    title: 'Logga med ett tryck',
    text: 'Rastning, bajs, mat och sömn sparas med ett enda tryck, och promenader mäts med en timer. Glömde du? Lägg till i efterhand.',
  },
  {
    icon: 'chart-line',
    color: EVENT_META.sleep.color,
    tint: EVENT_META.sleep.tint,
    title: 'Se mönster och få valpråd',
    text: 'Tassa visar hundens rutiner och ger veckovis valpinformation, anpassad efter ålder och ras.',
  },
  {
    icon: 'dog',
    color: EVENT_META.poop.color,
    tint: EVENT_META.poop.tint,
    title: 'Registrera din hund',
    text: 'Det tar en minut. Har du flera hundar kan du lägga till alla och växla mellan dem med ett tryck.',
  },
];

const LAST = PAGES.length - 1;

/** Snabb introduktion för nya användare, avslutad med att registrera hunden. */
export function OnboardingScreen() {
  const styles = useStyles(makeStyles);
  const { tint } = useTheme();
  const { addDog, completeOnboarding } = useDog();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<{ scrollTo: (o: { x: number; animated: boolean }) => void } | null>(null);
  const [page, setPage] = useState(0);
  const [formOpen, setFormOpen] = useState(false);

  const goTo = (index: number) => {
    scrollRef.current?.scrollTo({ x: width * index, animated: true });
    setPage(index);
  };

  const isLast = page === LAST;

  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        {!isLast ? (
          <Pressable
            onPress={completeOnboarding}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Hoppa över introduktionen"
          >
            <Text style={styles.skip}>Hoppa över</Text>
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e: { nativeEvent: { contentOffset: { x: number } } }) =>
          setPage(Math.round(e.nativeEvent.contentOffset.x / width))
        }
        style={styles.pager}
      >
        {PAGES.map((p) => (
          <View key={p.title} style={[styles.page, { width }]}>
            <View style={[styles.iconCircle, { backgroundColor: tint({ color: p.color, tint: p.tint }) }]}>
              <MaterialCommunityIcons name={p.icon} size={72} color={p.color} />
            </View>
            <Text style={styles.title}>{p.title}</Text>
            <Text style={styles.text}>{p.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <View style={styles.dots} accessibilityLabel={`Sida ${page + 1} av ${PAGES.length}`}>
          {PAGES.map((p, i) => (
            <View key={p.title} style={[styles.dot, i === page && styles.dotActive]} />
          ))}
        </View>

        {isLast ? (
          <View style={styles.buttons}>
            <Button label="Registrera din hund" icon="dog" onPress={() => setFormOpen(true)} />
            <Button label="Hoppa över för nu" variant="secondary" onPress={completeOnboarding} />
          </View>
        ) : (
          <View style={styles.buttons}>
            <Button label="Nästa" onPress={() => goTo(page + 1)} />
          </View>
        )}
      </View>

      <DogFormModal
        visible={formOpen}
        dog={null}
        onClose={() => setFormOpen(false)}
        onSave={(draft) => {
          addDog(draft); // sparar hunden och avslutar introduktionen
          setFormOpen(false);
        }}
      />
    </ScreenContainer>
  );
}

const makeStyles = ({ colors, typography }: Theme) =>
  StyleSheet.create({
  topBar: { height: 44, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: spacing.xl },
  skip: { fontSize: 16, fontWeight: '600', color: colors.textMuted },
  pager: { flex: 1 },
  page: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xxl, gap: spacing.lg },
  iconCircle: { width: 168, height: 168, borderRadius: 84, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
  title: { ...typography.title, fontSize: 28, textAlign: 'center' },
  text: { fontSize: 17, lineHeight: 25, color: colors.textMuted, textAlign: 'center' },
  footer: { paddingHorizontal: spacing.xl, gap: spacing.xl },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { width: 24, backgroundColor: colors.text },
  buttons: { gap: spacing.sm },
});
