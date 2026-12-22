import React from 'react';
import { useRPG } from '../core/RPGControl';
import styles from './WorldSection.module.css';
import { AutoGrowingTextArea, ToggleSwitch, AccordionArrow } from '../utils';
import { LockIcon } from '../Icons';

export default function WorldSection() {
  const {
    trackerData,
    updateTrackerData,
    patchWorldField,
    promptSettings,
    wiTriggers,
    updateWiTriggers,
    uiState,
    updateUiState
  } = useRPG();

  const worldState = trackerData.worldState || { date: '', time: '', location: '', weather: '', events: [] };
  const worldStateLocks = trackerData.worldStateLocks || { date: false, time: false, location: false, weather: false };
  const events = Array.isArray(worldState.events) ? worldState.events : [];
  const triggerList = Array.isArray(wiTriggers) ? wiTriggers : [];

  const isTriggersOpen = uiState?.worldTriggersCollapsed !== true;
  const isEventsOpen = uiState?.worldEventsCollapsed !== true;

  const toggleTriggersOpen = () => {
    updateUiState({ worldTriggersCollapsed: isTriggersOpen });
  };

  const toggleEventsOpen = () => {
    updateUiState({ worldEventsCollapsed: isEventsOpen });
  };

  const handleAddTrigger = () => {
    const next = [
      ...triggerList,
      { id: `wi_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, enabled: true, keywords: '' }
    ];
    updateWiTriggers(next);
    if (!isTriggersOpen) {
      updateUiState({ worldTriggersCollapsed: false });
    }
  };

  const handleTriggerChange = (index, updates) => {
    const next = triggerList.map((item, idx) => (idx === index ? { ...item, ...updates } : item));
    updateWiTriggers(next);
  };

  const handleDeleteTrigger = (index) => {
    updateWiTriggers(triggerList.filter((_, idx) => idx !== index));
  };

  const guidePrompts = promptSettings?.guidePrompts || trackerData?.guidePrompts || [];
  const isEnabled = (id) => {
    const guide = guidePrompts.find(g => g.id === id);
    return guide ? guide.enabled : true;
  };

  const safeStr = (val) => {
    if (val === undefined || val === null) return '';
    if (typeof val === 'object') {
      if (val.name) return String(val.name);
      if (val.desc) return String(val.desc);
      if (val.status) return String(val.status);
      return '';
    }
    const str = String(val);
    if (str === '[object Object]') return '';
    return str;
  };

  const handleUpdate = (updates) => {
    if (updateTrackerData) {
      updateTrackerData({
        ...trackerData,
        worldState: { ...worldState, ...updates }
      });
    }
  };

  const handleToggleLock = (key) => {
    if (updateTrackerData) {
      updateTrackerData({
        ...trackerData,
        worldStateLocks: {
          ...worldStateLocks,
          [key]: !worldStateLocks[key]
        }
      });
    }
  };

  const handleAddEvent = () => {
    const newEvent = { id: `event_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, name: '', desc: '' };
    if (patchWorldField) {
      patchWorldField(['events'], [...events, newEvent]);
    } else {
      handleUpdate({ events: [...events, newEvent] });
    }
    if (!isEventsOpen) {
      updateUiState({ worldEventsCollapsed: false });
    }
  };

  const handleEventChange = (index, key, value) => {
    if (patchWorldField) {
      patchWorldField(['events', index, key], value);
    } else {
      const newEvents = [...events];
      newEvents[index] = { ...newEvents[index], [key]: value };
      handleUpdate({ events: newEvents });
    }
  };

  const handleDeleteEvent = (index) => {
    const newEvents = events.filter((_, i) => i !== index);
    if (patchWorldField) {
      patchWorldField(['events'], newEvents);
    } else {
      handleUpdate({ events: newEvents });
    }
  };

  return (
    <div className={styles.container}>
      {/* World State Section */}
      <div>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>World State</span>
        </div>

        <div className={styles.stateGrid}>
          {isEnabled('world_date') && (
            <div className={styles.rowField}>
              <LockIcon
                isLocked={worldStateLocks.date}
                onClick={() => handleToggleLock('date')}
              />
              <span className={styles.fieldLabel}>Date</span>
              <AutoGrowingTextArea
                value={safeStr(worldState.date)}
                onChange={(val) => patchWorldField(['date'], val)}
                className={styles.stateTextarea}
                disabled={worldStateLocks.date}
                placeholder=""
              />
            </div>
          )}

          {isEnabled('world_time') && (
            <div className={styles.rowField}>
              <LockIcon
                isLocked={worldStateLocks.time}
                onClick={() => handleToggleLock('time')}
              />
              <span className={styles.fieldLabel}>Time</span>
              <AutoGrowingTextArea
                value={safeStr(worldState.time)}
                onChange={(val) => patchWorldField(['time'], val)}
                className={styles.stateTextarea}
                disabled={worldStateLocks.time}
                placeholder=""
              />
            </div>
          )}

          {isEnabled('world_weather') && (
            <div className={styles.rowField}>
              <LockIcon
                isLocked={worldStateLocks.weather}
                onClick={() => handleToggleLock('weather')}
              />
              <span className={styles.fieldLabel}>Weather</span>
              <AutoGrowingTextArea
                value={safeStr(worldState.weather)}
                onChange={(val) => patchWorldField(['weather'], val)}
                className={styles.stateTextarea}
                disabled={worldStateLocks.weather}
                placeholder=""
              />
            </div>
          )}

          {isEnabled('world_location') && (
            <div className={styles.rowField}>
              <LockIcon
                isLocked={worldStateLocks.location}
                onClick={() => handleToggleLock('location')}
              />
              <span className={styles.fieldLabel}>Location</span>
              <AutoGrowingTextArea
                value={safeStr(worldState.location)}
                onChange={(val) => patchWorldField(['location'], val)}
                className={styles.stateTextarea}
                disabled={worldStateLocks.location}
                placeholder=""
              />
            </div>
          )}
        </div>
      </div>

      {/* World Info Triggers Section */}
      <div className={styles.eventsSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.collapsibleHeaderLeft} onClick={toggleTriggersOpen}>
            <AccordionArrow isExpanded={isTriggersOpen} />
            <span className={styles.eventsSectionTitle}>World Info Triggers</span>
          </div>
          <button type="button" className="rpg-btn-sm" onClick={handleAddTrigger}>
            + Add Trigger
          </button>
        </div>

        {isTriggersOpen && (
          <div className={styles.eventsList}>
            {triggerList.length === 0 ? (
              <p className="rpg-empty-text">No World Info triggers.</p>
            ) : (
              triggerList.map((trig, idx) => (
                <div key={trig.id || idx} className={styles.eventBlock}>
                  <div className={styles.eventHeaderRow}>
                    <ToggleSwitch
                      checked={Boolean(trig.enabled)}
                      onChange={(checked) => handleTriggerChange(idx, { enabled: checked })}
                      title="Include keywords in World Info scan"
                    />
                    <button
                      type="button"
                      className="rpg-btn-del-text"
                      onClick={() => handleDeleteTrigger(idx)}
                      title="Remove Trigger"
                    >
                      ×
                    </button>
                  </div>

                  <AutoGrowingTextArea
                    className={styles.eventDescTextarea}
                    value={trig.keywords || ''}
                    onChange={(text) => handleTriggerChange(idx, { keywords: text })}
                    placeholder="Trigger keywords..."
                  />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* World Events Section */}
      {isEnabled('world_events') && (
        <div className={styles.eventsSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.collapsibleHeaderLeft} onClick={toggleEventsOpen}>
              <AccordionArrow isExpanded={isEventsOpen} />
              <span className={styles.eventsSectionTitle}>World Events</span>
            </div>
            <button type="button" className="rpg-btn-sm" onClick={handleAddEvent}>
              + Add Event
            </button>
          </div>

          {isEventsOpen && (
            <div className={styles.eventsList}>
              {events.length === 0 ? (
                <p className="rpg-empty-text">No recorded events.</p>
              ) : (
                events.map((evtObj, idx) => {
                  return (
                    <div key={evtObj.id || idx} className={styles.eventBlock}>
                      <div className={styles.eventHeaderRow}>
                        <span className={styles.eventNumber}>Event {idx + 1}</span>
                        <button
                          type="button"
                          className="rpg-btn-del-text"
                          onClick={() => handleDeleteEvent(idx)}
                          title="Remove Event"
                        >
                          ×
                        </button>
                      </div>

                      <input
                        type="text"
                        className={styles.eventTitleInput}
                        value={evtObj.name || ''}
                        onChange={(e) => handleEventChange(idx, 'name', e.target.value)}
                        placeholder="Event Title..."
                      />

                      <AutoGrowingTextArea
                        className={styles.eventDescTextarea}
                        value={evtObj.desc || ''}
                        onChange={(text) => handleEventChange(idx, 'desc', text)}
                        placeholder="Describe event..."
                      />
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}