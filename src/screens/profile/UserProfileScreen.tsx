
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../../types/navigationTypes';
import {
  getUserProfile,
  updateUserProfile,
  logoutUser,
} from '../../services/profileService';
import CustomAlert from '../../components/CustomAlert';

type Props = NativeStackScreenProps<RootStackParamList, 'UserProfile'>;

type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

type AlertType = 'success' | 'error' | 'warning' | 'info';

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
  danger: '#FF6B6B',
};

const UserProfileScreen = ({navigation}: Props) => {
  const [profile, setProfile] = useState<ProfileData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertType, setAlertType] = useState<AlertType>('info');
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertButtonText, setAlertButtonText] = useState('OK');
  const [alertAction, setAlertAction] = useState<() => void>(() => {});

  const showCustomAlert = (
    type: AlertType,
    title: string,
    message: string,
    buttonText: string = 'OK',
    onButtonPress: () => void = () => setAlertVisible(false),
  ) => {
    setAlertType(type);
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertButtonText(buttonText);
    setAlertAction(() => onButtonPress);
    setAlertVisible(true);
  };

  const loadProfile = async () => {
    try {
      setLoading(true);

      const response = await getUserProfile();

      const user = response?.data ?? response?.user ?? response;

      setProfile({
        firstName: user?.firstName ?? '',
        lastName: user?.lastName ?? '',
        email: user?.email ?? '',
        phone: user?.phone ?? user?.mobileNo ?? '',
      });
    } catch (error) {
      showCustomAlert(
        'error',
        'Unable to Load Profile',
        'Please check your connection and try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSaveProfile = async () => {
    if (!profile.firstName.trim()) {
      showCustomAlert(
        'warning',
        'Missing Information',
        'First name is required.',
      );
      return;
    }

    try {
      setSaving(true);

      // Email is intentionally excluded because it cannot be changed.
      await updateUserProfile({
        firstName: profile.firstName.trim(),
        lastName: profile.lastName.trim(),
        phone: profile.phone.trim(),
      });

      setEditing(false);

      showCustomAlert(
        'success',
        'Success',
        'Your profile has been updated.',
      );
    } catch (error) {
      showCustomAlert(
        'error',
        'Update Failed',
        'Unable to update your profile.',
      );
    } finally {
      setSaving(false);
    }
  };

  const confirmLogout = async () => {
    setAlertVisible(false);

    try {
      await logoutUser();
    } catch (error) {
      // Continue to Welcome even if the logout API fails.
    } finally {
      navigation.reset({
        index: 0,
        routes: [{name: 'Welcome'}],
      });
    }
  };

  const handleLogout = () => {
    showCustomAlert(
      'warning',
      'Logout',
      'Are you sure you want to logout from Fitness Club?',
      'Logout',
      confirmLogout,
    );
  };

  const updateField = (
    field: 'firstName' | 'lastName' | 'phone',
    value: string,
  ) => {
    setProfile(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  const renderProfileField = (
    label: string,
    field: 'firstName' | 'lastName' | 'phone',
    placeholder: string,
    keyboardType: 'default' | 'phone-pad' = 'default',
  ) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <TextInput
        style={[styles.input, !editing && styles.readOnlyInput]}
        value={profile[field]}
        onChangeText={value => updateField(field, value)}
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        keyboardType={keyboardType}
        editable={editing}
        autoCapitalize="words"
      />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.lime} />
        <Text style={styles.loadingText}>Loading your profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        enableOnAndroid
        enableAutomaticScroll
        extraScrollHeight={25}
        keyboardOpeningTime={0}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>

          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Profile Heading */}
        <View style={styles.profileHeading}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile.firstName
                ? profile.firstName.charAt(0).toUpperCase()
                : 'U'}
            </Text>
          </View>

          <Text style={styles.userName}>
            {profile.firstName} {profile.lastName}
          </Text>

          <Text style={styles.userEmail}>{profile.email}</Text>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <Pressable
              onPress={() => {
                if (editing) {
                  setEditing(false);
                  loadProfile();
                } else {
                  setEditing(true);
                }
              }}>
              <Text style={styles.actionText}>
                {editing ? 'Cancel' : 'Edit'}
              </Text>
            </Pressable>
          </View>

          {renderProfileField(
            'First Name',
            'firstName',
            'Enter first name',
          )}

          {renderProfileField(
            'Last Name',
            'lastName',
            'Enter last name',
          )}

          {/* Registered Email - Always Read Only */}
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Email Address</Text>

            <View style={[styles.input, styles.emailContainer]}>
              <Text
                style={[
                  styles.emailText,
                  !profile.email && styles.emailPlaceholder,
                ]}>
                {profile.email || 'Email not available'}
              </Text>

              <Text style={styles.lockIcon}>🔒</Text>
            </View>

            <Text style={styles.emailHint}>
              Your registered email address cannot be changed.
            </Text>
          </View>

          {renderProfileField(
            'Phone Number',
            'phone',
            'Enter phone number',
            'phone-pad',
          )}

          {editing && (
            <Pressable
              style={[
                styles.primaryButton,
                saving && styles.disabledButton,
              ]}
              onPress={handleSaveProfile}
              disabled={saving}>
              {saving ? (
                <ActivityIndicator color={COLORS.background} />
              ) : (
                <Text style={styles.primaryButtonText}>
                  Save Changes
                </Text>
              )}
            </Pressable>
          )}
        </View>

        {/* Logout */}
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>

        <Text style={styles.footerText}>Fitness Club</Text>
      </KeyboardAwareScrollView>

      {/* Custom Alert */}
      <CustomAlert
        visible={alertVisible}
        type={alertType}
        title={alertTitle}
        message={alertMessage}
        buttonText={alertButtonText}
        onButtonPress={alertAction}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: COLORS.muted,
    marginTop: 12,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  backText: {
    color: COLORS.lime,
    fontSize: 16,
    fontWeight: '600',
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: 'bold',
  },

  headerSpacer: {
    width: 45,
  },

  profileHeading: {
    alignItems: 'center',
    marginBottom: 28,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.lime,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatarText: {
    color: COLORS.background,
    fontSize: 34,
    fontWeight: 'bold',
  },

  userName: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
  },

  userEmail: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 5,
  },

  section: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },

  actionText: {
    color: COLORS.lime,
    fontSize: 15,
    fontWeight: 'bold',
  },

  fieldContainer: {
    marginBottom: 15,
  },

  fieldLabel: {
    color: COLORS.muted,
    fontSize: 13,
    marginBottom: 7,
  },

  input: {
    minHeight: 49,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 13,
    color: COLORS.white,
    backgroundColor: COLORS.background,
    fontSize: 15,
    marginBottom: 12,
  },

  readOnlyInput: {
    opacity: 0.8,
  },

  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
  },

  emailText: {
    color: COLORS.white,
    fontSize: 15,
    flex: 1,
  },

  emailPlaceholder: {
    color: COLORS.muted,
  },

  lockIcon: {
    fontSize: 15,
    marginLeft: 10,
  },

  emailHint: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: -5,
    marginBottom: 12,
  },

  primaryButton: {
    minHeight: 49,
    backgroundColor: COLORS.lime,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  primaryButtonText: {
    color: COLORS.background,
    fontSize: 15,
    fontWeight: 'bold',
  },

  disabledButton: {
    opacity: 0.7,
  },

  logoutButton: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  logoutText: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: 'bold',
  },

  footerText: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 25,
    fontSize: 13,
  },
});

export default UserProfileScreen;
