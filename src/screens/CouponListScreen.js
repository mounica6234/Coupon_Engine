/**
 * Coupon List Screen
 */
import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, SafeAreaView, Text } from 'react-native';
import CouponCard from '../components/CouponCard';
import SearchBar from '../components/SearchBar';
import FilterButtons from '../components/FilterButtons';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import { colors, radii, spacing } from '../theme';
import { fetchCoupons } from '../services/couponApi';
import { isExpired } from '../utils/validationUtils';

const CouponListScreen = ({ navigation }) => {
  const [coupons, setCoupons] = useState([]);
  const [filteredCoupons, setFilteredCoupons] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch coupons on mount
  useEffect(() => {
    loadCoupons();
  }, []);

  // Filter coupons when search or selected type changes
  useEffect(() => {
    filterCoupons();
  }, [coupons, searchQuery, selectedFilter]);

  const loadCoupons = async () => {
    try {
      setLoading(true);
      const data = await fetchCoupons();
      setCoupons(data);
    } catch (err) {
      setError('Failed to load coupons');
    } finally {
      setLoading(false);
    }
  };

  const filterCoupons = () => {
    let filtered = coupons;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (coupon) =>
          coupon.code.toLowerCase().includes(query) ||
          coupon.description.toLowerCase().includes(query)
      );
    }

    if (selectedFilter !== 'all') {
      filtered = filtered.filter((coupon) => coupon.type === selectedFilter);
    }

    setFilteredCoupons(filtered);
  };

  const handleCouponPress = (coupon) => {
    navigation.navigate('CouponDetail', { couponId: coupon.id });
  };

  const activeCount = coupons.filter((coupon) => !isExpired(coupon.expiryDate)).length;

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState message={error} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        eyebrow="Discover offers"
        title="Browse coupons"
        subtitle="Find the best savings for your next purchase"
        right={
          <View style={styles.metric}>
            <Text style={styles.metricValue}>{activeCount}</Text>
            <Text style={styles.metricLabel}>Active</Text>
          </View>
        }
      />

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search code or description..."
      />
      <FilterButtons
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
      />

      {filteredCoupons.length === 0 ? (
        <EmptyState message="No coupons match your search" />
      ) : (
        <FlatList
          data={filteredCoupons}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardContainer}>
              <CouponCard coupon={item} onPress={() => handleCouponPress(item)} />
            </View>
          )}
          scrollEnabled={true}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  metric: {
    minWidth: 70,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  metricValue: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: '900',
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  cardContainer: {
    marginHorizontal: spacing.xs,
  },
});

export default CouponListScreen;
