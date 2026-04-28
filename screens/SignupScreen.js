import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { COLORS, RADIUS } from '../theme';

// ── small step-indicator ─────────────────────────────────────────────────────
function StepDots({ total, current }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6, marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={{
            height: 8,
            width: i === current ? 24 : 8,
            borderRadius: 4,
            backgroundColor: i <= current ? COLORS.teal : COLORS.border,
          }}
        />
      ))}
    </View>
  );
}

export default function SignupScreen({ navigation }) {
  const [name, setName]         = useState('');
  const [phone, setPhone]       = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');

  const handleContinue = () => {
    navigation.navigate('Onboard', { name, phone, email });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Step 1 of 3 — Basic Details</Text>

          <StepDots total={3} current={0} />

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Dr. Rajesh Kumar"
                placeholderTextColor={COLORS.textMuted}
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="+91 98765 43210"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="rajesh@example.com"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Create a strong password"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={handleContinue}
              activeOpacity={0.85}
            >
              <Text style={styles.btnPrimaryText}>Continue →</Text>
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Already registered? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  back:           { marginTop: 16, marginBottom: 24 },
  backText:       { fontSize: 24, color: COLORS.textSecondary },
  title:          { fontSize: 24, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  subtitle:       { fontSize: 14, color: COLORS.textSecondary, marginBottom: 20 },
  form:           { gap: 16 },
  field:          { gap: 6 },
  label:          { fontSize: 13, color: COLORS.textSecondary },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 14, color: COLORS.white, fontSize: 15,
  },
  btnPrimary: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 16, alignItems: 'center', marginTop: 8,
  },
  btnPrimaryText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
  loginRow:       { flexDirection: 'row', justifyContent: 'center', marginTop: 4, marginBottom: 24 },
  loginText:      { color: COLORS.textSecondary, fontSize: 14 },
  loginLink:      { color: COLORS.teal, fontSize: 14, fontWeight: '500' },
});
