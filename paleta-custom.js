const hex = /^#[0-9a-f]{6}$/i;

export function parsePaletteInput(input) {
  const raw = input.trim();
  const coolors = raw.match(/^(?:https?:\/\/)?(?:www\.)?coolors\.co\/((?:[0-9a-f]{6}-)+[0-9a-f]{6})\/?$/i);
  const list = coolors ? coolors[1].split('-') : raw.split(/[\s,;]+/);
  return list.filter(Boolean).map(value => {
    if (!/^#?(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return null;
    const channels = value.replace(/^#/, '');
    return '#' + (channels.length === 3 ? [...channels].map(x => x + x).join('') : channels).toUpperCase();
  });
}

export function validPalette(definition) {
  const colors = definition?.colors;
  return Array.isArray(colors) && colors.length >= 3 && colors.length <= 6 &&
    Array.from(colors).every(color => typeof color === 'string' && hex.test(color));
}

function rgb(color) {
  return [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
}
function mix(base, tint, amount) {
  const target = rgb(tint);
  return '#' + rgb(base).map((channel, i) => Math.round(channel + (target[i] - channel) * amount).toString(16).padStart(2, '0')).join('');
}
function luminance(color) {
  const strengths = [.2126, .7152, .0722];
  return rgb(color).reduce((sum, channel, i) => {
    const x = channel / 255;
    return sum + strengths[i] * (x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  }, 0);
}
function contrast(one, two) {
  const l = luminance(one), r = luminance(two);
  return (Math.max(l, r) + .05) / (Math.min(l, r) + .05);
}
function accessible(color, toward, backgrounds, minimum) {
  for (let i = 0; i <= 20; i++) {
    const candidate = mix(color, toward, i / 20);
    if (backgrounds.every(bg => contrast(candidate, bg) >= minimum)) return candidate;
  }
  return toward;
}

export function paletteVariables(definition, mode) {
  const [primary, secondary, accent, dayTint = secondary, nightTint = primary, linkTint = accent] = definition.colors;
  const dark = mode === 'noite';
  const darkInk = '#211C1D';
  const page = mix(dark ? '#11151E' : '#FFFFFF', dark ? nightTint : dayTint, dark ? .09 : .035);
  const panel = dark ? mix('#192130', nightTint, .085) : '#FFFFFF';
  const soft = mix(dark ? '#253040' : '#FFFFFF', dark ? nightTint : dayTint, dark ? .10 : .105);
  const surfaces = [page, panel, soft];
  const buttonLight = accessible(secondary, '#121721', ['#FFFFFF', ...(!dark ? surfaces : [])], 5.2);
  const highlight = dark ? accessible(accent, '#FFFFFF', [...surfaces, darkInk], 5.2) : accent;
  return {
    '--brand-deep': accessible(primary, '#121721', ['#FFFFFF'], 5.2),
    '--brand-mid': buttonLight,
    '--brand-action': highlight,
    '--brand-on-action': darkInk,
    '--theme-page': page,
    '--theme-panel': panel,
    '--theme-soft': soft,
    '--theme-link': dark ? highlight : accessible(linkTint, '#121721', surfaces, 5.2),
    '--theme-button': dark ? highlight : buttonLight,
    '--theme-on-button': dark ? darkInk : '#FFFFFF',
  };
}
