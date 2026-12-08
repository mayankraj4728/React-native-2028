import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.eyebrow}>CAMPUS GUIDE</Text>
          <Text style={styles.title}>Explore CampusStore</Text>
          <Text style={styles.subtitle}>
            Jump straight into any department or check campus pickup desk timings before your next
            lecture.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quick Department Links</Text>
          <View style={styles.list}>
            {categories.map((category) => {
              const count = products.filter((item) => item.categoryId === category.id).length;
              return (
                <Pressable
                  key={category.id}
                  onPress={() =>
                    router.push({
                      pathname: '/category/[id]',
                      params: { id: category.id },
                    })
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${category.name}`}
                  style={({ pressed }) => [styles.linkRow, pressed && styles.linkRowPressed]}>
                  <View style={styles.linkTextGroup}>
                    <Text style={styles.linkTitle}>{category.name}</Text>
                    <Text style={styles.linkMeta}>
                      {count} {count === 1 ? 'item' : 'items'}
                    </Text>
                  </View>
                  <Text style={styles.linkArrow}>Browse →</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Campus Pickup Locations</Text>
          <View style={styles.locationItem}>
            <Text style={styles.locationName}>North Quad • Block B</Text>
            <Text style={styles.locationHours}>Mon–Sat • 8:30 AM – 8:00 PM</Text>
          </View>
          <View style={styles.locationItem}>
            <Text style={styles.locationName}>Hostel Mess Annex Desk</Text>
            <Text style={styles.locationHours}>Daily • 5:00 PM – 11:00 PM</Text>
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
    gap: 16,
  },
  heroCard: {
    backgroundColor: '#14213D',
    borderRadius: 16,
    padding: 18,
    gap: 6,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FCA311',
    letterSpacing: 0.9,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#CBD5E1',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  list: {
    gap: 8,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  linkRowPressed: {
    opacity: 0.75,
  },
  linkTextGroup: {
    gap: 2,
  },
  linkTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  linkMeta: {
    fontSize: 12,
    color: '#64748B',
  },
  linkArrow: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  locationItem: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
    gap: 2,
  },
  locationName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
  },
  locationHours: {
    fontSize: 13,
    color: '#78350F',
  },
});
