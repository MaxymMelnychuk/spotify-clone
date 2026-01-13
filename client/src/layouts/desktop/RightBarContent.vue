<script setup>
  import { layoutState } from '@/features/layout/layoutState.js';
  import { useLayoutActions } from '@/features/layout/useLayoutActions.js';
  import Resizer from '@/components/layout/Resizer.vue';

  const { rightbarWidth, dragging, dragSide } = layoutState();
  const { startDragRight } = useLayoutActions();
</script>

<template>
  <div
    class="relative rounded-lg bg-[#121212] p-4 overflow-visible"
    :style="{ width: rightbarWidth + 'px' }"
  >
    <p>RIGHTBAR</p>
    <Resizer side="right" :dragging="dragging" :drag-side="dragSide" :start-drag="startDragRight" />
  </div>
</template>
