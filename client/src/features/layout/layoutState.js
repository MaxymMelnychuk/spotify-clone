import { ref } from 'vue';

// Shared reactive state for resizable layout panels
const sidebarWidth = ref(280);
const rightbarWidth = ref(280);
const mainContentWidth = ref(0);
const dragging = ref(false);
const dragSide = ref(null);
const isSidebarForcedLeft = ref(false);
const startX = ref(0);
const startSidebarWidth = ref(0);
const startRightbarWidth = ref(0);

export function layoutState() {
  return {
    sidebarWidth,
    rightbarWidth,
    mainContentWidth,
    dragging,
    dragSide,
    isSidebarForcedLeft,
    startX,
    startSidebarWidth,
    startRightbarWidth,
  };
}
