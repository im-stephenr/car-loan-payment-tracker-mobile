<script setup>
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Preferences } from "@capacitor/preferences";
import { computed, ref } from "vue";
import { useToast } from "vue-toast-notification";

const currentYear = new Date().getFullYear(); // Generate years from 2020 to currentYear + 5
const years = computed(() => {
  const list = [];
  for (let y = 2020; y <= currentYear + 5; y++) {
    list.push(y);
  }
  return list;
});

const toast = new useToast();

const form = ref({
  name: "",
  email: "",
  user_photo: "",
});

const other_settings_form = ref({
  hide_total_dp: 0,
  hide_total_paid: 0,
  hide_total_balance: 0,
  hide_remaining_months: 0,
});

const user_profile_pic = ref("");

// Handle update profile
const handleUpdateProfile = async () => {
  const newForm = form.value;
  // Save data to localStorage
  await Preferences.set({
    key: "profile",
    value: JSON.stringify(newForm),
  });

  loadProfile();

  toast.success("Profile Updated Successfully!");
};

// Handle update other settings
const handleUpdateOtherSettings = async () => {
  const newForm = other_settings_form.value;

  await Preferences.set({
    key: "otherProfileSettings",
    value: JSON.stringify(newForm),
  });

  toast.success("Other Settings Updated Successfully!");
};

// Handle upload photo
const handleUploadPhoto = async (event) => {
  /**
   * Since we don't use saving/uploading the file to a folder,
   * we convert the image to a base64 and pass it to Capacitor Filesystem plugin so it can be stored inside localStorage (web) and app's private storage in (mobile)
   * On devices, nothing goes into browser storage — it’s written into the real file system of your app sandbox.
   * Android → /data/data/<your.app.id>/files
   * iOS → stored in NSDocumentDirectory (app’s Documents folder)
   *  */

  const file = event.target.files[0];
  if (!file) {
    toast.warning("Invalid file.");
  }

  const reader = new FileReader();

  reader.onload = async () => {
    const base64Data = reader.result.split(",")[1];

    const fileName = `userPhoto_${Date.now()}.jpg`;
    await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Data,
    });

    form.value.user_photo = fileName;
  };

  reader.onerror = (err) => {
    toast.warning("File reader error", err);
  };

  reader.readAsDataURL(file);
};

// Helper: Convert stored file path back into usable <img> src
const getPhotoUrl = async (filePath) => {
  const result = await Filesystem.readFile({
    path: filePath,
    directory: Directory.Data,
  });

  return `data:image/jpeg;base64,${result.data}`;
};

// Load data
const loadProfile = async () => {
  const { value } = await Preferences.get({ key: "profile" });
  if (value) {
    form.value = JSON.parse(value);
    user_profile_pic.value = await getPhotoUrl(form.value.user_photo);
  }
};
const loadOtherSettings = async () => {
  const { value } = await Preferences.get({ key: "otherProfileSettings" });
  if (value) {
    other_settings_form.value = JSON.parse(value);
  }
};

