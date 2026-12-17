# Admin V1 Portal (Vue 3 + Vite)

Template frontend admin portal berbasis **Vue 3 (`<script setup>`)**, **Vite**, **Vue Router**, **Axios**, dan **DataTables (`datatables.net-vue3`)** dengan sistem hak akses dinamis per **Jabatan** dan generator module otomatis.

---

## 1. Struktur Folder Utama

```text
├── scripts/
│   └── generate-module.js          # CLI generator untuk membuat module baru secara seragam
├── src/
│   ├── api/                        # Endpoint HTTP (Axios) per module
│   ├── service/                    # Layer logic & mapping response API per module
│   ├── composables/
│   │   ├── useSessionUser.js       # State session user & token (localStorage)
│   │   └── usePermission.js        # State & helper hak akses menu (CRUD + Approve)
│   ├── components/
│   │   ├── Button/                 # ActionButton & CustomButton untuk DataTable
│   │   ├── DataTable/              # Wrapper DataTable & DataTableToolbar (compact & minimalis)
│   │   ├── Loading/                # ModernLoading (skeleton table)
│   │   ├── Modal/                  # Modal reusable
│   │   └── Swal/                   # SweetAlert2 wrapper
│   ├── layouts/
│   │   ├── default-layout.vue      # Layout utama (Aside + Navbar + RouterView + Footer)
│   │   └── aside/aside.vue         # Sidebar dinamis + mini bar saat zoom/layar pendek
│   ├── modules/                    # Halaman/fitur per menu (kecuali Dashboard, Auth, NotFound)
│   │   └── <NamaMenu>/
│   │       ├── <NamaMenu>.vue
│   │       └── components/<NamaMenu>Datatable.js
│   └── router/index.js             # Definisi route & navigation guard (auth + perm_view)
└── package.json
```

---

## 2. Cara Kerja Alur Aplikasi & Hak Akses (Permission)

### A. Session & Pengambilan Data Permission
1. Saat login berhasil, data user (`id_jabatan`, `nama_lengkap`, `nama_jabatan`, `nama_unitkerja`) dan token disimpan melalui [src/composables/useSessionUser.js](src/composables/useSessionUser.js) ke `localStorage` (`user-role` dan `token-user`).
2. Saat sidebar ([src/layouts/aside/aside.vue](src/layouts/aside/aside.vue)) dimuat, aplikasi memanggil `getPermissionMenu(user.id_jabatan)` dan menyimpan hasilnya ke state global serta `localStorage` (`menu-permissions`) melalui `setMenuPermissions()`.
3. Sebagai pengaman tambahan (misal buka URL langsung atau HMR), `ensureMenuPermissions()` di [src/composables/usePermission.js](src/composables/usePermission.js) otomatis mengambil data permission jika state masih kosong.
4. Saat logout (`clearSessionUser()`), session user, token, dan `menu-permissions` dibersihkan secara bersamaan.

### B. Struktur Data Permission dari Backend
Setiap item menu (termasuk di dalam `children`) memiliki struktur flag `1` (aktif) dan `0` (nonaktif):

```json
{
  "id_menu": 2,
  "parent_id": 1,
  "nama_menu": "Master Menu",
  "url_menu": "/admin-v1/MasterMenu",
  "perm_view": 1,
  "perm_insert": 1,
  "perm_update": 1,
  "perm_delete": 1,
  "perm_approv": 1
}
```

### C. Pemetaan Flag ke UI & Handler
Composable `useMenuPermission()` mencocokkan `route.path` dengan `url_menu` dan mengembalikan:
- `canView` (`perm_view === 1`) → menampilkan tombol **View** di tabel.
- `canInsert` (`perm_insert === 1`) → menampilkan tombol **Tambah Data** (`:showCreate="permissions.canInsert"` pada `DataTableToolbar`).
- `canUpdate` (`perm_update === 1`) → menampilkan tombol **Edit** (dan tombol aktif/nonaktif jika ada) di tabel.
- `canDelete` (`perm_delete === 1`) → menampilkan tombol **Delete** di tabel.
- `canApprove` (`perm_approv === 1`) → menampilkan tombol **Approve** di tabel.

Pada `<DataTable>`, wajib menyertakan `:key="permissionKey"` (dari `usePermissionKey(permissions)`) agar tombol aksi di dalam sel DataTable otomatis ter-render ulang saat data permission selesai dimuat atau berubah.

