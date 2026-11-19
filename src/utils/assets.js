// @ts-check

/** @param {string} name */
export function load(name) {
  return import.meta.resolve(`/src/assets/${name}`);
}
