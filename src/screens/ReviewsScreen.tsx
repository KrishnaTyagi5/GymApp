
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ArrowLeft, MessageSquareText, Star} from 'lucide-react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../types/navigationTypes';
import {getAllReviews} from '../services/reviewService';

type Props = NativeStackScreenProps<RootStackParamList, 'Reviews'>;

type Review = {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
};

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
  red: '#FF7777',
};

const ReviewsScreen = ({navigation}: Props) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadReviews = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await getAllReviews();

      const records = Array.isArray(response)
        ? response
        : response?.reviews ?? response?.data?.reviews ??
          response?.data;

      if (!Array.isArray(records)) {
        throw new Error('Invalid reviews response.');
      }

      const formattedReviews: Review[] = records.map(
        (item: any, index: number) => ({
          id: String(item._id ?? item.id ?? index),
          userName:
            item.userName ??
            item.user?.name ??
            item.user?.firstName ??
            'Fitness Club User',
          rating: Number(item.rating ?? 0),
          comment: item.comment ?? item.review ?? '',
          date: item.date ?? item.createdAt ?? '',
        }),
      );

      setReviews(formattedReviews);
    } catch (err) {
      console.log('Get reviews error:', err);
      setError('Unable to load reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const renderStars = (rating: number) => {
    return (
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            size={17}
            color={COLORS.lime}
            fill={star <= rating ? COLORS.lime : 'transparent'}
          />
        ))}
      </View>
    );
  };

  const formatDate = (date: string) => {
    if (!date) {
      return 'Date not available';
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <ArrowLeft size={22} color={COLORS.white} />
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Member Reviews</Text>
            <Text style={styles.headerSubtitle}>
              See what our members say about Fitness Club
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryIcon}>
              <MessageSquareText size={25} color={COLORS.lime} />
            </View>

            <View style={styles.summaryText}>
              <Text style={styles.summaryTitle}>Community Reviews</Text>
              <Text style={styles.summaryDescription}>
                Feedback shared by Fitness Club users.
              </Text>
            </View>
          </View>

          {loading ? (
            <ActivityIndicator
              size="large"
              color={COLORS.lime}
              style={styles.loader}
            />
          ) : error !== '' ? (
            <View style={styles.emptyCard}>
              <Text style={styles.errorText}>{error}</Text>

              <Pressable
                style={styles.retryButton}
                onPress={loadReviews}>
                <Text style={styles.retryButtonText}>Try Again</Text>
              </Pressable>
            </View>
          ) : reviews.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIcon}>
                <Star size={34} color={COLORS.lime} />
              </View>

              <Text style={styles.emptyTitle}>No Reviews Yet</Text>

              <Text style={styles.emptyDescription}>
                Member reviews will appear here once users start sharing
                their feedback.
              </Text>

              <Pressable
                style={styles.addReviewButton}
                onPress={() => navigation.navigate('AddReview')}>
                <Text style={styles.addReviewButtonText}>Write a Review</Text>
              </Pressable>
            </View>
          ) : (
            reviews.map(review => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <View style={styles.userAvatar}>
                    <Text style={styles.avatarText}>
                      {review.userName.charAt(0).toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.userDetails}>
                    <Text style={styles.userName}>{review.userName}</Text>
                    <Text style={styles.reviewDate}>
                      {formatDate(review.date)}
                    </Text>
                  </View>
                </View>

                {renderStars(review.rating)}

                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 15,
    gap: 13,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 25,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 16,
    gap: 13,
    marginBottom: 20,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryText: {
    flex: 1,
  },
  summaryTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  summaryDescription: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },
  loader: {
    marginTop: 45,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    marginTop: 5,
  },
  emptyIcon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  emptyTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
  emptyDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },
  addReviewButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 10,
    paddingHorizontal: 22,
    paddingVertical: 12,
    marginTop: 18,
  },
  addReviewButtonText: {
    color: COLORS.background,
    fontSize: 13,
    fontWeight: '800',
  },
  reviewCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 16,
    marginBottom: 13,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },
  userAvatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.lime,
    fontSize: 17,
    fontWeight: '800',
  },
  userDetails: {
    marginLeft: 11,
    flex: 1,
  },
  userName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  reviewDate: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 11,
  },
  reviewComment: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
  },
  errorText: {
    color: COLORS.red,
    textAlign: 'center',
    fontSize: 13,
  },
  retryButton: {
    borderWidth: 1,
    borderColor: COLORS.lime,
    borderRadius: 10,
    paddingHorizontal: 22,
    paddingVertical: 11,
    marginTop: 16,
  },
  retryButtonText: {
    color: COLORS.lime,
    fontWeight: '700',
  },
});

export default ReviewsScreen;
