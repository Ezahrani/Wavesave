import { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors, radii, spacing } from '../theme';
import { QuickActionButton } from '../components/QuickActionButton';

export const ScanScreen = () => {
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<'ok' | 'flagged' | null>(null);

  const handleScan = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission requise', 'Activez l’accès caméra pour scanner vos reçus.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.9,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setPreviewUri(asset.uri);
      const status = Math.random() > 0.8 ? 'flagged' : 'ok';
      setLastResult(status);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.previewCard}>
        {previewUri ? (
          <Image source={{ uri: previewUri }} style={styles.preview} />
        ) : (
          <Text style={styles.placeholder}>Aucun scan pour l’instant</Text>
        )}
      </View>

      <Text style={styles.caption}>Scannez vos reçus papier ou importez une photo existante.</Text>

      <View style={styles.actions}>
        <QuickActionButton
          label="Scanner un reçu"
          icon={<Text style={styles.icon}>📷</Text>}
          onPress={handleScan}
        />
        <QuickActionButton
          label="Importer"
          variant="secondary"
          icon={<Text style={styles.icon}>🖼️</Text>}
          onPress={async () => {
            const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (!perm.granted) {
              Alert.alert('Permission requise', 'Activez l’accès photos pour importer.');
              return;
            }
            const res = await ImagePicker.launchImageLibraryAsync({ quality: 1 });
            if (!res.canceled) {
              setPreviewUri(res.assets[0].uri);
              setLastResult('ok');
            }
          }}
        />
      </View>

      {lastResult && (
        <View style={[styles.resultCard, lastResult === 'flagged' ? styles.flagged : styles.ok]}>
          <Text style={styles.resultTitle}>
            {lastResult === 'flagged' ? 'Montant élevé détecté' : 'Reçu traité'}
          </Text>
          <Text style={styles.resultDescription}>
            {lastResult === 'flagged'
              ? 'Vérifiez le détail et catégorisez pour éviter les surprises.'
              : 'Total ajouté à votre budget et classé automatiquement.'}
          </Text>
        </View>
      )}

      <View style={styles.checklist}>
        <Text style={styles.checklistTitle}>Checklist OCR</Text>
        <Text style={styles.item}>• Scan instantané</Text>
        <Text style={styles.item}>• OCR automatique</Text>
        <Text style={styles.item}>• Sauvegarde cloud</Text>
        <Text style={styles.item}>• Export PDF / CSV</Text>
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
  previewCard: {
    height: 220,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    color: colors.stone,
  },
  caption: {
    color: colors.navy,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  icon: {
    fontSize: 18,
  },
  resultCard: {
    borderRadius: radii.md,
    padding: spacing.md,
  },
  flagged: {
    backgroundColor: '#FFE3E3',
  },
  ok: {
    backgroundColor: '#E2F6F3',
  },
  resultTitle: {
    fontWeight: '700',
    color: colors.navy,
    marginBottom: spacing.xs,
  },
  resultDescription: {
    color: colors.navy,
  },
  checklist: {
    marginTop: 'auto',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radii.md,
  },
  checklistTitle: {
    fontWeight: '700',
    color: colors.navy,
    marginBottom: spacing.sm,
  },
  item: {
    color: colors.stone,
    marginBottom: spacing.xs,
  },
});
