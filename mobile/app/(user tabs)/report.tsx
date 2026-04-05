import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, Image, useColorScheme, TouchableOpacity, View, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Alert, Platform, NativeModules } from 'react-native';
import Checkbox from 'expo-checkbox';
import { Colors } from '../../constants/Colors';
import * as ImagePicker from 'expo-image-picker';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { Picker } from '@react-native-picker/picker';
import MapView, { Marker, MapEvent } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { submitReport, ReportPayload, autoCompleteReport } from '../api/workApi';
import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';

const { Media3Compressor } = NativeModules;

interface MapPickerProps {
  location: { x: number; y: number };
  onLocationChange: (newLocation: { x: number; y: number }) => void;
}

const MapPicker: React.FC<MapPickerProps> = ({ location, onLocationChange }) => {
  const region = {
    latitude: location.x,
    longitude: location.y,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  };

  return (
    <MapView
      style={styles.mapPicker}
      region={region}
      onPress={(e: MapEvent) => {
        const { coordinate } = e.nativeEvent;
        onLocationChange({ x: coordinate.latitude, y: coordinate.longitude });
      }}
    >
      <Marker
        coordinate={{ latitude: location.x, longitude: location.y }}
        draggable
        onDragEnd={(e: MapEvent) => {
          onLocationChange({
            x: e.nativeEvent.coordinate.latitude,
            y: e.nativeEvent.coordinate.longitude,
          });
        }}
      />
    </MapView>
  );
};

