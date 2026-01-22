<script setup>
import { ref } from "vue";

const props = defineProps({
  payments: Object,
  paymentPreviews: String,
  handleEdit: Function,
  handleDelete: Function,
  isDashboard: Boolean,
});

const receiptImageModal = ref("");

console.log("ONLOAD", props.payments);

// Display clicked image to modal
const displayReceiptModal = (src) => {
  receiptImageModal.value = src;
};
</script>
<template>
  <!-- IMAGE MODAL -->
  <el-dialog>
    <dialog
      id="dialog"
      aria-labelledby="dialog-title"
      class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent"
    >
      <el-dialog-backdrop
        class="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      ></el-dialog-backdrop>

      <!-- Removed min-h-full  -->
      <div
        tabindex="0"
        class="flex items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0"
      >
        <el-dialog-panel
          class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
        >
          <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                <div class="mt-2">
                  <img
                    :src="receiptImageModal != '' ? receiptImageModal : ''"
                    alt="Receipt Image"
                    class="h-full border-1 border-gray-100 shadow-sm"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button
              type="button"
              command="close"
              commandfor="dialog"
              class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
            >
              Close
            </button>
          </div>
        </el-dialog-panel>
      </div>
    </dialog>
  </el-dialog>
  <!-- END OF IMAGE MODAL -->
  <div class="overflow-x-auto">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50">
        <tr>
          <th scope="col" class="px-6 py-3">Payment Date</th>
          <th scope="col" class="px-6 py-3">Month</th>
          <th scope="col" class="px-6 py-3">Year</th>
          <th scope="col" class="px-6 py-3">Amount</th>
          <th scope="col" class="px-6 py-3">Payment Method</th>
          <th scope="col" class="px-6 py-3">Receipt</th>
          <th v-if="isDashboard === false" scope="col" class="px-6 py-3"></th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(payment, i) in payments"
          :key="i"
          class="bg-white border-b border-gray-200"
        >
          <th
            scope="row"
            class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
          >
            {{ payment.date_paid }}
          </th>
          <td class="px-6 py-4">{{ payment.month }}</td>
          <td class="px-6 py-4">{{ payment.year }}</td>
          <td class="px-6 py-4">{{ payment.amount }}</td>
          <td class="px-6 py-4">{{ payment.payment_method }}</td>
          <td class="px-6 py-4">
            <button
              command="show-modal"
              commandfor="dialog"
              @click="displayReceiptModal(paymentPreviews[payment.receipt])"
            >
              <img
                :src="paymentPreviews[payment.receipt]"
                alt=""
                class="w-32 h-32 object-cover"
              />
            </button>
          </td>
          <td v-if="isDashboard === false" class="flex flex-row gap-2 pt-3">
            <!-- Edit Button -->
            <button
              type="button"
              class="p-2 bg-green-600 hover:bg-green-700 rounded"
              @click.prevent="handleEdit(i)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="white"
                class="size-4"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </button>
            <!-- Delete Button -->
            <button
              type="button"
              @click.prevent="handleDelete(i)"
              class="p-2 bg-gray-600 hover:bg-gray-900 rounded"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="white"
                class="size-4"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
