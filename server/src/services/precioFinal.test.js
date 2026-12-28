import { test } from "node:test";
import assert from "node:assert/strict";
import { conPrecioFinal } from "./precioFinal.js";

test("suma IVA y el margen configurado", () => {
  assert.equal(conPrecioFinal({ codigo: "A", precio: 100 }, "10").precioFinal.toFixed(2), "133.10");
  assert.equal(conPrecioFinal({ codigo: "A", precio: 50 }, "0").precioFinal.toFixed(2), "60.50");
});

test("sin un margen válido no inventa un precio", () => {
  for (const margen of [undefined, "", "abc", "-5"]) {
    assert.equal(conPrecioFinal({ codigo: "A", precio: 100 }, margen).precioFinal, null);
  }
});
