(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./expr-polar.js'));
  } else {
    root.AulaGraph.polar = factory(root.AulaGraph.exprPolar);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (expr) {
  'use strict';

  function compile(source) {
    const polar = expr.compile(source.replace(/θ/gi, 'theta'), ['theta']);
    return theta => {
      const radius = polar.fn(theta);
      return Number.isFinite(radius) ? radius : null;
    };
  }

  function constant(source, fallback) {
    const text = source.trim();
    const value = text ? expr.compile(text, []).fn() : fallback;
    if (!Number.isFinite(value)) throw new Error('Use um valor finito.');
    return value;
  }

  function sample(radius, start, end, step) {
    if (![start, end, step].every(Number.isFinite) || start >= end || step <= 0) {
      throw new Error('Use um intervalo crescente e um passo positivo.');
    }
    const range = end - start;
    if (!Number.isFinite(range)) throw new Error('Use um intervalo menor.');
    const count = Math.min(20000, Math.floor((range + Math.min(step * 1e-6, 1e-9)) / step) + 1);
    return Array.from({ length: count }, (_, index) => {
      const theta = Math.min(end, start + index * step);
      return { theta, r: radius(theta) };
    });
  }

  return { compile, constant, sample };
});
