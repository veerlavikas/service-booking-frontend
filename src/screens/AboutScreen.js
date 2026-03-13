import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AboutScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>HOMEFIXER</Text>
        <Text style={styles.subtitle}>About Us</Text>

        <Text style={styles.text}>
          HomeFixer is a technology-driven home service platform launched in 2026.
          We connect customers with verified service professionals for services
          like cleaning, plumbing, electrical work, appliance repair, carpentry
          and more.
        </Text>

        <Text style={styles.text}>
          Our mission is to make home services reliable, affordable, and easily
          accessible for everyone while empowering service professionals with
          better opportunities.
        </Text>

        <Text style={styles.subtitle}>Terms & Conditions</Text>

        <Text style={styles.sectionTitle}>1. Service Usage</Text>
        <Text style={styles.text}>
          By using the HomeFixer app, you agree to use our services only for lawful
          purposes. You must provide accurate information while booking services.
        </Text>

        <Text style={styles.sectionTitle}>2. Bookings & Payments</Text>
        <Text style={styles.text}>
          All bookings are subject to availability. Prices shown in the app may
          change based on service location, time, and complexity. Payments must be
          completed through supported payment methods.
        </Text>

        <Text style={styles.sectionTitle}>3. Cancellations & Refunds</Text>
        <Text style={styles.text}>
          Users can cancel bookings before service begins. Refunds will be
          processed according to our cancellation policy and may take 5–7
          business days.
        </Text>

        <Text style={styles.sectionTitle}>4. Service Quality</Text>
        <Text style={styles.text}>
          HomeFixer ensures professionals are verified, but service quality may
          vary. Any complaints should be reported through the app within 24 hours
          of service completion.
        </Text>

        <Text style={styles.sectionTitle}>5. User Responsibilities</Text>
        <Text style={styles.text}>
          Users must provide safe access to their premises and ensure necessary
          permissions for service execution.
        </Text>

        <Text style={styles.sectionTitle}>6. Privacy Policy</Text>
        <Text style={styles.text}>
          Your personal information is protected under our privacy policy. We do
          not sell your data to third parties without your consent.
        </Text>

        <Text style={styles.sectionTitle}>7. Changes to Terms</Text>
        <Text style={styles.text}>
          HomeFixer reserves the right to update these terms at any time. Users
          will be notified of major changes through the app.
        </Text>

        <Text style={styles.footer}>
          © 2026 HomeFixer. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1e1b4b",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4f46e5",
    marginTop: 16,
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1e1b4b",
    marginTop: 12,
  },
  text: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
    marginTop: 4,
  },
  footer: {
    textAlign: "center",
    marginTop: 30,
    color: "#777",
    fontSize: 12,
  },
});
