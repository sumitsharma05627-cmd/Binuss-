import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useTheme } from '../../context/ThemeContext';

export type WorkstationDemoId = 'studio' | 'academy' | 'clinic';

interface HeroCore3DProps {
  isVisible?: boolean;
  className?: string;
  activeDemo?: WorkstationDemoId;
  expanded?: boolean;
  onToggleExpand?: () => void;
}

interface DemoConfig {
  url: string;
  brandInitial: string;
  brandName: string;
  kicker: string;
  headline1: string;
  headline2: string;
  sub1: string;
  sub2: string;
  cta: string;
  accent: string;
  accentSoft: string;
  accentGlow: string;
  score: string;
  kpis: { val: string; lbl: string }[];
  cardFooterTitle: string;
  cardFooterSub: string;
  phoneKicker: string;
  phoneLeadTitle: string;
  phoneLeadSub: string;
  phoneCta: string;
  barScales: number[];
}

const DEMO_CONFIGS: Record<WorkstationDemoId, DemoConfig> = {
  studio: {
    url: 'gwlweblab.com  ·  Performance & Growth Studio',
    brandInitial: 'G',
    brandName: 'GWL WebLab',
    kicker: 'GWALIOR WEBLAB  ·  DIGITAL STUDIO',
    headline1: 'Websites built to',
    headline2: 'load fast & convert.',
    sub1: 'Custom web engineering, local Google SEO, and',
    sub2: 'direct WhatsApp inquiry funnels for growing brands.',
    cta: 'Launch Website →',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    accentGlow: 'rgba(16, 185, 129, 0.24)',
    score: '99',
    kpis: [
      { val: '99/100', lbl: 'Lighthouse Speed' },
      { val: '0.6s', lbl: 'First Paint' },
      { val: '+185%', lbl: 'Client Leads' }
    ],
    cardFooterTitle: 'ACTIVE CLIENT GROWTH',
    cardFooterSub: 'Google Maps #1  ·  WhatsApp Ready',
    phoneKicker: 'MOBILE-FIRST STUDIO',
    phoneLeadTitle: 'Website + Local SEO',
    phoneLeadSub: 'Routed straight to WhatsApp',
    phoneCta: 'Chat on WhatsApp →',
    barScales: [0.42, 0.58, 0.72, 0.88, 1.0]
  },
  academy: {
    url: 'georgiansacademy.com  ·  Admissions Portal',
    brandInitial: 'A',
    brandName: 'Georgians Academy',
    kicker: 'MORAR, GWALIOR  ·  CLASSES 1–12 PCM',
    headline1: 'Smart classrooms &',
    headline2: '1-tap admissions.',
    sub1: 'Bilingual English / Hindi education portal with',
    sub2: 'instant WhatsApp parent inquiry routing.',
    cta: 'Book Demo Class →',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    accentGlow: 'rgba(245, 158, 11, 0.22)',
    score: '98',
    kpis: [
      { val: 'EN / HI', lbl: 'Bilingual Mode' },
      { val: '2 Branches', lbl: 'Maps Verified' },
      { val: '3.2x', lbl: 'Parent Inquiries' }
    ],
    cardFooterTitle: 'ADMISSIONS ENGINE LIVE',
    cardFooterSub: 'Morar & Bada Gaon  ·  Instant Routing',
    phoneKicker: 'PARENT MOBILE PORTAL',
    phoneLeadTitle: 'Class 12 PCM Inquiry',
    phoneLeadSub: 'Demo class booked via WhatsApp',
    phoneCta: 'Apply on WhatsApp →',
    barScales: [0.35, 0.54, 0.78, 0.92, 0.96]
  },
  clinic: {
    url: 'yanshiphysio.com  ·  Clinical Care & Booking',
    brandInitial: 'Y',
    brandName: 'Yanshi Physio',
    kicker: 'M.H. CHAURAHA, GWALIOR  ·  CLINICAL CARE',
    headline1: 'Trusted recovery &',
    headline2: 'instant booking.',
    sub1: 'Orthopedic, sports rehab & neuro physiotherapy',
    sub2: 'with zero-friction patient appointment booking.',
    cta: 'Book Visit →',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.16)',
    accentGlow: 'rgba(6, 182, 212, 0.24)',
    score: '99',
    kpis: [
      { val: '6 Specs', lbl: 'Clinical Care' },
      { val: '9AM–8PM', lbl: 'Slot Booking' },
      { val: '+210%', lbl: 'Patient Calls' }
    ],
    cardFooterTitle: 'PATIENT BOOKING ACTIVE',
    cardFooterSub: 'Google Maps Directions  ·  Verified',
    phoneKicker: 'PATIENT MOBILE BOOKING',
    phoneLeadTitle: 'Sports Rehab Slot',
    phoneLeadSub: 'Confirmed for Today, 5:30 PM',
    phoneCta: 'Book Appointment →',
    barScales: [0.48, 0.62, 0.75, 0.84, 1.05]
  }
};

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function paintLaptopScreen(canvas: HTMLCanvasElement, cfg: DemoConfig) {
  const ctx = canvas.getContext('2d')!;
  const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
  bgGrad.addColorStop(0, '#090e1a');
  bgGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 640);

  const glow = ctx.createRadialGradient(820, 140, 20, 820, 140, 420);
  glow.addColorStop(0, cfg.accentGlow);
  glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 640);

  // Browser chrome
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1024, 48);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 47, 1024, 1);

  ['#ef4444', '#f59e0b', '#10b981'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(28 + i * 20, 24, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  fillRoundRect(ctx, 270, 10, 484, 28, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 14px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.url, 512, 29);

  // Preview Header
  ctx.textAlign = 'left';
  ctx.fillStyle = cfg.accent;
  fillRoundRect(ctx, 48, 72, 26, 26, 7);
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.font = '800 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.brandInitial, 61, 90);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText(cfg.brandName, 86, 91);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 13px system-ui, sans-serif';
  ['Services', 'Work', 'Pricing', 'Contact'].forEach((label, i) => {
    ctx.fillText(label, 520 + i * 82, 90);
  });

  fillRoundRect(ctx, 868, 71, 108, 28, 14);
  ctx.fillStyle = cfg.accent;
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Get Started', 922, 89);

  // Hero copy
  ctx.textAlign = 'left';
  ctx.fillStyle = cfg.accent;
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.fillText(cfg.kicker, 48, 165);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px system-ui, sans-serif';
  ctx.fillText(cfg.headline1, 48, 222);
  ctx.fillStyle = cfg.accent;
  ctx.fillText(cfg.headline2, 48, 274);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 17px system-ui, sans-serif';
  ctx.fillText(cfg.sub1, 48, 316);
  ctx.fillText(cfg.sub2, 48, 342);

  fillRoundRect(ctx, 48, 376, 194, 46, 12);
  ctx.fillStyle = cfg.accent;
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.cta, 145, 405);

  fillRoundRect(ctx, 256, 376, 140, 46, 12);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText('Learn More', 326, 405);

  ctx.textAlign = 'left';
  cfg.kpis.forEach((k, i) => {
    const bx = 48 + i * 165;
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.fillText(k.val, bx, 496);
    ctx.fillStyle = '#64748b';
    ctx.font = '500 13px system-ui, sans-serif';
    ctx.fillText(k.lbl, bx, 518);
  });

  // Right Live Performance Card
  fillRoundRect(ctx, 590, 144, 386, 420, 20);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fill();
  ctx.strokeStyle = cfg.accentGlow;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(664, 218, 38, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(664, 218, 38, -Math.PI / 2, Math.PI * 1.45);
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.score, 664, 226);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 18px system-ui, sans-serif';
  ctx.fillText('Core Web Vitals', 720, 210);
  ctx.fillStyle = cfg.accent;
  ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillText('Instant Load · SEO Verified', 720, 234);

  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  fillRoundRect(ctx, 620, 286, 326, 156, 14);
  ctx.fill();

  const barHeights = [46, 62, 58, 84, 98, 114, 132];
  barHeights.forEach((h, idx) => {
    const x = 642 + idx * 42;
    const scaledH = Math.round(h * (0.85 + (cfg.barScales[idx % cfg.barScales.length] || 0.9) * 0.2));
    const y = 426 - scaledH;
    fillRoundRect(ctx, x, y, 26, scaledH, 6);
    ctx.fillStyle = idx >= 5 ? cfg.accent : 'rgba(148, 163, 184, 0.45)';
    ctx.fill();
  });

  fillRoundRect(ctx, 620, 464, 326, 74, 14);
  ctx.fillStyle = cfg.accentSoft;
  ctx.fill();
  ctx.fillStyle = cfg.accent;
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.fillText(cfg.cardFooterTitle, 640, 492);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillText(cfg.cardFooterSub, 640, 520);
}

