import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';
import { COLORS, RADIUS } from '../theme';

const STATS = [
  { value: '12K+', label: 'Doctors' },
  { value: '₹50L', label: 'Max Cover' },
  { value: '48hr', label: 'Claim' },
];

export default function SplashScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <View style={styles.hero}>
        <View style={styles.logoBox}>
          <Text style={styles.logoIcon}>⚕</Text>
        </View>
        <Text style={styles.appName}>DocCover</Text>
        <Text style={styles.tagline}>
          India's first membership platform{'\n'}built exclusively for doctors
        </Text>
      </View>

      {/* ── Stats card ───────────────────────────────────── */}
      <View style={styles.statsCard}>
        {STATS.map((s, i) => (
          <React.Fragment key={s.label}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
            {i < STATS.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>

      {/* ── Buttons ──────────────────────────────────────── */}
      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => navigation.navigate('Signup')}
          activeOpacity={0.85}
        >
          <Text style={styles.btnPrimaryText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnSecondary}
          onPress={() => navigation.navigate('Login')}
          activeOpacity={0.85}
        >
          <Text style={styles.btnSecondaryText}>Already a Member? Login</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 24,
    justifyContent: 'space-evenly',
  },
  hero: { alignItems: 'center', marginTop: 20 },
  logoBox: {
    width: 80, height: 80,
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.lg,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16,
  },
  logoIcon:  { fontSize: 36 },
  appName:   { fontSize: 30, fontWeight: '700', color: COLORS.white, marginBottom: 8 },
  tagline:   { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22 },

  statsCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statItem:  { alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '700', color: COLORS.teal },
  statLabel: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  divider:   { width: 1, backgroundColor: COLORS.border },

  buttons:        { gap: 12 },
  btnPrimary:     {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnPrimaryText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
  btnSecondary:   {
    borderWidth: 1.5, borderColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 14, alignItems: 'center',
  },
  btnSecondaryText: { color: COLORS.teal, fontSize: 15, fontWeight: '500' },
});
