function el(name) {
  const node = {
    nodeType: 1, nodeName: name, tagName: name, attrs: {}, children: [], style: {}, parentNode: null,
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    setAttributeNS(_n, k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getAttribute(k) { return this.attrs[k]; },
    querySelector() { return null; },
    get childNodes() { return this.children; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    getContext() { return { measureText(s) { return { width: String(s).length * 8, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 }; } }; },
  };
  return node;
}
globalThis.document = { createElementNS: (_n, n) => el(n), createElement: (n) => el(n), body: el('body') };
globalThis.window = globalThis;
const Two = (await import('../src/two.js')).default;
function cell(v) { return v === undefined || v === null ? '' : String(v); }
function row(name, value, x, y, fit, alignment) {
  const two = new Two({ width: 300, height: 200 });
  const text = two.makeText(value, x, y);
  text.size = 13;
  if (alignment) text.alignment = alignment;
  if (fit !== undefined) text.fit = fit;
  const b = text.getBoundingClientRect();
  two.update();
  const a = text._renderer.elem.attrs;
  process.stdout.write([
    name, value, cell(text.fit),
    cell(b.left), cell(b.top), cell(b.right), cell(b.bottom), cell(b.width), cell(b.height),
    cell(a.textLength), cell(a.lengthAdjust), cell(a['text-anchor']), cell(a.transform),
  ].join('\t') + '\n');
}
row('shop', '灯箱', 40, 50);
row('zero', '灯箱', 40, 50, 0);
row('wide', '灯箱', 40, 50, 40);
row('tight', '灯箱', 40, 50, 4);
row('side', '灯箱', 40, 50, 40, 'left');
row('trio', '灯箱组', 40, 50, 48);
