// @ts-check
import htm from "htm";
import { h } from "preact";

import { SideToggle } from "./Sidebar.js";

const html = htm.bind(h);

export function Header() {
  return html`
    <header class="grid grid-cols-3 items-center bg-black p-4 text-4xl text-white">
      <span class="justify-self-start">
        <${SideToggle} />
      </span>

      <span class="justify-self-center">
        <h1>Removed</h1>
      </span>
    </header>
  `;
}
