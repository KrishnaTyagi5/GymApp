
import React, {useEffect, useState} from 'react';

import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {launchImageLibrary} from 'react-native-image-picker';
import {ImagePlus, UserRound, Mail} from 'lucide-react-native';

import {getUserProfile} from '../../services/profileService';
import CustomAlert from '../../components/CustomAlert';

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  accent: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
};

type AlertType = 'success' | 'error' | 'warning' | 'info';

const UploadProfileImageScreen = () => {
  const [email, setEmail] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Custom alert states
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertType, setAlertType] = useState<AlertType>('info');
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const showCustomAlert = (
    type: AlertType,
    title: string,
    message: string,
  ) => {
    setAlertType(type);
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  // Fetch the user's email from the Profile API.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getUserProfile();

        // Support common API response structures.
        const profile =
          response?.user ??
          response?.profile ??
          response?.data?.user ??
          response?.data?.profile ??
          response?.data ??
          response;

        if (profile?.email) {
          setEmail(profile.email);
        } else {
          setEmail('');
        }
      } catch (error) {
        console.log('Profile loading error:', error);

        showCustomAlert(
          'error',
          'Unable to Load Profile',
          'Unable to load your profile details. Please try again.',
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Open the phone gallery.
  const chooseImage = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
        quality: 0.8,
      });

      if (result.didCancel) {
        return;
      }

      if (result.errorCode) {
        showCustomAlert(
          'error',
          'Image Selection Failed',
          result.errorMessage || 'Unable to select an image.',
        );
        return;
      }

      const selectedImage = result.assets?.[0];

      if (selectedImage?.uri) {
        setImageUri(selectedImage.uri);
      }
    } catch (error) {
      console.log('Image picker error:', error);

      showCustomAlert(
        'error',
        'Image Selection Error',
        'Something went wrong while selecting the image.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screenContainer}>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>Upload Profile Image</Text>

          <Text style={styles.subtitle}>
            Manage your Fitness Club profile picture.
          </Text>

          <View style={styles.profileCard}>
            <View style={styles.imageContainer}>
              {imageUri ? (
                <Image source={{uri: imageUri}} style={styles.profileImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <UserRound size={55} color={COLORS.accent} />
                </View>
              )}
            </View>

            <Text style={styles.imageTitle}>
              {imageUri ? 'Image Selected' : 'Your Profile Picture'}
            </Text>

            <Text style={styles.imageSubtitle}>
              {imageUri
                ? 'You can choose another image if needed.'
                : 'Choose a photo from your gallery.'}
            </Text>

            <Pressable style={styles.chooseButton} onPress={chooseImage}>
              <ImagePlus size={19} color={COLORS.background} />
              <Text style={styles.chooseButtonText}>
                {imageUri ? 'Choose Another Image' : 'Choose Image'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Email Address</Text>

            <View style={styles.emailContainer}>
              <Mail size={19} color={COLORS.muted} />

              {loading ? (
                <ActivityIndicator
                  color={COLORS.accent}
                  style={styles.loader}
                />
              ) : (
                <Text style={styles.emailText}>
                  {email || 'Email not available'}
                </Text>
              )}
            </View>
          </View>
        </ScrollView>

        {/* Custom Alert */}
        <CustomAlert
          visible={alertVisible}
          type={alertType}
          title={alertTitle}
          message={alertMessage}
          buttonText="OK"
          onButtonPress={() => setAlertVisible(false)}
          onClose={() => setAlertVisible(false)}
        />
      </View>
    </SafeAreaView>
  );
};

import {ScrollView} from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screenContainer: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 35,
  },
  heading: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 8,
    marginBottom: 25,
  },
  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageContainer: {
    width: 135,
    height: 135,
    borderRadius: 70,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.accent,
    marginBottom: 18,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    flex: 1,
    backgroundColor: '#263329',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  imageSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 7,
    marginBottom: 20,
    textAlign: 'center',
  },
  chooseButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  chooseButtonText: {
    color: COLORS.background,
    fontSize: 14,
    fontWeight: 'bold',
  },
  detailsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    marginTop: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    color: COLORS.muted,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 9,
  },
  emailContainer: {
    minHeight: 52,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  emailText: {
    color: COLORS.white,
    fontSize: 14,
    flex: 1,
  },
  loader: {
    flex: 1,
  },
  readOnlyTag: {
    backgroundColor: '#303B32',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },
  readOnlyText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: 'bold',
  },
  helperText: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 9,
  },
  noticeContainer: {
    backgroundColor: '#263329',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
  },
  noticeTitle: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  noticeText: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
  },
});

export default UploadProfileImageScreen;
