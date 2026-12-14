import { View } from 'react-native';

import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { WorldMap } from 'react-native-simple-worldmap';
import useMapGestures from '../hooks/useMapGestures';

export default function ZoomableMap({ zoom, country, setCountry }) {
    const { pan, animatedStyle } = useMapGestures(zoom);

    return (
        <View style={styles.container}>
            <GestureDetector gesture={pan}>
                <View style={styles.viewport}>
                    <Animated.View style={[styles.map, animatedStyle]}>
                        <WorldMap
                            color="#029ed7"
                            isSelectable={true}
                            selectedColor="#029ed7"
                            onCountryPress={(countryCode) => {
                                setCountry(countryCode);
                            }}
                        />
                    </Animated.View>
                </View>
            </GestureDetector>
        </View>
    );
}

const styles = {
    container: {
        flex: 1,
    },
    viewport: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    map: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
};
