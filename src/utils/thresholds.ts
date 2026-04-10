// Moisture thresholds (0-100 percentage)
export const MOISTURE_CRITICAL = 20;
export const MOISTURE_LOW = 35;
export const MOISTURE_IDEAL_MIN = 40;
export const MOISTURE_IDEAL_MAX = 70;
export const MOISTURE_HIGH = 85;

// pH thresholds (0-14 scale)
export const PH_CRITICAL_MIN = 5.0;
export const PH_CRITICAL_MAX = 8.5;
export const PH_IDEAL_MIN = 6.0;
export const PH_IDEAL_MAX = 7.5;

// Water quality thresholds (0-100 score)
export const QUALITY_POOR = 30;
export const QUALITY_FAIR = 50;
export const QUALITY_GOOD = 70;
export const QUALITY_EXCELLENT = 90;

export type MoistureStatus = 'critical' | 'low' | 'ideal' | 'high';
export type PHStatus = 'critical' | 'warning' | 'ideal';
export type QualityStatus = 'poor' | 'fair' | 'good' | 'excellent';

export function getMoistureStatus(value: number): MoistureStatus {
  if (value <= MOISTURE_CRITICAL) return 'critical';
  if (value <= MOISTURE_LOW) return 'low';
  if (value <= MOISTURE_IDEAL_MAX) return 'ideal';
  return 'high';
}

export function getPHStatus(value: number): PHStatus {
  if (value <= PH_CRITICAL_MIN || value >= PH_CRITICAL_MAX) return 'critical';
  if (value < PH_IDEAL_MIN || value > PH_IDEAL_MAX) return 'warning';
  return 'ideal';
}

export function getQualityStatus(value: number): QualityStatus {
  if (value < QUALITY_POOR) return 'poor';
  if (value < QUALITY_FAIR) return 'fair';
  if (value < QUALITY_GOOD) return 'good';
  return 'excellent';
}
