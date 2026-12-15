import { View } from 'react-native';

import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { WorldMap } from 'react-native-simple-worldmap';
import useMapGestures from '../hooks/useMapGestures';
import { MAIN_COLOR } from '../../assets/styleConst';

export default function ZoomableMap({ zoom, setCountry }) {
    const { pan, animatedStyle } = useMapGestures(zoom);

    return (
        <View style={styles.container}>
            <GestureDetector gesture={pan}>
                <View style={styles.viewport}>
                    <Animated.View style={[styles.map, animatedStyle]}>
                        <WorldMap
                            color={MAIN_COLOR}
                            isSelectable={true}
                            selectedColor={MAIN_COLOR}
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
        width: '98%',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: "#747371",
        borderRadius: 12,
        marginVertical: 12,
        marginLeft: 4,
    },
    map: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
};
