const s = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: "Module" })), o = (t) => {
  Object.entries(s).forEach(([l, e]) => {
    typeof e == "object" && e !== null && "install" in e ? t.use(e) : t.component(l, e);
  });
}, i = { install: o };
export {
  i as default
};
