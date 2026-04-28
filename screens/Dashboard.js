import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView,
} from 'react-native';
import { COLORS, RADIUS } from '../theme';

const QUICK_ACTIONS = [
  { icon: '📋', label: 'File a Claim' },
  { icon: '📄', label: 'View Policy' },
  { icon: '💊', label: 'Wellness' },
  { icon: '📞', label: 'Legal Help' },
];

const ACTIVITY = [
  { icon: '✅', text: 'Policy activated',          date: 'Today, 10:00 AM',      color: COLORS.teal },
  { icon: '📤', text: 'Documents verified',         date: 'Yesterday, 3:30 PM',   color: COLORS.textSecondary },
  { icon: '💳', text: 'Payment received — ₹9,999', date: '2 days ago',           color: COLORS.textSecondary },
];

const NAV_ITEMS = [
  { icon: '🏠', label: 'Home' },
  { icon: '📋', label: 'Claims' },
  { icon: '💊', label: 'Wellness' },
  { icon: '👤', label: 'Profile' },
];

export default function Dashboard({ route }) {
  const { name = 'Dr. Rajesh Kumar', plan = 'CP Elite' } = route?.params || {};
  const [activeTab, setActiveTab] = useState('Home');

  const initials = name
    .split(' ')
    .filter(w => w.length > 0)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>

        {/* ── Top bar ── */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Good Evening,</Text>
            <Text style={styles.doctorName}>{name} 👋</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials || 'DR'}</Text>
          </View>
        </View>

        {/* ── Policy Card ── */}
        <View style={styles.policyCard}>
          <View style={styles.policyHeader}>
            <View>
              <Text style={styles.policySubLabel}>Active Plan</Text>
              <Text style={styles.policyPlanName}>{plan}</Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>● Active</Text>
            </View>
          </View>

          <View style={styles.policyStats}>
            <View style={styles.statBox}>
              <Text style={styles.statBoxLabel}>Indemnity Cover</Text>
              <Text style={styles.statBoxValue}>
                {plan === 'CP Elite' ? '₹50 Lakhs' : '₹25 Lakhs'}
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statBoxLabel}>Renewal Date</Text>
              <Text style={styles.statBoxValue}>Apr 2027</Text>
            </View>
          </View>
        </View>

        {/* ── Quick Actions ── */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map(a => (
            <TouchableOpacity key={a.label} style={styles.actionCard} activeOpacity={0.8}>
              <Text style={{ fontSize: 24, marginBottom: 6 }}>{a.icon}</Text>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Claim CTA ── */}
        <View style={styles.claimBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.claimTitle}>Need to file a claim?</Text>
            <Text style={styles.claimSub}>We process claims within 48 hours</Text>
          </View>
          <TouchableOpacity style={styles.claimBtn}>
            <Text style={styles.claimBtnText}>Start →</Text>
          </TouchableOpacity>
        </View>

        {/* ── Recent Activity ── */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          {ACTIVITY.map((a, i) => (
            <View
              key={a.text}
              style={[
                styles.activityRow,
                i < ACTIVITY.length - 1 && { borderBottomWidth: 1, borderBottomColor: COLORS.border },
              ]}
            >
              <Text style={{ fontSize: 18 }}>{a.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityText}>{a.text}</Text>
                <Text style={styles.activityDate}>{a.date}</Text>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>

      {/* ── Bottom Nav ── */}
      <View style={styles.navBar}>
        {NAV_ITEMS.map(n => (
          <TouchableOpacity
            key={n.label}
            style={styles.navItem}
            onPress={() => setActiveTab(n.label)}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 22 }}>{n.icon}</Text>
            <Text style={[styles.navLabel, activeTab === n.label && { color: COLORS.teal }]}>
              {n.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.bg },

  topBar: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, marginBottom: 20,
  },
  greeting:     { color: COLORS.textSecondary, fontSize: 13 },
  doctorName:   { color: COLORS.white, fontSize: 20, fontWeight: '700', marginTop: 2 },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.teal,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText:   { color: '#0B1A2C', fontWeight: '700', fontSize: 16 },

  policyCard: {
    marginHorizontal: 20,
    backgroundColor: '#0d2a1e',
    borderRadius: RADIUS.xl,
    padding: 18,
    borderWidth: 1, borderColor: '#1a4a30',
    marginBottom: 24,
  },
  policyHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  policySubLabel: { color: COLORS.textSecondary, fontSize: 12 },
  policyPlanName: { color: COLORS.teal, fontSize: 20, fontWeight: '700', marginTop: 2 },
  activeBadge: {
    backgroundColor: '#0a3d22', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 5,
  },
  activeBadgeText: { color: COLORS.teal, fontSize: 12, fontWeight: '600' },
  policyStats:    { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1, backgroundColor: COLORS.bg,
    borderRadius: RADIUS.md, padding: 12,
  },
  statBoxLabel: { color: COLORS.textSecondary, fontSize: 11 },
  statBoxValue: { color: COLORS.white, fontWeight: '600', fontSize: 15, marginTop: 4 },

  sectionTitle: {
    color: COLORS.white, fontSize: 16, fontWeight: '600',
    marginHorizontal: 20, marginBottom: 12,
  },
  actionsGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    gap: 12, paddingHorizontal: 20, marginBottom: 20,
  },
  actionCard: {
    width: '46%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
  },
  actionLabel:  { color: '#b0c8e0', fontSize: 13, fontWeight: '500' },

  claimBanner: {
    marginHorizontal: 20,
    backgroundColor: '#101f38',
    borderRadius: RADIUS.lg,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
    marginBottom: 24,
  },
  claimTitle:   { color: COLORS.white, fontSize: 15, fontWeight: '600' },
  claimSub:     { color: COLORS.textSecondary, fontSize: 12, marginTop: 3 },
  claimBtn: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16, paddingVertical: 10,
  },
  claimBtnText: { color: COLORS.white, fontWeight: '600', fontSize: 14 },

  activityCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: 4,
    borderWidth: 1, borderColor: COLORS.border,
    marginBottom: 16,
  },
  activityRow: {
    flexDirection: 'row', alignItems: 'center',
    gap: 12, padding: 14,
  },
  activityText: { color: '#c8dae8', fontSize: 13 },
  activityDate: { color: COLORS.textMuted, fontSize: 11, marginTop: 2 },

  navBar: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: COLORS.navBg,
    paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  navItem:  { alignItems: 'center', gap: 4 },
  navLabel: { fontSize: 10, color: COLORS.textMuted },
});
