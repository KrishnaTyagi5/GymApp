
import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react-native';

type AlertType = 'success' | 'error' | 'warning' | 'info';

type CustomAlertProps = {
  visible: boolean;
  type: AlertType;
  title: string;
  message: string;
  buttonText?: string;
  onButtonPress: () => void;
  onClose: () => void;
};

function CustomAlert({
  visible,
  type,
  title,
  message,
  buttonText = 'OK',
  onButtonPress,
  onClose,
}: CustomAlertProps) {
  const scaleAnimation = useRef(new Animated.Value(0.85)).current;
  const opacityAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(scaleAnimation, {
          toValue: 1,
          duration: 250,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnimation, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnimation.setValue(0.85);
      opacityAnimation.setValue(0);
    }
  }, [visible, scaleAnimation, opacityAnimation]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={42} color="#B7F34B" />;

      case 'error':
        return <XCircle size={42} color="#FF5C5C" />;

      case 'warning':
        return <AlertTriangle size={42} color="#FFC857" />;

      default:
        return <Info size={42} color="#62B6FF" />;
    }
  };

  const getIconBackground = () => {
    switch (type) {
      case 'success':
        return '#293B20';
      case 'error':
        return '#422323';
      case 'warning':
        return '#44371F';
      default:
        return '#203747';
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />

        <Animated.View
          style={[
            styles.alertContainer,
            {
              opacity: opacityAnimation,
              transform: [{scale: scaleAnimation}],
            },
          ]}>


          <View
            style={[
              styles.iconContainer,
              {backgroundColor: getIconBackground()},
            ]}>
            {getIcon()}
          </View>

          <Text style={styles.title}>{title}</Text>

          <Text style={styles.message}>{message}</Text>

          <Pressable
            style={styles.actionButton}
            onPress={onButtonPress}>
            <Text style={styles.actionButtonText}>{buttonText}</Text>
          </Pressable>

          <Text style={styles.footerText}>FITNESS CLUB</Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

export default CustomAlert;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  alertContainer: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#1B241D',
    borderRadius: 24,
    paddingHorizontal: 25,
    paddingTop: 35,
    paddingBottom: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#344232',
    elevation: 15,
  },
  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    color: '#A4AEA5',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 25,
  },
  actionButton: {
    width: '100%',
    backgroundColor: '#B7F34B',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#111813',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#718071',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 18,
  },
});
