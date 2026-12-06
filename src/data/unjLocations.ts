import type { UnjLocation, UnjZoneGroup, UnjZoneId } from '../types';

export const UNJ_ZONE_GROUPS: UnjZoneGroup[] = [
  {
    id: 'fakultas',
    label: 'Zona Fakultas',
    shortLabel: 'Fakultas',
    locations: [
      {
        id: 'fip',
        name: 'Fakultas Ilmu Pendidikan (FIP)',
        shortName: 'FIP',
        zoneId: 'fakultas',
        zoneLabel: 'Zona Fakultas',
      },
      {
        id: 'fbs',
        name: 'Fakultas Bahasa dan Seni (FBS)',
        shortName: 'FBS',
        zoneId: 'fakultas',
        zoneLabel: 'Zona Fakultas',
      },
      {
        id: 'fmipa',
        name: 'Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)',
        shortName: 'FMIPA',
        zoneId: 'fakultas',
        zoneLabel: 'Zona Fakultas',
      },
      {
        id: 'fish',
        name: 'Fakultas Ilmu Sosial dan Hukum (FISH)',
        shortName: 'FISH',
        zoneId: 'fakultas',
        zoneLabel: 'Zona Fakultas',
      },
      {
        id: 'ft',
        name: 'Fakultas Teknik (FT)',
        shortName: 'FT',
        zoneId: 'fakultas',
        zoneLabel: 'Zona Fakultas',
      },
      {
        id: 'feb',
        name: 'Fakultas Ekonomi dan Bisnis (FEB)',
        shortName: 'FEB',
        zoneId: 'fakultas',
        zoneLabel: 'Zona Fakultas',
      },
    ],
  },
  {
    id: 'gedung_perpustakaan',
    label: 'Zona Gedung & Perpustakaan',
    shortLabel: 'Gedung & Perpus',
    locations: [
      {
        id: 'upt_perpus',
        name: 'UPT Perpustakaan UNJ',
        shortName: 'Perpus UNJ',
        zoneId: 'gedung_perpustakaan',
        zoneLabel: 'Zona Gedung & Perpustakaan',
      },
      {
        id: 'sfd_a',
        name: 'Gedung SFD Tower A',
        shortName: 'SFD Tower A',
        zoneId: 'gedung_perpustakaan',
        zoneLabel: 'Zona Gedung & Perpustakaan',
      },
      {
        id: 'sfd_b',
        name: 'Gedung SFD Tower B',
        shortName: 'SFD Tower B',
        zoneId: 'gedung_perpustakaan',
        zoneLabel: 'Zona Gedung & Perpustakaan',
      },
      {
        id: 'dewi_sartika',
        name: 'Gedung Raden Dewi Sartika',
        shortName: 'Gd. Dewi Sartika',
        zoneId: 'gedung_perpustakaan',
        zoneLabel: 'Zona Gedung & Perpustakaan',
      },
      {
        id: 'ra_kartini',
        name: 'Gedung Raden Ajeng Kartini',
        shortName: 'Gd. RA Kartini',
        zoneId: 'gedung_perpustakaan',
        zoneLabel: 'Zona Gedung & Perpustakaan',
      },
    ],
  },
  {
    id: 'kantin',
    label: 'Zona Kantin',
    shortLabel: 'Kantin',
    locations: [
      {
        id: 'kantin_blok_m',
        name: 'Kantin Blok M',
        shortName: 'Kantin Blok M',
        zoneId: 'kantin',
        zoneLabel: 'Zona Kantin',
      },
      {
        id: 'kantin_biru',
        name: 'Kantin Biru',
        shortName: 'Kantin Biru',
        zoneId: 'kantin',
        zoneLabel: 'Zona Kantin',
      },
      {
        id: 'kantin_daksinapati',
        name: 'Kantin Daksinapati',
        shortName: 'Kantin Daksi',
        zoneId: 'kantin',
        zoneLabel: 'Zona Kantin',
      },
    ],
  },
  {
    id: 'parkir',
    label: 'Zona Area Parkir',
    shortLabel: 'Parkir',
    locations: [
      {
        id: 'parkir_spiral',
        name: 'Parkir Spiral',
        shortName: 'Parkir Spiral',
        zoneId: 'parkir',
        zoneLabel: 'Zona Area Parkir',
      },
      {
        id: 'parkir_pemuda',
        name: 'Parkir Pemuda',
        shortName: 'Parkir Pemuda',
        zoneId: 'parkir',
        zoneLabel: 'Zona Area Parkir',
      },
    ],
  },
];

export const ALL_UNJ_LOCATIONS: UnjLocation[] = UNJ_ZONE_GROUPS.flatMap(
  (group) => group.locations,
);

export function findUnjLocationById(locationId: string): UnjLocation | undefined {
  return ALL_UNJ_LOCATIONS.find((loc) => loc.id === locationId);
}

export function getZoneShortLabel(zoneId: UnjZoneId): string {
  return UNJ_ZONE_GROUPS.find((g) => g.id === zoneId)?.shortLabel ?? 'Kampus UNJ';
}
