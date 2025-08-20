import { useNavigation } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';

const INITIAL_REGION = {
    latitude: 52.2053,
    longitude: 0.1218,
    latitudeDelta: 2,
    longitudeDelta: 2,
}

export default function App()  {
    const mapRef = useRef<MapView>(null);
    const navigation = useNavigation()

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={focusMap}>
                    <View style={{padding: 10}}>
                        <Text>Focus</Text>
                    </View>
                </TouchableOpacity>
            )
        })
    }, [])

    const focusMap = () => {
        const ARUCambridge = {
            latitude: 52.2025,        // ARU Cambridge latitude
            longitude: 0.1238,        // ARU Cambridge longitude
            // latitudeDelta: 2,      // Zoom level for campus
            // longitudeDelta: 2,
        }

        mapRef.current?.animateCamera({ center: ARUCambridge, zoom: 16 }, { duration: 2000 })
    }


  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map} 
        provider={PROVIDER_GOOGLE} 
        initialRegion={INITIAL_REGION}    
        showsUserLocation
        showsMyLocationButton
        ref= {mapRef}
    />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    }
})

