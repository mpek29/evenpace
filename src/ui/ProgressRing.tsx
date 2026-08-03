import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors, fontFamily, fontSize } from '@/design';

import { AppText } from './AppText';

export interface ProgressRingProps {
  /** 0–1. Defaults to 0: an untouched ring, matching a week that has not started yet. */
  progress?: number;
  value: string;
  label: string;
  size?: number;
  strokeWidth?: number;
}

export function ProgressRing({
  progress = 0,
  value,
  label,
  size = 64,
  strokeWidth = 5,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0, progress));
  const dashOffset = circumference * (1 - clamped);

  return (
    <View style={styles.column}>
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.borderLight}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {clamped > 0 && (
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={colors.ink}
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              rotation={-90}
              originX={size / 2}
              originY={size / 2}
            />
          )}
        </Svg>
        <View style={[StyleSheet.absoluteFill, styles.center]}>
          <AppText style={styles.value}>{value}</AppText>
        </View>
      </View>
      <AppText variant="caption">{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    alignItems: 'center',
    gap: 4,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xs,
    color: colors.textPrimary,
  },
});
