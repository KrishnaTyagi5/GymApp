
import React, {useState} from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../types/navigationTypes';
import CustomAlert from '../components/CustomAlert';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ForgotPassword'
>;

type AlertType = 'success' | 'error' | 'warning' | 'info';

const ForgotPasswordScreen = ({navigation}: Props) => {
  const [email, setEmail] = useState('');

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

  const handleSendResetLink = async () => {
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      showCustomAlert(
        'warning',
        'Missing Email',
        'Please enter your registered email address.',
      );
      return;
    }

    try {
      const response = await fetch(
        'https://gymweb-api.onrender.com/api/user/forgot-password',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: cleanEmail,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        showCustomAlert(
          'success',
          'Request Successful',
          data.message ||
            'Password reset instructions have been sent to your email.',
        );
      } else {
        showCustomAlert(
          'error',
          'Unable to Process Request',
          data.message || 'Unable to process your request.',
        );
      }
    } catch (error) {
      showCustomAlert(
        'error',
        'Network Error',
        'Unable to connect to the server. Please try again.',
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        enableOnAndroid
        enableAutomaticScroll
        extraScrollHeight={25}
        keyboardOpeningTime={0}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>?</Text>
        </View>

        <Text style={styles.heading}>Forgot Password?</Text>

        <Text style={styles.subtitle}>
          Don't worry. We'll help you get back into your account.
        </Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>Registered Email Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your registered email"
            placeholderTextColor="#8A938B"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleSendResetLink}
          />

          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSendResetLink}
            activeOpacity={0.8}>
            <Text style={styles.sendButtonText}>
              Send Temporary Password
            </Text>
          </TouchableOpacity>

          <View style={styles.noticeCard}>
            <Text style={styles.noticeText}>
              NOTE - A secure password reset email containing a temporary
              password will be sent to your registered email address. Please
              check your inbox and spam folder.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}>
          <Text style={styles.backButtonText}>← Back to Login</Text>
        </TouchableOpacity>
      </KeyboardAwareScrollView>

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
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111813',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  iconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#B7F34B',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 22,
  },
  iconText: {
    color: '#111813',
    fontSize: 34,
    fontWeight: 'bold',
  },
  heading: {
    color: '#B7F34B',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#D4DAD5',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 28,
  },
  formCard: {
    backgroundColor: '#1B241D',
    borderColor: '#38443B',
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    height: 52,
    backgroundColor: '#111813',
    borderColor: '#38443B',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#FFFFFF',
    fontSize: 15,
  },
  sendButton: {
    height: 52,
    backgroundColor: '#B7F34B',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  sendButtonText: {
    color: '#111813',
    fontSize: 15,
    fontWeight: 'bold',
  },
  noticeCard: {
    backgroundColor: '#252F23',
    borderColor: '#586B37',
    borderWidth: 1,
    borderRadius: 14,
    padding: 15,
    marginTop: 20,
  },
  noticeText: {
    color: '#F0F3ED',
    fontSize: 13,
    lineHeight: 21,
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 22,
  },
  backButtonText: {
    color: '#B7F34B',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default ForgotPasswordScreen;
