import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, Alert,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { COLORS, RADIUS } from '../theme';

const DOCS = [
  { id: 'aadhaar',   icon: '🪪', label: 'Aadhaar Card',    sub: 'Front & Back' },
  { id: 'mci',       icon: '🏥', label: 'MCI Certificate', sub: 'Medical Council of India' },
  { id: 'degree',    icon: '🎓', label: 'MBBS Degree',     sub: 'Medical degree certificate' },
  { id: 'hospital',  icon: '📋', label: 'Hospital Letter', sub: 'Appointment letter / ID' },
];

function StepDots({ total, current }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6, marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={{
          height: 8, width: i === current ? 24 : 8,
          borderRadius: 4,
          backgroundColor: i <= current ? COLORS.teal : COLORS.border,
        }} />
      ))}
    </View>
  );
}

export default function KYCScreen({ navigation, route }) {
  const params = route.params || {};
  const [uploaded, setUploaded] = useState({ aadhaar: true, mci: true });

  const pickDocument = async (id) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
      });
      if (!result.canceled) {
        setUploaded(prev => ({ ...prev, [id]: true }));
        Alert.alert('Uploaded ✓', `${DOCS.find(d => d.id === id)?.label} uploaded successfully!`);
      }
    } catch {
      Alert.alert('Error', 'Could not upload document. Try again.');
    }
  };

  const allUploaded = DOCS.every(d => uploaded[d.id]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>KYC Documents</Text>
        <Text style={styles.subtitle}>Step 3 of 3 — Upload Documents</Text>

        <StepDots total={3} current={2} />

        {/* ── Document Cards ── */}
        <View style={{ gap: 12 }}>
          {DOCS.map(doc => {
            const done = !!uploaded[doc.id];
            return (
              <View key={doc.id} style={styles.docCard}>
                <View style={styles.docIcon}>
                  <Text style={{ fontSize: 22 }}>{doc.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.docLabel}>{doc.label}</Text>
                  <Text style={styles.docSub}>{doc.sub}</Text>
                </View>
                <TouchableOpacity
                  style={[styles.badge, done ? styles.badgeDone : styles.badgePending]}
                  onPress={() => !done && pickDocument(doc.id)}
                  activeOpacity={done ? 1 : 0.75}
                >
                  <Text style={[styles.badgeText, { color: done ? COLORS.teal : COLORS.textMuted }]}>
                    {done ? '✓ Done' : 'Upload'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}

          {/* ── Drop Zone ── */}
          <TouchableOpacity
            style={styles.dropZone}
            onPress={() => pickDocument('extra')}
            activeOpacity={0.8}
          >
            <Text style={{ fontSize: 28, marginBottom: 6 }}>📤</Text>
            <Text style={{ color: COLORS.teal, fontSize: 14, fontWeight: '500' }}>Upload Document</Text>
            <Text style={{ color: COLORS.textMuted, fontSize: 12, marginTop: 2 }}>
              PDF, JPG or PNG (max 5 MB)
            </Text>
          </TouchableOpacity>

          {/* ── Note ── */}
          <View style={styles.noteBox}>
            <Text style={{ color: COLORS.textSecondary, fontSize: 13, lineHeight: 20 }}>
              ℹ️  Documents are encrypted and reviewed within 24 hours. Your data is safe with us.
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.btnPrimary, !allUploaded && { opacity: 0.6 }]}
            onPress={() => navigation.navigate('Plan', params)}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Continue to Plan Selection →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  back:         { marginTop: 16, marginBottom: 24 },
  backText:     { fontSize: 24, color: COLORS.textSecondary },
  title:        { fontSize: 24, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  subtitle:     { fontSize: 14, color: COLORS.textSecondary, marginBottom: 20 },

  docCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  docIcon: {
    width: 44, height: 44,
    backgroundColor: '#0d2535',
    borderRadius: RADIUS.md,
    justifyContent: 'center', alignItems: 'center',
  },
  docLabel:     { color: COLORS.white, fontSize: 14, fontWeight: '500' },
  docSub:       { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  badge:        { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  badgeDone:    { backgroundColor: COLORS.success },
  badgePending: { borderWidth: 1, borderColor: COLORS.border },
  badgeText:    { fontSize: 12, fontWeight: '600' },

  dropZone: {
    borderWidth: 1.5, borderColor: COLORS.teal,
    borderStyle: 'dashed',
    borderRadius: RADIUS.lg,
    padding: 20,
    alignItems: 'center',
    marginTop: 4,
  },
  noteBox: {
    backgroundColor: '#0d2535',
    borderRadius: RADIUS.md,
    padding: 14,
    borderWidth: 1, borderColor: COLORS.border,
  },
  btnPrimary: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 16, alignItems: 'center',
  },
  btnPrimaryText: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
});
