export const colors = {
  green: {
    primary: '#2D6A4F',
    light: '#52B788',
    lighter: '#95D5B2',
    bg: '#D8F3DC',
  },
  teal: {
    DEFAULT: '#1B9AAA',
    light: '#8ECAE6',
  },
  amber: {
    DEFAULT: '#E9C46A',
    light: '#F4E1A1',
  },
  danger: {
    DEFAULT: '#E63946',
    light: '#F4A3A8',
  },
  bg: '#FAFAF5',
  surface: '#FFFFFF',
  surfaceElevated: '#F0F0EA',
  text: {
    primary: '#1A1A2E',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
  },
} as const;

export const thresholds = {
  moisture: {
    critical: 20,
    low: 35,
    ideal: { min: 40, max: 70 },
    high: 85,
  },
  ph: {
    critical: { min: 5.0, max: 8.5 },
    warning: { min: 5.5, max: 8.0 },
    ideal: { min: 6.0, max: 7.5 },
  },
  waterQuality: {
    poor: 30,
    fair: 50,
    good: 70,
    excellent: 90,
  },
} as const;

export function getMoistureColor(value: number): string {
  if (value <= thresholds.moisture.critical) return colors.danger.DEFAULT;
  if (value <= thresholds.moisture.low) return colors.amber.DEFAULT;
  if (value <= thresholds.moisture.high) return colors.green.light;
  return colors.teal.DEFAULT;
}

export function getPHColor(value: number): string {
  if (value < thresholds.ph.critical.min || value > thresholds.ph.critical.max) return colors.danger.DEFAULT;
  if (value < thresholds.ph.warning.min || value > thresholds.ph.warning.max) return colors.amber.DEFAULT;
  return colors.green.light;
}

export function getQualityColor(value: number): string {
  if (value <= thresholds.waterQuality.poor) return colors.danger.DEFAULT;
  if (value <= thresholds.waterQuality.fair) return colors.amber.DEFAULT;
  if (value <= thresholds.waterQuality.good) return colors.green.light;
  return colors.green.primary;
}

export function getQualityLabel(value: number): string {
  if (value <= thresholds.waterQuality.poor) return 'Poor';
  if (value <= thresholds.waterQuality.fair) return 'Fair';
  if (value <= thresholds.waterQuality.good) return 'Good';
  return 'Excellent';
}
