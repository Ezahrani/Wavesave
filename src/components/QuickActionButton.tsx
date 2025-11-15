import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radii, spacing } from '../theme';
import { ReactNode } from 'react';

interface QuickActionButtonProps {
  label: string;
  icon: ReactNode;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
}

export const QuickActionButton = ({ label, icon, onPress, variant = 'primary' }: QuickActionButtonProps) => {
  if (variant === 'secondary') {
    return (
      <TouchableOpacity style={[styles.button, styles.secondary]} onPress={onPress} activeOpacity={0.85}>
        {icon}
        <Text style={[styles.label, styles.secondaryLabel]}>{label}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.9}>
      <LinearGradient colors={['#1A73E8', '#17C3B2']} style={styles.gradient}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    marginRight: spacing.sm,
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  label: {
    color: colors.white,
    fontWeight: '700',
  },
  secondary: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.sand,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  secondaryLabel: {
    color: colors.navy,
  },
});
