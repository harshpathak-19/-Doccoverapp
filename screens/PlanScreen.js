import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView,
} from 'react-native';
import { COLORS, RADIUS } from '../theme';

const PLANS = [
  {
    id: 'plus',
    name: 'CP Plus',
    tagline: 'Essential Protection',
    price: '₹4,999',
    color: COLORS.border,
    features: [
      'Professional Indemnity ₹25L',
      'Health Insurance ₹5L',
      '24/7 Legal Support',
      'Wellness Benefits',
    ],
    recommended: false,
  },
  {
    id: 'elite',
    name: 'CP Elite',
    tagline: 'Complete Coverage',
    price: '₹9,999',
    color: COLORS.teal,
    features: [
      'Professional Indemnity ₹50L',
      'Health Insurance ₹10L',
      'Life Insurance ₹1 Crore',
      'Cyber Liability Cover',
      'Priority Claims — 48 hrs',
      'Tax & Financial Advisory',
    ],
    recommended: true,
  },
];

export default function PlanScreen({ navigation, route }) {
  const params        = route.params || {};
  const [selected, setSelected] = useState('elite');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Choose Your Plan</Text>
        <Text style={styles.subtitle}>Select a membership that fits your needs</Text>

        <View style={{ gap: 16, marginBottom: 20 }}>
          {PLANS.map(plan => {
            const isSelected = selected === plan.id;
            return (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  { borderColor: isSelected ? COLORS.teal : COLORS.border },
                ]}
                onPress={() => setSelected(plan.id)}
                activeOpacity={0.85}
              >
                {plan.recommended && (
                  <View style={styles.recommendedBadge}>
                    <Text style={styles.recommendedText}>RECOMMENDED</Text>
                  </View>
                )}

                <View style={styles.planHeader}>
                  <View>
                    <Text style={[styles.planName, plan.recommended && { color: COLORS.teal }]}>
                      {plan.name}
                    </Text>
                    <Text style={styles.planTagline}>{plan.tagline}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.planPrice}>{plan.price}</Text>
                    <Text style={styles.planPer}>per year</Text>
                  </View>
                </View>

                <View style={styles.divider} />

                {plan.features.map(f => (
                  <View key={f} style={styles.featureRow}>
                    <Text style={{ color: COLORS.teal, fontWeight: '700' }}>✓ </Text>
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}

                {isSelected && (
                  <View style={styles.selectedIndicator}>
                    <Text style={styles.selectedText}>● Selected</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── CTA ── */}
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() =>
            navigation.navigate('Dashboard', {
              ...params,
              plan: PLANS.find(p => p.id === selected)?.name,
            })
          }
          activeOpacity={0.85}
        >
          <Text style={styles.btnPrimaryText}>Proceed to Payment →</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  back:             { marginTop: 16, marginBottom: 24 },
  backText:         { fontSize: 24, color: COLORS.textSecondary },
  title:            { fontSize: 24, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  subtitle:         { fontSize: 14, color: COLORS.textSecondary, marginBottom: 24 },

  planCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: 18,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  recommendedBadge: {
    position: 'absolute', top: 0, right: 0,
    backgroundColor: COLORS.teal,
    paddingHorizontal: 14, paddingVertical: 5,
    borderBottomLeftRadius: RADIUS.md,
  },
  recommendedText:  { color: '#0B1A2C', fontSize: 11, fontWeight: '700' },

  planHeader:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, marginTop: 4 },
  planName:         { fontSize: 18, fontWeight: '700', color: COLORS.white },
  planTagline:      { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  planPrice:        { fontSize: 20, fontWeight: '700', color: COLORS.white },
  planPer:          { fontSize: 11, color: COLORS.textSecondary },

  divider:          { height: 1, backgroundColor: COLORS.border, marginBottom: 12 },
  featureRow:       { flexDirection: 'row', marginBottom: 6 },
  featureText:      { color: '#b0c8e0', fontSize: 13 },

  selectedIndicator: { marginTop: 10, alignItems: 'center' },
  selectedText:      { color: COLORS.teal, fontSize: 12, fontWeight: '600' },

  btnPrimary: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 16, alignItems: 'center',
  },
  btnPrimaryText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
});