### D. Proteksi Route (`perm_view`)
Di [src/router/index.js](src/router/index.js):
- `router.beforeEach` mengecek `token` untuk route `requiresAuth`.
- Untuk route di dalam `/admin-v1/` (kecuali yang memiliki `meta: { skipPermission: true }` seperti `Dashboard`), guard memanggil `ensureMenuPermissions()` lalu mengecek `hasViewPermission(to.meta.permissionUrl || to.path)`.
- Jika `perm_view !== 1` (bernilai `0` atau menu tidak terdaftar), akses langsung diarahkan ke halaman `NotFound`.
- Untuk sub-halaman berparameter (contoh: `PermissionUser/SettingPermission/:id/:flag`), gunakan `meta: { permissionUrl: "/admin-v1/PermissionUser" }` agar hak akses mengikuti menu induknya.

### E. Sidebar Dinamis Saat Zoom / Layar Pendek
Di [src/layouts/aside/aside.vue](src/layouts/aside/aside.vue):
- Saat viewport pendek (`window.innerHeight < 680`) atau browser di-zoom (`devicePixelRatio > 1.1`) dan menu melebihi tinggi sidebar, card user besar otomatis disembunyikan agar tidak menutupi daftar menu.
- Sebagai gantinya, muncul **mini bar** di bagian bawah menu berisi tombol user kecil (untuk membuka/menutup card info user) dan tombol **Logout** kecil.

---

## 3. Langkah-Langkah Membuat Menu / Module Baru

Agar seluruh module seragam, gunakan generator command yang sudah disediakan:

### Langkah 1: Jalankan Generator Command
```bash
npm run gen:module NamaMenu
```
Contoh:
```bash
npm run gen:module MasterProduk
```
*(Bisa juga menjalankan `npm run gen:module` tanpa argumen untuk mode interaktif.)*

Command ini otomatis membuat dan mengupdate:
1. `src/api/MasterProduk/MasterProdukApi.js`
2. `src/service/MasterProduk/MasterProdukService.js`
3. `src/modules/MasterProduk/components/MasterProdukDatatable.js` *(sudah terpasang aturan permission `ActionButton`)*
4. `src/modules/MasterProduk/MasterProduk.vue` *(sudah terpasang `useMenuPermission`, `usePermissionKey`, `:showCreate="permissions.canInsert"`, `:key="permissionKey"`, dan guard handler)*
5. Mendaftarkan import dan child route `/admin-v1/MasterProduk` di [src/router/index.js](src/router/index.js).

> Generator menolak membuat file jika folder `src/modules/<NamaMenu>` sudah ada, sehingga aman dari overwrite.

### Langkah 2: Sesuaikan 3 Bagian Manual Sesuai Kebutuhan
1. **API & Service**:
   - Sesuaikan endpoint URL di `src/api/<NamaMenu>/<NamaMenu>Api.js`.
   - Sesuaikan mapping key response (`response.data`, `response.dataX`, dll.) di `src/service/<NamaMenu>/<NamaMenu>Service.js`.
2. **Kolom DataTable**:
   - Sesuaikan daftar kolom dan primary key (`row.id_...`) di `src/modules/<NamaMenu>/components/<NamaMenu>Datatable.js`.
   - Hapus atau biarkan `ActionButton` (`view`, `edit`, `delete`, `approve`) sesuai kebutuhan fitur menu tersebut.
3. **Form Modal & Submit**:
   - Sesuaikan field input di `<Modal>` dan payload `data` di `handleSubmit` serta pengisian field di `onEdit` pada `src/modules/<NamaMenu>/<NamaMenu>.vue`.

### Langkah 3: Daftarkan Menu & Hak Akses
1. Tambahkan menu baru di **Master Menu** dengan `url_menu` sesuai route (contoh: `/admin-v1/MasterProduk`).
2. Atur hak akses (`perm_view`, `perm_insert`, `perm_update`, `perm_delete`, `perm_approv`) per jabatan di **Permission User**.

---

## 4. Aturan Standar Developer

Agar semua developer menghasilkan kode yang konsisten:
1. **Jangan hardcode `:showCreate="true"`** pada `<DataTableToolbar>`; selalu gunakan `:showCreate="permissions.canInsert"`.
2. **Selalu kirim `permissions`** ke fungsi Datatable (`NamaDatatable(permissions)`) dan pasang `:key="permissionKey"` pada `<DataTable>`.
3. **Selalu pasang guard permission** di awal handler (`onEdit`, `onDelete`, `onView`, `onApprove`, `openModal`, `handleSubmit`).
4. **Gunakan `meta: { permissionUrl: "/admin-v1/MenuInduk" }`** di `src/router/index.js` apabila membuat sub-route dengan parameter dinamis (`:id`).
5. **Gunakan `npm run gen:module`** setiap kali memulai module menu baru (kecuali halaman non-CRUD khusus seperti `Dashboard`).

---

## 5. Menjalankan Project

```bash
# Install dependencies
npm install

# Jalankan mode development
npm run dev

# Build production
npm run build
```
