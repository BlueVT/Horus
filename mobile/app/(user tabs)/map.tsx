import React, { useState, useCallback } from 'react';
import { View, StyleSheet, useColorScheme, TouchableOpacity, Image, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useFocusEffect } from '@react-navigation/native';
import { Colors } from '../../constants/Colors';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { fetchReports } from '../api/workApi';

export default function MapScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];

  const [isArchitectureMapVisible, setArchitectureMapVisible] = useState(false);
  const [reports, setReports] = useState<any[]>([]);

  const architectureMapUri =
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.firstinarchitecture.co.uk%2Fwp-content%2Fuploads%2F2017%2F09%2FOverlay-site-analysis.jpg&f=1&nofb=1';

  const fetchData = useCallback(async () => {
    try {
      const data = await fetchReports();
      const reportsWithLocation = data.incidents_in_review.filter(
        (report: any) =>
          report.location &&
          typeof report.location.x === 'number' &&
          typeof report.location.y === 'number'
      );
      setReports(reportsWithLocation);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  const initialRegion = {
    latitude: 30.811853335743823,
    longitude: 28.92982322565199,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={initialRegion}>
        {reports.map((report) => (
          <Marker
            key={report.id}
            coordinate={{
              latitude: report.location.x,
              longitude: report.location.y,
            }}
            onPress={() =>
              Alert.alert(
                report.title,
                report.description
              )
            }
          />
        ))}
      </MapView>

      {isArchitectureMapVisible && (
        <Image
          source={{ uri: architectureMapUri }}
          style={styles.architectureMap}
          resizeMode="contain"
        />
      )}

      <TouchableOpacity
        style={[
          styles.button,
          {
            backgroundColor: theme.icon,
            borderColor: theme.text,
            opacity: 0.8,
          },
        ]}
        onPress={() => setArchitectureMapVisible(!isArchitectureMapVisible)}
      >
        <IconSymbol
          name={isArchitectureMapVisible ? 'pin.fill' : 'pin'}
          size={24}
          color="white"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  architectureMap: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  button: {
    padding: 12,
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    left: '50%',
    marginLeft: -20,
    borderWidth: 1,
  },
});
