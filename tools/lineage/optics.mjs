// Embedded plates use the actual stage width. An external SVG image has its
// own viewport, so no-JS readers receive precisely the same optical cut.
const printer = (mode, media, rules) => {
  const apply = (parent) => rules.map(([target, styles]) => `${parent} ${target}{${styles}}`).join('\n');
  return (
    apply(`.ll-plate[data-optics="${mode}"]`) +
    `\n@media ${media}{\n${apply('.ll-plate:not([data-optics])')}\n}`
  );
};
const narrow = [
  ['.small-word', 'display:block'],
  ['.full-word', 'display:none'],
  ['.optical-wind', 'display:block'],
  ['.normal-wind', 'display:none'],
  ['.edge-outer', 'stroke-width:3.3'],
  ['.edge-inner', 'stroke-width:1'],
  ['[data-scope="representative"] .end', 'stroke-width:2.9'],
];
export const optics =
  `\n.ll-plate .small-word,.ll-plate .optical-wind {display:none}\n` +
  printer('micro', '(max-width:340px)', [
    ...narrow,
    ['.small-word text', 'font-size:32px'],
    [
      '.small-word .gap-note',
      'font-family:Arial,sans-serif;font-style:normal;font-weight:600;font-size:31px;letter-spacing:-.7px',
    ],
    ['.small-word .ore text:nth-child(2)', 'display:none'],
    ['.leader', 'stroke-width:1.9'],
  ]) +
  printer('small', '(min-width:340.01px) and (max-width:470px)', [
    ...narrow,
    ['.small-word text', 'font-size:26px'],
    [
      '.small-word .gap-note',
      'font-family:Arial,sans-serif;font-style:normal;font-weight:600;font-size:26px',
    ],
    ['.leader', 'stroke-width:1.55'],
  ]) +
  printer('medium', '(min-width:470.01px) and (max-width:719px)', [
    ['.full-word .tag', 'display:none'],
    ['.full-word .alloy-name', 'display:none'],
    ['.full-word .alloy-series', 'display:block;font-size:18px;transform:translateY(-18px)'],
    ['.full-word .location', 'font-size:21px'],
    ['.full-word text:not(.tag):not(.location)', 'font-size:18px'],
    ['.edge-outer', 'stroke-width:2.7'],
    ['[data-scope="representative"] .end', 'stroke-width:2.35'],
  ]);
