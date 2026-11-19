// @ts-check
import htm from "htm";
import { h } from "preact";

import { Header } from "./Header.js";
import { Main } from "./Main.js";
import { Sidebar } from "./Sidebar.js";

const html = htm.bind(h);

export function App() {
  return html`
    <div class="flex min-h-screen flex-col font-[Comic_Sans_MS]">
      <${Header} />
      <div class="flex flex-1">
        <${Sidebar} />
        <${Main} />
      </div>
    </div>
  `;
}
