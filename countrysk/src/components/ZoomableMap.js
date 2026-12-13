import { useState } from 'react';
import { View, StyleSheet, Text, TextInput } from 'react-native';
import Slider from '@react-native-community/slider';

import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { WorldMap } from 'react-native-simple-worldmap';
import useMapGestures from '../hooks/useMapGestures';

export default function ZoomableMap({zoom}) {

    const { pan, animatedStyle } = useMapGestures(zoom);

    return (
        <View style={styles.container}>

            <GestureDetector gesture={pan}>
                <View style={styles.viewport}>
                    <Animated.View style={[styles.map, animatedStyle]}>
                        <WorldMap color="blue" isSelectable={true} />
                    </Animated.View>
                </View>
            </GestureDetector>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    controls: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    zoomLabel: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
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
});
