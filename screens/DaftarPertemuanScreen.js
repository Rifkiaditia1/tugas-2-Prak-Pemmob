// screens/DaftarPertemuanScreen.js
// Halaman B: Daftar Pertemuan — menggunakan FlatList dengan
// keyExtractor, ItemSeparatorComponent, ListHeaderComponent, ListEmptyComponent

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { meetings } from '../data';

// Ubah ke [] untuk melihat tampilan ListEmptyComponent
const DATA = meetings;

export default function DaftarPertemuanScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemTitle}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.itemSubtitle}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      </View>

      <FlatList
        data={DATA}
        renderItem={renderItem}
        // 1. keyExtractor — menghasilkan key unik per item pertemuan
        keyExtractor={(item) => item.id}
        // 2. ItemSeparatorComponent — pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // 3. ListHeaderComponent — judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>ListHeaderComponent</Text>
            <Text style={styles.listHeaderSubtitle}>
              Total {DATA.length} pertemuan · Semester Ganjil
            </Text>
          </View>
        )}
        // 4. ListEmptyComponent — tampilan jika data pertemuan kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
          </View>
        )}
        contentContainerStyle={
          DATA.length === 0 ? styles.emptyListContent : styles.listContent
        }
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
    padding: 16,
  },
  emptyListContent: {
    flexGrow: 1,
    padding: 16,
  },
  listHeader: {
    marginBottom: 12,
  },
  listHeaderTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  listHeaderSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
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
    height: 10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});
