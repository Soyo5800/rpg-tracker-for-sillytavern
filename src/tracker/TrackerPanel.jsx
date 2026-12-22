import React, { useState } from 'react';
import { useRPG } from '../core/RPGControl';
import styles from './TrackerPanel.module.css';
import { CollapseArrowIcon, BrandIcon, PlayIcon } from '../Icons';

import StatusSection from './StatusSection';
import StatusEditor from '../editor/StatusEditor';
import AssetManagerModal from '../editor/AssetManagerModal';
import PromptEditor from '../editor/PromptEditor';
import SettingsEditor from '../editor/SettingsEditor';
import WorldSection from './WorldSection';
import FuncSection from './FuncSection';

export default function TrackerPanel() {
  const {
    settings,
    updateSettings,
    isChatConnected,
    uiState,
    updateUiState
  } = useRPG();

  const activeTab = uiState.activeTab || 'status';
  const setActiveTab = (tab) => updateUiState({ activeTab: tab });

  const [editorCharId, setEditorCharId] = useState(null);
  const [editorTab, setEditorTab] = useState('status');
  const [assetManagerCharId, setAssetManagerCharId] = useState(null);
  const [showPromptEditor, setShowPromptEditor] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const isPanelOpen = settings.isPanelOpen || false;
  const panelPosition = settings.panelPosition === 'right' ? 'right' : 'left';

  if (!isPanelOpen) {
    return null;
  }

  const handleClose = () => {
    updateSettings({ isPanelOpen: false });
  };

  const handleManualUpdateClick = async () => {
    if (isUpdating) return;
    if (!isChatConnected) {
      alert("Not connected to a chat room. Please connect to a chat room to use this feature.");
      return;
    }
    if (window.RPGBridge && typeof window.RPGBridge.triggerManualUpdate === 'function') {
      setIsUpdating(true);
      try {
        await window.RPGBridge.triggerManualUpdate();
      } catch (e) {
        console.error('[RPG Tracker] Manual update failed:', e);
        alert(`Manual update failed: ${e?.message || e}`);
      } finally {
        setIsUpdating(false);
      }
    }
  };

  return (
    <div className={`${styles.panelContainer} ${styles[panelPosition]}`}>
      <button
        type="button"
        className={`${styles.collapseButton} ${styles[panelPosition]}`}
        onClick={handleClose}
        title="Collapse Panel"
      >
        <CollapseArrowIcon
          className={styles.collapseIcon}
          direction={panelPosition}
        />
      </button>

      <div className={styles.panelInner}>
        <header className={styles.panelHeader}>
          <div className={styles.headerLeftArea}>
            <div className={styles.brand}>
              <BrandIcon className={styles.headerIcon} />
              <span className={styles.headerTitle}>RPG Tracker</span>
              <div
                className={`${styles.statusDot} ${isChatConnected ? styles.statusDotConnected : styles.statusDotDisconnected}`}
                title={isChatConnected ? "Connected to Chat" : "Disconnected"}
              />
            </div>
          </div>

          <div className={styles.headerRightArea}>
            <div className={styles.headerButtonRow}>
              <button
                type="button"
                className={`rpg-btn ${styles.headerBtn}`}
                onClick={handleManualUpdateClick}
                disabled={isUpdating}
                title="Trigger Manual Status Update"
              >
                <PlayIcon className={styles.headerBtnIcon} />
                <span>{isUpdating ? 'Updating...' : 'Update'}</span>
              </button>
              {/* Roll button for combat & dice checks will be placed here */}
            </div>
          </div>
        </header>

        <div className={styles.scrollContainer}>
          <div className={styles.contentWrapper}>
            <nav className="rpg-tab-nav">
              {['status', 'world', 'function'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`rpg-tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'status' && 'Status'}
                  {tab === 'world' && 'World'}
                  {tab === 'function' && 'Function'}
                </button>
              ))}
            </nav>

            <main className={styles.panelBody}>
              {activeTab === 'status' && (
                <StatusSection
                  onOpenEditor={(charId, tab = 'status') => {
                    setEditorCharId(charId);
                    setEditorTab(tab);
                  }}
                  onOpenAssetManager={(charId) => {
                    setAssetManagerCharId(charId);
                  }}
                />
              )}

              {activeTab === 'world' && (
                <WorldSection />
              )}

              {activeTab === 'function' && (
                <FuncSection
                  onOpenPromptSettings={() => setShowPromptEditor(true)}
                  onOpenSettings={() => setShowSettings(true)}
                />
              )}
            </main>
          </div>
        </div>
      </div>

      {editorCharId && (
        <StatusEditor
          charId={editorCharId}
          initialTab={editorTab}
          onClose={() => setEditorCharId(null)}
        />
      )}

      {assetManagerCharId && (
        <AssetManagerModal
          charId={assetManagerCharId}
          onClose={() => setAssetManagerCharId(null)}
        />
      )}

      {showPromptEditor && (
        <PromptEditor onClose={() => setShowPromptEditor(false)} />
      )}

      {showSettings && (
        <SettingsEditor onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}