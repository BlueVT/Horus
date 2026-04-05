import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, useColorScheme, TouchableOpacity, Alert, ScrollView, ActivityIndicator, TextInput, Linking, Modal, Switch } from 'react-native';
import { Link, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '@/constants/Colors';
import { getProfile, logout, updateUser, changePassword, deleteUser, isLoggedIn } from '../api/authContext';

export default function UserProfileScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editEmail, setEditEmail] = useState('');
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [toggleEmailNotification, setToggleEmailNotification] = useState<boolean>(false);
  const [togglePushNotification, setTogglePushNotification] = useState<boolean>(false);

  useEffect(() => {
    async function loadUserProfile() {
      try {
        const fetchedProfile = await getProfile();
        setUser(fetchedProfile);
        setEditEmail(fetchedProfile?.email || '');
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    }
    if (isLoggedIn()) {
      loadUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const handleSignOut = () => {
    logout()
      .then(() => {
        Alert.alert('Sign Out', 'You have been signed out successfully.');
        setUser(null);
        router.push({ pathname: '/(screens)/signIn' });
      })
      .catch((error) => {
        console.error('Error signing out:', error);
        Alert.alert('Sign Out Error', 'An error occurred while signing out.');
      });
  };

  const handleSectionClick = (section: string) => {
    if (section === 'Notifications') {
      setShowNotifications(true);
    } else if (section === 'Contact Us') {
      Alert.alert('Contact Us', 'Phone: +1-555-123-4567\nEmail: support@example.com');
    } else if (section === 'Privacy Policy') {
      Linking.openURL('https://www.google.com');
    } else {
      Alert.alert(`${section} Section`, `You clicked on ${section}`);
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
        setSelectedImageUri(result.assets[0].uri);
      }
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const payload: { name?: string; profilePicture?: any } = {};

      if (editEmail) {
        payload.name = editEmail;
      }

      if (selectedImageUri) {
        payload.profilePicture = {
          uri: selectedImageUri,
          name: "profile-picture.jpg",
          type: "image/jpeg",
        };
      }

      const updatedProfile = await updateUser(payload);
      setUser(updatedProfile);
      Alert.alert("Profile Updated", "Your profile has been updated successfully.");
      setIsEditing(false);
    } catch (error: any) {
      console.error("Profile update error:", error);
    }
  };

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword) {
      Alert.alert('Validation', 'Please enter both old and new passwords.');
      return;
    }
    try {
      await changePassword(oldPassword, newPassword);
      Alert.alert('Password Changed', 'Your password has been updated.');
      setOldPassword('');
      setNewPassword('');
    } catch (error: any) {
      console.error('Change password error:', error);
      Alert.alert('Error', 'Failed to change password.');
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete your account?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteUser();
            Alert.alert('Account Deleted', 'Your account has been deleted.');
            router.push({ pathname: '/(screens)/signIn' });
          } catch (error: any) {
            console.error('Delete user error:', error);
            Alert.alert('Error', 'Failed to delete account.');
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.text} />
      </View>
    );
  }

  if (!user) {
    router.push({ pathname: '/(screens)/signIn' });
    return null;
    // Uncomment the following code if you want to show the buttons when the user is not logged in
    // return (
    //   <View style={[styles.container, { backgroundColor: theme.background }]}>
    //     <Text style={[styles.message, { color: theme.text }]}>You are not logged in.</Text>
    //     <Link href="/signIn" style={[styles.button, { backgroundColor: theme.icon }]}>
    //       <Text style={[styles.buttonText, { color: theme.iconText }]}>Sign In</Text>
    //     </Link>
    //     <Link href="/signUp" style={[styles.button, { backgroundColor: theme.icon }]}>
    //       <Text style={[styles.buttonText, { color: theme.iconText }]}>Sign Up</Text>
    //     </Link>
    //   </View>
    // );
  }

  return (
    <>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={[styles.profileContainer, { backgroundColor: theme.background }]}>
          <Image
            source={
              selectedImageUri
                ? { uri: selectedImageUri }
                : user.profile_picture
                ? { uri: user.profile_picture }
                : require('@/assets/images/react-logo.png')
            }
            style={styles.profileImage}
          />

          {isEditing ? (
            <>
              
              <TouchableOpacity
                style={[styles.selectImageButton, { backgroundColor: theme.icon }]}
                onPress={handleSelectImages}
              >
                <Text style={[styles.buttonText, { color: theme.iconText }]}>
                  Select Profile Picture
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.updateButton, { backgroundColor: theme.icon }]}
                onPress={handleUpdateProfile}
              >
                <Text style={[styles.buttonText, { color: theme.iconText }]}>Change Profile Picture</Text>
              </TouchableOpacity>

              <Text style={[styles.sectionHeader, { color: theme.text }]}></Text>

              <TextInput
                style={[styles.textInput, { color: theme.text, borderColor: theme.icon }]}
                placeholder="Old Password"
                placeholderTextColor={theme.text}
                secureTextEntry
                value={oldPassword}
                onChangeText={setOldPassword}
              />
              <TextInput
                style={[styles.textInput, { color: theme.text, borderColor: theme.icon }]}
                placeholder="New Password"
                placeholderTextColor={theme.text}
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
              />
              <TouchableOpacity
                style={[styles.updateButton, { backgroundColor: theme.icon }]}
                onPress={handleChangePassword}
              >
                <Text style={[styles.buttonText, { color: theme.iconText }]}>Change Password</Text>
              </TouchableOpacity>

              <Text style={[styles.sectionHeader, { color: theme.text }]}></Text>

              <TouchableOpacity
                style={[styles.deleteButton, { backgroundColor: 'red' }]}
                onPress={handleDeleteAccount}
              >
                <Text style={[styles.buttonText, { color: '#fff' }]}>Delete Account</Text>
              </TouchableOpacity>

              <Text style={[styles.sectionHeader, { color: theme.text }]}></Text>

              <TouchableOpacity
                style={[styles.cancelButton, { backgroundColor: theme.icon }]}
                onPress={() => setIsEditing(false)}
              >
                <Text style={[styles.buttonText, { color: theme.iconText }]}>Cancel Editing</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <View style={styles.additionalInfoContainer}>
                <Text style={[styles.userName, { color: theme.text }]}>{user.email.split('@')[0]}</Text>
                <Text style={[styles.trustScore, { color: theme.text }]}> Trust Score: {user.credibility_score} </Text>
                <Text style={[styles.email, { color: theme.text }]}>{user.email}</Text>
              </View>
              <View style={styles.sectionContainer}>
                <TouchableOpacity
                  style={[styles.sectionButton, { backgroundColor: theme.icon }]}
                  onPress={() => setIsEditing(true)}
                >
                  <Text style={[styles.sectionText, { color: theme.iconText }]}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.sectionButton, { backgroundColor: theme.icon }]}
                  onPress={() => handleSectionClick('Notifications')}
                >
                  <Text style={[styles.sectionText, { color: theme.iconText }]}>Notifications</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.sectionContainer}>
                <TouchableOpacity
                  style={[styles.sectionButton, { backgroundColor: theme.icon }]}
                  onPress={() => handleSectionClick('Contact Us')}
                >
                  <Text style={[styles.sectionText, { color: theme.iconText }]}>Contact Us</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.sectionButton, { backgroundColor: theme.icon }]}
                  onPress={() => handleSectionClick('Privacy Policy')}
                >
                  <Text style={[styles.sectionText, { color: theme.iconText }]}>Privacy Policy</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
        <View style={[styles.signOutContainer, { backgroundColor: theme.background }]}>
          <TouchableOpacity
            style={[styles.signOutButton, { backgroundColor: theme.icon }]}
            onPress={handleSignOut}
          >
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showNotifications}
        onRequestClose={() => setShowNotifications(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Notification Settings</Text>
            <View style={styles.toggleContainer}>
              <Text style={[styles.modalText, { color: theme.text }]}>Email Notifications</Text>
              <Switch
                value={toggleEmailNotification}
                onValueChange={setToggleEmailNotification}
              />
            </View>
            <View style={styles.toggleContainer}>
              <Text style={[styles.modalText, { color: theme.text }]}>Push Notifications</Text>
              <Switch
                value={togglePushNotification}
                onValueChange={setTogglePushNotification}
              />
            </View>
            <TouchableOpacity
              style={[styles.modalCloseButton, { backgroundColor: theme.icon }]}
              onPress={() => setShowNotifications(false)}
            >
              <Text style={[styles.buttonText, { color: theme.iconText }]}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  message: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  profileContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 20,
  },
  additionalInfoContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  userName: {
    fontSize: 30,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  trustScore: {
    fontSize: 16,
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
  },
  sectionContainer: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  sectionButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
  },
  sectionText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  textInput: {
    width: '90%',
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginVertical: 10,
    fontSize: 16,
  },
  selectImageButton: {
    paddingVertical: 12,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
    marginBottom: 10,
  },
  updateButton: {
    paddingVertical: 12,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
    marginBottom: 10,
  },
  deleteButton: {
    paddingVertical: 12,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
    marginTop: 10,
  },
  cancelButton: {
    paddingVertical: 12,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
    marginTop: 10,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '600',
    marginVertical: 10,
  },
  signOutContainer: {
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  signOutButton: {
    width: 160,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  signOutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  modalText: {
    fontSize: 16,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
  },
  modalCloseButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
});