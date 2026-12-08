import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.brandBlock}>
              <Text style={styles.brandTitle}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.locationBadge}>
              <Text style={styles.locationLabel}>CAMPUS HUB</Text>
              <Text style={styles.locationText}>North Quad • Block B</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>Find essentials on campus</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles, study gear..."
            placeholderTextColor="#64748B"
            accessibilityLabel="Search campus essentials"
          />
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Browse everyday college supplies curated for lectures, late-night lab sessions, and
            hostel rooms. Select a category below once the catalog opens to explore campus stock.
          </Text>
          <View style={styles.infoBanner}>
            <Text style={styles.infoBannerTitle}>Campus Pickup Desk</Text>
            <Text style={styles.infoBannerText}>
              Open Mon–Sat, 8:30 AM – 8:00 PM near the Central Library Walkway.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: BottomTabInset + 24,
    gap: 20,
  },
  header: {
    backgroundColor: '#14213D',
    borderRadius: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  brandBlock: {
    flex: 1,
    gap: 4,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 13,
    color: '#CBD5E1',
  },
  locationBadge: {
    backgroundColor: '#1E3A5F',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#334155',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FCA311',
    letterSpacing: 0.8,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
    marginTop: 2,
  },
  searchSection: {
    gap: 8,
  },
  searchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  categorySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  infoBanner: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
    gap: 4,
    marginTop: 4,
  },
  infoBannerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#92400E',
  },
  infoBannerText: {
    fontSize: 13,
    lineHeight: 18,
    color: '#78350F',
  },
});
