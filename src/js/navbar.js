window.customElements.define(
  "custom-navbar",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `
            <style>
                :host{
                position:relative;
                display:block;
                text-align:center;
                width:100%;
                top:env(safe-area-inset-top);
                background-color: var(--nav-bg);
                box-shadow: 0px 4px 18px -10px rgba(0,0,0,1);
                -webkit-box-shadow: 0px 4px 18px -10px rgba(0,0,0,1);
                -moz-box-shadow: 0px 4px 18px -10px rgba(0,0,0,1);
                }

                .nav{
                    display:flex;
                    flex-direction:row;
                    justify-content:space-between;
                }

            </style>
            <div class="nav">
                <div><slot name="start"></slot></div>
                <div><slot name="title"></slot></div>
                <div><slot name="end"></slot></div>
            </div>
        `;
    }
  }
);
