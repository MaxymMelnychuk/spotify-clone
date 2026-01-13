<template>
  <main ref="mainContent" class="main-content overflow-hidden bg-[#121212] rounded-lg">
    <div
      class="w-full h-full overflow-y-scroll scrollbar relative p-4 scrollbar-w-3 scrollbar-track-transparent hover:scrollbar-thumb-[#363636d2]"
    >
      <router-view />
    </div>
  </main>
</template>
