<script setup>
  import LeftBarContent from './LeftBarContent.vue';
  import MainContent from './MainContent.vue';
  import RightBarContent from './RightBarContent.vue';
  import FooterContent from './FooterContent.vue';
  import HeaderContent from './HeaderContent.vue';

  import { useRouter } from 'vue-router';

  const router = useRouter();

  function goTo(path) {
    router.push(path);
  }

  import { onMounted, onBeforeUnmount } from 'vue';
  import { useLayoutActions } from '@/features/layout/useLayoutActions.js';
  import { layoutState } from '@/features/layout/layoutState.js';

  const { updateLayout, stopDrag, onMouseMove } = useLayoutActions();
  const { dragging } = layoutState();

  // Setup layout resizing and drag handlers
  onMounted(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('blur', stopDrag);
    window.addEventListener('mouseleave', stopDrag);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('resize', updateLayout);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', stopDrag);
    window.removeEventListener('blur', stopDrag);
    window.removeEventListener('mouseleave', stopDrag);
  });
</script>

<template>
  <div
    class="app-container relative gap-2 h-screen grid text-white p-2"
    :class="dragging ? 'cursor-grabbing' : ''"
  >
    <HeaderContent @navigate="goTo" />
    <LeftBarContent />
    <MainContent />
    <RightBarContent />
    <FooterContent />
  </div>
</template>
