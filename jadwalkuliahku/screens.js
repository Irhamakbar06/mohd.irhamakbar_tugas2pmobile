// screens.js
// Berisi 3 screen utama aplikasi JadwalKuliahKu + komponen reusable (Card, Badge)

import React from 'react';
import { View, Text, ScrollView, FlatList, SectionList } from 'react-native';
import { styles, colors } from './styles';
import { dataKuliah, totalSKS } from './data';

// ============================================================
// KOMPONEN REUSABLE
// ============================================================

export function Badge({ text, color }) {
  return (
    <View style={[styles.badge, { backgroundColor: color || colors.accent }]}>
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
}

export function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}

// ============================================================
// 1. SUMMARY SCREEN (pakai .map())
// ============================================================

export function SummaryScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer}>
      <View style={styles.summaryHeader}>
        <Text style={styles.summaryHeaderTitle}>Total SKS Semester Ini</Text>
        <Text style={styles.summaryHeaderValue}>{totalSKS} SKS</Text>
        <Text style={styles.summaryHeaderSubtitle}>
          {dataKuliah.length} mata kuliah diambil
        </Text>
      </View>

      {dataKuliah.map((matkul) => (
        <Card key={matkul.id}>
          <View style={styles.cardHeaderRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{matkul.nama}</Text>
              <Text style={styles.cardSubtitle}>
                {matkul.kode} • {matkul.dosen}
              </Text>
            </View>
            <Badge text={`${matkul.sks} SKS`} color={colors.secondary} />
          </View>

          <Text style={styles.cardBodyText}>
            {matkul.jadwal.hari}, {matkul.jadwal.jamMulai} - {matkul.jadwal.jamSelesai} •{' '}
            {matkul.jadwal.ruang}
          </Text>

          <View style={styles.cardFooterRow}>
            <Badge text={`${matkul.pertemuan.length} Pertemuan`} color={colors.accent} />
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

// ============================================================
// 2. MEETING SCREEN (pakai FlatList)
// ============================================================

// Gabungkan seluruh pertemuan dari semua matkul menjadi satu array flat
const allPertemuan = dataKuliah.flatMap((matkul) =>
  matkul.pertemuan.map((p) => ({
    ...p,
    matkulNama: matkul.nama,
    matkulKode: matkul.kode,
  }))
);

export function MeetingScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={styles.contentContainer}
        data={allPertemuan}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={() => (
          <View style={styles.listHeaderContainer}>
            <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
            <Text style={styles.listHeaderSubtitle}>
              {allPertemuan.length} pertemuan tercatat
            </Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada data pertemuan</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.meetingItem}>
            <View style={styles.meetingTopRow}>
              <Text style={styles.meetingKode}>{item.matkulKode}</Text>
              <Text style={styles.meetingPertemuanKe}>Pertemuan ke-{item.pertemuanKe}</Text>
            </View>
            <Text style={styles.meetingTopik}>{item.topik}</Text>
            <Text style={styles.meetingMeta}>
              {item.matkulNama} • {item.tanggal}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

// ============================================================
// 3. SCHEDULE SCREEN (pakai SectionList)
// ============================================================

const DAY_ORDER = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

// Kelompokkan mata kuliah berdasarkan hari, urut Senin-Jumat
const scheduleSections = DAY_ORDER.map((hari) => ({
  title: hari,
  data: dataKuliah.filter((matkul) => matkul.jadwal.hari === hari),
})).filter((section) => section.data.length > 0);

export function ScheduleScreen() {
  return (
    <View style={styles.screen}>
      <SectionList
        style={{ flex: 1 }}
        contentContainerStyle={styles.contentContainer}
        sections={scheduleSections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{section.title.toUpperCase()}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.scheduleItem}>
            <View style={styles.scheduleLeft}>
              <Text style={styles.scheduleNama}>{item.nama}</Text>
              <Text style={styles.scheduleRuang}>
                {item.kode} • {item.jadwal.ruang}
              </Text>
            </View>
            <View style={styles.scheduleTimeBox}>
              <Text style={styles.scheduleTime}>{item.jadwal.jamMulai}</Text>
              <Text style={styles.scheduleRuang}>{item.jadwal.jamSelesai}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}