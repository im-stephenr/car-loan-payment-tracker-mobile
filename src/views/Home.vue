<script setup>
import { Preferences } from "@capacitor/preferences";
import { ref } from "vue";
import PaymentsTable from "./components/PaymentsTable.vue";
import { Directory, Filesystem } from "@capacitor/filesystem";

const carLoanDetailsData = ref({
  total_dp: 0,
  monthly_payment: 0,
  term: 0,
  due_date: 0,
  date_released: 0,
  brand: "",
  model: "",
  car_nickname: "",
});

const payments = ref([]);
const total_paid = ref(0);
const total_balance = ref(0);
const count_total_payment = ref(0);
const paymentPreviews = ref({}); // map of fileName → image src
const other_profile_settings = ref({
  hide_remaining_months: false,
  hide_total_balance: false,
  hide_total_dp: false,
  hide_total_paid: false,
});

// Load Payments data
const loadPayments = async () => {
  const { value } = await Preferences.get({ key: "payments" });
  if (value) {
    payments.value = JSON.parse(value);
    // Sum of all payments
    total_paid.value = Object.values(payments.value).reduce((sum, item) => {
      if (item.amount) {
        return sum + Number(item.amount.replace(/,/g, ""));
      }

      return sum;
    }, 0); // adding zero in  reduce element to treat the sum as a number not a string

    // Loop through payments receipt and assign a readable photo from local storage
    for (const p of payments.value) {
      if (p.receipt) {
        paymentPreviews.value[p.receipt] = await getPhotoUrl(p.receipt);
      }
    }
  }
  // Remaining months
  let remaining_months = Number(carLoanDetailsData.value.term) * 12;
  count_total_payment.value = remaining_months - payments.value.length;
};

// Load Car Loan Data
const loadCarLoanData = async () => {
  // Load Car Loan Details
  const { value } = await Preferences.get({
    key: "carLoanDetailsForm",
  });
  if (value) {
    carLoanDetailsData.value = JSON.parse(value);
    // Calculate total balance (Formula: monthly payment * (term years * 12 months))
    total_balance.value =
      parseFloat(carLoanDetailsData.value.monthly_payment.replace(/,/g, "")) *
      (Number(carLoanDetailsData.value.term) * 12);
  }
};

// Load Other Settings data
const otherSettingsData = async () => {
  const { value } = await Preferences.get({
    key: "otherProfileSettings",
  });
  if (value) {
    other_profile_settings.value = JSON.parse(value);
  }

  console.log("other_profile_settings.value", other_profile_settings.value);
};

// Helper: Convert stored file path back into usable <img> src
const getPhotoUrl = async (filePath) => {
  const result = await Filesystem.readFile({
    path: filePath,
    directory: Directory.Data,
  });

  return `data:image/jpeg;base64,${result.data}`;
};

loadCarLoanData();
loadPayments();
otherSettingsData();
</script>
<template>
  <div class="w-full text-center">
    <!-- MAIN -->
    <main class="p-5 pt-10">
      <!-- Dashboard tiles -->
      <div class="grid grid-cols-1 gap-4 px-4 sm:px-8">
        <h3 class="text-2xl">
          {{ carLoanDetailsData.model }}
          <span class="italic text-sm"
            >({{ carLoanDetailsData.car_nickname }})</span
          >
        </h3>
        <div
          v-if="other_profile_settings?.hide_total_dp !== true"
          class="flex items-center bg-white border-gray-800 rounded-sm overflow-hidden shadow"
        >
          <div class="p-4 bg-green-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="white"
              class="size-12"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
          </div>
          <div class="px-4 text-gray-700">
            <h3 class="text-sm tracking-wider">Total DP</h3>
            <p class="text-3xl">
              {{
                Number(carLoanDetailsData?.total_dp).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              }}
            </p>
          </div>
        </div>
        <div
          v-if="other_profile_settings?.hide_total_paid !== true"
          class="flex items-center bg-white border-gray-800 rounded-sm overflow-hidden shadow"
        >
          <div class="p-4 bg-blue-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="white"
              class="size-12"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div class="px-4 text-gray-700">
            <h3 class="text-sm tracking-wider">Total Paid</h3>
            <p class="text-3xl">
              {{
                total_paid.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              }}
            </p>
          </div>
        </div>
        <div
          v-if="other_profile_settings?.hide_total_balance !== true"
          class="flex items-center bg-white border-gray-800 rounded-sm overflow-hidden shadow"
        >
          <div class="p-4 bg-indigo-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="white"
              class="size-12"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z"
              />
            </svg>
          </div>
          <div class="px-4 text-gray-700">
            <h3 class="text-sm tracking-wider">Remaining Balance</h3>
            <p class="text-3xl">
              {{
                (total_balance - total_paid).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              }}
            </p>
          </div>
        </div>
        <div
          v-if="other_profile_settings?.hide_remaining_months !== true"
          class="flex items-center bg-white border-gray-800 rounded-sm overflow-hidden shadow"
        >
          <div class="p-4 bg-red-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="white"
              class="size-12"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
          </div>
          <div class="px-4 text-gray-700">
            <h3 class="text-sm tracking-wider">Remaining Months</h3>
            <p class="text-3xl">{{ count_total_payment }}</p>
          </div>
        </div>
      </div>

      <!-- Payment History -->

      <div class="overflow-x-scroll mt-5 p-5 z-100">
        <h3 class="text-xl">Payment History</h3>
        <PaymentsTable
          :payments="payments"
          :paymentPreviews="paymentPreviews"
          :isDashboard="true"
        />
      </div>
    </main>
    <!-- END OF MAIN -->
    <!-- <router-link
      class="bg-red-700 px-4 py-2 rounded text-white"
      to="/car-loan-details"
      >Go to Car Loan Details</router-link
    > -->
  </div>
</template>
