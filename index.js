/**
 * ====================================================================
 *                 BLUE KNIGHT GATE — CUSTOM UI EDITION
 * ====================================================================
 * Brand: Reza Panel (https://t.me/Reza_S86)
 * ====================================================================
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const net = require('net');
const http = require('http');
const https = require('https');
const crypto = require('crypto');
const { spawn, spawnSync } = require('child_process');
const express = require('express');
const axios = require('axios');
const zlib = require('zlib');
const tls = require('tls');
const http2 = require('http2');

// ========== BLUE KNIGHT GATE — EDIT ME ==========
const BK_CONFIG = {
  brand: "Reza Panel",
  product: "Reza Panel",
  nodePrefix: "t.me/Reza_S86",
  channelUrl: "https://t.me/Reza_S86",
  sponsorName: "Reza Panel",
  sponsorUrl: "https://t.me/Reza_S86",
  publicPort: parseInt(process.env.PORT || process.env.SERVER_PORT || '8080', 10) || 8080,
  panelPath: "reza",
  dataDirHint: "/home/container/reza-data",
  uuid: "",
  panelToken: process.env.PANEL_TOKEN || "",
  domain: process.env.DOMAIN || process.env.RAILWAY_PUBLIC_DOMAIN || "",
  forceHost: process.env.FORCE_HOST || "",
  publicBaseUrl: process.env.PUBLIC_BASE_URL || process.env.SUB_BASE_URL || (process.env.RAILWAY_PUBLIC_DOMAIN ? "https://" + process.env.RAILWAY_PUBLIC_DOMAIN : ""),
  subBase: process.env.SUB_BASE || "",
  forceHttps: process.env.FORCE_HTTPS === 'true' || !!process.env.RAILWAY_PUBLIC_DOMAIN || !!process.env.REPLIT_DEPLOYMENT,
  allowLocalHostLinks: false,
  sniHy2: "www.google.com",
  massProxyUrl: "https://www.gstatic.com",
  enable: {
    hysteria2: false,
    vlessWs: true,
    vlessWsTls: true,
    vlessHttpUpgrade: true,
    vmessHttpUpgrade: true,
    trojanHttpUpgrade: true,
    vlessGrpc: true,
    vlessGrpcTls: true,
    trojanWs: true,
    trojanWsTls: true,
    trojanGrpcTls: false,
    vmessWsTls: true,
    vmessWs: true,
    vlessXhttp: true,
    ssWs: true,
    reality: false,
    shadowTlsVless: false,
    shadowsocks: false,
    wireguard: false,
    tuic: false,
    socks: false,
    httpProxy: false,
    argo: false
  },
  reality: { target: "www.microsoft.com", targetPort: 443, shortId: "" },
  shadowTls: { sni: "www.microsoft.com", password: "" },
  shadowsocks: { method: "aes-256-gcm", password: "" },
  wireguard: { port: 51820, serverIp: "10.66.66.1/24", clientIp: "10.66.66.2/32", mtu: 1420 },
  tuic: { port: 8443, congestionController: "bbr" },
  argo: { domain: "", auth: "", localPort: 8001 },
  singBoxVersion: "1.11.15",
  xrayVersion: "",
  cpuLimitPercent: null
};
// ===============================================

// --- Embedded Web Panel Assets ---
const EMBEDDED_ASSETS = {
  indexHtml: `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">
  <title>Reza Panel | مدیریت سرویس‌های VPN</title>
  <link rel="stylesheet" href="/knight-assets/app.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="icon" type="image/jpeg" href="/knight-assets/logo.jpg">
  <link rel="apple-touch-icon" href="/knight-assets/logo.jpg">
  <svg aria-hidden="true" width="0" height="0" style="position:absolute;overflow:hidden"><filter id="dock-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7" result="goo"/><feBlend in="SourceGraphic" in2="goo"/></filter></svg>
</head>
<body>
  <!-- Ambient background overlay -->
  <div class="cinema-bg">
    <div class="ambient-glow"></div>
    <div class="ambient-vignette"></div>
  </div>

  <div class="app-container">
    <!-- ================= NEW GLASS HEADER (Reza Panel) ================= -->
    <header class="glass-header-wrap">
      <div class="glass-profile-card">
        <div class="profile-top-row">
          <div class="profile-logo-circle">
            <img src="/knight-assets/logo.jpg" alt="Reza Logo" class="profile-logo-img" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIj48L2NpcmNsZT48cGF0aCBkPSJNMTIgOHY4TTggMTJoOCI+PC9wYXRoPjwvc3ZnPg=='">
          </div>
          <div class="profile-title-area">
            <h1 class="profile-main-title">Reza Panel</h1>
            <span class="profile-sub-title">مدیریت سرویس‌های VPN</span>
          </div>
        </div>
        
        <!-- Action Buttons Moved Here -->
        <div class="profile-actions-row">
          <button type="button" class="glass-btn theme-toggle-btn" id="themeToggleBtn" aria-label="Toggle Theme">
            <span class="theme-toggle-icon">
              <svg class="theme-svg theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              <svg class="theme-svg theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            </span>
            <span class="theme-toggle-label" id="themeToggleLabel">Dark</span>
          </button>

          <a href="https://t.me/Reza_S86" target="_blank" rel="noopener" class="glass-btn header-tg-link">
            <svg class="tg-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.77-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
            <span>Telegram</span>
          </a>

          <a href="https://t.me/Reza_S86" target="_blank" rel="noopener" class="glass-btn header-yt-btn">
            <svg class="yt-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </header>

    <!-- ================= MAIN CONTENT AREA ================= -->
    <main class="main-content">

      <!-- ================= VIEW 1: HOME ================= -->
      <div id="viewHome" class="view-page active">
        <section class="hero-section">
          <div class="hero-left">
            <div class="hero-tag">FREE &amp; FAST PROXIES</div>
            <h1 class="hero-title">
              Free <span class="accent-red">Reza</span><br>Gate
            </h1>
            <p class="hero-desc">
              High-speed, secure and reliable V2Ray &amp; Sing-box configs.<br>
              Stream movies, game online, and bypass censorship without limits.
            </p>
          </div>
        </section>

        <!-- SINGLE Auto-Detected Location & Server Status Card -->
        <section class="location-preview-section">
          <div class="location-card glass-panel">
            <div class="location-card-left">
              <div class="location-pin-wrap">
                <svg class="pin-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div class="location-details">
                <div class="location-subtitle">AUTO-DETECTED SERVER LOCATION</div>
                <h3 class="location-name" id="homeLocation">Detecting Server Location...</h3>
                <div class="location-badges-row">
                  <span class="badge-status-online">
                    <span class="status-dot"></span>
                    <span>Online &amp; Active</span>
                  </span>
                  <span class="badge-pill">VLESS</span>
                  <span class="badge-pill">Trojan</span>
                  <span class="badge-pill">Shadowsocks</span>
                  <span class="badge-pill">Reality</span>
                  <span class="badge-pill">gRPC</span>
                </div>
              </div>
            </div>

            <div class="location-card-right">
              <div class="quick-stats-row">
                <div class="quick-stat">
                  <span class="qs-label">PORT</span>
                  <strong class="qs-value" id="homePort">--</strong>
                </div>
                <div class="quick-stat">
                  <span class="qs-label">UPTIME</span>
                  <strong class="qs-value" id="homeUptime">--</strong>
                </div>
              </div>
              <a href="#/nodes" class="btn-view-nodes glass-btn">
                <span>Explore Configs</span>
                <span class="arrow">&rarr;</span>
              </a>
            </div>
          </div>
        </section>

        <!-- Features Bar at Bottom -->
        <section class="features-bar-section">
          <div class="features-bar-card glass-panel">
            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">High Speed</div>
                <div class="feat-sub">Optimized for 4K streaming</div>
              </div>
            </div>

            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">Secure &amp; Private</div>
                <div class="feat-sub">Zero logs, full encryption</div>
              </div>
            </div>

            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">Multiplexed Port</div>
                <div class="feat-sub">All protocols over 1 port</div>
              </div>
            </div>

            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">100% Free</div>
                <div class="feat-sub">By Reza Panel</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ================= VIEW: USAGE (TRAFFIC METER) ================= -->
      <div id="viewUsage" class="view-page">
        <section class="subs-container-card glass-panel bku">
          <div class="section-top-row">
            <div class="section-title-wrap">
              <span class="red-bar-indicator"></span>
              <h2 class="section-heading">Traffic Usage</h2>
            </div>
            <div class="server-status-tag bku-live" title="Live speed (all configs)">
              <span class="status-dot"></span>
              <span>&uarr; <b id="bkuLiveUp">0 B/s</b> &nbsp; &darr; <b id="bkuLiveDown">0 B/s</b></span>
            </div>
          </div>
          <p class="subs-caption">
            Data passing through your configs (upload + download). The month resets at 00:00 UTC on the 1st, like Replit's meter.
          </p>

          <div class="bku-limit" id="bkuLimit" hidden>
            <div class="bku-limit-top">
              <span id="bkuLimitText">&ndash;</span>
              <span id="bkuLimitPct">&ndash;</span>
            </div>
            <div class="bku-bar"><div class="bku-bar-fill" id="bkuBar"></div></div>
            <div class="bku-limit-msg" id="bkuLimitMsg"></div>
          </div>

          <div class="bku-cards">
            <div class="bku-card glass-panel">
              <div class="bku-card-label">Today <span class="bku-muted">(UTC)</span></div>
              <div class="bku-card-total" id="bkuDayTotal">&ndash;</div>
              <div class="bku-card-split"><span>&uarr; <b id="bkuDayUp">&ndash;</b></span><span>&darr; <b id="bkuDayDown">&ndash;</b></span></div>
            </div>
            <div class="bku-card glass-panel">
              <div class="bku-card-label">This month <span class="bku-muted" id="bkuMonthKey"></span></div>
              <div class="bku-card-total" id="bkuMonthTotal">&ndash;</div>
              <div class="bku-card-split"><span>&uarr; <b id="bkuMonthUp">&ndash;</b></span><span>&darr; <b id="bkuMonthDown">&ndash;</b></span></div>
            </div>
            <div class="bku-card glass-panel">
              <div class="bku-card-label">All time</div>
              <div class="bku-card-total" id="bkuAllTotal">&ndash;</div>
              <div class="bku-card-split"><span>&uarr; <b id="bkuAllUp">&ndash;</b></span><span>&darr; <b id="bkuAllDown">&ndash;</b></span></div>
            </div>
          </div>

          <div class="bku-table-wrap glass-panel">
            <table class="bku-table">
              <thead>
                <tr><th>Config</th><th>Live</th><th>Today</th><th>Month &uarr;</th><th>Month &darr;</th><th>Month total</th><th>All time</th></tr>
              </thead>
              <tbody id="bkuRows"></tbody>
              <tfoot id="bkuFoot"></tfoot>
            </table>
          </div>

          <div class="bku-note">
            <b>Estimate only.</b> Counted inside the panel (all config traffic, both directions). Replit's <b>Account &rarr; Usage</b> page is the real meter.
            Saved in the data folder: it survives restarts but resets when you <b>Publish</b> again &mdash; use &ldquo;Sync&rdquo; to match Replit's number.
            <div class="bku-fa" dir="rtl">این عدد تخمینیه؛ عدد واقعی رو توی صفحه‌ی Usage حساب Replit ببین. با هر Publish دوباره صفر میشه.</div>
          </div>

          <div class="bku-actions">
            <div class="bku-sync">
              <span>Sync this month with Replit:</span>
              <input id="bkuSyncGb" type="number" min="0" step="0.01" inputmode="decimal" placeholder="GiB used" aria-label="GiB used this month">
              <button type="button" id="bkuSyncBtn" class="bku-btn glass-btn">Set</button>
            </div>
            <button type="button" id="bkuResetBtn" class="bku-btn bku-btn-soft glass-btn">Reset counter</button>
          </div>
          <div class="bku-foot-meta" id="bkuMeta"></div>
        </section>
      </div>

      <!-- ================= VIEW 2: SUB (SUBSCRIPTION LINKS) ================= -->
      <div id="viewSubs" class="view-page">
        <section class="subs-container-card glass-panel">
          <div class="section-top-row">
            <div class="section-title-wrap">
              <span class="red-bar-indicator"></span>
              <h2 class="section-heading">Subscription Links</h2>
            </div>
            <div class="server-status-tag">
              <span class="status-dot"></span>
              <span id="statEngines">sing-box</span>
            </div>
          </div>
          <p class="subs-caption">
            Import all server nodes into v2rayN, v2rayNG, Hiddify, Clash, Streisand, or Sing-box.
          </p>

          <!-- Protocol Mode Selector -->
          <div class="proto-selector-wrap">
            <span class="proto-label">Subscription Protocol:</span>
            <div class="proto-toggle-group glass-panel">
              <button type="button" id="btnProtoHttp" class="proto-btn active" title="Best for v2rayN (Windows), Hiddify, and raw IP:port">
                <span class="proto-dot"></span>
                HTTP (v2rayN / Windows)
              </button>
              <button type="button" id="btnProtoHttps" class="proto-btn" title="For SSL reverse proxy or custom domain">
                <span class="proto-dot"></span>
                HTTPS (SSL Proxy)
              </button>
            </div>
          </div>

          <!-- Client Compatibility Notice Banner -->
          <div class="v2rayng-notice-banner glass-panel">
            <div class="notice-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
            </div>
            <div class="notice-content">
              <strong>Android v2rayNG:</strong> Use <strong>HTTPS sub</strong> if HTTP update fails (Android blocks cleartext HTTP by default). For v2rayN on Windows with raw IP:port, use <strong>HTTP</strong>.
            </div>
          </div>

          <!-- Server Metrics Bar -->
          <div class="server-metrics-strip">
            <div class="metric-box glass-panel">
              <span class="metric-label">Location</span>
              <strong class="metric-val" id="statLocation">Detecting...</strong>
            </div>
            <div class="metric-box glass-panel">
              <span class="metric-label">Port</span>
              <strong class="metric-val" id="statPort">--</strong>
            </div>
            <div class="metric-box glass-panel">
              <span class="metric-label">Host / IP</span>
              <strong class="metric-val" id="statHost">--</strong>
            </div>
            <div class="metric-box glass-panel">
              <span class="metric-label">Uptime</span>
              <strong class="metric-val" id="statUptime">--</strong>
            </div>
          </div>

          <!-- Subscriptions List -->
          <div class="sub-items-list">
            <!-- 1. Main Compat Sub -->
            <div class="sub-row-card glass-panel">
     
