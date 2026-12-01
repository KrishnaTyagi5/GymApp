
import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  StatusBar,
  Modal,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {
  UserRoundPen,
  Wallet,
  ImagePlus,
  LogOut,
  ChevronRight,
  Dumbbell,
  CreditCard,
  Megaphone,
  Clock3,
  House,
  UserRound,
  History,
  ArrowRight,
  Star,
  MessageSquareText,
} from 'lucide-react-native';

import {logoutUser} from '../services/profileService';

const COLORS = {
  background: '#111813',
  card: '#1B241D',
  lime: '#B7F34B',
  white: '#FFFFFF',
  muted: '#A4AEA5',
  border: '#303B32',
  danger: '#FF6B6B',
};

const UserDashboardScreen = ({navigation}: any) => {
  const [profileMenuVisible, setProfileMenuVisible] = useState(false);

  // Dashboard data
  const membershipStatus = 'Not Purchased';
  const latestAnnouncement =
    'Welcome to Fitness Club! Stay consistent with your fitness journey.';

  const openScreen = (screenName: string) => {
    navigation.navigate(screenName);
  };

  // Logout
  const handleLogout = () => {
    setProfileMenuVisible(false);

    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logoutUser();
          } catch (error) {
            console.log('Logout API error:', error);
          } finally {
            navigation.reset({
              index: 0,
              routes: [{name: 'Welcome'}],
            });
          }
        },
      },
    ]);
  };

  const quickAccessItems = [
    {
      title: 'Reviews',
      subtitle: 'View member reviews',
      icon: Star,
      screen: 'Reviews',
    },
    {
      title: 'Membership',
      subtitle: 'Plans and details',
      icon: CreditCard,
      screen: 'Membership',
    },
    {
      title: 'Notices',
      subtitle: 'Club announcements',
      icon: Megaphone,
      screen: 'Announcements',
    },
    {
      title: 'Gym Timings',
      subtitle: 'Weekly schedule',
      icon: Clock3,
      screen: 'GymTimings',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>WELCOME TO</Text>
            <Text style={styles.headerTitle}>Fitness Club</Text>
          </View>

          <Pressable
            style={styles.profileButton}
            onPress={() => setProfileMenuVisible(true)}>
            <UserRound size={23} color={COLORS.lime} />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Membership Card */}
          <View style={styles.membershipCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.cardTitle}>My Membership</Text>
              <CreditCard size={21} color={COLORS.lime} />
            </View>

            <Text style={styles.membershipStatus}>{membershipStatus}</Text>

            <Text style={styles.cardDescription}>
              {membershipStatus === 'Not Purchased'
                ? 'You do not have an active membership yet.'
                : 'Check your current membership details.'}
            </Text>

            <Pressable
              style={styles.primaryButton}
              onPress={() => openScreen('Membership')}>
              <Text style={styles.primaryButtonText}>
                Explore Membership Plans
              </Text>
              <ArrowRight size={17} color={COLORS.background} />
            </Pressable>
          </View>

          {/* Trainers Card */}
          <View style={styles.trainersCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.cardTitle}>Our Trainers</Text>
              <Dumbbell size={21} color={COLORS.lime} />
            </View>

            <View style={styles.trainersContent}>
              <View style={styles.trainersTextContainer}>
                <Text style={styles.trainersHeading}>
                  Meet Our Trainers
                </Text>

                <Text style={styles.cardDescription}>
                  Explore all trainers available at Fitness Club and learn
                  about their expertise.
                </Text>
              </View>
            </View>

            <Pressable
              style={styles.outlineButton}
              onPress={() => openScreen('Trainers')}>
              <Text style={styles.outlineButtonText}>View All Trainers</Text>
              <ArrowRight size={16} color={COLORS.lime} />
            </Pressable>
          </View>

          {/* Quick Access */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Access</Text>

            <View style={styles.quickAccessGrid}>
              {quickAccessItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Pressable
                    key={index}
                    style={styles.quickAccessCard}
                    onPress={() => openScreen(item.screen)}>
                    <View style={styles.quickIconContainer}>
                      <Icon size={23} color={COLORS.lime} />
                    </View>

                    <Text style={styles.quickAccessTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.quickAccessSubtitle}>
                      {item.subtitle}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Latest Announcement */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Latest Announcement</Text>

              <Pressable onPress={() => openScreen('Announcements')}>
                <Text style={styles.viewAllText}>View All</Text>
              </Pressable>
            </View>

            <View style={styles.announcementCard}>
              <View style={styles.announcementIcon}>
                <Megaphone size={21} color={COLORS.lime} />
              </View>

              <View style={styles.announcementContent}>
                <Text style={styles.announcementHeading}>
                  Fitness Club Notice
                </Text>
                <Text style={styles.announcementText}>
                  {latestAnnouncement}
                </Text>
              </View>
            </View>
          </View>

          {/* Membership History */}
          <Pressable
            style={styles.historyButton}
            onPress={() => openScreen('MembershipHistory')}>
            <History size={19} color={COLORS.lime} />
            <Text style={styles.historyButtonText}>Membership History</Text>
            <ChevronRight size={19} color={COLORS.muted} />
          </Pressable>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNavigation}>
          <Pressable style={styles.bottomNavItem}>
            <House size={21} color={COLORS.lime} />
            <Text style={styles.bottomNavActiveText}>Home</Text>
          </Pressable>

          <Pressable
            style={styles.bottomNavItem}
            onPress={() => openScreen('AddReview')}>
            <MessageSquareText size={21} color={COLORS.muted} />
            <Text style={styles.bottomNavText}>Add Review</Text>
          </Pressable>

          <Pressable
            style={styles.bottomNavItem}
            onPress={() => openScreen('Membership')}>
            <CreditCard size={21} color={COLORS.muted} />
            <Text style={styles.bottomNavText}>Membership</Text>
          </Pressable>

          <Pressable
            style={styles.bottomNavItem}
            onPress={() => openScreen('UserProfile')}>
            <UserRound size={21} color={COLORS.muted} />
            <Text style={styles.bottomNavText}>Profile</Text>
          </Pressable>
        </View>
      </View>

      {/* Profile Dropdown Menu */}
      <Modal
        visible={profileMenuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setProfileMenuVisible(false)}>
        <View style={styles.menuOverlay}>
          <Pressable
            style={styles.menuBackdrop}
            onPress={() => setProfileMenuVisible(false)}
          />

          <View style={styles.profileMenu}>
            {/* Edit Profile */}
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                setProfileMenuVisible(false);
                navigation.navigate('UserProfile');
              }}>
              <UserRoundPen size={20} color={COLORS.lime} />
              <Text style={styles.menuItemText}>Edit Profile</Text>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <View style={styles.menuDivider} />

            {/* Payment History */}
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                setProfileMenuVisible(false);
                navigation.navigate('PaymentHistory');
              }}>
              <Wallet size={20} color={COLORS.lime} />
              <Text style={styles.menuItemText}>Payment History</Text>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <View style={styles.menuDivider} />

            {/* Upload Profile Image */}
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                setProfileMenuVisible(false);
                navigation.navigate('UploadProfileImage');
              }}>
              <ImagePlus size={20} color={COLORS.lime} />
              <Text style={styles.menuItemText}>
                Upload Profile Image
              </Text>
              <ChevronRight size={18} color={COLORS.muted} />
            </Pressable>

            <View style={styles.menuDivider} />

            {/* Logout */}
            <Pressable style={styles.menuItem} onPress={handleLogout}>
              <LogOut size={20} color={COLORS.danger} />
              <Text style={[styles.menuItemText, styles.logoutMenuText]}>
                Logout
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 18,
  },

  welcomeText: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: '800',
    marginTop: 4,
  },

  profileButton: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 22,
  },

  membershipCard: {
    backgroundColor: COLORS.card,
    borderRadius: 17,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 15,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },

  membershipStatus: {
    color: COLORS.lime,
    fontSize: 23,
    fontWeight: '800',
    marginTop: 18,
  },

  cardDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },

  primaryButton: {
    backgroundColor: COLORS.lime,
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 15,
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  primaryButtonText: {
    color: COLORS.background,
    fontSize: 13,
    fontWeight: '800',
  },

  trainersCard: {
    backgroundColor: COLORS.card,
    borderRadius: 17,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 23,
  },

  trainersContent: {
    marginTop: 16,
  },

  trainersTextContainer: {
    flex: 1,
  },

  trainersHeading: {
    color: COLORS.lime,
    fontSize: 20,
    fontWeight: '800',
  },

  outlineButton: {
    borderWidth: 1,
    borderColor: COLORS.lime,
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  outlineButtonText: {
    color: COLORS.lime,
    fontSize: 12,
    fontWeight: '700',
  },

  section: {
    marginBottom: 23,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 13,
  },

  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  quickAccessCard: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 125,
  },

  quickIconContainer: {
    width: 39,
    height: 39,
    borderRadius: 11,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  quickAccessTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },

  quickAccessSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  viewAllText: {
    color: COLORS.lime,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 13,
  },

  announcementCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },

  announcementIcon: {
    width: 39,
    height: 39,
    borderRadius: 11,
    backgroundColor: '#293729',
    alignItems: 'center',
    justifyContent: 'center',
  },

  announcementContent: {
    flex: 1,
  },

  announcementHeading: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },

  announcementText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    gap: 12,
    marginBottom: 10,
  },

  historyButtonText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },

  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 11,
    paddingBottom: 8,
  },

  bottomNavItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    flex: 1,
  },

  bottomNavText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '600',
  },

  bottomNavActiveText: {
    color: COLORS.lime,
    fontSize: 10,
    fontWeight: '700',
  },

  // Profile dropdown
  menuOverlay: {
    flex: 1,
    alignItems: 'flex-end',
  },

  menuBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },

  profileMenu: {
    position: 'absolute',
    top: 65,
    right: 20,
    width: 245,
    backgroundColor: COLORS.card,
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 10,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  menuItem: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  menuItemText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },

  menuDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  logoutMenuText: {
    color: COLORS.danger,
  },
});

export default UserDashboardScreen;
