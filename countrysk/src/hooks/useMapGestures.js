import { useEffect } from 'react';
import { useWindowDimensions } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';

import {
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

export default function useMapGestures(zoom) {
  const { width, height } = useWindowDimensions();

  const scale = useSharedValue(zoom);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);

  useEffect(() => {
    scale.value = zoom;

    if (zoom === 1) {
      translateX.value = 0;
      translateY.value = 0;
      savedX.value = 0;
      savedY.value = 0;
    }
  }, [zoom]);

  const clampPosition = (value, dimension) => {
    'worklet';

    const limit = (dimension * (scale.value - 1)) / 2;

    return Math.max(-limit, Math.min(limit, value));
  };

  const pan = usePanGesture({
    minDistance: 8,

    onActivate: () => {
      savedX.value = translateX.value;
      savedY.value = translateY.value;
    },

    onUpdate: (event) => {
      translateX.value = clampPosition(
        savedX.value + event.translationX,
        width
      );

      translateY.value = clampPosition(
        savedY.value + event.translationY,
        height
      );
    },

    onDeactivate: () => {
      savedX.value = translateX.value;
      savedY.value = translateY.value;
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return { pan, animatedStyle };
}
