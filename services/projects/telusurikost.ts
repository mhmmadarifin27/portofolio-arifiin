import { ProjectItem } from "@/common/types/projects";

export const telusuriKostProject: ProjectItem = {
  id: 9,
  title: "TelusuriKost — Palembang Boarding House WebGIS",
  title_id: "TelusuriKost — Sistem Informasi Geografis Kost Palembang",
  slug: "telusurikost-webgis-palembang",
  category: "Web Platform",
  role: "Full-Stack & WebGIS Developer",
  role_id: "Full-Stack & WebGIS Developer",
  year: "2026",
  description:
    "An interactive WebGIS application built with Next.js and Leaflet.js mapping 154 verified boarding house (kost) locations (1,995 rooms) across 12 districts in Palembang. Features multi-criteria filtering, Haversine radius buffer analysis, a custom canvas density heatmap, and open-standard GeoJSON/CSV data export.",
  description_id:
    "Aplikasi WebGIS interaktif berbasis Next.js dan Leaflet.js yang memetakan 154 lokasi kost terverifikasi (1.995 kamar) di 12 kecamatan Kota Palembang & sekitarnya. Dilengkapi filter multi-kriteria, analisis radius jarak terdekat (Haversine), peta kepadatan kanvas, dan ekspor data standar GIS (GeoJSON/CSV).",
  image: "/images/projects/telusurikost/01-cover-peta-utama.jpg",
  link_demo: null,
  link_github: "https://github.com/mhmmadarifin27/gis-kost",
  stacks: ["Next.js", "React.js", "TypeScript", "TailwindCSS", "Node.js"],
  highlights: [
    "154 Verified Locations & 1,995 Rooms (EPSG:4326 GeoJSON)",
    "Haversine Radius Buffer & Custom Canvas Density Heatmap",
    "Zero-Database Static GIS Architecture & GeoJSON/CSV Export",
  ],
  highlights_id: [
    "154 Lokasi Kost & 1.995 Kamar Tervalidasi (GeoJSON WGS84)",
    "Analisis Radius Haversine & Peta Kepadatan Kanvas Kustom",
    "Arsitektur GeoJSON Statis Instan + Ekspor GeoJSON/CSV",
  ],
  gallery: [
    {
      src: "/images/projects/telusurikost/01-cover-peta-utama.jpg",
      title: "Full-Screen Satellite WebGIS Map",
      title_id: "Peta Interaktif Citra Satelit Penuh",
      caption:
        "Interactive Palembang satellite map plotting 154 color-coded boarding houses (Mixed, Female, Male) with basemap layer switcher.",
      caption_id:
        "Peta citra satelit Kota Palembang menampilkan 154 titik kost berkode warna (Campuran, Putri, Putra) serta widget pemilih lapisan peta.",
      device: "desktop",
    },
    {
      src: "/images/projects/telusurikost/02-filter-heatmap-kost.jpg",
      title: "Multi-Criteria Filter & Canvas Density Heatmap",
      title_id: "Filter Multi-Kriteria & Peta Kepadatan Kanvas",
      caption:
        "Real-time search and filtering by type, monthly price, district, and room count overlaid with a custom canvas density heatmap.",
      caption_id:
        "Pencarian & filter real-time berdasarkan tipe, tarif bulanan, kecamatan, dan jumlah kamar dipadukan dengan lapisan heatmap kepadatan.",
      device: "desktop",
    },
    {
      src: "/images/projects/telusurikost/03-tentang-statistik-sig.jpg",
      title: "GIS Statistics & District Distribution",
      title_id: "Tentang SIG & Statistik Sebaran Kecamatan",
      caption:
        "KPI overview (154 unique boarding houses, 1,995 rooms, average monthly rate, 61 survey contributors) and interactive district breakdown.",
      caption_id:
        "Ringkasan KPI (154 kost unik, 1.995 kamar, rata-rata tarif bulanan, 61 kontributor survei) beserta grafik sebaran per kecamatan.",
      device: "desktop",
    },
    {
      src: "/images/projects/telusurikost/04-kontak-feedback-geojson.jpg",
      title: "Data Correction Form & Open GeoJSON Download",
      title_id: "Formulir Koreksi Data & Unduh GeoJSON Terbuka",
      caption:
        "Feedback portal for reporting price/coordinate updates or proposing new boarding houses alongside direct WGS84 GeoJSON dataset download.",
      caption_id:
        "Halaman pelaporan koreksi harga/koordinat dan usulan kost baru dilengkapi unduhan langsung dataset terbuka GeoJSON WGS84.",
      device: "desktop",
    },
  ],
  content: `## Overview

Finding boarding houses (*kost*) in Palembang is often slowed down by scattered location records, inconsistent coordinate formats, and the inability to visually compare pricing against proximity to campuses or city hubs. **TelusuriKost** solves this as a modern web-based Geographic Information System (**WebGIS**) that audits and normalizes field survey data into a clean **WGS84 / EPSG:4326 GeoJSON** dataset covering **154 unique boarding houses** and **1,995 rooms** across 12 districts.

## Key Features

- **Multi-Basemap Interactive Map & Layer Switcher:** Color-coded markers by category (*Campuran*, *Putri*, *Putra*) with *Esri World Imagery (Satellite)*, *OpenStreetMap*, and *Esri World Street* basemaps.
- **Multi-Criteria Filtering & Quick Search:** Instant search by name, street, or district with pill filters for category, monthly rent range, district, minimum rooms, and sorting (*A–Z*, *Cheapest*, *Most Rooms*, *Nearest*).
- **Haversine Radius Buffer Analysis:** Select a Palembang campus/landmark, device GPS, or click directly on the map to draw a 500 m – 5 km buffer circle and rank nearest boarding houses accurately.
- **Custom Canvas Density Heatmap & Marker Clustering:** Zero-dependency canvas heatmap visualizing high-density kost zones paired with \`leaflet.markercluster\` support.
- **Google Maps Integration & Open GIS Export:** One-click links to Google Maps place info and turn-by-turn navigation, plus filtered dataset export in \`.geojson\` and \`.csv\` formats.
- **Methodology & Feedback Portal:** Interactive district distribution statistics, data-cleaning pipeline transparency, and a community correction form.

## Architecture / Tech Highlights

- **Spatial ETL & Data Cleaning Pipeline (\`scripts/clean-data.mjs\`):** Converts raw Google Sheets survey exports into valid WGS84 GeoJSON—normalizing Indonesian coordinate strings, fixing southern-latitude signs, standardizing monthly rates, and deduplicating 15 overlapping entries.
- **Zero-Database Static GeoJSON Repository:** Lightweight ~145 KB dataset loaded via \`src/lib/kost-repository.ts\` for instant response times without external database latency.
- **SSR-Safe Leaflet & Zero-Lag Overlay UI:** Dynamically loaded map components (\`next/dynamic\` with \`ssr: false\`), \`ResizeObserver\` sync, and floating overlay panels that prevent layout shifts.

## Impact / Use Case

Helps university students and newcomers in Palembang quickly locate verified boarding houses matching their budget, category, and distance to campus, while serving as an open-standard WebGIS dataset ready for QGIS/ArcGIS evaluation.`,
  content_id: `## Ringkasan Proyek

Pencarian tempat kost di Kota Palembang sering terkendala oleh data lokasi yang tersebar, format koordinat yang tidak seragam, serta sulitnya membandingkan harga dan jarak ke kampus secara visual. **TelusuriKost** hadir sebagai Sistem Informasi Geografis berbasis web (**WebGIS**) yang menggabungkan dan membersihkan data survei lapangan menjadi satu dataset **GeoJSON terstandar (WGS84 / EPSG:4326)** berisi **154 kost unik** dan **1.995 kamar** di 12 kecamatan.

## Fitur Utama

- **Peta Interaktif Multi-Basemap & Widget Lapisan:** Menampilkan seluruh titik kost berkode warna (*Campuran*, *Putri*, *Putra*) dengan pilihan *Esri Citra Satelit*, *OpenStreetMap*, dan *Esri World Street*.
- **Filter Multi-Kriteria & Quick Search:** Pencarian real-time berdasarkan nama kost, alamat, atau kecamatan dengan filter tipe kost, rentang tarif bulanan, kecamatan, jumlah kamar minimum, serta pengurutan (*A–Z*, *Termurah*, *Kamar Terbanyak*, *Terdekat*).
- **Analisis Radius (Buffer) & Jarak Haversine:** Pilih titik acuan kampus/landmark Palembang, GPS perangkat, atau klik langsung di peta untuk menggambar radius 500 m – 5 km dan mengurutkan kost terdekat secara akurat.
- **Peta Kepadatan Kanvas & Marker Clustering:** Lapisan *Canvas Density Heatmap* kustom tanpa dependensi tambahan untuk memvisualisasikan zona konsentrasi kost, disertai *marker clustering* di area padat.
- **Integrasi Google Maps & Ekspor Data SIG:** Tautan langsung ke *Info Tempat* & *Rute Google Maps*, serta unduh hasil filter dalam format \`.geojson\` dan \`.csv\`.
- **Halaman Metodologi & Kontak:** Menyajikan statistik sebaran kost per kecamatan, transparansi pembersihan data spasial, dan formulir pelaporan pembaruan data kost.

## Arsitektur & Sorotan Teknis

- **Pipeline ETL & Pembersihan Data Spasial (\`scripts/clean-data.mjs\`):** Mengonversi data mentah Google Sheets ke GeoJSON standar WGS84 dengan normalisasi koordinat, perbaikan tanda minus Lintang Selatan, standarisasi tarif, serta deduplikasi 15 kost identik.
- **Arsitektur Tanpa Database (Static GeoJSON Repository):** Dataset ringan (~145 KB) dimuat lewat \`src/lib/kost-repository.ts\` untuk waktu muat instan tanpa latensi server database eksternal.
- **SSR-Safe Leaflet & Zero-Lag Overlay UI:** Peta dimuat via \`next/dynamic\` (\`ssr: false\`) dengan \`ResizeObserver\` dan sidebar *overlay* agar peta tidak berkedip saat panel dibuka-tutup.

## Dampak & Manfaat Nyata

Membantu mahasiswa dan perantau di Kota Palembang menemukan kost yang sesuai anggaran, kategori, dan jarak ke kampus secara cepat, sekaligus menjadi dataset WebGIS terbuka yang siap dibuka ulang di QGIS maupun ArcGIS.`,
  is_show: true,
  is_featured: true,
};
