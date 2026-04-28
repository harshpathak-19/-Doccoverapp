import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { COLORS, RADIUS } from '../theme';

export default function LoginScreen({ navigation }) {
  const [phone, setPhone]       = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* ── Back ── */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        {/* ── Header ── */}
        <Text style={styles.title}>Welcome back 👋</Text>
        <Text style={styles.subtitle}>Login to your DocCover account</Text>

        {/* ── Form ── */}
        <View style={styles.form}>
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
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity style={styles.forgot}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => navigation.navigate('Dashboard')}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  back:           { marginTop: 16, marginBottom: 24 },
  backText:       { fontSize: 24, color: COLORS.textSecondary },
  title:          { fontSize: 26, fontWeight: '700', color: COLORS.white, marginBottom: 6 },
  subtitle:       { fontSize: 14, color: COLORS.textSecondary, marginBottom: 32 },
  form:           { gap: 16 },
  field:          { gap: 6 },
  label:          { fontSize: 13, color: COLORS.textSecondary },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 14, color: COLORS.white, fontSize: 15,
  },
  forgot:         { alignSelf: 'flex-end' },
  forgotText:     { color: COLORS.teal, fontSize: 13 },
  btnPrimary: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.md,
    paddingVertical: 16, alignItems: 'center', marginTop: 8,
  },
  btnPrimaryText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
  signupRow:      { flexDirection: 'row', justifyContent: 'center', marginTop: 8 },
  signupText:     { color: COLORS.textSecondary, fontSize: 14 },
  signupLink:     { color: COLORS.teal, fontSize: 14, fontWeight: '500' },
});
