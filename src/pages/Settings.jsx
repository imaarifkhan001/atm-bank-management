import React from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdSettings, MdSecurity, MdNotifications, MdPalette } from 'react-icons/md';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';

const Settings = () => {
  const { 
    autoLogoutEnabled, 
    setAutoLogoutEnabled, 
    idleTimeoutMins, 
    setIdleTimeoutMins 
  } = useAuth();
  
  const { isDark, toggleTheme } = useTheme();

  const handleTimeoutChange = (e) => {
    const mins = parseInt(e.target.value, 10);
    setIdleTimeoutMins(mins);
    toast.info(`Inactivity timeout updated to ${mins} minutes.`);
  };

  const handleAutoLogoutToggle = (e) => {
    setAutoLogoutEnabled(e.target.checked);
    toast.info(`Auto-logout security ${e.target.checked ? 'enabled' : 'disabled'}.`);
  };

  return (
    <>
      <style>
        {`
          .settings-wrapper {
            max-width: 700px;
            margin: 20px auto;
            display: flex;
            flex-direction: column;
            gap: 24px;
          }

          .settings-card {
            padding: 30px;
          }

          .settings-title {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 18px;
            font-weight: 700;
            margin-bottom: 20px;
            padding-bottom: 8px;
            border-bottom: 1px solid var(--border-glass);
            color: var(--primary);
          }

          .setting-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 16px 0;
            border-bottom: 1px solid var(--border-glass);
          }

          .setting-row:last-child {
            border-bottom: none;
          }

          .setting-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
            max-width: 70%;
          }

          .setting-label {
            font-size: 15px;
            font-weight: 600;
            color: var(--text-primary);
          }

          .setting-desc {
            font-size: 13px;
            color: var(--text-secondary);
            line-height: 1.4;
          }

          .setting-control {
            display: flex;
            align-items: center;
          }

          /* Modern Toggle Switch */
          .switch {
            position: relative;
            display: inline-block;
            width: 50px;
            height: 26px;
          }

          .switch input {
            opacity: 0;
            width: 0;
            height: 0;
          }

          .slider {
            position: absolute;
            cursor: pointer;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: var(--text-tertiary);
            transition: .4s;
            border-radius: 34px;
          }

          .slider:before {
            position: absolute;
            content: "";
            height: 20px;
            width: 20px;
            left: 3px;
            bottom: 3px;
            background-color: white;
            transition: .4s;
            border-radius: 50%;
          }

          input:checked + .slider {
            background-color: var(--primary);
          }

          input:focus + .slider {
            box-shadow: 0 0 1px var(--primary);
          }

          input:checked + .slider:before {
            transform: translateX(24px);
          }

          /* Select timing dropdown */
          .settings-select {
            padding: 8px 12px;
            border-radius: var(--border-radius-md);
            border: 1px solid var(--border-glass);
            background: var(--bg-tertiary);
            color: var(--text-primary);
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
          }
        `}
      </style>

      <motion.div 
        className="settings-wrapper"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Security Settings */}
        <div className="settings-card glass-panel">
          <h3 className="settings-title">
            <MdSecurity />
            <span>Terminal Security</span>
          </h3>

          {/* Toggle Auto-Logout */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Automatic Inactivity Logout</span>
              <span className="setting-desc">Log out of the ATM banking portal automatically if there is no keyboard, mouse or touch activity detected.</span>
            </div>
            <div className="setting-control">
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={autoLogoutEnabled} 
                  onChange={handleAutoLogoutToggle}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          {/* Timing Selector */}
          <div className="setting-row" style={{ opacity: autoLogoutEnabled ? 1 : 0.5 }}>
            <div className="setting-info">
              <span className="setting-label">Inactivity Duration Timeout</span>
              <span className="setting-desc">Adjust the session inactivity window. Shorter periods are recommended for public networks.</span>
            </div>
            <div className="setting-control">
              <select 
                className="settings-select"
                value={idleTimeoutMins}
                onChange={handleTimeoutChange}
                disabled={!autoLogoutEnabled}
              >
                <option value="2">2 Minutes</option>
                <option value="5">5 Minutes</option>
                <option value="10">10 Minutes</option>
                <option value="15">15 Minutes</option>
              </select>
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="settings-card glass-panel">
          <h3 className="settings-title">
            <MdPalette />
            <span>Appearance & Theme</span>
          </h3>

          {/* Dark Mode */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Dark Mode Theme</span>
              <span className="setting-desc">Switch between clean Light mode and high-contrast Slate Dark mode. Settings are persisted locally.</span>
            </div>
            <div className="setting-control">
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={isDark} 
                  onChange={toggleTheme}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-card glass-panel">
          <h3 className="settings-title">
            <MdNotifications />
            <span>Alert Preferences</span>
          </h3>

          {/* SMS Notifications */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Transaction Alerts (SMS)</span>
              <span className="setting-desc">Receive real-time transactional summaries via your registered mobile number for extra assurance.</span>
            </div>
            <div className="setting-control">
              <label className="switch">
                <input type="checkbox" defaultChecked={true} />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          {/* Email Notifications */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Monthly PDF Statements</span>
              <span className="setting-desc">Receive a compiled PDF ledger breakdown straight to your mailbox at the end of each fiscal month.</span>
            </div>
            <div className="setting-control">
              <label className="switch">
                <input type="checkbox" defaultChecked={false} />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Settings;
