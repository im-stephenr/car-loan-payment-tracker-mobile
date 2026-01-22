<script setup>
import { Preferences } from "@capacitor/preferences";
import { ref } from "vue";
import { useToast } from "vue-toast-notification";

const toast = useToast();

const form = ref({
  total_dp: "",
  monthly_payment: "",
  term: "",
  due_date: "",
  date_released: "",
  brand: "",
  model: "",
  car_nickname: "",
});

// Handle Saving Form
const handleSubmit = async () => {
  // Save form data to device
  await Preferences.set({
    key: "carLoanDetailsForm",
    value: JSON.stringify(form.value),
  });
  toast.success("Car Load Details Updated Successfully!");
};

// Get data
const loadData = async () => {
  const { value } = await Preferences.get({ key: "carLoanDetailsForm" });
  if (value) {
    form.value = JSON.parse(value);
  }
};

// Load data on page load
loadData();
</script>
<template>
  <div class="w-full text-center">
    <main class="p-5 pt-10">
      <h3 class="text-2xl font-medium text-center">Car Loan Details</h3>
      <form @submit.prevent="handleSubmit" method="POST">
        <div class="justify-center mt-5">
          <label
            for="total_dp"
            class="block text-sm/6 font-medium text-gray-900"
            >Total DP</label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <div
                class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6"
              >
                ₱
              </div>
              <input
                id="total_dp"
                type="text"
                v-model="form.total_dp"
                placeholder="0.00"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label
            for="monthly_payment"
            class="block text-sm/6 font-medium text-gray-900"
            >Monthly Payment</label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <div
                class="shrink-0 text-base text-gray-500 select-none sm:text-sm/6"
              >
                ₱
              </div>
              <input
                id="monthly_payment"
                type="text"
                v-model="form.monthly_payment"
                placeholder="0.00"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label for="term" class="block mb-2 text-sm font-medium text-gray-900"
            >Term (years)</label
          >
          <select
            id="term"
            v-model="form.term"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          >
            <option>5</option>
            <option>4</option>
            <option>3</option>
            <option>2</option>
            <option>1</option>
          </select>
        </div>
        <div class="justify-center mt-5">
          <label
            for="due_date"
            class="block text-sm/6 font-medium text-gray-900"
            >Due Date
            <span class="text-xs italic"
              >(Every which day of the month)</span
            ></label
          >
          <select
            id="due_date"
            v-model="form.due_date"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          >
            <option>1st</option>
            <option>2nd</option>
            <option>3rd</option>
            <option>4th</option>
            <option>5th</option>
            <option>6th</option>
            <option>7th</option>
            <option>8th</option>
            <option>9th</option>
            <option>10th</option>
            <option>11th</option>
            <option>12th</option>
            <option>13th</option>
            <option>14th</option>
            <option>15th</option>
            <option>16th</option>
            <option>17th</option>
            <option>18th</option>
            <option>19th</option>
            <option>20th</option>
            <option>21st</option>
            <option>22nd</option>
            <option>23rd</option>
            <option>24th</option>
            <option>25th</option>
            <option>26th</option>
            <option>27th</option>
            <option>28th</option>
            <option>29th</option>
            <option>30th</option>
            <option>31st</option>
          </select>
        </div>
        <div class="justify-center mt-5">
          <label
            for="date_released"
            class="block text-sm/6 font-medium text-gray-900"
            >Date Released</label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <input
                id="date_released"
                type="date"
                v-model="form.date_released"
                autocomplete="off"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label for="brand" class="block text-sm/6 font-medium text-gray-900"
            >Brand</label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <input
                id="brand"
                type="text"
                v-model="form.brand"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label for="model" class="block text-sm/6 font-medium text-gray-900"
            >Model / Variant</label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <input
                id="model"
                type="text"
                v-model="form.model"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label
            for="car_nickname"
            class="block text-sm/6 font-medium text-gray-900"
            >Car Nickname <span class="text-xs italic">(optional)</span></label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <input
                id="car_nickname"
                type="text"
                v-model="form.car_nickname"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <button
          type="submit"
          class="bg-red-700 mt-5 hover:bg-red-100 text-white font-bold py-2 px-4 border border-red-700 rounded"
        >
          Submit
        </button>
      </form>
    </main>
  </div>
</template>
