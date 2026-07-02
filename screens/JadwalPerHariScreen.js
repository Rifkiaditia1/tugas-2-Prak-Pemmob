// screens/JadwalPerHariScreen.js
// Halaman C: Jadwal per Hari — menggunakan SectionList,
// dikelompokkan berdasarkan hari dengan header seksi bergaya berbeda.

import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { scheduleByDay } from '../data';

export default function JadwalPerHariScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
      </View>

      <SectionList
        sections={scheduleByDay}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={() => (
          <Text style={styles.listHeaderTitle}>Jadwal Kuliah Mingguan</Text>
        )}
        // Header seksi (nama hari) — gaya berbeda dari item biasa
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.matkul}</Text>
            <Text style={styles.itemSubtitle}>
              Ruang {item.ruangan} · {item.jamMulai} - {item.jamSelesai}
            </Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        stickySectionHeadersEnabled={true}
      />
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  listHeaderTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    paddingTop: 14,
    paddingBottom: 6,
  },
  // Header seksi (hari) sengaja dibuat kontras: background gelap,
  // huruf kapital, dan bold agar mudah dibedakan dari item biasa.
  sectionHeader: {
    backgroundColor: '#1F2937',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  separator: {
    height: 8,
  },
});
