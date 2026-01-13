<script setup>
  import { layoutState } from '@/features/layout/layoutState.js';
  import { useLayoutActions } from '@/features/layout/useLayoutActions.js';
  import Resizer from '@/components/layout/Resizer.vue';

  const { sidebarWidth, dragging, dragSide } = layoutState();
  const { startDragLeft } = useLayoutActions();
</script>

<template>
  <div
    class="relative rounded-lg bg-[#121212] overflow-visible p-4"
    :style="{ width: sidebarWidth + 'px', paddingRight: '10px' }"
  >
    <p>SIDEBAR</p>
    <Resizer side="left" :dragging="dragging" :drag-side="dragSide" :start-drag="startDragLeft" />
  </div>
</template>
