
import React, {useState} from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Star, ArrowLeft} from 'lucide-react-native';

import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigationTypes';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'AddReview'
>;

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  input: '#263329',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
};

function AddReviewScreen({navigation}: Props) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitReview = async () => {
    if (rating === 0) {
      Alert.alert('Rating Required', 'Please select a star rating.');
      return;
    }

    if (!comment.trim()) {
      Alert.alert('Review Required', 'Please write your review.');
      return;
    }

    try {
      setSubmitting(true);

      // TODO: Connect the Submit Review API here.
      // Expected request data: { rating, comment }

      Alert.alert(
        'API Not Connected',
        'The review submission API has not been connected yet.',
      );
    } catch (error) {
      Alert.alert(
        'Error',
        'Unable to submit your review. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContainer}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      extraScrollHeight={50}
      keyboardOpeningTime={250}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.formContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}>
          <ArrowLeft size={23} color={COLORS.lime} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Write a Review</Text>

        <Text style={styles.subtitle}>
          Share your experience with Fitness Club
        </Text>

        <View style={styles.reviewCard}>
          <Text style={styles.sectionHeading}>
            Rate Your Experience
          </Text>

          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map(value => (
              <TouchableOpacity
                key={value}
                onPress={() => setRating(value)}
                activeOpacity={0.7}
                style={styles.starButton}>
                <Star
                  size={36}
                  color={COLORS.lime}
                  fill={value <= rating ? COLORS.lime : 'transparent'}
                />
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.ratingText}>
            {rating === 0
              ? 'Select your rating'
              : `${rating} out of 5 stars`}
          </Text>

          <Text style={styles.sectionHeading}>
            Write Your Review
          </Text>

          <TextInput
            style={styles.commentInput}
            placeholder="Tell us about your experience..."
            placeholderTextColor={COLORS.muted}
            value={comment}
            onChangeText={setComment}
            multiline
            textAlignVertical="top"
            maxLength={500}
            autoCorrect={true}
            returnKeyType="default"
          />

          <Text style={styles.characterCount}>
            {comment.length}/500 characters
          </Text>

          <TouchableOpacity
            style={[
              styles.submitButton,
              submitting && styles.disabledButton,
            ]}
            onPress={handleSubmitReview}
            disabled={submitting}
            activeOpacity={0.8}>
            {submitting ? (
              <ActivityIndicator color={COLORS.background} />
            ) : (
              <Text style={styles.submitButtonText}>
                Submit Review
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}

export default AddReviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 40,
  },

  formContainer: {
    width: '100%',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 25,
  },

  backText: {
    color: COLORS.lime,
    fontSize: 15,
    marginLeft: 8,
    fontWeight: '600',
  },

  heading: {
    color: COLORS.lime,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    color: COLORS.white,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 28,
  },

  reviewCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
  },

  sectionHeading: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  starButton: {
    paddingHorizontal: 5,
    paddingVertical: 8,
  },

  ratingText: {
    color: COLORS.lime,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
  },

  commentInput: {
    minHeight: 150,
    backgroundColor: COLORS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 14,
    color: COLORS.white,
    fontSize: 15,
    marginBottom: 8,
  },

  characterCount: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'right',
    marginBottom: 20,
  },

  submitButton: {
    backgroundColor: COLORS.lime,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },

  disabledButton: {
    opacity: 0.6,
  },

  submitButtonText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
