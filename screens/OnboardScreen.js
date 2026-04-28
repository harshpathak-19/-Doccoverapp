import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, ScrollView,
} from 'react-native';
import { COLORS, RADIUS } from '../theme';

const SPECIALIZATIONS = [
  'General Physician', 'Cardiologist', 'Dermatologist',
  'Orthopedic', 'Neurologist', 'ENT Specialist',
  'Gynecologist', 'Pediatrician', 'Psychiatrist',
];

const EXPERIENCE = ['0–2 years', '3–5 years', '6–10 years', '10+ years'];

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

// Simple dropdown substitute
function Picker({ label, options, selected, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 6, zIndex: 10 }}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setOpen(!open)}
        activeOpacity={0.8}
      >
        <Text style={{ color: selected ? COLORS.white : COLORS.textMuted, fontSize: 15 }}>
          {selected || `Select ${label}`}
        </Text>
        <Text style={{ color: COLORS.textMuted }}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {open && (
        <View style={styles.dropdown}>
          {options.map(o => (
            <TouchableOpacity
              key={o}
              style={styles.dropdownItem}
              onPress={() => { onSelect(o); setOpen(false); }}
            >
              <Text style={{ color: COLORS.white, fontSize: 14 }}>{o}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default function OnboardScreen({ navigation, route }) {
  const { name = '', phone = '', email = '' } = route.params || {};

  const [specialty, setSpecialty] = useState('');
  const [experience, setExperience] = useState('');
  const [regNo, setRegNo]         = useState('');
  const [hospital, setHospital]   = useState('');

  const handleContinue = () => {
    navigation.navigate('KYC', { name, phone, email, specialty, regNo });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Doctor Profile</Text>
        <Text style={styles.subtitle}>Step 2 of 3 — Professional Details</Text>

        <StepDots total={3} current={1} />

        <View style={{ gap: 20 }}>
          <Picker
            label="Specialization"
            options={SPECIALIZATIONS}
            selected={specialty}
            onSelect={setSpecialty}
          />

          <View style={{ gap: 6 }}>
            <Text style={styles.label}>MCI Registration Number</Text>
            <TextInput
              style={styles.input}
              placeholder="MCI-2020-XXXXX"
              placeholderTextColor={COLORS.textMuted}
              value={regNo}
              onChangeText={setRegNo}
            />
          </View>

          <Picker
            label="Years of Experience"
            options={EXPERIENCE}
            selected={experience}
            onSelect={setExperience}
          />

          <View style={{ gap: 6 }}>
            <Text style={styles.label}>Hospital / Clinic Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Apollo Hospitals, Delhi"
              placeholderTextColor={COLORS.textMuted}
              value={hospital}
              onChangeText={setHospital}
            />
          </View>

          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={handleContinue}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Continue →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  back:       { marginTop: 16, marginBottom: 24 },
  backText:   { fontSize: 24, color: COLORS.textSecondary },
  title:      { fontSize: 24, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  subtitle:   { fontSize: 14, color: COLORS.textSecondary, marginBottom: 20 },
  label:      { fontSize: 13, color: COLORS.textSecondary },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 14, color: COLORS.white, fontSize: 15,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  dropdown: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.border,
    overflow: 'hidden',
  },
  dropdownItem: {
    padding: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  btnPrimary: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 16, alignItems: 'center', marginTop: 8,
  },
  btnPrimaryText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
});
