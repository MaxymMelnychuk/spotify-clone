<script setup>
  // Resizable panel divider component
  const props = defineProps({
    side: {
      type: String,
      required: true,
    },
    dragging: {
      type: Boolean,
      required: true,
    },
    dragSide: {
      type: [String, null],
      required: true,
    },
    startDrag: {
      type: Function,
      required: true,
    },
  });
</script>

<template>
  <div
    @mousedown="startDrag"
    :class="[
      'group absolute z-10 rounded-lg flex justify-center items-center top-0 bottom-0 w-1.5 cursor-grab',
      dragging && dragSide === side ? 'cursor-grabbing' : 'cursor-grab',
    ]"
    :style="side === 'left' ? 'right: -7px' : 'left: -7px'"
  >
    <div
      class="w-[1px] absolute z-5 h-[98%] opacity-50 transition-all duration-400 bg-transparent"
      :class="[
        dragging && dragSide === side
          ? 'bg-zinc-200 opacity-100'
          : 'group-hover:bg-zinc-600 group-hover:opacity-100',
      ]"
    ></div>
  </div>
</template>
