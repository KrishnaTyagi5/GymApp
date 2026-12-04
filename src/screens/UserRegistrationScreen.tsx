
import React, {useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Eye, EyeOff} from 'lucide-react-native';

import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigationTypes';
import CustomAlert from '../components/CustomAlert';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'UserRegistration'
>;

type AlertType = 'success' | 'error' | 'warning' | 'info';

function UserRegistrationScreen({navigation}: Props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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
    onPress?: () => void,
  ) => {
    setAlertType(type);
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertButtonText(buttonText);
    setAlertAction(() => onPress || (() => setAlertVisible(false)));
    setAlertVisible(true);
  };

  const handleAlertButtonPress = () => {
    setAlertVisible(false);
    alertAction();
  };

  const handleRegister = async () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !mobile.trim() ||
      !password ||
      !confirmPassword
    ) {
      showCustomAlert(
        'warning',
        'Missing Details',
        'Please fill in all the fields.',
      );
      return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showCustomAlert(
        'warning',
        'Invalid Email',
        'Please enter a valid email address.',
      );
      return;
    }

    // Validate mobile number
    if (!/^\d{10}$/.test(mobile.trim())) {
      showCustomAlert(
        'warning',
        'Invalid Mobile Number',
        'Please enter a valid 10-digit mobile number.',
      );
      return;
    }

    // Validate password
    if (password.length < 6) {
      showCustomAlert(
        'warning',
        'Weak Password',
        'Password must contain at least 6 characters.',
      );
      return;
    }

    // Validate confirm password
    if (password !== confirmPassword) {
      showCustomAlert(
        'warning',
        'Password Mismatch',
        'Password and Confirm Password do not match.',
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        'https://gymweb-api.onrender.com/api/user/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            mobileNo: mobile.trim(),
            password,
          }),
        },
      );

      const responseText = await response.text();

      let data: any = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = {message: responseText};
      }

      if (!response.ok) {
        showCustomAlert(
          'error',
          'Registration Failed',
          data.message || 'Unable to create your account.',
        );
        return;
      }

      showCustomAlert(
        'success',
        'Registration Successful!',
        data.message || 'Your account has been created successfully.',
        'Continue',
        () => navigation.replace('UserDashboard'),
      );
    } catch (error) {
      showCustomAlert(
        'error',
        'Connection Error',
        'Could not connect to the server. Please check your internet connection and try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContainer}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      extraScrollHeight={35}
      keyboardOpeningTime={250}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <View style={styles.formContainer}>
        <Image
          source={require('../assets/fitness logo.jpg')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.heading}>Create Account</Text>

        <Text style={styles.subtitle}>
          Join Fitness Club
        </Text>

        <TextInput
          style={styles.input}
          placeholder="First Name"
          placeholderTextColor="#A6B09F"
          value={firstName}
          onChangeText={setFirstName}
          autoCapitalize="words"
          autoCorrect={false}
          returnKeyType="next"
        />

        <TextInput
          style={styles.input}
          placeholder="Last Name"
          placeholderTextColor="#A6B09F"
          value={lastName}
          onChangeText={setLastName}
          autoCapitalize="words"
          autoCorrect={false}
          returnKeyType="next"
        />

        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#A6B09F"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />

        <TextInput
          style={styles.input}
          placeholder="Mobile Number"
          placeholderTextColor="#A6B09F"
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          maxLength={10}
          returnKeyType="next"
        />

        {/* Password field */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor="#A6B09F"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
            activeOpacity={0.7}>
            {showPassword ? (
              <EyeOff size={22} color="#B7F34B" />
            ) : (
              <Eye size={22} color="#B7F34B" />
            )}
          </TouchableOpacity>
        </View>

        {/* Confirm Password field */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Confirm Password"
            placeholderTextColor="#A6B09F"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleRegister}
          />

          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            activeOpacity={0.7}>
            {showConfirmPassword ? (
              <EyeOff size={22} color="#B7F34B" />
            ) : (
              <Eye size={22} color="#B7F34B" />
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.registerButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleRegister}
          disabled={loading}>
          <Text style={styles.registerButtonText}>
            {loading ? 'Registering...' : 'Register'}
          </Text>
        </TouchableOpacity>

        <View style={styles.loginContainer}>
          <Text style={styles.normalText}>
            Already have an account?{' '}
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('UserLogin')}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>

      <CustomAlert
        visible={alertVisible}
        type={alertType}
        title={alertTitle}
        message={alertMessage}
        buttonText={alertButtonText}
        onButtonPress={handleAlertButtonPress}
        onClose={() => setAlertVisible(false)}
      />
    </KeyboardAwareScrollView>
  );
}

export default UserRegistrationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111813',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 25,
  },
  formContainer: {
    width: '100%',
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 15,
    borderRadius: 55,
  },
  heading: {
    color: '#B7F34B',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    backgroundColor: '#263329',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#43533D',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
    marginBottom: 13,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#263329',
    borderWidth: 1,
    borderColor: '#43533D',
    borderRadius: 10,
    marginBottom: 13,
  },
  passwordInput: {
    flex: 1,
    color: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
  },
  eyeButton: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  registerButton: {
    backgroundColor: '#B7F34B',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  disabledButton: {
    opacity: 0.6,
  },
  registerButtonText: {
    color: '#111813',
    fontSize: 17,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 23,
    flexWrap: 'wrap',
  },
  normalText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  loginText: {
    color: '#B7F34B',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
