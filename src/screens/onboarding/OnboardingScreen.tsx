import { useCallback, useState } from 'react';
import { Dimensions, FlatList, Pressable, StyleSheet, View, type ViewToken } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, fontFamily, fontSize } from '@/design';
import { AppText, ImageSlot } from '@/ui';
import type { OnboardingStackParamList } from '@/navigation/types';

interface Slide {
  headline: string;
  placeholder: string;
}

const SLIDES: readonly Slide[] = [
  {
    headline: 'Nutrition, récupération, coaching. Accompagnement complet pour ta course',
    placeholder: 'runner on a trail at sunset',
  },
  {
    headline: "Une estimation de ta surcharge d'entraînement + réduire les risques de blessures",
    placeholder: 'runner stretching, injury prevention',
  },
  {
    headline: 'Ton plan évoluera au fil des entraînements et de tes performances',
    placeholder: 'runner on a track',
  },
  {
    headline: 'Des entraînements calibrés sur ton profil et ton objectif de course',
    placeholder: 'trail runner at sunset on a hill',
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const VIEWABILITY_CONFIG = { itemVisiblePercentThreshold: 60 };

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingSlides'>;

export function OnboardingScreen({ navigation }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const first = viewableItems[0];
      if (first?.index !== null && first?.index !== undefined) {
        setActiveIndex(first.index);
      }
    },
    [],
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={SLIDES}
        keyExtractor={(slide) => slide.headline}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={VIEWABILITY_CONFIG}
        renderItem={({ item }) => (
          <ImageSlot placeholder={item.placeholder} style={{ width: SCREEN_WIDTH, flex: 1 }}>
            <AppText variant="display" color={colors.white} style={styles.headline}>
              {item.headline}
            </AppText>
          </ImageSlot>
        )}
      />
      <View style={styles.dots}>
        {SLIDES.map((slide, index) => (
          <View
            key={slide.headline}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          style={styles.cta}
          onPress={() => navigation.navigate('Login')}
        >
          <AppText style={styles.ctaLabel}>Se connecter</AppText>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  headline: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 96,
    lineHeight: 27,
  },
  dots: {
    position: 'absolute',
    left: 16,
    bottom: 78,
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 10,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    width: 26,
    backgroundColor: colors.white,
  },
  footer: {
    backgroundColor: colors.ink,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  cta: {
    backgroundColor: colors.white,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  ctaLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: colors.ink,
  },
});
