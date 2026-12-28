'use client';

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import './PillNav.css';

export interface PillNavItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  ariaLabel?: string;
  section?: string;
}

export interface PillNavProps {
  logo?: string | React.ReactNode;
  logoAlt?: string;
  logoHref?: string;
  items?: PillNavItem[];
  activeHref?: string;
  defaultActiveIndex?: number;
  onItemClick?: (item: PillNavItem, index: number, event: React.MouseEvent<HTMLElement>) => void;
  linkComponent?: React.ElementType;
  theme?: 'dark' | 'light';
  layout?: 'split' | 'joined';
  size?: 'sm' | 'md' | 'lg';
  surface?: 'glass' | 'solid' | 'none';
  itemStyle?: 'pill' | 'plain';
  hoverEffect?: 'fill' | 'glide' | 'none';
  indicator?: 'dot' | 'pill' | 'none';
  highlightColor?: string;
  highlightTextColor?: string;
  barColor?: string;
  textColor?: string;
  bounce?: number;
  stretch?: number;
  intro?: boolean;
  collapse?: 'auto' | 'always' | 'never';
  onMenuToggle?: (open: boolean) => void;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const THEMES: Record<'dark' | 'light', Record<string, string>> = {
  dark: {
    '--pn-surface': 'rgba(38, 35, 46, 0.66)',
    '--pn-solid': '#26232e',
    '--pn-edge': 'rgba(255, 255, 255, 0.08)',
    '--pn-rim': 'rgba(255, 255, 255, 0.07)',
    '--pn-shadow': '0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
    '--pn-text': 'rgba(244, 244, 245, 0.64)',
    '--pn-strong': '#f4f4f5',
    '--pn-pill': 'linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)',
    '--pn-pill-ink': '#121016',
    '--pn-pill-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.6)',
    '--pn-dot': '#f4f4f5',
    '--pn-ring': 'rgba(244, 244, 245, 0.55)',
    '--pn-row-hover': 'rgba(255, 255, 255, 0.06)',
    '--pn-tile': 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
    '--pn-tile-rim':
      'inset 0 0 0 1px rgba(255, 255, 255, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 4px 10px -4px rgba(0, 0, 0, 0.7)'
  },
  light: {
    '--pn-surface': 'rgba(240, 240, 243, 0.8)',
    '--pn-solid': '#f0f0f3',
    '--pn-edge': 'rgba(24, 24, 27, 0.07)',
    '--pn-rim': 'rgba(255, 255, 255, 0.95)',
    '--pn-shadow': '0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)',
    '--pn-text': 'rgba(24, 24, 27, 0.6)',
    '--pn-strong': '#18181b',
    '--pn-pill': 'linear-gradient(180deg, #2c2c31 0%, #18181b 100%)',
    '--pn-pill-ink': '#ffffff',
    '--pn-pill-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(24, 24, 27, 0.45)',
    '--pn-dot': '#18181b',
    '--pn-ring': 'rgba(24, 24, 27, 0.45)',
    '--pn-row-hover': 'rgba(24, 24, 27, 0.05)',
    '--pn-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
    '--pn-tile-rim':
      'inset 0 0 0 1px rgba(24, 24, 27, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1), 0 4px 10px -5px rgba(24, 24, 27, 0.25)'
  }
};

const SIZES: Record<'sm' | 'md' | 'lg', Record<string, string>> = {
  sm: {
    '--pn-h': '36px',
    '--pn-pad': '3px',
    '--pn-inner': '30px',
    '--pn-x': '12px',
    '--pn-font': '13px',
    '--pn-gap': '6px',
    '--pn-mark': '18px'
  },
  md: {
    '--pn-h': '44px',
    '--pn-pad': '4px',
    '--pn-inner': '36px',
    '--pn-x': '16px',
    '--pn-font': '14px',
    '--pn-gap': '8px',
    '--pn-mark': '22px'
  },
  lg: {
    '--pn-h': '52px',
    '--pn-pad': '5px',
    '--pn-inner': '42px',
    '--pn-x': '20px',
    '--pn-font': '15px',
    '--pn-gap': '10px',
    '--pn-mark': '26px'
  }
};

const ROOT = 'pill-nav';
const SURFACE = 'pill-nav__surface';
const RIM = 'pill-nav__rim';
const ROOT_RIM = 'pill-nav__rim pill-nav__rim--root';
const LOGO = 'pill-nav__logo';
const LOGO_LINK = 'pill-nav__logo-link';
const MARK = 'pill-nav__mark';
const BAR = 'pill-nav__bar';
const TRACK = 'pill-nav__track';
const LIST = 'pill-nav__list';
const SLOT = 'pill-nav__slot';
const ITEM = 'pill-nav__item';
const FACE = 'pill-nav__face';
const FACE_ALT = 'pill-nav__face-alt';
const FILL = 'pill-nav__fill';
const GLIDE = 'pill-nav__glide';
const INK = 'pill-nav__ink';
const INK_ITEM = 'pill-nav__ink-item';
const DOT = 'pill-nav__dot';
const TOGGLE = 'pill-nav__toggle';
const TOGGLE_BARE = 'pill-nav__toggle--bare';
const BURGER = 'pill-nav__burger';
const LINE_TOP = 'pill-nav__line pill-nav__line--top';
const LINE_BOTTOM = 'pill-nav__line pill-nav__line--bottom';
const PANEL = 'pill-nav__panel';
const MENU = 'pill-nav__menu';
const ROW = 'pill-nav__row';
const MEASURE = 'pill-nav__measure';

const DEFAULT_ITEMS: PillNavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const contrastInk = (color?: string) => {
  const hex = String(color || '')
    .trim()
    .replace('#', '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return null;
  const full =
    hex.length === 3
      ? hex
          .split('')
          .map(c => c + c)
          .join('')
      : hex;
  const channel = (index: number) => {
    const value = parseInt(full.slice(index, index + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
  return luminance > 0.36 ? '#121016' : '#ffffff';
};

const readVar = (element: Element, name: string) => parseFloat(getComputedStyle(element).getPropertyValue(name)) || 0;

const PillNav = ({
  logo,
  logoAlt = 'Logo',
  logoHref = '#',
  items = DEFAULT_ITEMS,
  activeHref,
  defaultActiveIndex = 0,
  onItemClick,
  linkComponent: LinkComponent = 'a',
  theme = 'dark',
  layout = 'split',
  size = 'md',
  surface = 'glass',
  itemStyle = 'pill',
  hoverEffect = 'fill',
  indicator = 'dot',
  highlightColor,
  highlightTextColor,
  barColor,
  textColor,
  bounce = 0.3,
  stretch = 0.5,
  intro = true,
  collapse = 'auto',
  onMenuToggle,
  ariaLabel = 'Main',
  className = '',
  style
}: PillNavProps) => {
  const panelId = useId();
  const rootRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const glideRef = useRef<HTMLDivElement | null>(null);
  const inkRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<HTMLSpanElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const measureListRef = useRef<HTMLUListElement | null>(null);
  const slotRefs = useRef<(HTMLLIElement | null)[]>([]);
  const engineRef = useRef<{
    measure: () => void;
    wake: () => void;
    setHover: (index: number, focus?: boolean) => void;
    setPress: (pressing: boolean) => void;
    slide: () => void;
  } | null>(null);
  const introRef = useRef(intro);
  const slideRef = useRef(false);
  const pendingRef = useRef<boolean | null>(null);
  const [selected, setSelected] = useState(defaultActiveIndex);
  const [collapsed, setCollapsed] = useState(collapse === 'always');
  const [open, setOpen] = useState(false);
  const [panelShown, setPanelShown] = useState(false);

  const controlled = activeHref !== undefined;
  const activeIndex = controlled ? items.findIndex(item => item.href === activeHref) : selected;
  const joined = layout === 'joined';
  const hasLogo = Boolean(logo);
  const fill = hoverEffect === 'fill';
  const glide = !fill && (hoverEffect === 'glide' || indicator === 'pill');

  const settings = {
    hoverEffect,
    indicator,
    activeIndex,
    bounce: clamp(bounce, 0, 1),
    stretch: clamp(stretch, 0, 1)
  };
  const settingsRef = useRef(settings);
  useEffect(() => {
    settingsRef.current = settings;
  });

  const palette = THEMES[theme] ?? THEMES.dark;
  const vars: Record<string, string> = { ...palette, ...(SIZES[size] ?? SIZES.md) };
  if (surface === 'glass') vars['--pn-blur'] = 'blur(20px) saturate(1.6)';
  if (surface === 'solid') {
    vars['--pn-surface'] = palette['--pn-solid'];
    vars['--pn-blur'] = 'none';
  }
  if (surface === 'none') {
    vars['--pn-surface'] = 'transparent';
    vars['--pn-shadow'] = 'none';
    vars['--pn-blur'] = 'none';
    vars['--pn-edge'] = 'transparent';
    vars['--pn-rim'] = 'transparent';
  }
  if (barColor) {
    vars['--pn-surface'] = barColor;
    vars['--pn-solid'] = barColor;
  }
  if (textColor) {
    vars['--pn-strong'] = textColor;
    vars['--pn-text'] = `color-mix(in srgb, ${textColor} 64%, transparent)`;
  }
  if (highlightColor) {
    vars['--pn-pill'] = highlightColor;
    vars['--pn-dot'] = highlightColor;
    vars['--pn-pill-shadow'] = 'inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 16px -6px rgba(0, 0, 0, 0.45)';
    vars['--pn-pill-ink'] = highlightTextColor || contrastInk(highlightColor) || palette['--pn-pill-ink'];
  } else if (highlightTextColor) {
    vars['--pn-pill-ink'] = highlightTextColor;
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const state = {
      x0: 0,
      x1: 0,
      v0: 0,
      v1: 0,
      alpha: 0,
      pop: 1,
      press: 1,
      pressVelocity: 0,
      dotX: 0,
      dotVelocity: 0,
      dotAlpha: 0,
      hover: -1,
      focus: false,
      sliding: false,
      pressing: false,
      waiting: slideRef.current && !reduce
    };
    slideRef.current = false;
    const rects: { left: number; width: number }[] = [];
    let trackWidth = 0;
    let trackHeight = 0;
    let raf = 0;
    let last = 0;

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      trackWidth = track.offsetWidth;
      trackHeight = track.offsetHeight;
      slotRefs.current.forEach((slot, index) => {
        if (!slot) return;
        rects[index] = { left: slot.offsetLeft, width: slot.offsetWidth };
        const reach = Math.ceil(2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2)) + 2;
        slot.style.setProperty('--pn-fill', `${reach}px`);
      });
    };

    const glideIndex = () => {
      const s = settingsRef.current;
      if (s.hoverEffect === 'fill') return -1;
      if (s.hoverEffect === 'glide' && state.hover >= 0) return state.hover;
      return s.indicator === 'pill' ? s.activeIndex : -1;
    };

    const sync = () => {
      const s = settingsRef.current;
      slotRefs.current.forEach((slot, index) => {
        if (!slot) return;
        const hovered = state.hover === index;
        slot.toggleAttribute('data-lit', hovered);
        slot.toggleAttribute('data-hover', hovered && s.hoverEffect === 'fill');
      });
      root.toggleAttribute('data-focus', state.focus && state.hover >= 0);
      root.toggleAttribute(
        'data-dot-lit',
        s.hoverEffect === 'fill' && state.hover >= 0 && state.hover === s.activeIndex
      );
    };

    const render = () => {
      const glideEl = glideRef.current;
      const ink = inkRef.current;
      const dot = dotRef.current;
      const width = Math.max(0, state.x1 - state.x0);
      const scale = state.press * state.pop;
      const target = rects[glideIndex()];
      const squash = target ? 1 - clamp((width / Math.max(target.width, 1) - 1) * 0.3, 0, 0.14) : 1;
      if (glideEl) {
        glideEl.style.width = `${width}px`;
        glideEl.style.transform = `translate3d(${state.x0}px, 0, 0) scale(${scale}, ${scale * squash})`;
        glideEl.style.opacity = `${state.alpha}`;
      }
      if (ink) {
        const half = (width * scale) / 2;
        const center = (state.x0 + state.x1) / 2;
        const inset = (trackHeight * (1 - scale * squash)) / 2;
        ink.style.clipPath = `inset(${inset}px ${trackWidth - center - half}px ${inset}px ${center - half}px round ${trackHeight / 2}px)`;
        ink.style.opacity = `${state.alpha}`;
      }
      if (dot) {
        const pull = clamp(Math.abs(state.dotVelocity) / 700, 0, 2.2);
        dot.style.transform = `translate3d(${state.dotX}px, 0, 0) scaleX(${1 + pull})`;
        dot.style.opacity = `${state.dotAlpha}`;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const s = settingsRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const index = glideIndex();
      const target = rects[index];
      const zeta = 1 - 0.55 * s.bounce;
      const base = 520;
      let busy = false;

      if (target && !state.waiting) {
        const t0 = target.left;
        const t1 = target.left + target.width;
        if (state.alpha < 0.02 && !state.sliding) {
          state.x0 = t0;
          state.x1 = t1;
          state.v0 = 0;
          state.v1 = 0;
          state.pop = 0.9;
        }
        if (reduce) {
          state.x0 = t0;
          state.x1 = t1;
          state.v0 = 0;
          state.v1 = 0;
        } else {
          const direction = Math.sign((t0 + t1) / 2 - (state.x0 + state.x1) / 2);
          const lead = base * (1 + 0.9 * s.stretch);
          const trail = base * (1 - 0.5 * s.stretch);
          const k0 = direction < 0 ? lead : direction > 0 ? trail : base;
          const k1 = direction > 0 ? lead : direction < 0 ? trail : base;
          const steps = Math.ceil(dt / (1 / 240));
          const h = dt / steps;
          for (let i = 0; i < steps; i++) {
            state.v0 += (-k0 * (state.x0 - t0) - 2 * zeta * Math.sqrt(k0) * state.v0) * h;
            state.x0 += state.v0 * h;
            state.v1 += (-k1 * (state.x1 - t1) - 2 * zeta * Math.sqrt(k1) * state.v1) * h;
            state.x1 += state.v1 * h;
          }
        }
        state.alpha += (1 - state.alpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.06));
        busy =
          Math.abs(state.x0 - t0) > 0.05 ||
          Math.abs(state.x1 - t1) > 0.05 ||
          Math.abs(state.v0) > 0.5 ||
          Math.abs(state.v1) > 0.5 ||
          state.alpha < 0.999;
        if (!busy) state.sliding = false;
      } else {
        state.alpha += (0 - state.alpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.07));
        if (state.alpha > 0.002) busy = true;
        else state.alpha = 0;
      }

      state.pop += (1 - state.pop) * (reduce ? 1 : 1 - Math.exp(-dt / 0.09));
      if (Math.abs(1 - state.pop) > 0.001) busy = true;

      const pressTarget = state.pressing ? 0.95 : 1;
      if (reduce) {
        state.press = pressTarget;
        state.pressVelocity = 0;
      } else {
        state.pressVelocity += (-700 * (state.press - pressTarget) - 30 * state.pressVelocity) * dt;
        state.press += state.pressVelocity * dt;
      }
      if (Math.abs(state.press - pressTarget) > 0.0005 || Math.abs(state.pressVelocity) > 0.01) busy = true;

      const dotTarget = s.indicator === 'dot' ? rects[s.activeIndex] : null;
      if (dotTarget && !state.waiting) {
        const center = dotTarget.left + dotTarget.width / 2;
        if (state.dotAlpha < 0.02) {
          state.dotX = center;
          state.dotVelocity = 0;
        }
        if (reduce) {
          state.dotX = center;
          state.dotVelocity = 0;
        } else {
          const k = 360;
          const steps = Math.ceil(dt / (1 / 240));
          const h = dt / steps;
          for (let i = 0; i < steps; i++) {
            state.dotVelocity +=
              (-k * (state.dotX - center) - 2 * (1 - 0.5 * s.bounce) * Math.sqrt(k) * state.dotVelocity) * h;
            state.dotX += state.dotVelocity * h;
          }
        }
        state.dotAlpha += (1 - state.dotAlpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.08));
        if (
          Math.abs(state.dotX - center) > 0.05 ||
          Math.abs(state.dotVelocity) > 0.5 ||
          state.dotAlpha < 0.999
        ) {
          busy = true;
        }
      } else {
        state.dotAlpha += (0 - state.dotAlpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.08));
        if (state.dotAlpha > 0.002) busy = true;
        else state.dotAlpha = 0;
      }

      render();
      if (busy) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    engineRef.current = {
      measure,
      wake,
      setHover: (index, focus = false) => {
        if (index >= 0 && state.hover >= 0 && index !== state.hover) state.sliding = true;
        state.hover = index;
        state.focus = focus;
        sync();
        wake();
      },
      setPress: pressing => {
        state.pressing = pressing;
        wake();
      },
      slide: () => {
        state.waiting = false;
        wake();
      }
    };

    measure();
    sync();
    wake();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measure();
            wake();
          })
        : null;
    if (observer && trackRef.current) observer.observe(trackRef.current);

