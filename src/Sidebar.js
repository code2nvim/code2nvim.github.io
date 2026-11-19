// @ts-check
import { signal } from "@preact/signals";
import htm from "htm";
import { h } from "preact";

import { load } from "./utils/assets.js";

const html = htm.bind(h);

const show = signal(false);

export function SideToggle() {
  const toggle = () => (show.value = !show.value);

  return html`
    <button class="bg-transparent text-white" type="button" onClick=${() => toggle()}>
      <img src=${load("menu.svg")} alt="menu" width="48" height="48" />
    </button>
  `;
}

export function Sidebar() {
  return (
    show.value &&
    html`
      <nav class="bg-black p-8 text-white">
        <div></div>
      </nav>
    `
  );
}