export default function IncidentReportScreen() {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [attachmentUri, setAttachmentUri] = useState<string | null>(null);
  const [category, setCategory] = useState<string>('');
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];

  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Default location (latitude, longitude)
  const [location, setLocation] = useState<{ x: number; y: number }>({
    x: 30.811853335743823,
    y: 28.92982322565199,
  });

  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [severity, setSeverity] = useState<string>('low');
  const [showMapPicker, setShowMapPicker] = useState<boolean>(true);

  // Helper function to get the file size in bytes
  const getFileSize = async (uri: string): Promise<number> => {
    const fileInfo = await FileSystem.getInfoAsync(uri);
    return fileInfo.size || 0;
  };

  // Compress images using Expo ImageManipulator until the file is under 1 MB.
  const compressImage = async (uri: string): Promise<string> => {
    let quality = 0.9;
    let compressedUri = uri;
    let fileSize = await getFileSize(uri);

    // Loop until the file is under 1 MB (1 MB = 1024 * 1024 bytes) or quality is too low.
    while (fileSize > 1024 * 1024 && quality > 0.1) {
      const result = await ImageManipulator.manipulateAsync(
        compressedUri,
        [],
        { compress: quality, format: ImageManipulator.SaveFormat.JPEG }
      );
      compressedUri = result.uri;
      fileSize = await getFileSize(compressedUri);
      quality -= 0.1;
    }

    return compressedUri;
  };

  // Use Media3 via a native module to compress videos.
  // This function calls Media3Compressor.compressVideo(uri) on Android.
  const compressVideo = async (uri: string): Promise<string> => {
    // Check if on Android and the native module is available
    if (Platform.OS === 'android' && Media3Compressor?.compressVideo) {
      try {
        const compressedUri = await Media3Compressor.compressVideo(uri);
        return compressedUri;
      } catch (error) {
        console.error('Error compressing video with Media3:', error);
        throw error;
      }
    }
    // Fallback: return the original URI (or implement an alternative).
    return uri;
  };

  const handleSelectVideos = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted) {
      // Set low video quality to reduce file size where possible.
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'videos',
        allowsEditing: false,
        selectionLimit: 1,
        videoQuality: ImagePicker.UIImagePickerControllerQualityType.Low,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        let fileSize = await getFileSize(asset.uri);
        if (fileSize > 1024 * 1024) {
          setIsLoading(true);
          try {
            const compressedUri = await compressVideo(asset.uri);
            fileSize = await getFileSize(compressedUri);
            if (fileSize > 1024 * 1024) {
              Alert.alert("Compression Error", "Unable to compress video below 1 MB.");
              return;
            }
            setAttachmentUri(compressedUri);
          } catch (error) {
            Alert.alert("Compression Error", "There was an error compressing the video.");
          } finally {
            setIsLoading(false);
          }
        } else {
          setAttachmentUri(asset.uri);
        }
      }
    }
  };

  const handleSelectImages = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: false,
        selectionLimit: 1,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        let imageUri = asset.uri;
        const fileSize = await getFileSize(imageUri);
        if (fileSize > 1024 * 1024) {
          imageUri = await compressImage(imageUri);
        }
        setAttachmentUri(imageUri);
        setIsLoading(true);
        // Auto-complete the report based on the selected image.
        try {
          const autoCompleteResponse = await autoCompleteReport(imageUri);
          if (autoCompleteResponse.status === "accepted") {
            setTitle(autoCompleteResponse.auto_filled_title);
            setDescription(autoCompleteResponse.auto_filled_description);
            setCategory(autoCompleteResponse.suggested_type.toLowerCase());
          } else {
            Alert.alert("Auto-complete Rejected", autoCompleteResponse.reason || "Unknown reason");
          }
        } catch (autoError) {
          console.error("Error from autoCompleteReport:", autoError);
          Alert.alert("Auto-complete Error", "Failed to generate auto-filled report details.");
        } finally {
          setIsLoading(false);
        }
      }
    }
  };

  const handleSubmitReport = async () => {
    if (!title || !description || !category) {
      Alert.alert('Validation Error', 'Please fill in all required fields.');
      return;
    }
    if (!attachmentUri) {
      Alert.alert('Validation Error', 'Please select an image or video.');
      return;
    }

    const reportPayload: ReportPayload = {
      title,
      description,
      incident_type: category,
      severity,
      attachment: [attachmentUri],
      category,
      location,
      is_anonymous: isAnonymous,
    };

    setIsLoading(true);
    try {
      await submitReport(reportPayload);
      router.push({ pathname: '/(user tabs)/feed' });
    } catch (error) {
      console.error('Error submitting report:', error);
      Alert.alert(
        'Submission Error',
        'There was an error submitting your report. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.container}>
          {isLoading && (
            <View style={styles.loadingOverlay}>
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          )}
          <ParallaxScrollView
            headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
            headerImage={
              <IconSymbol
                size={310}
                color="#808080"
                name="exclamationmark.octagon.fill"
                style={styles.headerImage}
              />
            }
          >
            <TextInput
              placeholder="Enter title"
              placeholderTextColor={theme.icon2}
              style={[
                {
                  color: theme.text,
                  borderColor: theme.tint,
                  borderWidth: 1,
                  borderRadius: 5,
                  padding: 10,
                },
              ]}
              numberOfLines={1}
              value={title}
              onChangeText={setTitle}
              maxLength={50}
            />

            {attachmentUri && (
              <Image
                source={{ uri: attachmentUri }}
                style={styles.imagePreview}
              />
            )}

            <TextInput
              placeholder="Enter description of the incident"
              placeholderTextColor={theme.icon2}
              multiline
              style={[
                {
                  color: theme.text,
                  borderColor: theme.tint,
                  borderWidth: 1,
                  borderRadius: 5,
                  padding: 10,
                  height: 100,
                  textAlignVertical: 'top',
                },
              ]}
              numberOfLines={5}
              value={description}
              onChangeText={setDescription}
              maxLength={1000}
            />

            <View style={styles.checkboxContainer}>
              <Checkbox
                style={styles.checkbox}
                value={isAnonymous}
                onValueChange={setIsAnonymous}
                color={isAnonymous ? theme.tint : undefined}
              />
              <Text style={[styles.checkboxLabel, { color: theme.text }]}>
                Report Anonymously
              </Text>
            </View>

            <View style={styles.dropdownContainer}>
              <Picker
                selectedValue={category}
                onValueChange={(itemValue) => setCategory(itemValue)}
                style={[
                  {
                    backgroundColor: theme.background,
                    color: theme.text,
                  },
                ]}
              >
                <Picker.Item label="Select Category" value="" />
                <Picker.Item label="Security" value="security" />
                <Picker.Item label="Safety" value="safety" />
                <Picker.Item label="Medical" value="medical" />
                <Picker.Item label="Environmental" value="environmental" />
                <Picker.Item label="Technology" value="technology" />
                <Picker.Item label="Behavioral" value="behavioral" />
                <Picker.Item label="Transportation" value="transportation" />
                <Picker.Item label="Facility and Infrastructure" value="facility" />
                <Picker.Item label="Operational" value="operational" />
              </Picker>
            </View>

            {showMapPicker && (
              <MapPicker location={location} onLocationChange={setLocation} />
            )}
          </ParallaxScrollView>

          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              onPress={() => setShowMapPicker(!showMapPicker)}
              style={styles.iconButton}
            >
              <IconSymbol size={30} color={theme.icon2} name="map" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSelectImages} style={styles.iconButton}>
              <IconSymbol size={30} color={theme.icon2} name="camera.fill" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSelectVideos} style={styles.iconButton}>
              <IconSymbol size={30} color={theme.icon2} name="film.fill" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSubmitReport} style={styles.iconButton}>
              <IconSymbol size={30} color={theme.icon2} name="paperplane.fill" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 5,
    marginVertical: 10,
    backgroundColor: '#eaeaea',
    alignSelf: 'center',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  checkbox: {
    marginRight: 8,
  },
  checkboxLabel: {
    fontSize: 16,
  },
  dropdownContainer: {
    marginVertical: 10,
    borderWidth: 1,
    borderRadius: 5,
  },
  mapPicker: {
    width: '100%',
    height: 200,
    marginVertical: 10,
    marginBottom: 80,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    right: 20,
    gap: 10,
  },
  iconButton: {
    backgroundColor: 'transparent',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});