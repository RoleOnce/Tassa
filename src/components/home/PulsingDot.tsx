import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';

interface Props {
  color: string;
  size?: number;
}

/** Liten pulserande prick – visuell indikator på att hunden sover. */
export function PulsingDot({ color, size = 10 }: Props) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 1600,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress]);

  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 2.6] });
  const opacity = progress.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });
  const box = size * 2.6;

  return (
    <View style={{ width: box, height: box, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          opacity,
          transform: [{ scale }],
        }}
      />
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />
    </View>
  );
}
