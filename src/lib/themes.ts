// The colours of the two themes: amber autumn by day, pink blossom by moonlight. The system setting picks one,
// and a tap on the sun or the moon picks the other (`theme.ts`). A test checks that text stays readable on both.
// `--veil` is how much light the moon keeps while words pass in front of it, `--veil-late` the same in the lighter evening sky.
// `--link` is the line under what can be clicked, `--accent` is for titles. By day it is as light as an orange can be and still be seen on the evening sky.
type Theme = Record<string, string>;

export const day: Theme = {
  'color-scheme': 'light',
  '--ink': '#1b2430', '--soft': '#3b4350', '--accent': '#8a300b', '--link': '#b04a00', '--card': '#fffaf1', '--note': '#f2e0c2', '--stamp': '#1f3a52', '--night': '#1b2430', '--edge': '#0000',
  '--sky-1': 'linear-gradient(#a6cbe2, #dbe7e8 55%, #f6e8cf)', '--sky-2': 'linear-gradient(#8fc0df, #cde1ea 60%, #ecebdc)', '--sky-3': 'linear-gradient(#a5bbd1, #e9ccaa 57%, #f7b874)',
  '--stars': 'none', '--orb': '#fffbe6', '--badge': '#a9cbe0', '--orb-glow': 'radial-gradient(closest-side, #fffbe6d0 8%, #fff6d490 20%, #fff3cf40 42%, #fff3cf00)',
  '--bark': '#33251f', '--bark-lit': '#7d5f4a', '--b0': '#6b240e', '--b1': '#a33a10', '--b2': '#cc5c17', '--b3': '#e3852a', '--b4': '#f1ac4c', '--b5': '#fbd68e',
  '--hill-far': '#8ba3ab', '--hill-lit': '#a5b9bd', '--hill': '#8b9a68', '--grass': '#6b7a3f', '--grass-low': '#566634',
  '--veil': '1', '--veil-late': '1',
};

export const night: Theme = {
  'color-scheme': 'dark',
  '--ink': '#eeebfa', '--soft': '#dedbf2', '--accent': '#f5aecb', '--link': '#f5aecb', '--card': '#2b3167', '--note': '#4d3068', '--stamp': '#2a1746', '--night': '#0b0a20', '--edge': '#ffffff26',
  '--sky-1': 'linear-gradient(#0a1030, #1a2450 60%, #333a70)', '--sky-2': 'linear-gradient(#060a20, #121a42 60%, #242b5c)', '--sky-3': 'linear-gradient(#141a45, #3a3468 60%, #6d4a78)',
  '--stars': 'block', '--orb': '#f6f3ff', '--badge': '#2b3167', '--orb-glow': 'radial-gradient(closest-side, #e6e6ffc0 9%, #b4baff58 16%, #98a0f530 34%, #8a93f014 62%, #8a93f000)',
  '--bark': '#120f2a', '--bark-lit': '#7c7cb4', '--b0': '#2b1d4d', '--b1': '#4b2f6d', '--b2': '#7a5596', '--b3': '#a785bb', '--b4': '#d3badd', '--b5': '#f8eefb',
  '--hill-far': '#232c5a', '--hill-lit': '#2f3a70', '--hill': '#18204a', '--grass': '#101838', '--grass-low': '#0a0f28',
  '--veil': '.32', '--veil-late': '.21',
};

const rule = (theme: Theme) => `{${Object.entries(theme).map(([name, value]) => `${name}:${value}`).join(';')}}`;
/** Without JS the system decides. `data-theme` on the page is the reader's own choice. */
export const themeCss = `:root${rule(day)}@media (prefers-color-scheme:dark){:root:not([data-theme=light])${rule(night)}}:root[data-theme=dark]${rule(night)}`;
