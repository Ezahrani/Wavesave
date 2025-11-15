import { View, Text, StyleSheet } from 'react-native';
import { Transaction } from '../types';
import { colors, radii, spacing } from '../theme';

interface TransactionItemProps {
  transaction: Transaction;
}

const statusColors: Record<Transaction['status'], string> = {
  processed: colors.secondary,
  pending: colors.primary,
  flagged: colors.coral,
};

export const TransactionItem = ({ transaction }: TransactionItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={[styles.statusDot, { backgroundColor: statusColors[transaction.status] }]} />
        <View>
          <Text style={styles.merchant}>{transaction.merchant}</Text>
          <Text style={styles.meta}>{transaction.category} · {transaction.date}</Text>
        </View>
      </View>
      <Text style={[styles.amount, transaction.status === 'flagged' && styles.flagged]}>-{transaction.amount.toFixed(2)} €</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: radii.full,
  },
  merchant: {
    fontSize: 16,
    color: colors.navy,
    fontWeight: '600',
  },
  meta: {
    fontSize: 12,
    color: colors.stone,
  },
  amount: {
    fontSize: 16,
    color: colors.navy,
    fontWeight: '700',
  },
  flagged: {
    color: colors.coral,
  },
});
