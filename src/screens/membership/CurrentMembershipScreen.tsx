
import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {
  ArrowLeft,
  CreditCard,
  CalendarDays,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react-native';

import {getCurrentMembership} from '../../services/membershipService';

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
  danger: '#FF6B6B',
};

type MembershipInfo = {
  membershipPlan: string;
  membershipStatus: string;
  membershipStartDate?: string;
};

const CurrentMembershipScreen = ({navigation}: any) => {
  const [membership, setMembership] = useState<MembershipInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadMembership = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await getCurrentMembership();
      const data = response?.data;

      if (!data || !data.membershipStatus) {
        setMembership(null);
        return;
      }

      setMembership({
        membershipPlan: data.membershipPlan ?? '',
        membershipStatus: data.membershipStatus,
        membershipStartDate: data.membershipStartDate,
      });
    } catch (apiError: any) {
      console.log(
        'Current Membership API error:',
        apiError?.response?.data ?? apiError?.message ?? apiError,
      );
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadMembership();
    }, []),
  );

  const formatDate = (date?: string) => {
    if (!date) {
      return 'Not available';
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const status = membership?.membershipStatus ?? '';
  const isActive = status.toLowerCase() === 'active';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <ArrowLeft size={22} color={COLORS.white} />
          </Pressable>

          <Text style={styles.headerTitle}>Current Membership</Text>

          <Pressable
            style={styles.refreshButton}
            onPress={loadMembership}
            disabled={loading}>
            <RefreshCw size={19} color={COLORS.lime} />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {loading ? (
            <View style={styles.centerContainer}>
              <ActivityIndicator size="large" color={COLORS.lime} />
              <Text style={styles.messageText}>
                Loading membership details...
              </Text>
            </View>
          ) : error ? (
            <View style={styles.centerContainer}>
              <Text style={styles.errorTitle}>
                Unable to Load Membership
              </Text>

              <Text style={styles.messageText}>
                Something went wrong while fetching your membership details.
              </Text>

              <Pressable style={styles.retryButton} onPress={loadMembership}>
                <RefreshCw size={16} color={COLORS.background} />
                <Text style={styles.retryButtonText}>Try Again</Text>
              </Pressable>
            </View>
          ) : !membership ? (
            <View style={styles.centerContainer}>
              <CreditCard size={45} color={COLORS.muted} />
              <Text style={styles.emptyTitle}>No Membership Found</Text>
              <Text style={styles.messageText}>
                You have not purchased a membership yet.
              </Text>

              <Pressable
                style={styles.primaryButton}
                onPress={() => navigation.navigate('Membership')}>
                <Text style={styles.primaryButtonText}>
                  Explore Membership Plans
                </Text>
              </Pressable>
            </View>
          ) : (
            <>
              {/* Membership Summary */}
              <View style={styles.membershipCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconContainer}>
                    <CreditCard size={24} color={COLORS.lime} />
                  </View>

                  <View style={styles.statusBadge}>
                    <View
                      style={[
                        styles.statusDot,
                        !isActive && styles.expiredDot,
                      ]}
                    />
                    <Text
                      style={[
                        styles.statusText,
                        !isActive && styles.expiredText,
                      ]}>
                      {status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.planLabel}>YOUR MEMBERSHIP PLAN</Text>

                <Text style={styles.planName}>
                  {membership.membershipPlan || 'Membership'}
                </Text>

                <View style={styles.divider} />

                {/* Start Date */}
                <View style={styles.detailRow}>
                  <View style={styles.detailIcon}>
                    <CalendarDays size={19} color={COLORS.lime} />
                  </View>

                  <View style={styles.detailContent}>
                    <Text style={styles.detailLabel}>
                      Membership Start Date
                    </Text>
                    <Text style={styles.detailValue}>
                      {formatDate(membership.membershipStartDate)}
                    </Text>
                  </View>
                </View>

                {/* Membership Status */}
                <View style={styles.detailRow}>
                  <View style={styles.detailIcon}>
                    <ShieldCheck size={19} color={COLORS.lime} />
                  </View>

                  <View style={styles.detailContent}>
                    <Text style={styles.detailLabel}>
                      Membership Status
                    </Text>
                    <Text
                      style={[
                        styles.detailValue,
                        !isActive && styles.expiredText,
                      ]}>
                      {status}
                    </Text>
                  </View>
                </View>
              </View>

              <Text style={styles.footerText}>
                Thank you for being a part of Fitness Club!
              </Text>
            </>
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
    paddingVertical: 14,
    justifyContent: 'space-between',
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },

  refreshButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  scrollContent: {
    padding: 18,
    flexGrow: 1,
  },

  centerContainer: {
    flex: 1,
    minHeight: 300,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  messageText: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 12,
  },

  errorTitle: {
    color: COLORS.danger,
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
  },

  emptyTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 18,
  },

  retryButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20,
  },

  retryButtonText: {
    color: COLORS.background,
    fontSize: 13,
    fontWeight: '800',
  },

  primaryButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 13,
    marginTop: 22,
  },

  primaryButtonText: {
    color: COLORS.background,
    fontSize: 13,
    fontWeight: '800',
  },

  membershipCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#293729',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 7,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.lime,
  },

  expiredDot: {
    backgroundColor: COLORS.danger,
  },

  statusText: {
    color: COLORS.lime,
    fontSize: 12,
    fontWeight: '800',
  },

  expiredText: {
    color: COLORS.danger,
  },

  planLabel: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 25,
  },

  planName: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '800',
    marginTop: 7,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 22,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 13,
  },

  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailContent: {
    flex: 1,
  },

  detailLabel: {
    color: COLORS.muted,
    fontSize: 11,
    marginBottom: 5,
  },

  detailValue: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },

  footerText: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 24,
  },
});

export default CurrentMembershipScreen;
