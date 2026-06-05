<template>
  <footer class="footer">
    <div class="footer-glow glow-1"></div>
    <div class="footer-glow glow-2"></div>

    <div class="footer-top-line"></div>

    <div class="footer-content">
      <div class="footer-brand">
        <h2>SHADOWVAULT</h2>
        <p class="tagline">
          Marketplace for digital shadows. Fast deals, clean style, premium
          vibe.
        </p>

        <div class="socials">
          <a
            href="https://t.me/Bream0"
            target="_blank"
            rel="noopener noreferrer"
          >
            TG
          </a>

          <a
            href="https://discord.gg/HPHRP7CC"
            target="_blank"
            rel="noopener noreferrer"
          >
            DC
          </a>

          <a
            href="https://youtu.be/dQw4w9WgXcQ?si=GPYER1IOR9-BD4Vw"
            target="_blank"
            rel="noopener noreferrer"
          >
            YT
          </a>
        </div>
      </div>

      <div class="footer-column">
        <h4>Navigation</h4>
        <router-link to="/">Market</router-link>
        <router-link to="/trade">Trade</router-link>
        <router-link to="/inventory">Inventory</router-link>
        <router-link to="/faq">FAQ</router-link>
      </div>

      <div class="footer-column">
        <h4>Legal</h4>
        <a href="../">Privacy Policy</a>
        <a href="../">Terms of Use</a>
        <a href="../">Refund Rules</a>
        <a href="../">Cookie Policy</a>
      </div>

      <div class="footer-stats">
        <h4>Live Stats</h4>

        <div class="stat-card">
          <span>Users Online</span>
          <strong>2,491</strong>
        </div>

        <div class="stat-card">
          <span>Deals Today</span>
          <strong>14,882</strong>
        </div>

        <div class="stat-card">
          <span>Uptime</span>
          <strong>99.99%</strong>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 shadowvault.com — All rights reserved</p>

      <div class="payments">
        <span>MIR</span>
        <span>VISA</span>
        <span>Mastercard</span>
        <span>BTC</span>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      circle at top left,
      rgba(255, 170, 0, 0.08),
      transparent 30%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(255, 170, 0, 0.06),
      transparent 35%
    ),
    #070707;
  border-top: 1px solid #1b1b1b;
  padding-top: 30px;
  color: #aaa;
}

.footer-top-line {
  height: 2px;
  width: 100%;
  background: linear-gradient(90deg, transparent, #ffae00, transparent);
  margin-bottom: 45px;
}

.footer-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  background: #ffae00;
  filter: blur(140px);
  opacity: 0.07;
  border-radius: 50%;
  pointer-events: none;
}

.glow-1 {
  top: -100px;
  left: -100px;
}

.glow-2 {
  right: -100px;
  bottom: -100px;
}

.footer-content {
  width: 94%;
  margin: auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
  gap: 40px;
}

.footer-brand h2 {
  color: white;
  font-size: 30px;
  margin-bottom: 14px;
  letter-spacing: 2px;
}

.tagline {
  color: #666;
  line-height: 1.7;
  max-width: 320px;
  margin-bottom: 25px;
}

.socials {
  display: flex;
  gap: 12px;
}

.socials a {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  text-decoration: none;
  color: #fff;
  background: #111;
  border: 1px solid #222;
  transition: 0.25s;
}

.socials a:hover {
  background: #ffae00;
  color: #000;
  transform: translateY(-4px);
}

.footer-column h4,
.footer-stats h4 {
  color: white;
  margin-bottom: 18px;
  font-size: 16px;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-column a {
  text-decoration: none;
  color: #777;
  transition: 0.25s;
}

.footer-column a:hover {
  color: #ffae00;
  transform: translateX(5px);
}

.footer-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-card {
  padding: 14px;
  border-radius: 14px;
  background: linear-gradient(180deg, #111, #0b0b0b);
  border: 1px solid #1f1f1f;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-card span {
  color: #666;
}

.stat-card strong {
  color: #ffae00;
  font-size: 18px;
}

.footer-bottom {
  margin-top: 50px;
  border-top: 1px solid #1a1a1a;
  padding: 22px 3%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.footer-bottom p {
  color: #555;
}

.payments {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.payments span {
  padding: 8px 14px;
  border-radius: 10px;
  background: #111;
  border: 1px solid #222;
  color: #888;
  font-size: 13px;
}

.payments span:hover {
  color: #ffae00;
  border-color: #ffae00;
}

@media (max-width: 1100px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 500px) {
  .footer-content {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