function paintPhoneScreen(canvas: HTMLCanvasElement, cfg: DemoConfig) {
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#090e1a';
  ctx.fillRect(0, 0, 512, 1024);

  const glow = ctx.createRadialGradient(256, 180, 20, 256, 180, 320);
  glow.addColorStop(0, cfg.accentGlow);
  glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 1024);

  fillRoundRect(ctx, 180, 26, 152, 34, 17);
  ctx.fillStyle = '#020617';
  ctx.fill();

  ctx.fillStyle = cfg.accent;
  fillRoundRect(ctx, 36, 98, 42, 42, 11);
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.brandInitial, 57, 127);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.fillText(cfg.brandName, 94, 128);

  ctx.fillStyle = cfg.accent;
  ctx.font = '700 18px system-ui, sans-serif';
  ctx.fillText(cfg.phoneKicker, 36, 212);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px system-ui, sans-serif';
  ctx.fillText(cfg.headline1, 36, 272);
  ctx.fillText(cfg.headline2, 36, 328);

  fillRoundRect(ctx, 36, 376, 440, 178, 26);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 20px system-ui, sans-serif';
  ctx.fillText('Mobile Load Speed', 64, 428);
  ctx.fillStyle = cfg.accent;
  ctx.font = '800 58px system-ui, sans-serif';
  ctx.fillText('0.6 sec', 64, 502);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 20px system-ui, sans-serif';
  ctx.fillText(`Zero shift · ${cfg.score}/100 Score`, 64, 536);

  fillRoundRect(ctx, 36, 586, 440, 172, 26);
  ctx.fillStyle = cfg.accentSoft;
  ctx.fill();
  ctx.strokeStyle = cfg.accentGlow;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = cfg.accent;
  ctx.font = '700 19px system-ui, sans-serif';
  ctx.fillText('NEW INQUIRY · JUST NOW', 64, 636);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.fillText(cfg.phoneLeadTitle, 64, 682);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 20px system-ui, sans-serif';
  ctx.fillText(cfg.phoneLeadSub, 64, 722);

  fillRoundRect(ctx, 36, 822, 440, 88, 22);
  ctx.fillStyle = cfg.accent;
  ctx.fill();
  ctx.fillStyle = '#020617';
  ctx.font = '800 26px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.phoneCta, 256, 876);

  fillRoundRect(ctx, 176, 978, 160, 10, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fill();
}

function createCodeBadgeTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0b1220';
  ctx.fillRect(0, 0, 256, 256);

  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
  grad.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#34d399';
  ctx.font = '800 88px system-ui, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('</>', 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export const HeroCore3D: React.FC<HeroCore3DProps> = ({
  isVisible = true,
  className = '',
  activeDemo = 'studio',
  expanded = false,
  onToggleExpand
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const expandedRef = useRef(expanded);
  const activeDemoRef = useRef<WorkstationDemoId>(activeDemo);
  const onToggleExpandRef = useRef(onToggleExpand);
  const updateDemoVisualsRef = useRef<((demo: WorkstationDemoId) => void) | null>(null);

  expandedRef.current = expanded;
  activeDemoRef.current = activeDemo;
  onToggleExpandRef.current = onToggleExpand;

  const { themeConfig } = useTheme();
  const isDarkRef = useRef(themeConfig.isDark);
  isDarkRef.current = themeConfig.isDark;

  // Live-repaint 3D laptop & phone screen textures + bar targets when activeDemo switches
  useEffect(() => {
    updateDemoVisualsRef.current?.(activeDemo);
  }, [activeDemo]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2', { antialias: true }) ||
        testCanvas.getContext('webgl', { antialias: true });
      if (!gl) {
        setWebglFailed(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.15, 1.35, 6.2);
    camera.lookAt(0, 0.08, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = isDarkRef.current ? 0.85 : 1.05;

    const ambientLight = new THREE.AmbientLight(0xffffff, isDarkRef.current ? 0.55 : 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x10b981, 1.35);
    rimLight.position.set(-5.0, 3.2, -4.0);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.6);
    fillLight.position.set(4.0, -1.5, 3.0);
    scene.add(fillLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [envTexture];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const aluminumMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd8dee9, metalness: 0.86, roughness: 0.24 })
    );
    const darkAluminumMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.78, roughness: 0.32 })
    );
    const bezelGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x050912,
        metalness: 0.1,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08
      })
    );
    const keycapMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.15, roughness: 0.55 })
    );
    const trackpadMat = trackMat(
      new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, metalness: 0.45, roughness: 0.25, clearcoat: 0.6 })
    );
    const accentGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.45,
        metalness: 0.35,
        roughness: 0.22
      })
    );
    const secondaryBarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x14b8a6,
        emissive: 0x0d9488,
        emissiveIntensity: 0.32,
        metalness: 0.4,
        roughness: 0.25
      })
    );
    const goldAccentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.28,
        metalness: 0.82,
        roughness: 0.2
      })
    );
    const frostedSlabMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.2,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: 0.9
      })
    );

    const stageGroup = new THREE.Group();
    stageGroup.position.set(0, -0.1, 0);
    scene.add(stageGroup);

    // 1. STUDIO LAPTOP
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(-0.08, -0.18, 0);
    stageGroup.add(laptopGroup);

    const baseShape = createRoundedRectShape(2.95, 1.98, 0.14);
    const baseGeo = trackGeo(
      new THREE.ExtrudeGeometry(baseShape, {
        depth: 0.085,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 4
      })
    );
    baseGeo.center();
    const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
    baseMesh.rotation.x = Math.PI / 2;
    baseMesh.position.set(0, 0, 0.22);
    laptopGroup.add(baseMesh);

    const wellMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.58, 0.015, 0.98)), darkAluminumMat);
    wellMesh.position.set(0, 0.058, 0.02);
    laptopGroup.add(wellMesh);

    const keyGeo = trackGeo(new THREE.BoxGeometry(0.155, 0.018, 0.135));
    const keysInstanced = new THREE.InstancedMesh(keyGeo, keycapMat, 5 * 13);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        dummy.position.set(-1.12 + c * 0.186, 0.072, -0.35 + r * 0.18);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        keysInstanced.setMatrixAt(idx++, dummy.matrix);
      }
    }
    keysInstanced.instanceMatrix.needsUpdate = true;
    laptopGroup.add(keysInstanced);

    const padMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.01, 0.56)), trackpadMat);
    padMesh.position.set(0, 0.06, 0.85);
    laptopGroup.add(padMesh);

    const hingeMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 2.25, 20)),
      darkAluminumMat
    );
    hingeMesh.rotation.z = Math.PI / 2;
    hingeMesh.position.set(0, 0.07, -0.73);
    laptopGroup.add(hingeMesh);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.08, -0.73);
    lidPivot.rotation.x = -0.26;
    laptopGroup.add(lidPivot);

    const lidShape = createRoundedRectShape(2.94, 1.9, 0.12);
    const lidGeo = trackGeo(
      new THREE.ExtrudeGeometry(lidShape, {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 4
      })
    );
    lidGeo.center();
    const lidMesh = new THREE.Mesh(lidGeo, aluminumMat);
    lidMesh.position.set(0, 0.96, 0);
    lidPivot.add(lidMesh);

    const bezelMesh = new THREE.Mesh(
      trackGeo(new THREE.ShapeGeometry(createRoundedRectShape(2.82, 1.78, 0.07))),
      bezelGlassMat
    );
    bezelMesh.position.set(0, 0.96, 0.039);
    lidPivot.add(bezelMesh);

    // Reusable Laptop Screen Canvas + Texture (zero reallocations when switching demos)
    const laptopCanvas = document.createElement('canvas');
    laptopCanvas.width = 1024;
    laptopCanvas.height = 640;
    paintLaptopScreen(laptopCanvas, DEMO_CONFIGS[activeDemoRef.current]);
    const laptopTex = new THREE.CanvasTexture(laptopCanvas);
    laptopTex.colorSpace = THREE.SRGBColorSpace;
    laptopTex.anisotropy = Math.min(8, maxAnisotropy);
    textures.push(laptopTex);

    const screenMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.68, 1.66)),
      trackMat(new THREE.MeshBasicMaterial({ map: laptopTex }))
    );
    screenMesh.position.set(0, 0.97, 0.043);
    lidPivot.add(screenMesh);

    const backLogoMesh = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.16, 32)), accentGlowMat);
    backLogoMesh.rotation.y = Math.PI;
    backLogoMesh.position.set(0, 0.98, -0.04);
    lidPivot.add(backLogoMesh);

    // 2. FLOATING SMARTPHONE
    const phoneGroup = new THREE.Group();
    const phoneHome = new THREE.Vector3(1.88, 0.16, 0.96);
    phoneGroup.position.copy(phoneHome);
    phoneGroup.rotation.set(-0.08, -0.44, 0.04);
    stageGroup.add(phoneGroup);

    const phoneBodyGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.84, 1.68, 0.13), {
        depth: 0.072,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 4
      })
    );
    phoneBodyGeo.center();
    phoneGroup.add(new THREE.Mesh(phoneBodyGeo, darkAluminumMat));

    const phoneCanvas = document.createElement('canvas');
    phoneCanvas.width = 512;
    phoneCanvas.height = 1024;
    paintPhoneScreen(phoneCanvas, DEMO_CONFIGS[activeDemoRef.current]);
    const phoneTex = new THREE.CanvasTexture(phoneCanvas);
    phoneTex.colorSpace = THREE.SRGBColorSpace;
    phoneTex.anisotropy = Math.min(8, maxAnisotropy);
    textures.push(phoneTex);

    const phoneScreenMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.76, 1.56)),
      trackMat(new THREE.MeshBasicMaterial({ map: phoneTex }))
    );
    phoneScreenMesh.position.set(0, 0, 0.053);
    phoneGroup.add(phoneScreenMesh);

    const camBumpGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.28, 0.28, 0.06), {
        depth: 0.025,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2
      })
    );
    camBumpGeo.center();
    const camBumpMesh = new THREE.Mesh(camBumpGeo, bezelGlassMat);
    camBumpMesh.position.set(-0.18, 0.56, -0.055);
    phoneGroup.add(camBumpMesh);

    // 3. 3D RISING SEO ANALYTICS PEDESTAL
    const analyticsGroup = new THREE.Group();
    const analyticsHome = new THREE.Vector3(-1.95, -0.14, 0.88);
    analyticsGroup.position.copy(analyticsHome);
    analyticsGroup.rotation.set(0.14, 0.42, 0);
    stageGroup.add(analyticsGroup);

    const slabGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(1.26, 0.86, 0.11), {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 3
      })
    );
    slabGeo.center();
    const slabMesh = new THREE.Mesh(slabGeo, frostedSlabMat);
    slabMesh.rotation.x = Math.PI / 2;
    analyticsGroup.add(slabMesh);

    // Unit-height bars scaled dynamically for silky demo transitions
    const barUnitGeo = trackGeo(new THREE.BoxGeometry(0.145, 1.0, 0.145));
    barUnitGeo.translate(0, 0.5, 0);
    const barMeshes: THREE.Mesh[] = [];
    const currentBarScales = [...DEMO_CONFIGS[activeDemoRef.current].barScales];
    const targetBarScales = [...currentBarScales];

    for (let i = 0; i < 5; i++) {
      const bMat = i >= 3 ? accentGlowMat : secondaryBarMat;
      const bMesh = new THREE.Mesh(barUnitGeo, bMat);
      bMesh.position.set(-0.42 + i * 0.21, 0.04, 0.05);
      bMesh.scale.y = currentBarScales[i];
      analyticsGroup.add(bMesh);
      barMeshes.push(bMesh);
    }

    const apexMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.08, 24, 24)), goldAccentMat);
    apexMesh.position.set(0.42, 1.18, 0.05);
    analyticsGroup.add(apexMesh);

    // 4. FLOATING CODE TILE
    const codeBadgeGroup = new THREE.Group();
    const codeHome = new THREE.Vector3(-1.72, 1.24, -0.35);
    codeBadgeGroup.position.copy(codeHome);
    codeBadgeGroup.rotation.set(0.06, 0.34, 0.06);
    stageGroup.add(codeBadgeGroup);

    const tileGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.68, 0.68, 0.13), {
        depth: 0.075,
        bevelEnabled: true,
        bevelThickness: 0.016,
        bevelSize: 0.016,
        bevelSegments: 3
      })
    );
    tileGeo.center();
    codeBadgeGroup.add(new THREE.Mesh(tileGeo, darkAluminumMat));

    const codeTex = createCodeBadgeTexture(maxAnisotropy);
    textures.push(codeTex);
    const codeFaceMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.56, 0.56)),
      trackMat(new THREE.MeshBasicMaterial({ map: codeTex }))
    );
    codeFaceMesh.position.set(0, 0, 0.056);
    codeBadgeGroup.add(codeFaceMesh);

    // Ground soft shadow
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
    sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
    sGrad.addColorStop(0.6, 'rgba(15, 23, 42, 0.08)');
    sGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    textures.push(shadowTex);
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    const shadowPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.6, 3.8)), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -0.58, 0.25);
    stageGroup.add(shadowPlane);

    // Expose live repaint hook for interactive preset buttons
    let spinKick = 0;
    updateDemoVisualsRef.current = (demo: WorkstationDemoId) => {
      const cfg = DEMO_CONFIGS[demo];
      paintLaptopScreen(laptopCanvas, cfg);
      laptopTex.needsUpdate = true;
      paintPhoneScreen(phoneCanvas, cfg);
      phoneTex.needsUpdate = true;

      const accentColor = new THREE.Color(cfg.accent);
      accentGlowMat.color.copy(accentColor);
      accentGlowMat.emissive.copy(accentColor).multiplyScalar(0.55);
      rimLight.color.copy(accentColor);

      cfg.barScales.forEach((v, i) => {
        targetBarScales[i] = v;
      });
      spinKick = 0.24; // Subtle responsive turn pulse when user switches live screens
    };

    // Pointer interaction
    let isDragging = false;
    let pointerMoved = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.22;
    let targetRotX = 0.08;
    let currentRotY = -0.22;
    let currentRotX = 0.08;
    let hoverX = 0;
    let hoverY = 0;
    let expandFactor = 0;

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.style.touchAction = 'pan-y';

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerMoved = false;
      prevX = e.clientX;
      prevY = e.clientY;
      domEl.style.cursor = 'grabbing';
      try {
        domEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = domEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) pointerMoved = true;
      targetRotY += dx * 0.0085;
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.005, -0.35, 0.42);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && !pointerMoved) {
        onToggleExpandRef.current?.();
      }
      isDragging = false;
      domEl.style.cursor = 'grab';
      try {
        domEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const onPointerLeave = () => {
      hoverX = 0;
      hoverY = 0;
      if (isDragging) {
        isDragging = false;
        domEl.style.cursor = 'grab';
      }
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointercancel', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      if (!renderer) return;
      for (const entry of entries) {
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        const aspectScale = w / h;
        camera.position.z = aspectScale < 0.95 ? 7.4 : aspectScale < 1.15 ? 6.6 : 6.1;
      }
    });
    resizeObserver.observe(container);

    const timer = new THREE.Timer();
    let rafId = 0;
    let isDisposed = false;

    const animate = () => {
      if (isDisposed || !renderer) return;
      rafId = requestAnimationFrame(animate);

      timer.update();
      const delta = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      spinKick = THREE.MathUtils.damp(spinKick, 0, 5.0, delta);

      if (!isDragging) {
        const idleTargetY = -0.22 + Math.sin(elapsed * 0.42) * 0.16 + hoverX * 0.14 + spinKick;
        const idleTargetX = 0.08 + Math.cos(elapsed * 0.35) * 0.04 + hoverY * 0.08;
        targetRotY = THREE.MathUtils.damp(targetRotY, idleTargetY, 2.4, delta);
        targetRotX = THREE.MathUtils.damp(targetRotX, idleTargetX, 2.4, delta);
      }

      currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY, 6.5, delta);
      currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 6.5, delta);

      stageGroup.rotation.y = currentRotY;
      stageGroup.rotation.x = currentRotX;

      const targetExpand = expandedRef.current ? 1 : 0;
      expandFactor = THREE.MathUtils.damp(expandFactor, targetExpand, 5.5, delta);

      laptopGroup.position.y = -0.18 + Math.sin(elapsed * 1.1) * 0.035;
      phoneGroup.position.set(
        phoneHome.x + expandFactor * 0.44,
        phoneHome.y + Math.sin(elapsed * 1.45 + 1.0) * 0.055 + expandFactor * 0.16,
        phoneHome.z + expandFactor * 0.32
      );
      analyticsGroup.position.set(
        analyticsHome.x - expandFactor * 0.44,
        analyticsHome.y + Math.sin(elapsed * 1.3 + 2.2) * 0.045 + expandFactor * 0.12,
        analyticsHome.z + expandFactor * 0.28
      );
      codeBadgeGroup.position.set(
        codeHome.x - expandFactor * 0.34,
        codeHome.y + Math.cos(elapsed * 1.5 + 0.6) * 0.055 + expandFactor * 0.22,
        codeHome.z - expandFactor * 0.15
      );
      codeBadgeGroup.rotation.y = 0.34 + Math.sin(elapsed * 0.8) * 0.14;

      // Smoothly animate 3D bar heights when preset changes
      for (let i = 0; i < 5; i++) {
        currentBarScales[i] = THREE.MathUtils.damp(currentBarScales[i], targetBarScales[i], 6.0, delta);
        barMeshes[i].scale.y = currentBarScales[i];
      }

      const apexScale = 1 + Math.sin(elapsed * 2.4) * 0.09;
      apexMesh.scale.set(apexScale, apexScale, apexScale);
      apexMesh.position.y = currentBarScales[4] + 0.22 + Math.sin(elapsed * 2.0) * 0.04;

      const dark = isDarkRef.current;
      scene.environmentIntensity = dark ? 0.85 : 1.05;
      ambientLight.intensity = dark ? 0.55 : 0.92;
      shadowMat.opacity = dark ? 0.45 : 0.72;

      renderer.render(scene, camera);
    };

    if (isVisible) animate();

    return () => {
      isDisposed = true;
      updateDemoVisualsRef.current = null;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointercancel', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      pmremGenerator.dispose();
      renderer?.dispose();
    };
  }, [isVisible]);

  if (webglFailed) {
    const cfg = DEMO_CONFIGS[activeDemo];
    return (
      <div className={`w-full h-full flex items-center justify-center p-6 ${className}`}>
        <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0f1626] p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {cfg.brandName}
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {cfg.score}/100 Speed
            </span>
          </div>
          <div className="rounded-xl bg-slate-900 p-4 text-white mb-4">
            <div className="text-xs text-emerald-400 font-semibold mb-1">{cfg.url}</div>
            <div className="text-lg font-display font-bold leading-snug">
              {cfg.headline1} {cfg.headline2}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {cfg.kpis.map((k) => (
              <div key={k.lbl} className="rounded-lg bg-slate-50 dark:bg-white/5 p-2.5">
                <div className="text-sm font-bold text-slate-900 dark:text-white">{k.val}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{k.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <div
        ref={containerRef}
        className="w-full h-full"
        role="img"
        aria-label="Interactive 3D web engineering studio workstation showing laptop, responsive smartphone, and SEO growth metrics"
      />
    </div>
  );
};
