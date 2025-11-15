import { View, Text, StyleSheet } from 'react-native';
import { BudgetCategory } from '../types';
import { colors, radii, spacing } from '../theme';

interface BudgetCardProps {
  category: BudgetCategory;
}

export const BudgetCard = ({ category }: BudgetCardProps) => {
  const percentage = Math.min(100, Math.round((category.spent / category.limit) * 100));

  return (
    <View style={[styles.card, { borderColor: category.accent }]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.label}>{category.label}</Text>
        <Text style={styles.amount}>{category.spent.toFixed(0)} € / {category.limit} €</Text>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percentage}%`, backgroundColor: category.accent }]} />
      </View>
      <Text style={styles.caption}>{percentage}% du budget</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    color: colors.navy,
    fontWeight: '700',
    fontSize: 16,
  },
  amount: {
    color: colors.stone,
    fontSize: 14,
  },
  progressTrack: {
    height: 10,
    borderRadius: radii.full,
    backgroundColor: colors.sand,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radii.full,
  },
  caption: {
    marginTop: spacing.xs,
    color: colors.stone,
    fontSize: 12,
  },
});
