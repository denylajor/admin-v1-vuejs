<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import ModernLoading from "../../components/Loading/ModernLoading.vue";

const selectedPeriod = ref("Q3 2026");
const ewsAlertCount = ref(142);
const nplRatio = ref("2.15%");
const recoveryAmount = ref("485,2");

const toast = useToast();
const router = useRouter();
const loading = ref(false);
const token = ref("");

const loadDashboard = async () => {
  loading.value = true;

  await new Promise((resolve) => setTimeout(resolve, 1000));

  loading.value = false;
};

onMounted(() => {
  loadDashboard();
});
</script>

<template>
  <ModernLoading
    v-if="loading"
    variant="card-skeleton"
    text="Memuat Dashboard..."
    subtext="Mohon tunggu sebentar, data menu sedang dipersiapkan dari server"
    icon="bx bx-menu-alt-left"
  />
  <div v-else class="container-fluid p-0">
    <!-- Hero Banner Section -->
    <div class="row mb-4">
      <div class="col-12">
        <div class="card bgi-hero-card p-4">
          <div class="row align-items-center">
            <div class="col-lg-7 mb-3 mb-lg-0">
              <div class="d-flex align-items-center mb-2">
                <span class="bgi-hero-badge me-2">
                  <i class="bx bx-shield-quarter"></i> Admin Portal Executive
                </span>
              </div>
              <h3 class="text-white fw-bold mb-2">
                Kinerja Portofolio & Manajemen Risiko Bank BRI
              </h3>
              <p
                class="text-white-50 mb-4 pe-lg-4"
                style="font-size: 0.95rem; line-height: 1.6"
              >
                Monitoring terpadu Early Warning System (EWS), NPL Gross, dan
                Rasio Kecukupan Cadangan (CKPN) untuk segmen Korporasi,
                Komersial, dan UMKM secara real-time.
              </p>
              <div class="d-flex flex-wrap gap-2">
                <a
                  href="javascript:void(0)"
                  class="btn btn-warning fw-bold text-dark d-flex align-items-center px-4 py-2 shadow-sm"
                  style="border-radius: 10px; background: #ff9e1b; border: none"
                >
                  <i class="bx bx-download me-2 fs-5"></i> Unduh Laporan
                  Eksekutif CRO
                </a>
                <a
                  href="javascript:void(0)"
                  class="btn btn-outline-light d-flex align-items-center px-4 py-2"
                  style="
                    border-radius: 10px;
                    border-color: rgba(255, 255, 255, 0.3);
                  "
                >
                  <i class="bx bx-slider-alt me-2 fs-5"></i> Parameter EWS
                </a>
              </div>
            </div>
            <div class="col-lg-5">
              <div class="row g-3">
                <div class="col-12">
                  <div
                    class="bgi-hero-kpi d-flex align-items-center justify-content-between"
                  >
                    <div>
                      <small class="text-white-50 d-block mb-1"
                        >Total Portofolio Kredit</small
                      >
                      <h4 class="text-white fw-bold mb-0">Rp 1.245 Triliun</h4>
                    </div>
                    <div class="text-end">
                      <span class="badge bg-success mb-1">+14.2% YoY</span>
                      <small
                        class="d-block text-white-50"
                        style="font-size: 0.72rem"
                        >Status: Sehat</small
                      >
                    </div>
                  </div>
                </div>
                <div class="col-sm-6">
                  <div class="bgi-hero-kpi">
                    <small class="text-white-50 d-block mb-1"
                      >NPL Gross Portofolio</small
                    >
                    <h4 class="text-warning fw-bold mb-0">{{ nplRatio }}</h4>
                    <small
                      class="text-white-50 d-block mt-1"
                      style="font-size: 0.72rem"
                    >
                      <i class="bx bx-check text-success"></i> Di bawah target
                      (<3%)
                    </small>
                  </div>
                </div>
                <div class="col-sm-6">
                  <div class="bgi-hero-kpi">
                    <small class="text-white-50 d-block mb-1"
                      >Rasio Coverage CKPN</small
                    >
                    <h4 class="text-white fw-bold mb-0">248.5%</h4>
                    <small
                      class="text-white-50 d-block mt-1"
                      style="font-size: 0.72rem"
                    >
                      <i class="bx bx-shield text-info"></i> Pencadangan Sangat
                      Kuat
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 4 Strategic Metric Cards -->
    <div class="row g-4 mb-4">
      <div class="col-sm-6 col-xl-3">
        <div class="card bgi-stat-card p-3 h-100">
          <div class="d-flex align-items-start justify-content-between mb-3">
            <div class="bgi-stat-icon warning">
              <i class="bx bx-error-circle"></i>
            </div>
            <span class="badge bg-label-warning rounded-pill px-2 py-1"
              >+8 Hari Ini</span
            >
          </div>
          <small class="text-muted fw-semibold d-block mb-1"
            >Nasabah Pantauan EWS</small
          >
          <h3 class="fw-bold mb-2 text-dark">
            {{ ewsAlertCount }}
            <span class="fs-6 fw-normal text-muted">Debitur</span>
          </h3>
          <div
            class="d-flex align-items-center justify-content-between pt-2 border-top mt-auto"
            style="border-color: rgba(0, 0, 0, 0.05) !important"
          >
            <small class="text-muted"
              >Korporasi: <span class="fw-bold text-dark">68</span></small
            >
            <small class="text-muted"
              >UMKM: <span class="fw-bold text-dark">74</span></small
            >
          </div>
        </div>
      </div>

      <div class="col-sm-6 col-xl-3">
        <div class="card bgi-stat-card p-3 h-100">
          <div class="d-flex align-items-start justify-content-between mb-3">
            <div class="bgi-stat-icon success">
              <i class="bx bx-check-shield"></i>
            </div>
            <span class="badge bg-label-success rounded-pill px-2 py-1"
              >+18.5% QoQ</span
            >
          </div>
          <small class="text-muted fw-semibold d-block mb-1"
            >Penyelesaian NPL (Recovery)</small
          >
          <h3 class="fw-bold mb-2 text-dark">
            Rp {{ recoveryAmount }}
            <span class="fs-6 fw-normal text-muted">Miliar</span>
          </h3>
          <div
            class="d-flex align-items-center justify-content-between pt-2 border-top mt-auto"
            style="border-color: rgba(0, 0, 0, 0.05) !important"
          >
            <small class="text-success fw-bold"
              ><i class="bx bx-up-arrow-alt"></i> Target Tercapai 108%</small
            >
          </div>
        </div>
      </div>

      <div class="col-sm-6 col-xl-3">
        <div class="card bgi-stat-card p-3 h-100">
          <div class="d-flex align-items-start justify-content-between mb-3">
            <div class="bgi-stat-icon info">
              <i class="bx bx-data"></i>
            </div>
            <span class="badge bg-label-info rounded-pill px-2 py-1"
              >Likuiditas Sehat</span
            >
          </div>
          <small class="text-muted fw-semibold d-block mb-1"
            >Loan to Deposit Ratio (LDR)</small
          >
          <h3 class="fw-bold mb-2 text-dark">87.4%</h3>
          <div
            class="d-flex align-items-center justify-content-between pt-2 border-top mt-auto"
            style="border-color: rgba(0, 0, 0, 0.05) !important"
          >
            <small class="text-muted"
              >Target Optimal:
              <span class="fw-bold text-dark">85% - 92%</span></small
            >
          </div>
        </div>
      </div>

      <div class="col-sm-6 col-xl-3">
        <div class="card bgi-stat-card p-3 h-100">
          <div class="d-flex align-items-start justify-content-between mb-3">
            <div class="bgi-stat-icon primary">
              <i class="bx bx-line-chart"></i>
            </div>
            <span class="badge bg-label-primary rounded-pill px-2 py-1"
              >Rasio BI < 14%</span
            >
          </div>
          <small class="text-muted fw-semibold d-block mb-1"
            >Capital Adequacy Ratio (CAR)</small
          >
          <h3 class="fw-bold mb-2 text-dark">25.8%</h3>
          <div
            class="d-flex align-items-center justify-content-between pt-2 border-top mt-auto"
            style="border-color: rgba(0, 0, 0, 0.05) !important"
          >
            <small class="text-primary fw-bold"
              ><i class="bx bx-shield-check"></i> Ketahanan Modal Kuat</small
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Charts & Analytics Section -->
    <div class="row g-4 mb-4">
      <!-- Total Revenue / Loan Disbursement Trend Chart -->
      <div class="col-12 col-lg-8">
        <div class="card bgi-section-card h-100">
          <div
            class="bgi-card-header d-flex flex-wrap align-items-center justify-content-between gap-2"
          >
            <div>
              <h5 class="fw-bold mb-1 text-dark">
                <i class="bx bx-trending-up text-primary me-2"></i>Tren
                Penyaluran Kredit vs Risiko NPL (2025 - 2026)
              </h5>
              <small class="text-muted"
                >Perbandingan volume penyaluran fasilitas kredit dan pergerakan
                rasio NPL</small
              >
            </div>
            <div class="dropdown">
              <button
                class="btn btn-sm btn-outline-primary dropdown-toggle fw-semibold px-3"
                type="button"
                id="revenuePeriodDropdown"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                {{ selectedPeriod }}
              </button>
              <div
                class="dropdown-menu dropdown-menu-end shadow-sm"
                aria-labelledby="revenuePeriodDropdown"
              >
                <a
                  class="dropdown-item"
                  href="javascript:void(0);"
                  @click="selectedPeriod = 'Q3 2026'"
                  >Q3 2026 (Terkini)</a
                >
                <a
                  class="dropdown-item"
                  href="javascript:void(0);"
                  @click="selectedPeriod = 'Q2 2026'"
                  >Q2 2026</a
                >
                <a
                  class="dropdown-item"
                  href="javascript:void(0);"
                  @click="selectedPeriod = 'Q1 2026'"
                  >Q1 2026</a
                >
                <div class="dropdown-divider"></div>
                <a
                  class="dropdown-item"
                  href="javascript:void(0);"
                  @click="selectedPeriod = 'Tahun 2025'"
                  >Tahunan 2025</a
                >
              </div>
            </div>
          </div>
          <div class="card-body p-4">
            <!-- ApexCharts hook: #totalRevenueChart -->
            <div
              id="totalRevenueChart"
              class="mb-3"
              style="min-height: 310px"
            ></div>

            <!-- Additional Quick Indicators below chart -->
            <div
              class="row g-3 border-top pt-3 mt-2"
              style="border-color: rgba(0, 58, 112, 0.08) !important"
            >
              <div class="col-sm-4">
                <div class="d-flex align-items-center">
                  <div
                    class="avatar avatar-sm me-3 bg-label-primary rounded p-2 d-flex align-items-center justify-content-center"
                  >
                    <i class="bx bx-building fs-5"></i>
                  </div>
                  <div>
                    <small class="text-muted d-block">Sektor Korporasi</small>
                    <span class="fw-bold text-dark">Rp 520,4 Triliun</span>
                  </div>
                </div>
              </div>
              <div class="col-sm-4">
                <div class="d-flex align-items-center">
                  <div
                    class="avatar avatar-sm me-3 bg-label-info rounded p-2 d-flex align-items-center justify-content-center"
                  >
                    <i class="bx bx-store-alt fs-5"></i>
                  </div>
                  <div>
                    <small class="text-muted d-block"
                      >Sektor Mikro & UMKM</small
                    >
                    <span class="fw-bold text-dark">Rp 480,2 Triliun</span>
                  </div>
                </div>
              </div>
              <div class="col-sm-4">
                <div class="d-flex align-items-center">
                  <div
                    class="avatar avatar-sm me-3 bg-label-warning rounded p-2 d-flex align-items-center justify-content-center"
                  >
                    <i class="bx bx-home fs-5"></i>
                  </div>
                  <div>
                    <small class="text-muted d-block"
                      >Sektor Konsumer & KPR</small
                    >
                    <span class="fw-bold text-dark">Rp 145,8 Triliun</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Growth Chart & RBB Target Completion -->
      <div class="col-12 col-lg-4">
        <div class="card bgi-section-card h-100">
          <div
            class="bgi-card-header d-flex align-items-center justify-content-between"
          >
            <div>
              <h5 class="fw-bold mb-1 text-dark">Pencapaian Target RBB</h5>
              <small class="text-muted">Rencana Bisnis Bank (RBB) 2026</small>
            </div>
            <span
              class="badge bg-primary px-2 py-1 rounded"
              style="background: #003a70 !important"
              >94.8%</span
            >
          </div>
          <div class="card-body p-4 d-flex flex-column justify-content-between">
            <!-- ApexCharts hook: #growthChart -->
            <div id="growthChart" class="my-2" style="min-height: 180px"></div>

            <div class="text-center fw-bold text-dark fs-6 mb-3">
              <i class="bx bx-trending-up text-success me-1"></i> Pertumbuhan
              Portofolio 14.2% YoY
            </div>

            <div
              class="row g-2 border-top pt-3"
              style="border-color: rgba(0, 58, 112, 0.08) !important"
            >
              <div class="col-6">
                <div class="p-3 rounded bg-light border text-center">
                  <small class="text-muted d-block mb-1">Realisasi 2026</small>
                  <h6
                    class="fw-bold text-primary mb-0"
                    style="color: #003a70 !important"
                  >
                    Rp 1.245 T
                  </h6>
                </div>
              </div>
              <div class="col-6">
                <div class="p-3 rounded bg-light border text-center">
                  <small class="text-muted d-block mb-1">Realisasi 2025</small>
                  <h6 class="fw-bold text-dark mb-0">Rp 1.089 T</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Priority EWS Monitoring & Sector Composition -->
    <div class="row g-4">
      <!-- Priority EWS Debtor List -->
      <div class="col-12 col-lg-7">
        <div class="card bgi-section-card h-100">
          <div
            class="bgi-card-header d-flex align-items-center justify-content-between"
          >
            <div>
              <h5 class="fw-bold mb-1 text-dark">
                <i class="bx bx-error text-warning me-2"></i>Debitur Prioritas
                Dalam Pantauan (EWS)
              </h5>
              <small class="text-muted"
                >Monitoring ketat fasilitas kredit dan tindak lanjut mitigasi
                risiko</small
              >
            </div>
            <a
              href="javascript:void(0)"
              class="btn btn-sm btn-outline-primary fw-bold"
              style="border-radius: 8px"
              >Lihat Semua (142)</a
            >
          </div>
          <div class="card-body p-0">
            <div
              class="bgi-list-item d-flex flex-wrap align-items-center justify-content-between gap-3"
            >
              <div class="d-flex align-items-center">
                <div class="avatar me-3 flex-shrink-0">
                  <span
                    class="avatar-initial rounded-circle bg-label-danger p-2"
                    ><i class="bx bx-building-house fs-4"></i
                  ></span>
                </div>
                <div>
                  <h6 class="mb-1 fw-bold text-dark">
                    PT. Nusantara Sawit Makmur
                  </h6>
                  <small class="text-muted"
                    >Sektor Agroindustri • Fasilitas:
                    <span class="fw-semibold text-dark"
                      >Rp 120 Miliar</span
                    ></small
                  >
                </div>
              </div>
              <div class="text-end ms-auto">
                <span
                  class="badge bg-danger bg-opacity-10 text-danger fw-bold mb-1 d-inline-block"
                  >Restrukturisasi Tahap 1</span
                >
                <small class="d-block text-muted" style="font-size: 0.72rem"
                  >PIC CRO: Hendra W.</small
                >
              </div>
            </div>

            <div
              class="bgi-list-item d-flex flex-wrap align-items-center justify-content-between gap-3"
            >
              <div class="d-flex align-items-center">
                <div class="avatar me-3 flex-shrink-0">
                  <span
                    class="avatar-initial rounded-circle bg-label-warning p-2"
                    ><i class="bx bx-car fs-4"></i
                  ></span>
                </div>
                <div>
                  <h6 class="mb-1 fw-bold text-dark">
                    CV. Logistik Bhakti Abadi
                  </h6>
                  <small class="text-muted"
                    >Sektor Transportasi • Fasilitas:
                    <span class="fw-semibold text-dark"
                      >Rp 15 Miliar</span
                    ></small
                  >
                </div>
              </div>
              <div class="text-end ms-auto">
                <span
                  class="badge bg-warning bg-opacity-10 text-warning fw-bold mb-1 d-inline-block"
                  >EWS Kuning (Penurunan Omset)</span
                >
                <small class="d-block text-muted" style="font-size: 0.72rem"
                  >PIC CRO: Siska P.</small
                >
              </div>
            </div>

            <div
              class="bgi-list-item d-flex flex-wrap align-items-center justify-content-between gap-3"
            >
              <div class="d-flex align-items-center">
                <div class="avatar me-3 flex-shrink-0">
                  <span class="avatar-initial rounded-circle bg-label-info p-2"
                    ><i class="bx bx-wrench fs-4"></i
                  ></span>
                </div>
                <div>
                  <h6 class="mb-1 fw-bold text-dark">
                    PT. Baja Konstruksi Utama
                  </h6>
                  <small class="text-muted"
                    >Sektor Manufaktur • Fasilitas:
                    <span class="fw-semibold text-dark"
                      >Rp 85 Miliar</span
                    ></small
                  >
                </div>
              </div>
              <div class="text-end ms-auto">
                <span
                  class="badge bg-info bg-opacity-10 text-info fw-bold mb-1 d-inline-block"
                  >Pantauan Khusus (Proyek Delay)</span
                >
                <small class="d-block text-muted" style="font-size: 0.72rem"
                  >PIC CRO: Budi R.</small
                >
              </div>
            </div>

            <div
              class="bgi-list-item d-flex flex-wrap align-items-center justify-content-between gap-3"
            >
              <div class="d-flex align-items-center">
                <div class="avatar me-3 flex-shrink-0">
                  <span
                    class="avatar-initial rounded-circle bg-label-success p-2"
                    ><i class="bx bx-sun fs-4"></i
                  ></span>
                </div>
                <div>
                  <h6 class="mb-1 fw-bold text-dark">
                    PT. Energi Surya Nusantara
                  </h6>
                  <small class="text-muted"
                    >Sektor EBT & Energi • Fasilitas:
                    <span class="fw-semibold text-dark"
                      >Rp 350 Miliar</span
                    ></small
                  >
                </div>
              </div>
              <div class="text-end ms-auto">
                <span
                  class="badge bg-success bg-opacity-10 text-success fw-bold mb-1 d-inline-block"
                  >Lancar (Ekspansi Kapasitas)</span
                >
                <small class="d-block text-muted" style="font-size: 0.72rem"
                  >PIC CRO: Bambang S.</small
                >
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sector Credit Distribution & Profile Report Chart -->
      <div class="col-12 col-lg-5">
        <div class="card bgi-section-card h-100">
          <div
            class="bgi-card-header d-flex align-items-center justify-content-between"
          >
            <div>
              <h5 class="fw-bold mb-1 text-dark">
                Komposisi Portofolio & Risiko
              </h5>
              <small class="text-muted"
                >Distribusi penyaluran berdasarkan segmen</small
              >
            </div>
            <!-- ApexCharts hook: #profileReportChart inside dropdown or mini hook -->
            <div id="profileReportChart" class="d-none"></div>
            <span class="badge bg-light text-dark border fw-bold px-2 py-1"
              >Q3 2026</span
            >
          </div>
          <div class="card-body p-4">
            <!-- Order Statistics Chart Hook: #orderStatisticsChart -->
            <div
              id="orderStatisticsChart"
              class="mb-3"
              style="min-height: 160px"
            ></div>

            <!-- Segment Distribution Progress Bars -->
            <div class="mb-4">
              <div
                class="d-flex justify-content-between align-items-center mb-1"
              >
                <span class="fw-bold text-dark fs-6"
                  >1. Segmen Korporasi & BUMN</span
                >
                <span
                  class="fw-bold text-primary"
                  style="color: #003a70 !important"
                  >41.8% (Rp 520,4 T)</span
                >
              </div>
              <div class="bgi-progress-bar">
                <div class="bgi-progress-fill" style="width: 41.8%"></div>
              </div>
              <small class="text-muted"
                >NPL Segmen: 1.85% • Risk Profile: Rendah-Sedang</small
              >
            </div>

            <div class="mb-4">
              <div
                class="d-flex justify-content-between align-items-center mb-1"
              >
                <span class="fw-bold text-dark fs-6"
                  >2. Segmen Mikro & Kupedes BRI</span
                >
                <span class="fw-bold text-warning">38.5% (Rp 480,2 T)</span>
              </div>
              <div class="bgi-progress-bar">
                <div
                  class="bgi-progress-fill"
                  style="
                    width: 38.5%;
                    background: linear-gradient(
                      90deg,
                      #ff9e1b 0%,
                      #f59e0b 100%
                    );
                  "
                ></div>
              </div>
              <small class="text-muted"
                >NPL Segmen: 2.30% • Risk Profile: Terdistribusi Kuat</small
              >
            </div>

            <div class="mb-4">
              <div
                class="d-flex justify-content-between align-items-center mb-1"
              >
                <span class="fw-bold text-dark fs-6"
                  >3. Segmen Konsumer & KPR</span
                >
                <span class="fw-bold text-success">11.7% (Rp 145,8 T)</span>
              </div>
              <div class="bgi-progress-bar">
                <div
                  class="bgi-progress-fill"
                  style="width: 11.7%; background: #28c76f"
                ></div>
              </div>
              <small class="text-muted"
                >NPL Segmen: 1.45% • Risk Profile: Sangat Lancar</small
              >
            </div>

            <div class="mb-2">
              <div
                class="d-flex justify-content-between align-items-center mb-1"
              >
                <span class="fw-bold text-dark fs-6"
                  >4. Segmen Komersial & SME</span
                >
                <span class="fw-bold text-info">8.0% (Rp 98,6 T)</span>
              </div>
              <div class="bgi-progress-bar">
                <div
                  class="bgi-progress-fill"
                  style="width: 8%; background: #00cfe8"
                ></div>
              </div>
              <small class="text-muted"
                >NPL Segmen: 2.65% • Risk Profile: Dalam Pantauan</small
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
