const GLYPHS = {
  pause: '<path d="M9 6v12M15 6v12" stroke-width="3"/>',
  jump: '<path d="M12 17V5M6 11l6-6 6 6" stroke-width="3" stroke-linejoin="round"/><path d="M5 21h14"/>',
  dash: '<path d="M3 8h8M2 12h10M3 16h8"/><circle cx="17" cy="12" r="3.2" fill="currentColor"/>',
  glide:
    '<path d="M3.5 11C3.5 6.5 7.2 3.5 12 3.5s8.5 3 8.5 7.5c-2.7 1.1-5.4 1.6-8.5 1.6S6.2 12.1 3.5 11z" fill="currentColor" stroke-linejoin="round"/>' +
    '<path d="M12 13v7M7.5 12.2 9 20M16.5 12.2 15 20" stroke-opacity="0.6" stroke-width="1.6"/>',
  github:
    '<path stroke="none" fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/>',
} as const;

export type IconName = keyof typeof GLYPHS;

export function iconSvg(name: IconName): string {
  return (
    '<svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
    `stroke-width="2" stroke-linecap="round">${GLYPHS[name]}</svg>`
  );
}
