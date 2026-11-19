// @ts-check
import htm from "htm";
import { h, render } from "preact";

import { App } from "./src/App.js";

const html = htm.bind(h);

render(html`<${App} />`, document.body);
