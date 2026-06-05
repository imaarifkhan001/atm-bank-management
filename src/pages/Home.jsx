import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MdSecurity, 
  MdCompareArrows, 
  MdTimeline, 
  MdAccountBalance, 
  MdDevices,
  MdFlashOn 
} from 'react-icons/md';
import ThemeToggle from '../components/ThemeToggle';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <>
      <style>
        {`
          .home-page {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            background: radial-gradient(circle at 10% 20%, var(--bg-tertiary) 0%, var(--bg-primary) 90%);
          }

          .home-header {
            max-width: 1200px;
            width: 100%;
            margin: 0 auto;
            padding: 20px 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .home-logo {
            font-size: 24px;
            font-weight: 800;
            letter-spacing: 0.5px;
          }

          .home-nav {
            display: flex;
            align-items: center;
            gap: 20px;
          }

          .home-hero {
            max-width: 1200px;
            width: 100%;
            margin: 0 auto;
            padding: 80px 24px;
            flex: 1;
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            align-items: center;
            gap: 60px;
          }

          .hero-content h2 {
            font-size: 56px;
            font-weight: 800;
            line-height: 1.1;
            margin-bottom: 24px;
          }

          .hero-content p {
            font-size: 18px;
            color: var(--text-secondary);
            line-height: 1.6;
            margin-bottom: 40px;
            max-width: 540px;
          }

          .hero-ctas {
            display: flex;
            gap: 16px;
          }

          .hero-illustration {
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .card-blob {
            position: absolute;
            width: 300px;
            height: 300px;
            background: linear-gradient(135deg, var(--primary-glow), var(--accent-light));
            border-radius: 50%;
            filter: blur(40px);
            z-index: 0;
            animation: pulse-soft 8s infinite alternate;
          }

          .promo-card {
            width: 320px;
            height: 200px;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            border-radius: var(--border-radius-lg);
            padding: 24px;
            color: white;
            box-shadow: 0 20px 40px rgba(37, 99, 235, 0.3);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            z-index: 1;
            transform: rotate(-5deg);
            border: 1px solid rgba(255, 255, 255, 0.15);
          }

          .promo-card-chip {
            width: 45px;
            height: 35px;
            background: linear-gradient(135deg, #f59e0b, #d97706);
            border-radius: 6px;
          }

          .promo-card-number {
            font-size: 20px;
            font-family: var(--font-secondary);
            letter-spacing: 2.5px;
            margin: 20px 0;
          }

          .promo-card-footer {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
          }

          .features-section {
            background: var(--bg-secondary);
            border-top: 1px solid var(--border-glass);
            border-bottom: 1px solid var(--border-glass);
            padding: 100px 24px;
          }

          .section-container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .section-header {
            text-align: center;
            margin-bottom: 60px;
          }

          .section-header h3 {
            font-size: 36px;
            font-weight: 700;
            margin-bottom: 16px;
          }

          .section-header p {
            color: var(--text-secondary);
            font-size: 16px;
            max-width: 600px;
            margin: 0 auto;
          }

          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 30px;
          }

          .feature-card {
            padding: 40px 30px;
          }

          .feature-icon-box {
            width: 60px;
            height: 60px;
            border-radius: 16px;
            background: var(--primary-light);
            color: var(--primary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            margin-bottom: 24px;
          }

          .feature-card h4 {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 12px;
          }

          .feature-card p {
            color: var(--text-secondary);
            line-height: 1.6;
            font-size: 15px;
          }

          .stats-section {
            padding: 80px 24px;
            max-width: 1200px;
            width: 100%;
            margin: 0 auto;
          }

          .home-stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 40px;
            text-align: center;
          }

          .stat-item h5 {
            font-size: 48px;
            font-weight: 800;
            color: var(--primary);
            margin-bottom: 8px;
          }

          .stat-item p {
            font-size: 14px;
            color: var(--text-secondary);
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .home-footer {
            border-top: 1px solid var(--border-glass);
            padding: 40px 24px;
            background: var(--bg-tertiary);
            text-align: center;
          }

          .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
          }

          .footer-links {
            display: flex;
            gap: 24px;
            color: var(--text-secondary);
            font-size: 14px;
          }

          @media (max-width: 992px) {
            .home-hero {
              grid-template-columns: 1fr;
              text-align: center;
              padding: 40px 24px;
              gap: 40px;
            }
            .hero-content p {
              margin-left: auto;
              margin-right: auto;
            }
            .hero-ctas {
              justify-content: center;
            }
            .hero-illustration {
              order: -1;
              height: 250px;
            }
            .promo-card {
              transform: none;
            }
          }
          @media (max-width: 576px) {
            .hero-content h2 {
              font-size: 40px;
            }
            .hero-ctas {
              flex-direction: column;
              width: 100%;
              max-width: 320px;
              margin: 0 auto;
            }
            .footer-content {
              flex-direction: column;
            }
          }
        `}
      </style>

      <div className="home-page">
        {/* Header */}
        <header className="home-header">
          <div className="home-logo">
            <span style={{ color: 'var(--primary)' }}>APEX</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '400' }}>BANK</span>
          </div>
          <div className="home-nav">
            <ThemeToggle />
            <Link to="/login" style={{ fontWeight: '600', color: 'var(--text-primary)' }}>Sign In</Link>
            <Link to="/register" className="gradient-btn" style={{ padding: '8px 18px', borderRadius: 'var(--border-radius-sm)' }}>
              Open Account
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="home-hero">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Banking Redefined <br /><span className="gradient-text">Secure. Swift. Seamless.</span></h2>
            <p>Experience the future of personal banking with Apex. Our modern, glassmorphic ATM management system lets you monitor balances, deposit, withdraw, and transfer funds with enterprise-grade protection.</p>
            <div className="hero-ctas">
              <Link to="/login" className="gradient-btn">Access ATM Terminal</Link>
              <Link 
                to="/register" 
                style={{ 
                  padding: '12px 24px', 
                  border: '1px solid var(--border-glass-hover)', 
                  borderRadius: 'var(--border-radius-md)', 
                  fontWeight: '600', 
                  background: 'var(--bg-glass)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Join Apex Bank
              </Link>
            </div>
          </motion.div>

          <motion.div 
            className="hero-illustration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="card-blob"></div>
            <div className="promo-card float-element">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '800', letterSpacing: '1px' }}>APEX GOLD</span>
                  <span style={{ fontStyle: 'italic', fontWeight: '500' }}>debit</span>
                </div>
                <div className="promo-card-number">•••• •••• •••• 9812</div>
              </div>
              <div className="promo-card-footer">
                <div>
                  <div style={{ fontSize: '9px', opacity: 0.7, textTransform: 'uppercase' }}>Card Holder</div>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>EXECUTIVE CUSTOMER</div>
                </div>
                <div className="promo-card-chip"></div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="section-container">
            <div className="section-header">
              <h3>Fintech-Grade Features</h3>
              <p>Apex Bank provides the ultimate combination of traditional security and cutting-edge design.</p>
            </div>

            <motion.div 
              className="features-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <motion.div className="feature-card glass-panel glass-panel-hover" variants={itemVariants}>
                <div className="feature-icon-box">
                  <MdSecurity />
                </div>
                <h4>Fortified Protection</h4>
                <p>We leverage Firebase Authentication and granular Firestore security rules to safeguard your balances and credentials.</p>
              </motion.div>

              <motion.div className="feature-card glass-panel glass-panel-hover" variants={itemVariants}>
                <div className="feature-icon-box" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
                  <MdCompareArrows />
                </div>
                <h4>Instant Fund Transfer</h4>
                <p>Execute peer-to-peer transfers inside unified Firestore Transactions to ensure zero-latency balance handshakes.</p>
              </motion.div>

              <motion.div className="feature-card glass-panel glass-panel-hover" variants={itemVariants}>
                <div className="feature-icon-box" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                  <MdTimeline />
                </div>
                <h4>Visual Analytics</h4>
                <p>Sync monthly deposit and withdrawal trends instantly inside custom Chart.js visual metrics directly on your dashboard.</p>
              </motion.div>

              <motion.div className="feature-card glass-panel glass-panel-hover" variants={itemVariants}>
                <div className="feature-icon-box" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
                  <MdFlashOn />
                </div>
                <h4>Auto Inactivity Logout</h4>
                <p>Safety is key. Our idle activity monitors automatically lock sessions if you step away from the keyboard.</p>
              </motion.div>

              <motion.div className="feature-card glass-panel glass-panel-hover" variants={itemVariants}>
                <div className="feature-icon-box">
                  <MdDevices />
                </div>
                <h4>Omnichannel Responsive</h4>
                <p>Engineered for fluid scaling across desktop screens, tablets, and handheld mobile views, without losing visual fidelity.</p>
              </motion.div>

              <motion.div className="feature-card glass-panel glass-panel-hover" variants={itemVariants}>
                <div className="feature-icon-box" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
                  <MdAccountBalance />
                </div>
                <h4>Opening Welcome Bonus</h4>
                <p>New accounts are automatically credited with ₹5,000.00 to demonstrate full-scale transaction actions right away.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="home-stats-grid">
            <div className="stat-item">
              <h5>₹45B+</h5>
              <p>Transactions Processed</p>
            </div>
            <div className="stat-item">
              <h5>10M+</h5>
              <p>Active Users</p>
            </div>
            <div className="stat-item">
              <h5>99.99%</h5>
              <p>ATM Core Uptime</p>
            </div>
            <div className="stat-item">
              <h5>&lt;1s</h5>
              <p>Settlement Time</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="home-footer">
          <div className="footer-content">
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              &copy; {new Date().getFullYear()} Apex Bank Ltd. All rights reserved.
            </span>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Security Guarantee</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Home;
