<script setup>
  import './style.css';
  import content from './layouts/desktop/DesktopLayout.vue';
  import mobile from './layouts/mobile/mobile.vue';

  import { getDeviceType } from './utils/device.js';

  // Select layout based on device type
  const device = getDeviceType();
  const layout = device === 'desktop' ? content : mobile;
  console.log('Device detected :', device);
</script>

<template>
  <layout>
    <router-view />
  </layout>
</template>

<style></style>
