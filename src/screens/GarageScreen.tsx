import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './GarageScreenStyle';
import { StatusBar } from 'expo-status-bar';
import { CardView } from '../components/CardView';

export default function GarageScreen() {
  return (
    <View style={styles.container}>
        <View style={styles.cameraBox}>
        <View style={styles.triangleCorner}></View>
        <View style={[styles.triangleCorner, styles.topRight]}></View>
        <View style={[styles.triangleCorner, styles.BottomLeft]}></View>
        <View style={[styles.triangleCorner, styles.BottomRight]}></View>
        <CardView/>
        </View>
        <StatusBar style="inverted" />
    </View>
  );
}