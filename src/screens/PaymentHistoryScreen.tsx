
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ScrollView,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';

import {
  ArrowLeft,
  Wallet,
  CreditCard,
  Clock3,
} from 'lucide-react-native';

import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigationTypes';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'PaymentHistory'
>;

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
};

const PaymentHistoryScreen = ({navigation}: Props) => {

  // Payment history will be fetched from the backend here
  // Example future integration:
  // const response = await getPaymentHistory();

  const paymentHistory: any[] = [];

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

          <Text style={styles.headerTitle}>Payment History</Text>

          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          {/* Summary Card */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryIcon}>
              <Wallet size={25} color={COLORS.lime} />
            </View>

            <Text style={styles.summaryTitle}>
              Your Payments
            </Text>

            <Text style={styles.summaryDescription}>
              View your membership payment records and transaction details.
            </Text>
          </View>

          {/* Payment Records */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Transaction History
            </Text>

            {paymentHistory.length === 0 ? (
              <View style={styles.emptyCard}>
                <View style={styles.emptyIcon}>
                  <CreditCard
                    size={34}
                    color={COLORS.lime}
                  />
                </View>

                <Text style={styles.emptyTitle}>
                  No Payment History
                </Text>

                <Text style={styles.emptyDescription}>
                  You haven't made any membership payments yet. Your
                  completed transactions will appear here.
                </Text>

                <Pressable
                  style={styles.membershipButton}
                  onPress={() => navigation.navigate('Membership')}>
                  <Text style={styles.membershipButtonText}>
                    Explore Membership Plans
                  </Text>
                </Pressable>
              </View>
            ) : (
              paymentHistory.map((payment, index) => (
                <View
                  key={payment.id || index}
                  style={styles.paymentCard}>

                  <View style={styles.paymentTopRow}>
                    <View style={styles.paymentIcon}>
                      <CreditCard
                        size={21}
                        color={COLORS.lime}
                      />
                    </View>

                    <View style={styles.paymentInfo}>
                      <Text style={styles.planName}>
                        {payment.planName}
                      </Text>

                      <Text style={styles.paymentDate}>
                        {payment.date}
                      </Text>
                    </View>

                    <Text style={styles.paymentAmount}>
                      ₹{payment.amount}
                    </Text>
                  </View>

                  <View style={styles.paymentDivider} />

                  <View style={styles.paymentBottomRow}>
                    <Text style={styles.paymentMethod}>
                      {payment.method}
                    </Text>

                    <Text style={styles.paymentStatus}>
                      {payment.status}
                    </Text>
                  </View>
                </View>
              ))
            )}
          </View>

          {/* Information */}
          <View style={styles.infoCard}>
            <Clock3 size={19} color={COLORS.lime} />

            <Text style={styles.infoText}>
              Your payment records will be updated here after successful
              membership transactions.
            </Text>
          </View>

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
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 15,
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

  headerTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },

  headerPlaceholder: {
    width: 42,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 17,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 10,
  },

  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  summaryTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
  },

  summaryDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },

  section: {
    marginTop: 28,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 14,
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
  },

  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },

  emptyTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
  },

  emptyDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 9,
  },

  membershipButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 10,
    paddingHorizontal: 17,
    paddingVertical: 13,
    marginTop: 21,
  },

  membershipButtonText: {
    color: COLORS.background,
    fontSize: 12,
    fontWeight: '800',
  },

  paymentCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },

  paymentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },

  paymentInfo: {
    flex: 1,
    marginLeft: 11,
  },

  planName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },

  paymentDate: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  paymentAmount: {
    color: COLORS.lime,
    fontSize: 15,
    fontWeight: '800',
  },

  paymentDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 13,
  },

  paymentBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  paymentMethod: {
    color: COLORS.muted,
    fontSize: 11,
  },

  paymentStatus: {
    color: COLORS.lime,
    fontSize: 11,
    fontWeight: '700',
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    backgroundColor: COLORS.card,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginTop: 23,
  },

  infoText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
  },
});

export default PaymentHistoryScreen;
