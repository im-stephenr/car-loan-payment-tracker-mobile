<script setup>
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Preferences } from "@capacitor/preferences";
import { ref } from "vue";

defineProps({
  isMenuOpen: Boolean,
  toggleMenu: Function,
});

const profileData = ref({
  name: "",
  email: "",
  user_photo: "",
});

const user_profile_pic = ref("");

const loadProfileData = async () => {
  // Load Car Loan Details
  const { value } = await Preferences.get({
    key: "profile",
  });
  if (value) {
    profileData.value = JSON.parse(value);
    user_profile_pic.value = await getPhotoUrl(profileData.value.user_photo);
  }
};

// Helper: Convert stored file path back into usable <img> src
const getPhotoUrl = async (filePath) => {
  const result = await Filesystem.readFile({
    path: filePath,
    directory: Directory.Data,
  });

  return `data:image/jpeg;base64,${result.data}`;
};

loadProfileData();
</script>
<template>
  <div class="nav-bar p-4 pt-5 z-100">
    <div class="nav">
      <div id="start">
        <button
          :class="`custom-container ${isMenuOpen ? 'change' : ''}`"
          type="button"
          @click="toggleMenu()"
        >
          <div class="bar1"></div>
          <div class="bar2"></div>
          <div class="bar3"></div>
        </button>
      </div>
      <h1
        class="text-3xl mt-2 text-white"
        style="font-family: Arial, sans-serif"
        slot="title"
      >
        CLPT
      </h1>
      <div id="end" class="mt-1">
        <!-- Dropdown -->
        <div>
          <el-dropdown class="flex">
            <!-- User name -->
            <p class="text-md text-white mr-2 mt-2 font-semibold mt-1">
              {{ profileData?.name }}
            </p>
            <button
              class="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              <span class="absolute -inset-1.5"></span>
              <img
                v-if="profileData?.user_photo != ''"
                :src="user_profile_pic"
                alt=""
                class="size-8 mt-1 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10 border-3 border-red-900"
              />
              <p
                v-if="profileData?.user_photo == ''"
                class="size-8 uppercase rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10 text-white font-bold pt-1"
              >
                {{ profileData?.name.slice(0, 2) }}
              </p>
            </button>

            <el-menu
              anchor="bottom end"
              popover
              class="w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
            >
              <router-link
                to="/settings"
                class="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:outline-hidden"
                >Settings</router-link
              >

              <!-- <a
                href="#"
                class="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:outline-hidden"
                >Sign out</a
              > -->
            </el-menu>
          </el-dropdown>
        </div>
        <!-- Profile dropdown -->
      </div>
    </div>
  </div>
</template>
