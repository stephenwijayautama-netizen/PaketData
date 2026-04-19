# 📦 Paket Data E-Commerce

Project ini adalah simulasi website pembelian paket data internet menggunakan React dan json-server sebagai mock backend.

---

# 🚀 Tech Stack

- React (Vite)
- Tailwind CSS
- Axios
- json-server

---

# 📁 Struktur Project
src/
├── pages/ # Halaman utama (Login, Dashboard, Packages, Checkout)
├── components/ # Komponen reusable (Card, Button, dll)
├── service/ # API layer (axios call)
├── App.jsx
├── main.jsx
db.json # Mock database


---

# 🧠 Alasan Design Decision

## 1. Pemisahan Layer (Separation of Concerns)

Project dibagi menjadi:
- **Pages** → handle UI & flow
- **Components** → reusable UI
- **Service** → komunikasi API

👉 Tujuan:
- code lebih rapi
- mudah di-maintain
- scalable

---

## 2. Menggunakan json-server

Dipilih karena:
- cepat untuk mock backend
- tidak perlu setup database real
- cocok untuk technical test

---

## 3. State Management (useState + localStorage)

- useState → untuk state lokal (data, loading, dll)
- localStorage → untuk menyimpan user login

👉 Alasan:
- aplikasi masih sederhana
- tidak perlu over-engineering (Redux, dll)

---

## 4. Client-side Filtering

Filtering dilakukan di frontend:
- berdasarkan provider
- kuota
- nama paket

👉 Alasan:
- data masih kecil
- lebih cepat implementasi

---

## 5. Routing (React Router)

Digunakan untuk:
- navigasi antar halaman
- menjaga SPA (Single Page Application)

---

# ⚖️ Trade-offs

## 1. Client-side vs Server-side Filtering

✅ Dipilih: Client-side  
❌ Kekurangan:
- tidak scalable untuk data besar

👉 Solusi future:
- pindahkan ke server-side filtering

---

## 2. localStorage untuk Auth

✅ Mudah dan cepat  
❌ Tidak aman untuk production

👉 Solusi future:
- gunakan JWT / backend auth

---

## 3. Tanpa Global State (Redux/Zustand)

✅ Lebih simple  
❌ Bisa sulit jika app besar

👉 Solusi future:
- gunakan Context API / Zustand

---

## 4. Tanpa Pagination Server-side

Saat ini:
- data diambil sekaligus

❌ Tidak optimal untuk 10.000 data

👉 Solusi:
- gunakan pagination API

---

# 🔥 Fitur Utama

- Login (dummy authentication)
- List paket data
- Filter paket
- Detail paket
- Checkout
- Riwayat transaksi

---

# ▶️ Cara Menjalankan

```bash
git clone https://github.com/stephenwijayautama-netizen/PaketData.git
cd PaketData
npm install
npm run dev

Untuk Jalanin Back End
npx json-server --watch db.json --port 3000
