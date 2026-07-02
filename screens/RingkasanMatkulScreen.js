// screens/RingkasanMatkulScreen.js
// Halaman A: Ringkasan Mata Kuliah — dirender menggunakan .map()

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { courses } from '../data';

export default function RingkasanMatkulScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ringkasan Matkul</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {/* Rendering menggunakan .map() dengan key unik per item */}
        {courses.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.courseName}>{item.nama}</Text>
            <Text style={styles.courseDetail}>
              {item.kode} · {item.sks} SKS · {item.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    paddingTop: 56,
    paddingBottom: 14,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  listContainer: {
    padding: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  courseName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  courseDetail: {
    fontSize: 13,
    color: '#6B7280',
  },
});
