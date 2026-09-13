<script setup></script>

<template>
  <footer class="content-footer footer bg-footer-theme py-1">
    <div
      class="container-fluid d-flex flex-wrap justify-content-between align-items-center gap-3 flex-md-row flex-column px-3 px-xl-4"
    >
      <div
        class="d-flex align-items-center gap-2 mb-2 mb-md-0 text-center text-md-start"
      >
        <div class="bgi-footer-icon">
          <i class="bx bx-shield-quarter"></i>
        </div>
        <div>
          <span class="text-white fw-bold d-block" style="font-size: 0.88rem">
            Administrator
          </span>
          <small class="text-white-50" style="font-size: 0.75rem">
            Copyright © {{ new Date().getFullYear() }} <code>lzrwashere</code>.
            All rights reserved.
          </small>
        </div>
      </div>

      <div
        class="d-flex flex-wrap align-items-center justify-content-center gap-2"
      >
        <a href="/admin-v1/Dashboard" class="bgi-footer-pill">
          <i class="bx bx-home text-success"></i>
        </a>
      </div>
    </div>
  </footer>
</template>