loadProfile();
loadOtherSettings();
</script>
<template>
  <div class="w-full">
    <main class="p-5 pt-10">
      <h3 class="text-2xl font-medium text-center">Settings</h3>
      <!-- PROFILE -->
      <div
        class="w-full mt-5 p-6 bg-white border border-gray-200 rounded-lg shadow-sm"
      >
        <div class="flex flex-row justify-center-safe">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6 w-7 h-7 text-gray-500 mb-3"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
          <h3 class="text-left top-0 font-bold ml-2 mt-1 mb-5">Profile</h3>
        </div>
        <!-- AVATAR -->
        <div class="flex flex-col">
          <div class="mb-4">
            <img
              v-if="form?.user_photo !== ''"
              id="user_photo_display"
              class="rounded-full w-40 h-40 mx-auto p-1 border-1 border-gray-200"
              :src="user_profile_pic"
              alt="image description"
            />
            <p
              v-if="form?.user_photo === ''"
              class="rounded-full uppercase text-6xl font-bold text-center pt-10 bg-gray-300 text-white w-40 h-40 mx-auto p-1 border-1 border-gray-200"
            >
              {{ form?.name !== "" ? form.name.slice(0, 2) : "^_^" }}
            </p>
            <form @submit.prevent="handleUpdateProfile">
              <div class="justify-center mt-5">
                <label
                  for="name"
                  class="block text-sm/6 font-medium text-gray-900"
                  >Name</label
                >
                <div class="mt-2">
                  <div
                    class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
                  >
                    <input
                      id="name"
                      v-model="form.name"
                      type="name"
                      autocomplete="off"
                      class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                    />
                  </div>
                </div>
              </div>
              <div class="justify-center mt-5">
                <label
                  for="email"
                  class="block text-sm/6 font-medium text-gray-900"
                  >Email</label
                >
                <div class="mt-2">
                  <div
                    class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
                  >
                    <input
                      id="email"
                      v-model="form.email"
                      type="email"
                      autocomplete="off"
                      class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                    />
                  </div>
                </div>
              </div>
              <div class="justify-center mt-5">
                <label
                  for="file_input"
                  class="block text-sm/6 font-medium text-gray-900"
                  >Upload Profile Photo</label
                >
                <div class="mt-2">
                  <div
                    class="flex items-center rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
                  >
                    <input
                      @change="handleUploadPhoto"
                      id="user_photo"
                      type="file"
                      class="w-full text-slate-500 font-medium text-sm bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2 file:px-4 file:mr-4 file:bg-[#a59a8e] hover:file:bg-[#806446] file:text-white rounded custom-cursor-on-hover"
                    />
                  </div>
                </div>
              </div>

              <div class="w-full text-center">
                <button
                  type="submit"
                  class="bg-red-700 mt-5 hover:bg-red-100 text-white font-bold py-2 px-4 border border-red-700 rounded"
                >
                  Update Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <!-- END OF PROFILE -->

      <!-- OTHER SETTINGS -->
      <div
        class="w-full mt-5 p-6 bg-white border border-gray-200 rounded-lg shadow-sm"
      >
        <div class="flex flex-row justify-center-safe">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="ssize-6 w-7 h-7 text-gray-500"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.559.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.398.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894Z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>

          <h3 class="text-left top-0 font-bold ml-2 mt-1 mb-5">
            Other Settings
          </h3>
        </div>
        <div class="flex flex-col">
          <div class="mb-4">
            <form @submit.prevent="handleUpdateOtherSettings">
              <div class="mb-6">
                <label class="inline-flex items-center cursor-pointer"
                  ><input
                    type="checkbox"
                    v-model="other_settings_form.hide_total_dp"
                    :checked="other_settings_form?.hide_total_dp === 1"
                    class="sr-only peer"
                  />
                  <div
                    class="relative z-1 w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                  ></div>
                  <span class="ms-3 text-sm font-medium text-gray-900"
                    >Hide Total DP</span
                  ></label
                >
              </div>
              <div class="mb-6">
                <label class="inline-flex items-center cursor-pointer"
                  ><input
                    type="checkbox"
                    v-model="other_settings_form.hide_total_paid"
                    :checked="other_settings_form?.hide_total_paid === 1"
                    class="sr-only peer"
                  />
                  <div
                    class="relative z-1 w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                  ></div>
                  <span class="ms-3 text-sm font-medium text-gray-900"
                    >Hide Total Paid</span
                  ></label
                >
              </div>
              <div class="mb-6">
                <label class="inline-flex items-center cursor-pointer"
                  ><input
                    type="checkbox"
                    v-model="other_settings_form.hide_total_balance"
                    :checked="other_settings_form?.hide_total_balance === 1"
                    class="sr-only peer"
                  />
                  <div
                    class="relative z-1 w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                  ></div>
                  <span class="ms-3 text-sm font-medium text-gray-900"
                    >Hide Total Balance</span
                  ></label
                >
              </div>
              <div class="mb-6">
                <label class="inline-flex items-center cursor-pointer"
                  ><input
                    type="checkbox"
                    v-model="other_settings_form.hide_remaining_months"
                    :checked="other_settings_form?.hide_remaining_months === 1"
                    class="sr-only peer"
                  />
                  <div
                    class="relative z-1 w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                  ></div>
                  <span class="ms-3 text-sm font-medium text-gray-900"
                    >Hide Remaining Months</span
                  ></label
                >
              </div>
              <div class="w-full text-center">
                <button
                  type="submit"
                  class="bg-red-700 mt-5 hover:bg-red-100 text-white font-bold py-2 px-4 border border-red-700 rounded"
                >
                  Update Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <!-- END OF OTHER SETTINGS -->
    </main>
  </div>
</template>
