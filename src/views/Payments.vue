<script setup>
import { Preferences } from "@capacitor/preferences";
import { computed, ref } from "vue";
import { useToast } from "vue-toast-notification";
import { Filesystem, Directory } from "@capacitor/filesystem";
import PaymentsTable from "./components/PaymentsTable.vue";

const toast = useToast();
// Date functions
const currentYear = new Date().getFullYear(); // Generate years from 2020 to currentYear + 5
const today = new Date();

const dd = String(today.getDate()).padStart(2, "0"); // day with leading zero
const mm = String(today.getMonth() + 1).padStart(2, "0"); // month is 0-based
const yyyy = today.getFullYear();

const formattedCurrentDate = `${yyyy}-${mm}-${dd}`; // format y-m-d since the input type date doesnt accept and display the d/m/y

const form = ref({
  index: "",
  amount: "",
  month: "",
  year: currentYear,
  date_paid: formattedCurrentDate,
  receipt: "",
  payment_method: "",
});

const carLoanDetails = ref({});
const payments = ref([]);
const paymentPreviews = ref({}); // map of fileName → image src

const years = computed(() => {
  const list = [];
  for (let y = 2020; y <= currentYear + 5; y++) {
    list.push(y);
  }
  return list;
});

// Get Car Loan data data
const loadCarLoanDetailsData = async () => {
  const { value } = await Preferences.get({ key: "carLoanDetailsForm" });
  if (value) {
    carLoanDetails.value = JSON.parse(value);
  }
};

// Get data
const loadPayments = async () => {
  const { value } = await Preferences.get({ key: "payments" });
  if (value) {
    payments.value = JSON.parse(value);

    // Sort by dateAdded descending (newest first)
    payments.value.sort(
      (a, b) => new Date(b.date_paid) - new Date(a.date_paid),
    );

    // Loop through payments receipt and assign a readable photo from local storage
    for (const p of payments.value) {
      if (p.receipt) {
        paymentPreviews.value[p.receipt] = await getPhotoUrl(p.receipt);
      }
    }
  }

  // console.log("payments", payments.value);
};

// Handle form submission
const handleSubmit = async () => {
  const newForm = form.value;
  let index = "";
  if (newForm.index !== "") {
    index = newForm.index;
  }
  delete newForm.index; // remove the index

  if (index === "") {
    // Push the new added payment to existing payments object data
    // add
    payments.value.push({ ...newForm }); // ... = existing values
  } else {
    console.log("EDITING", index);

    // edit payments object based on index
    payments.value[index].amount = newForm.amount;
    payments.value[index].month = newForm.month;
    payments.value[index].year = newForm.year;
    payments.value[index].date_paid = newForm.date_paid;
    payments.value[index].receipt = newForm.receipt;
    payments.value[index].payment_method = newForm.payment_method;
  }

  // Save data to localStorage
  await Preferences.set({
    key: "payments",
    value: JSON.stringify(payments.value),
  });

  autoClearForm();

  toast.success("Payments Updated Successfully!");
};

