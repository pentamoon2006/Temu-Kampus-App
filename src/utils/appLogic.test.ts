import test from 'node:test';
import assert from 'node:assert/strict';
import {
  authenticateUser,
  computeTotalUnread,
  filterReports,
  generateSimulatedReply,
  getOrCreateItemThread,
  validateAndBuildReport,
  validateRegistration,
} from './appLogic';
import { DEMO_USER, INITIAL_CHAT_THREADS, INITIAL_REPORTS } from '../data/seedData';
import { ALL_UNJ_LOCATIONS, UNJ_ZONE_GROUPS } from '../data/unjLocations';

test('UNJ master location dataset contains 4 zones and 16 exact locations', () => {
  assert.equal(UNJ_ZONE_GROUPS.length, 4);
  assert.equal(ALL_UNJ_LOCATIONS.length, 16);
  const names = ALL_UNJ_LOCATIONS.map((l) => l.name);
  assert.ok(names.includes('UPT Perpustakaan UNJ'));
  assert.ok(names.includes('Gedung SFD Tower A'));
  assert.ok(names.includes('Kantin Blok M'));
  assert.ok(names.includes('Parkir Spiral'));
});

test('filterReports filters by query, category, status, zone, and location accurately', () => {
  const byQuery = filterReports(INITIAL_REPORTS, { query: 'MacBook' });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'rep-101');

  const byZone = filterReports(INITIAL_REPORTS, { zoneId: 'kantin' });
  assert.equal(byZone.length, 1);
  assert.equal(byZone[0].locationId, 'kantin_blok_m');

  const byStatus = filterReports(INITIAL_REPORTS, { status: 'selesai' });
  assert.equal(byStatus.length, 1);
  assert.equal(byStatus[0].id, 'rep-106');

  const combined = filterReports(INITIAL_REPORTS, {
    category: 'Dokumen/KTM',
    locationId: 'sfd_a',
  });
  assert.equal(combined.length, 1);
  assert.equal(combined[0].reporterNim, '1414425024');
});

test('authenticateUser validates demo NIM, email, and rejects wrong credentials', () => {
  const okByNim = authenticateUser([DEMO_USER], '1414425024', DEMO_USER.password);
  assert.equal(okByNim.ok, true);

  const okByEmail = authenticateUser(
    [DEMO_USER],
    'naufal.putra@mhs.unj.ac.id',
    DEMO_USER.password,
  );
  assert.equal(okByEmail.ok, true);

  const wrongPass = authenticateUser([DEMO_USER], '1414425024', 'salah123');
  assert.equal(wrongPass.ok, false);

  const empty = authenticateUser([DEMO_USER], '', '');
  assert.equal(empty.ok, false);
});

test('validateRegistration enforces validation rules and prevents duplicate NIM', () => {
  const dup = validateRegistration(
    {
      fullName: 'Mahasiswa Baru',
      nim: '1414425024',
      email: 'baru@mhs.unj.ac.id',
      phone: '081234567890',
      password: 'password123',
    },
    [DEMO_USER],
  );
  assert.equal(dup.ok, false);

  const valid = validateRegistration(
    {
      fullName: 'Bima Sakti',
      nim: '1512625001',
      email: 'bima.sakti@mhs.unj.ac.id',
      phone: '081299887766',
      password: 'unjaman123',
    },
    [DEMO_USER],
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.user.nim, '1512625001');
  }
});

test('validateAndBuildReport builds valid UNJ report and rejects invalid inputs', () => {
  const invalid = validateAndBuildReport(
    {
      type: 'hilang',
      title: 'ab',
      category: 'Kunci',
      locationId: 'unknown',
      incidentTime: '',
      description: 'short',
    },
    DEMO_USER,
  );
  assert.equal(invalid.ok, false);

  const valid = validateAndBuildReport(
    {
      type: 'temuan',
      title: 'Kacamata Frame Hitam',
      category: 'Aksesoris',
      locationId: 'dewi_sartika',
      incidentTime: 'Hari ini, 11:00 WIB',
      description: 'Ditemukan di ruang tunggu lantai 3 Gedung Raden Dewi Sartika.',
    },
    DEMO_USER,
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.report.status, 'ditemukan');
    assert.equal(valid.report.zoneId, 'gedung_perpustakaan');
    assert.equal(valid.report.locationName, 'Gedung Raden Dewi Sartika');
    assert.equal(valid.report.reporterNim, '1414425024');
  }
});

test('computeTotalUnread and getOrCreateItemThread manage chat threads properly', () => {
  assert.equal(computeTotalUnread(INITIAL_CHAT_THREADS), 2);

  const newItem = INITIAL_REPORTS[2]; // Alya Nirmala - Parkir Spiral
  const res = getOrCreateItemThread(INITIAL_CHAT_THREADS, newItem, DEMO_USER);
  assert.equal(res.threads.length, INITIAL_CHAT_THREADS.length + 1);
  const created = res.threads.find((t) => t.id === res.targetThreadId);
  assert.ok(created);
  assert.equal(created.participantName, 'Alya Nirmala');

  const reply = generateSimulatedReply(created, 'Halo, barang ini masih ada?');
  assert.ok(reply.includes('Parkir Spiral'));
});
