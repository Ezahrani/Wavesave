import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';
import { transactions } from '../data/mockData';
import { TransactionItem } from '../components/TransactionItem';

const filters = ['Tous', 'Processés', 'En attente', 'Alertes'];

export const HistoryScreen = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filtered = useMemo(() => {
    switch (activeFilter) {
      case 'Processés':
        return transactions.filter((t) => t.status === 'processed');
      case 'En attente':
        return transactions.filter((t) => t.status === 'pending');
      case 'Alertes':
        return transactions.filter((t) => t.status === 'flagged');
      default:
        return transactions;
    }
  }, [activeFilter]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historique des reçus</Text>
      <Text style={styles.subtitle}>Suivez chaque reçu scanné et exportez vos dépenses.</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={{ gap: spacing.sm }}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
            >
              <Text style={[styles.filterLabel, isActive && styles.filterLabelActive]}>{filter}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.listCard}>
        {filtered.map((trx) => (
          <TransactionItem key={trx.id} transaction={trx} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.sand,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    ...typography.title,
    color: colors.navy,
  },
  subtitle: {
    color: colors.stone,
  },
  filters: {
    marginVertical: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.sand,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterLabel: {
    color: colors.navy,
    fontWeight: '600',
  },
  filterLabelActive: {
    color: colors.white,
  },
  listCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
});
