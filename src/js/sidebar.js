// NOT USED
window.customElements.define(
  "custom-sidebar",
  class extends HTMLElement {
    constructor() {
      super();
      const children = this.innerHTML;
      this.innerHTML = `
            <div id="sidebar-bg" class=" duration-500 ease-out transition-all mt-20 inset-0 w-full h-full bg-gray-900 opacity-0"></div>
            <div id="sidebar" class="sidebar fixed w-52 h-[calc(100vh-77px)] mt-30 p-2 bg-gray-100 left-0 top-0 duration-500 ease-out transform -translate-x-full">
                ${children}
            </div>
        `;
    }
  }
);
