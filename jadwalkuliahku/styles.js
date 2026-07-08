// styles.js
// Kumpulan style dan tema warna untuk aplikasi JadwalKuliahKu

import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#2C3E50',
  secondary: '#E67E22',
  background: '#ECF0F1',
  card: '#FFFFFF',
  textPrimary: '#2C3E50',
  textSecondary: '#7F8C8D',
  accent: '#3498DB',
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },

  // ---------- Header total SKS (Summary) ----------
  summaryHeader: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
  },
  summaryHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.85,
  },
  summaryHeaderValue: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
  },
  summaryHeaderSubtitle: {
    color: '#FFFFFF',
    fontSize: 13,
    opacity: 0.75,
    marginTop: 4,
  },

  // ---------- Card (reusable) ----------
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',w
    
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  cardBodyText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 8,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  // ---------- Badge (reusable) ----------
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // ---------- FlatList (Meeting) ----------
  listHeaderContainer: {
    marginBottom: 12,
  },
  listHeaderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  listHeaderSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  separator: {
    height: 10,
  },
  meetingItem: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
  },
  meetingTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meetingKode: {
    fontSize: 12,
    color: colors.accent,
    fontWeight: '700',
  },
  meetingPertemuanKe: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  meetingTopik: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 6,
  },
  meetingMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },

  // ---------- SectionList (Schedule) ----------
  sectionHeader: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  scheduleItem: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleLeft: {
    flex: 1,
  },
  scheduleNama: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  scheduleRuang: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 3,
  },
  scheduleTimeBox: {
    alignItems: 'flex-end',
  },
  scheduleTime: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.secondary,
  },
});