// Handle file upload
const handleFileUpload = async (event) => {
  /**
   * Since we don't use saving/uploading the file to a folder,
   * we convert the image to a base64 and pass it to Capacitor Filesystem plugin so it can be stored inside localStorage (web) and app's private storage in (mobile)
   * On devices, nothing goes into browser storage — it’s written into the real file system of your app sandbox.
   * Android → /data/data/<your.app.id>/files
   * iOS → stored in NSDocumentDirectory (app’s Documents folder)
   *  */
  const file = event.target.files[0];
  if (!file) {
    console.log("NOT FILE");
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    const base64Data = reader.result.split(",")[1];

    const fileName = `payment_${Date.now()}.jpg`;
    await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Data,
    });

    form.value.receipt = fileName;
  };

  reader.onerror = (err) => {
    console.error("FileReader error", err);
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

// handleClearForm
const handleClearForm = () => {
  if (confirm("Are you sure you want to clear the form?")) {
    // Clear the form
    autoClearForm();
  }
};

const autoClearForm = () => {
  // Clear the form
  form.value.index = "";
  form.value.amount = "";
  form.value.month = "";
  form.value.year = "";
  form.value.date_paid = "";
  form.value.receipt = "";
  form.value.payment_method = "";
};

// Handle edit click
const handleEdit = (i) => {
  // SET THE FORM
  form.value.amount = payments.value[i].amount;
  form.value.month = payments.value[i].month;
  form.value.year = payments.value[i].year;
  form.value.date_paid = payments.value[i].date_paid;
  form.value.receipt = payments.value[i].receipt;
  form.value.payment_method = payments.value[i].payment_method;
  form.value.index = i; // set the index

  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Handle Delete
const handleDelete = async (i) => {
  if (confirm("Are you sure you want to delete this payment?")) {
    let newPayments = payments.value;
    // Delete by index splice(index, quantity to be removed)
    newPayments.splice(i, 1);

    // Update the localStorage
    await Preferences.set({
      key: "payments",
      value: JSON.stringify(newPayments),
    });
    // clear the form
    autoClearForm();
    toast.success("Payment Deleted Successfully!");
  }
};

// Handle Auto fill amount
const handleAutoFillAmount = () => {
  form.value.amount = carLoanDetails.value.monthly_payment;
};

// Load Payments on page load
loadPayments();
// Load Car loan details data
loadCarLoanDetailsData();
</script>
<template>
  <div class="w-full text-center">
    <main class="p-5 pt-10">
      <h3 class="text-2xl font-medium text-center">Payments</h3>
      <form @submit.prevent="handleSubmit" method="POST">
        <div class="justify-center mt-5">
          <label for="amount" class="block text-sm/6 font-medium text-gray-900"
            >Amount</label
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
                type="number"
                step="any"
                v-model="form.amount"
                placeholder="0.00"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
              <button
                type="button"
                @click.prevent="handleAutoFillAmount"
                class="bg-black text-white p-2 rounded-md font-semibold"
              >
                Auto Fill
              </button>
            </div>
          </div>
        </div>

        <div class="justify-center mt-5">
          <label
            for="month"
            class="block mb-2 text-sm font-medium text-gray-900"
            >Month</label
          >
          <select
            id="month"
            v-model="form.month"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          >
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
            <option>August</option>
            <option>September</option>
            <option>October</option>
            <option>November</option>
            <option>December</option>
          </select>
        </div>
        <div class="justify-center mt-5">
          <label for="year" class="block text-sm/6 font-medium text-gray-900"
            >Year
          </label>
          <select
            id="year"
            v-model="form.year"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          >
            <option v-for="year in years" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
        </div>
        <div class="justify-center mt-5">
          <label
            for="date_paid"
            class="block text-sm/6 font-medium text-gray-900"
            >Date Paid</label
          >
          <div class="mt-2">
            <div
              class="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <input
                id="date_paid"
                type="date"
                v-model="form.date_paid"
                autocomplete="off"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label for="receipt" class="block text-sm/6 font-medium text-gray-900"
            >Upload Receipt</label
          >
          <div class="mt-2">
            <div
              class="flex items-center bg-white outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600"
            >
              <input
                id="receipt"
                type="file"
                accept="image/*"
                @change="handleFileUpload"
                class="w-full text-slate-500 font-medium text-sm bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2 file:px-4 file:mr-4 file:bg-[#a59a8e] hover:file:bg-[#806446] file:text-white rounded custom-cursor-on-hover"
              />
            </div>
          </div>
        </div>
        <div class="justify-center mt-5">
          <label
            for="payment_method"
            class="block mb-2 text-sm font-medium text-gray-900"
            >Payment Method</label
          >
          <select
            id="payment_method"
            v-model="form.payment_method"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          >
            <option>G-cash</option>
            <option>Debit Card</option>
            <option>Credit Card</option>
            <option>Cash</option>
            <option>Maya</option>
            <option>Other</option>
          </select>
        </div>

        <button
          type="submit"
          class="bg-green-700 mt-5 hover:bg-green-500 text-white font-bold py-2 px-4 border border-green-700 rounded"
        >
          {{ form.index === "" ? "Add Payment" : "Update Payment" }}
        </button>
        <button
          type="button"
          @click.prevent="handleClearForm"
          class="bg-gray-700 mt-5 ml-10 hover:bg-gray-500 text-white font-bold py-2 px-4 border border-gray-700 rounded"
        >
          Clear Form
        </button>
      </form>
      <div class="border-1 border-gray-100 mt-10 p-5 shadow-sm">
        <h3 class="text-2xl font-medium text-center">Payment History</h3>

        <PaymentsTable
          :paymentPreviews="paymentPreviews"
          :payments="payments"
          :handleEdit="handleEdit"
          :handleDelete="handleDelete"
          :isDashboard="false"
        />
      </div>
    </main>
  </div>
</template>
