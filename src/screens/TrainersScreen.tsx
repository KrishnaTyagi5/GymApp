
import React, {useEffect, useState} from 'react';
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
import {ArrowLeft, Dumbbell, UserRound} from 'lucide-react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../types/navigationTypes';

type Props = NativeStackScreenProps<RootStackParamList, 'Trainers'>;

type Trainer = {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  contact: string;
};

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
};

const TrainersScreen = ({navigation}: Props) => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // TODO: Connect the Get All Trainers API here.
    // Expected data: an array of available trainers.
    // Do not add sample trainers as real backend data.
  }, []);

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
            <Text style={styles.headerTitle}>Our Trainers</Text>
            <Text style={styles.headerSubtitle}>
              Meet the trainers available at Fitness Club
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>
          <View style={styles.introCard}>
            <View style={styles.introIcon}>
              <Dumbbell size={25} color={COLORS.lime} />
            </View>

            <View style={styles.introTextContainer}>
              <Text style={styles.introTitle}>Available Trainers</Text>
              <Text style={styles.introDescription}>
                Explore our trainers and their fitness expertise.
              </Text>
            </View>
          </View>

          {loading ? (
            <ActivityIndicator
              size="large"
              color={COLORS.lime}
              style={styles.loader}
            />
          ) : trainers.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIcon}>
                <UserRound size={34} color={COLORS.lime} />
              </View>

              <Text style={styles.emptyTitle}>No Trainers Available</Text>

              <Text style={styles.emptyDescription}>
                Trainer details will appear here once they are provided by
                Fitness Club.
              </Text>
            </View>
          ) : (
            trainers.map(trainer => (
              <View key={trainer.id} style={styles.trainerCard}>
                <View style={styles.trainerIcon}>
                  <UserRound size={28} color={COLORS.lime} />
                </View>

                <View style={styles.trainerDetails}>
                  <Text style={styles.trainerName}>{trainer.name}</Text>
                  <Text style={styles.trainerSpecialization}>
                    {trainer.specialization}
                  </Text>
                  <Text style={styles.trainerInfo}>
                    Experience: {trainer.experience}
                  </Text>
                  <Text style={styles.trainerInfo}>
                    Contact: {trainer.contact}
                  </Text>
                </View>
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
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
    gap: 13,
  },
  introIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },
  introTextContainer: {
    flex: 1,
  },
  introTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  introDescription: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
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
  trainerCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 16,
    marginBottom: 13,
    gap: 13,
  },
  trainerIcon: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trainerDetails: {
    flex: 1,
  },
  trainerName: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  trainerSpecialization: {
    color: COLORS.lime,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },
  trainerInfo: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },
});

export default TrainersScreen;
