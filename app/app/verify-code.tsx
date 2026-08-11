import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { AmbientGlow, DotPattern } from '@/components/brand/atmosphere';
import { TastiqButton } from '@/components/ui/tastiq';
import { useMockSubmit } from '@/hooks/use-mock-submit';
import { validateCode } from '@/lib/auth-validation';

type VerificationPurpose = 'reset' | 'signup';

const RESEND_SECONDS = 60;

export default function VerifyCode() {
  const { email, purpose = 'signup' } =
    useLocalSearchParams<{ email?: string; purpose?: VerificationPurpose }>();

  const [code,      setCode]      = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [resent,    setResent]    = useState(false);

  const { isLoading, submit } = useMockSubmit();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Start / restart countdown
  const startCountdown = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(RESEND_SECONDS);
    timerRef.current = setInterval(() => {
      setCountdown((v) => {
        if (v <= 1) {
          clearInterval(timerRef.current!);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    startCountdown();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startCountdown]);

  const handleResend = () => {
    setResent(true);
    setCode('');
    setSubmitted(false);
    startCountdown();
  };

  const verify = () => {
    setSubmitted(true);
    if (validateCode(code)) return;
    submit(() =>
      purpose === 'reset'
        ? router.replace('/reset-password')
        : router.replace({ pathname: '/auth-success', params: { next: 'taste-setup' } } as never),
    );
  };

  const codeError = submitted ? validateCode(code) : undefined;
  const canResend = countdown === 0;

  // Format mm:ss
  const mins = String(Math.floor(countdown / 60)).padStart(2, '0');
  const secs = String(countdown % 60).padStart(2, '0');

  return (
    <View style={styles.root} className="bg-background">
      <StatusBar style="light" />
      <AmbientGlow position="top-right" />
      <DotPattern position="top-right" opacity="subtle" />

      <SafeAreaView style={styles.fill}>
        {/* ── Back button ─────────────────────────────────── */}
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={8}
          >
            <ArrowLeft size={22} color="#F8F4F1" strokeWidth={2} />
          </Pressable>
        </View>

        <KeyboardAvoidingView
          style={styles.fill}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* ── Center zone ─────────────────────────────────── */}
          <View style={styles.center}>
            {/* Header */}
            <Text style={styles.title} className="text-foreground">
              Check your inbox.
            </Text>
            <Text style={styles.subtitle} className="text-foreground-secondary">
              {email
                ? `We sent a 6-digit code to ${email}.`
                : 'Enter the 6-digit code we sent to your email.'}
            </Text>

            {/* OTP input */}
            <View style={styles.otpWrapper}>
              <TextInput
                autoFocus
                keyboardType="number-pad"
                maxLength={6}
                onChangeText={setCode}
                placeholder="000000"
                textContentType="oneTimeCode"
                value={code}
                style={[
                  styles.otpInput,
                  codeError ? styles.otpInvalid : styles.otpNormal,
                ]}
                placeholderTextColor="#5E5752"
              />
              {codeError ? (
                <Text style={styles.errorText} className="text-primary-300">
                  {codeError}
                </Text>
              ) : null}
            </View>
          </View>

          {/* ── Bottom buttons ──────────────────────────────── */}
          <View style={styles.bottom}>
            <TastiqButton
              title="Verify code"
              loading={isLoading}
              onPress={verify}
            />

            {/* Resend row */}
            <View style={styles.resendRow}>
              {canResend ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={handleResend}
                  style={styles.resendBtn}
                >
                  <Text style={styles.resendActive} className="text-primary-300">
                    Resend code
                  </Text>
                </Pressable>
              ) : (
                <View style={styles.resendBtn}>
                  <Text style={styles.resendCountdown} className="text-foreground-muted">
                    {resent ? 'Code sent \u2014 ' : 'Resend in '}
                    <Text style={styles.resendTimer} className="text-foreground-secondary">
                      {mins}:{secs}
                    </Text>
                  </Text>
                </View>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  fill: { flex: 1 },

  topBar: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 4,
  },
  backBtn: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },

  // Pushes content to vertical center
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  title: {
    fontFamily: 'Figtree_700Bold',
    fontSize: 30,
    lineHeight: 38,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 300,
  },

  otpWrapper: {
    marginTop: 40,
    alignItems: 'center',
    width: '100%',
  },
  otpInput: {
    width: '100%',
    height: 72,
    borderRadius: 16,
    borderWidth: 1.5,
    fontSize: 28,
    fontFamily: 'Figtree_700Bold',
    letterSpacing: 14,
    textAlign: 'center',
    color: '#F8F4F1',
    backgroundColor: '#11100F',
  },
  otpNormal:  { borderColor: '#2A2521' },
  otpInvalid: { borderColor: '#D84E0B' },
  errorText: {
    marginTop: 8,
    fontSize: 13,
  },

  bottom: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 4,
  },

  resendRow: {
    alignItems: 'center',
  },
  resendBtn: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendActive: {
    fontFamily: 'Figtree_600SemiBold',
    fontSize: 15,
  },
  resendCountdown: {
    fontSize: 14,
  },
  resendTimer: {
    fontFamily: 'Figtree_600SemiBold',
    fontSize: 14,
  },
});