    return () => {
      observer?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.measure();
    engineRef.current?.wake();
  }, [items, activeIndex, hoverEffect, indicator, size, collapsed, layout]);

  useLayoutEffect(() => {
    if (!introRef.current) return undefined;
    introRef.current = false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const animations: Animation[] = [];
    const logoEl = logoRef.current;
    const bar = barRef.current;
    const track = trackRef.current;

    if (logoEl && logoEl.animate) {
      animations.push(
        logoEl.animate([{ transform: 'scale(0.6)' }, { transform: 'scale(1)' }], {
          duration: 500,
          easing: EASE_OUT
        })
      );
    }

    if (bar && bar.animate && !collapsed) {
      const target = bar.offsetWidth;
      const start = Math.min(target, readVar(bar, '--pn-h') || 44);
      if (target > start + 2) {
        slideRef.current = true;
        bar.style.overflow = 'hidden';
        const roll = bar.animate([{ width: `${start}px` }, { width: `${target}px` }], {
          duration: 560,
          easing: EASE_OUT
        });
        roll.onfinish = () => {
          bar.style.overflow = '';
          engineRef.current?.slide();
        };
        roll.oncancel = () => {
          bar.style.overflow = '';
          engineRef.current?.slide();
        };
        animations.push(roll);

        if (track && track.animate) {
          animations.push(
            track.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: 240,
              delay: 140,
              fill: 'backwards',
              easing: 'ease-out'
            })
          );
        }
      }
    }

    return () => animations.forEach(a => a.cancel());
  }, []);

  useEffect(() => {
    if (collapse !== 'auto') {
      return undefined;
    }
    const root = rootRef.current;
    const list = measureListRef.current;
    if (!root || !list || typeof ResizeObserver === 'undefined') return undefined;

    const check = () => {
      const parent = root.parentElement;
      if (!parent) return;
      const styleMap = getComputedStyle(parent);
      const available =
        parent.clientWidth - parseFloat(styleMap.paddingLeft) - parseFloat(styleMap.paddingRight);
      const h = readVar(root, '--pn-h') || 44;
      const pad = readVar(root, '--pn-pad') || 4;
      const gap = readVar(root, '--pn-gap') || 8;
      const logoWidth = hasLogo ? h + (joined ? 0 : gap) : 0;
      const needed = logoWidth + list.offsetWidth + pad * (joined ? 2.5 : 2) + 4;
      setCollapsed(needed > available);
    };

    check();
    const observer = new ResizeObserver(check);
    if (root.parentElement) observer.observe(root.parentElement);
    if (measureRef.current) observer.observe(measureRef.current);
    return () => observer.disconnect();
  }, [collapse, items, size, layout, hasLogo, joined]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !panel.animate) {
      return undefined;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const anim = panel.animate(
      open
        ? [
            { opacity: 0, transform: 'translateY(-6px) scale(0.96)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
          ]
        : [
            { opacity: 1, transform: 'translateY(0) scale(1)' },
            { opacity: 0, transform: 'translateY(-6px) scale(0.96)' }
          ],
      { duration: open ? 220 : 150, easing: EASE_OUT, fill: 'forwards' }
    );
    if (!open) anim.onfinish = () => setPanelShown(false);
    return () => anim.cancel();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (pendingRef.current === null) return;
    const next = pendingRef.current;
    pendingRef.current = null;
    onMenuToggle?.(next);
  }, [open, onMenuToggle]);

  const spinLogo = () => {
    const mark = markRef.current;
    if (!mark || !mark.animate) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    mark.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
      duration: 600,
      easing: EASE_OUT
    });
  };

  const handleSelect = (item: PillNavItem, index: number, e: React.MouseEvent<HTMLElement>) => {
    if (!controlled) setSelected(index);
    onItemClick?.(item, index, e);
    if (open) setOpen(false);
  };

  const renderContent = (item: PillNavItem) => (
    <>
      {item.icon ? <span className="pill-nav__icon">{item.icon}</span> : null}
      <span>{item.label}</span>
    </>
  );

  const rootClasses = [
    ROOT,
    joined ? `${ROOT}--joined` : `${ROOT}--split`,
    itemStyle === 'plain' ? `${ROOT}--plain` : `${ROOT}--tiles`,
    fill ? `${ROOT}--fill` : '',
    joined && surface !== 'none' ? SURFACE : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const logoElement = hasLogo ? (
    <div ref={logoRef} className={`${LOGO} ${!joined && surface !== 'none' ? SURFACE : ''}`}>
      {!joined && surface !== 'none' ? <span className={RIM} aria-hidden="true" /> : null}
      <LinkComponent
        href={logoHref}
        className={LOGO_LINK}
        aria-label={logoAlt}
        onMouseEnter={spinLogo}
        onFocus={spinLogo}
      >
        <span ref={markRef} className={MARK}>
          {typeof logo === 'string' ? <img src={logo} alt={logoAlt} /> : logo}
        </span>
      </LinkComponent>
    </div>
  ) : null;

  return (
    <nav
      ref={rootRef}
      aria-label={ariaLabel}
      className={rootClasses}
      style={{ ...vars, ...style } as React.CSSProperties}
    >
      {joined && surface !== 'none' ? <span className={ROOT_RIM} aria-hidden="true" /> : null}
      {logoElement}

      <div ref={barRef} className={`${BAR} ${!joined && surface !== 'none' ? SURFACE : ''}`}>
        {!joined && surface !== 'none' ? <span className={RIM} aria-hidden="true" /> : null}

        {collapsed ? (
          <button
            ref={toggleRef}
            type="button"
            className={`${TOGGLE} ${itemStyle === 'plain' ? TOGGLE_BARE : ''}`}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => {
              const next = !open;
              pendingRef.current = next;
              if (next) setPanelShown(true);
              setOpen(next);
            }}
          >
            <span className={BURGER} aria-hidden="true">
              <span className={LINE_TOP} />
              <span className={LINE_BOTTOM} />
            </span>
          </button>
        ) : (
          <div
            ref={trackRef}
            className={TRACK}
            onMouseLeave={() => engineRef.current?.setHover(-1)}
          >
            {glide ? <div ref={glideRef} className={GLIDE} aria-hidden="true" /> : null}
            {glide ? (
              <div ref={inkRef} className={INK} aria-hidden="true">
                {items.map((item, index) => (
                  <span key={`ink-${index}`} className={INK_ITEM}>
                    {renderContent(item)}
                  </span>
                ))}
              </div>
            ) : null}

            <ul className={LIST}>
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                const Tag: React.ElementType = item.href ? LinkComponent : 'button';
                const tagProps = item.href ? { href: item.href } : { type: 'button' };

                return (
                  <li
                    key={`${item.label}-${index}`}
                    ref={el => {
                      slotRefs.current[index] = el;
                    }}
                    className={SLOT}
                    data-active={isActive ? '' : undefined}
                    onMouseEnter={() => engineRef.current?.setHover(index, false)}
                  >
                    <Tag
                      {...tagProps}
                      className={ITEM}
                      aria-label={item.ariaLabel || item.label}
                      aria-current={isActive ? 'page' : undefined}
                      onFocus={() => engineRef.current?.setHover(index, true)}
                      onBlur={() => engineRef.current?.setHover(-1)}
                      onPointerDown={() => engineRef.current?.setPress(true)}
                      onPointerUp={() => engineRef.current?.setPress(false)}
                      onPointerLeave={() => engineRef.current?.setPress(false)}
                      onClick={(e: React.MouseEvent<HTMLElement>) => handleSelect(item, index, e)}
                    >
                      {fill ? (
                        <>
                          <span className={FILL} aria-hidden="true" />
                          <span className={FACE}>{renderContent(item)}</span>
                          <span className={FACE_ALT} aria-hidden="true">
                            {renderContent(item)}
                          </span>
                        </>
                      ) : (
                        renderContent(item)
                      )}
                    </Tag>
                  </li>
                );
              })}
            </ul>

            {indicator === 'dot' ? <span ref={dotRef} className={DOT} aria-hidden="true" /> : null}
          </div>
        )}
      </div>

      {collapsed && panelShown ? (
        <div ref={panelRef} id={panelId} className={`${PANEL} ${SURFACE}`}>
          <span className={RIM} aria-hidden="true" />
          <ul className={MENU}>
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const Tag: React.ElementType = item.href ? LinkComponent : 'button';
              const tagProps = item.href ? { href: item.href } : { type: 'button' };
              return (
                <li key={`menu-${item.label}-${index}`}>
                  <Tag
                    {...tagProps}
                    className={ROW}
                    data-active={isActive ? '' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e: React.MouseEvent<HTMLElement>) => handleSelect(item, index, e)}
                  >
                    {renderContent(item)}
                  </Tag>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {collapse === 'auto' ? (
        <div ref={measureRef} className={MEASURE} aria-hidden="true">
          <ul ref={measureListRef} className={LIST}>
            {items.map((item, index) => (
              <li key={`m-${index}`} className={SLOT}>
                <span className={ITEM}>{renderContent(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </nav>
  );
};

export default PillNav;
