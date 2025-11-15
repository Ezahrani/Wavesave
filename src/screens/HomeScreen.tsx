import { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { colors, gradients, radii, spacing, typography } from '../theme';
import { QuickActionButton } from '../components/QuickActionButton';
import { BudgetCard } from '../components/BudgetCard';
import { SectionHeader } from '../components/SectionHeader';
import { budgetCategories, transactions } from '../data/mockData';
import { TransactionItem } from '../components/TransactionItem';

export const HomeScreen = () => {
  const totals = useMemo(() => {
    const spent = transactions.reduce((acc, trx) => acc + trx.amount, 0);
    const flagged = transactions.filter((trx) => trx.status === 'flagged').length;
    return { spent, flagged };
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient colors={gradients.hero} style={styles.hero}>
        <Text style={styles.heroCaption}>Budget du mois</Text>
        <Text style={styles.heroAmount}>1 220 €</Text>
        <Text style={styles.heroMuted}>Objectif : 1 500 €</Text>
        <View style={styles.heroStats}>
          <View>
            <Text style={styles.statLabel}>Dépensé</Text>
            <Text style={styles.statValue}>{totals.spent.toFixed(2)} €</Text>
          </View>
          <View>
            <Text style={styles.statLabel}>Alertes</Text>
            <Text style={styles.statValue}>{totals.flagged}</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.quickActions}>
        <QuickActionButton
          label="Scanner"
          icon={<Feather name="camera" size={20} color={colors.white} />}
        />
        <QuickActionButton
          label="Exporter"
          variant="secondary"
          icon={<Feather name="download" size={20} color={colors.navy} />}
        />
      </View>

      <View style={styles.card}>
        <SectionHeader title="Budgets" />
        {budgetCategories.map((category) => (
          <BudgetCard key={category.id} category={category} />
        ))}
      </View>

      <View style={styles.card}>
        <SectionHeader title="Dernières dépenses" />
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.sand,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  hero: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    ...(
      {
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 10 },
        elevation: 8,
      }
    ),
  },
  heroCaption: {
    color: colors.white,
    fontSize: 14,
    opacity: 0.9,
  },
  heroAmount: {
    color: colors.white,
    fontSize: 40,
    fontWeight: '700',
  },
  heroMuted: {
    color: '#E5F3FF',
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  statLabel: {
    color: colors.white,
    opacity: 0.7,
    fontSize: 12,
  },
  statValue: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
});
