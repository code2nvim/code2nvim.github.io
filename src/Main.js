// @ts-check
import htm from "htm";
import { h } from "preact";

const html = htm.bind(h);

export function Main() {
  return html`
    <main class="flex flex-1 items-center justify-center text-4xl">
      <span>removed</span>
    </main>
  `;
}
