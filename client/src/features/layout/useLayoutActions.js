import { layoutState } from './layoutState.js';
import {
  MIN_SIDEBAR,
  MAX_SIDEBAR,
  MIN_RIGHTBAR,
  MAX_RIGHTBAR,
  MIN_MAIN_CONTENT,
  DYNAMIC_MARGIN,
  CENTER_SIDEBAR,
} from './layoutConstants.js';

export function useLayoutActions() {
  const {
    sidebarWidth,
    rightbarWidth,
    mainContentWidth,
    dragging,
    dragSide,
    isSidebarForcedLeft,
    startX,
    startSidebarWidth,
    startRightbarWidth,
  } = layoutState();

  // Responsive layout calculation based on window width
  const updateLayout = () => {
    const w = window.innerWidth;

    let sidebarTarget;
    if (w >= 1700) {
      sidebarTarget = 420;
    } else if (w >= 1420 && w < 1700) {
      const ratio = (w - 1420) / (1700 - 1420);
      sidebarTarget = 280 + ratio * (420 - 280);
    } else if (w >= 1007 && w < 1420) {
      sidebarTarget = 280;
    } else {
      sidebarTarget = 72;
    }

    let rightbarTarget;
    if (w >= 1700) {
      rightbarTarget = 420;
    } else if (w >= 1420 && w < 1700) {
      const ratio = (w - 1420) / (1700 - 1420);
      rightbarTarget = 280 + ratio * (420 - 280);
    } else {
      rightbarTarget = 280;
    }

    if (!isSidebarForcedLeft.value) {
      sidebarWidth.value = sidebarTarget;
    }

    rightbarWidth.value = rightbarTarget;
    updateMainContentWidth();
  };

  const updateMainContentWidth = () => {
    const w = window.innerWidth;
    mainContentWidth.value = w - sidebarWidth.value - rightbarWidth.value;
  };

  // Handle drag resizing for left and right sidebars
  const onMouseMove = (e) => {
    if (!dragging.value) return;

    const totalWidth = window.innerWidth;

    if (dragSide.value === 'left') {
      const deltaX = e.clientX - startX.value;
      const proposedSidebarWidth = startSidebarWidth.value + deltaX;

      if (isSidebarForcedLeft.value) {
        const simulatedRightMove = e.clientX - MIN_SIDEBAR;
        if (simulatedRightMove > 50) {
          unforceSidebarLeft();
          sidebarWidth.value = Math.max(240, Math.min(MAX_SIDEBAR, e.clientX));
          updateMainContentWidth();
        }
        return;
      }

      const dynamicMin = CENTER_SIDEBAR - DYNAMIC_MARGIN;

      const clampedSidebarWidth = Math.min(
        MAX_SIDEBAR,
        Math.max(MIN_SIDEBAR, proposedSidebarWidth),
      );
      const proposedMainContent = totalWidth - clampedSidebarWidth - rightbarWidth.value;

      if (clampedSidebarWidth <= MIN_SIDEBAR + 10) {
        sidebarWidth.value = MIN_SIDEBAR;
        isSidebarForcedLeft.value = true;
      } else if (
        clampedSidebarWidth >= dynamicMin &&
        clampedSidebarWidth <= MAX_SIDEBAR &&
        proposedMainContent >= MIN_MAIN_CONTENT
      ) {
        sidebarWidth.value = clampedSidebarWidth;
      }

      updateMainContentWidth();
    }

    if (dragSide.value === 'right') {
      const deltaX = startX.value - e.clientX;
      const proposedRightWidth = startRightbarWidth.value + deltaX;
      const clampedRightWidth = Math.min(MAX_RIGHTBAR, Math.max(MIN_RIGHTBAR, proposedRightWidth));
      const proposedMainContent = totalWidth - sidebarWidth.value - clampedRightWidth;

      if (proposedMainContent >= MIN_MAIN_CONTENT) {
        rightbarWidth.value = clampedRightWidth;
        updateMainContentWidth();
      }
    }
  };

  const stopDrag = () => {
    dragging.value = false;
    dragSide.value = null;
    startX.value = 0;
    startSidebarWidth.value = 0;
    startRightbarWidth.value = 0;
  };

  const startDragLeft = (e) => {
    e.preventDefault();
    e.stopPropagation();
    startX.value = e.clientX;
    startSidebarWidth.value = sidebarWidth.value;
    dragging.value = true;
    dragSide.value = 'left';
  };

  const startDragRight = (e) => {
    e.preventDefault();
    e.stopPropagation();
    startX.value = e.clientX;
    startRightbarWidth.value = rightbarWidth.value;
    dragging.value = true;
    dragSide.value = 'right';
  };

  const unforceSidebarLeft = () => {
    if (isSidebarForcedLeft.value) {
      isSidebarForcedLeft.value = false;
      sidebarWidth.value = 280;
      updateMainContentWidth();
    }
  };

  return {
    updateLayout,
    updateMainContentWidth,
    startDragLeft,
    startDragRight,
    stopDrag,
    onMouseMove,
    unforceSidebarLeft,
  };
}
