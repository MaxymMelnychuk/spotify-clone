<script setup>
  import ExplorePremium from '@/components/layout/header/explorePremium.vue';
  import InstallApp from '@/components/layout/header/installApp.vue';
  import { useSearchActions } from '@/features/search/useSearchActions';
  import { searchState } from '@/features/search/searchState.js';

  const { search } = searchState();
  const { clear } = useSearchActions();

  defineEmits(['navigate']);
</script>

<template>
  <header class="header px-5 flex justify-between items-center relative">
    <svg
      class="cursor-pointer relative z-1"
      role="img"
      aria-label="Spotify"
      viewBox="0 0 2000 1500"
      width="42"
      height="42"
      fill="white"
      @click="$emit('navigate', '/')"
    >
      <title>Spotify Clone</title>

      <path
        d="M1255 1210q0-32-30-51-193-115-447-115-133 0-287 34-42 9-42 52 0 20 13.5 34.5t35.5 14.5q5 0 37-8 132-27 243-27 226 0 397 103 19 11 33 11 19 0 33-13.5t14-34.5zm96-215q0-40-35-61-237-141-548-141-153 0-303 42-48 13-48 64 0 25 17.5 42.5t42.5 17.5q7 0 37-8 122-33 251-33 279 0 488 124 24 13 38 13 25 0 42.5-17.5t17.5-42.5zm108-248q0-47-40-70-126-73-293-110.5t-343-37.5q-204 0-364 47-23 7-38.5 25.5t-15.5 48.5q0 31 20.5 52t51.5 21q11 0 40-8 133-37 307-37 159 0 309.5 34t253.5 95q21 12 40 12 29 0 50.5-20.5t21.5-51.5zm205 149q0 209-103 385.5t-279.5 279.5-385.5 103-385.5-103-279.5-279.5-103-385.5 103-385.5 279.5-279.5 385.5-103 385.5 103 279.5 279.5 103 385.5z"
      />
    </svg>

    <!-- Search bar transform="translate(-0.95,0)" -->
    <div
      class="flex flex-shrink min-w-0 left-18 mr-auto mx-7 right-0 custom-xl:justify-center custom-xl:left-0 custom-xl:absolute"
    >
      <button
        class="w-12 h-12 shrink-0 bg-[#1f1f1f] hover:bg-zinc-500/50 hover:cursor-pointer hover:scale-103 flex justify-center items-center rounded-4xl hover:brightness-125 contrast-90"
        @click="$emit('navigate', '/')"
        title="Home"
      >
        <span aria-hidden="true">
          <svg class="w-6" viewBox="0 0 24 24" aria-hidden="true" role="img" fill="#B3B3B3">
            <path
              d="M21.146,8.576l-7.55-6.135c-0.925-0.751-2.267-0.751-3.192,0c0,0,0,0,0,0L2.855,8.575C2.59,8.79,2.439,9.108,2.439,9.448  v11.543c0,0.62,0.505,1.13,1.125,1.13h5.062c0.62,0,1.125-0.51,1.125-1.13v-7.306h4.499v7.306c0,0.62,0.505,1.13,1.125,1.13h5.062  c0.62,0,1.125-0.51,1.125-1.13V9.448C21.561,9.108,21.41,8.79,21.146,8.576z M20.436,20.997h-5.062V13.68  c0-0.62-0.505-1.119-1.125-1.119H9.75c-0.62,0-1.125,0.499-1.125,1.119v7.317H3.564V9.448l7.55-6.134  c0.513-0.418,1.26-0.417,1.773,0l7.55,6.134V20.997z"
            />
          </svg>
        </span>
      </button>

      <div
        class="hover:p-0 ml-2 w-120 flex items-center rounded-3xl h-12.5 relative hover:brightness-120 border-1 border-transparent hover:border-zinc-700 transition-all duration-400"
      >
        <button
          title="Search"
          aria-label="Search"
          tabindex="-1"
          class="cursor-pointer absolute w-12 flex justify-center items-center bg-[#1f1f1f] rounded-full h-full"
        >
          <span aria-hidden="true">
            <svg
              class="w-7 hover:scale-105 relative z-5"
              aria-hidden="true"
              role="img"
              viewBox="0 0 32 32"
              fill="#B3B3B3"
            >
              <circle
                cx="14"
                cy="14"
                fill="none"
                id="XMLID_42_"
                r="9"
                stroke="#B3B3B3"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-miterlimit="10"
                stroke-width="2"
              />
              <line
                fill="none"
                id="XMLID_44_"
                stroke="#B3B3B3"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-miterlimit="10"
                stroke-width="2"
                x1="27"
                x2="20.366"
                y1="27"
                y2="20.366"
              />
            </svg>
          </span>
        </button>
        <input
          v-model="search"
          class="text-ellipsis pl-12 pr-30 rounded-3xl w-full bg-[#1f1f1f] absolute z-4 h-full shrink"
          type="text"
          placeholder="What do you want to play?"
        />
        <div class="h-7 w-full flex gap-2 justify-end pr-2">
          <button
            class="w-8 relative z-5 cursor-pointer hover:brightness-180 hover:scale-105 removeAll px-1"
            @click="clear"
            v-if="search.length > 0"
            aria-label="Clear search field"
          >
            <span aria-hidden="true">
              <svg aria-hidden="true" role="img" viewBox="0 0 24 24" fill="#B3B3B3">
                <path
                  d="M3.293 3.293a1 1 0 0 1 1.414 0L12 10.586l7.293-7.293a1 1 0 1 1 1.414 1.414L13.414 12l7.293 7.293a1 1 0 0 1-1.414 1.414L12 13.414l-7.293 7.293a1 1 0 0 1-1.414-1.414L10.586 12 3.293 4.707a1 1 0 0 1 0-1.414"
                ></path>
              </svg>
            </span>
          </button>
          <div
            class="relative z-5 animate-opacityFade duration-3000 transition-all ease-out w-11 flex items-center gap-3"
          >
            <div class="bg-zinc-500 h-full w-[1px]"></div>
            <button class="w-6" @click="$emit('navigate', '/genres')">
              <span aria-hidden="true">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 32"
                  role="img"
                  fill="#B3B3B3"
                  height="22"
                  class="cursor-pointer hover:brightness-180 hover:scale-103"
                >
                  <path
                    d="M30,7H28V5a2,2,0,0,0-2-2H16V2a1,1,0,0,0-1-1H1A1,1,0,0,0,0,2V29a2,2,0,0,0,2,2H30a2,2,0,0,0,2-2V9A2,2,0,0,0,30,7ZM16,5H26V7H16ZM30,29H2V3H14V7H5V9H30Z"
                  />
                  <path
                    d="M9,19a7,7,0,1,0,7-7A7,7,0,0,0,9,19Zm7-5a5,5,0,1,1-5,5A5,5,0,0,1,16,14Z"
                  />
                  <circle cx="16" cy="19" r="2" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-4 items-center ml-4 shrink-0 relative z-1">
      <ExplorePremium></ExplorePremium>
      <InstallApp></InstallApp>
      <div class="flex gap-5">
        <button
          aria-label="What's New"
          class="w-6 flex justify-center cursor-pointer hover:brightness-180 hover:scale-103"
        >
          <svg class="w-4" role="img" aria-hidden="true" viewBox="0 0 28 28" fill="#B3B3B3">
            <path
              d="M29.78,24.37l-3.65-4.48L26,12a1,1,0,0,0,0-.16C24.85,5.58,21.21,2,16,2,10.5,2,6.08,6,5,11.82A1,1,0,0,0,5,12l-.13,8L2.14,24.48a1,1,0,0,0,0,1A1,1,0,0,0,3,26h9a4,4,0,0,0,8,0h9a1,1,0,0,0,.9-.57A1,1,0,0,0,29.78,24.37ZM16,28a2,2,0,0,1-2-2h4A2,2,0,0,1,16,28ZM4.77,24l2-3.24a1,1,0,0,0,.14-.5L7,12.1C7.91,7.25,11.52,4,16,4c5.63,0,7.43,5,8,8.1l.14,8.16a1,1,0,0,0,.22.62L26.9,24Z"
            />
          </svg>
        </button>
        <button
          class="w-12 h-12 rounded-4xl bg-[#1f1f1f] flex items-center justify-center cursor-pointer hover:scale-103"
        >
          <div class="w-8 h-8 rounded-4xl bg-orange-500 flex items-center justify-center">
            <span class="text-black font-semibold">私</span>
          </div>
        </button>
      </div>
      <div class="hidden xl:hidden w-25 h-full"></div>
    </div>
  </header>
</template>

<style scoped>
  .borderNone {
    border: none;
  }
  .widthZero {
    width: 0px;
  }
  .padding {
    padding-left: 0px;
  }

  .vis {
    display: none;
  }

  input {
    outline: none;
    transition: box-shadow 0.3s ease-in-out;
  }

  input:focus {
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.7);
  }

  @keyframes outlineFade {
    from {
      box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
    }
    to {
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.7);
    }
  }
</style>
