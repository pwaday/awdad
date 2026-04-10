import { subDays, addHours } from 'date-fns';

export interface SensorDataPoint {
  timestamp: number; // unix ms
  moisture: number;
  pH: number;
  waterQuality: number;
}

function generateSensorData(): SensorDataPoint[] {
  const data: SensorDataPoint[] = [];
  const now = new Date();
  const startDate = subDays(now, 30);

  // Configuration for the sawtooth moisture pattern
  // Watering events occur roughly every 2-3 days
  const wateringIntervalHours = 60; // ~2.5 days
  let moisture = 68;
  let pH = 6.8;
  let waterQuality = 82;
  let hoursSinceWatering = 0;

  // Generate data points at 4-hour intervals over 30 days = ~180 data points
  const totalHours = 30 * 24;
  const intervalHours = 4;

  for (let h = 0; h <= totalHours; h += intervalHours) {
    const timestamp = addHours(startDate, h).getTime();
    hoursSinceWatering += intervalHours;

    // Moisture: sawtooth pattern
    // Gradually decrease, then jump up when "watering" occurs
    moisture -= (1.5 + Math.random() * 1.0); // decrease ~1.5-2.5 per 4-hour interval

    // Trigger "watering" when moisture gets low or at regular intervals
    if (moisture <= 28 + Math.random() * 10 || hoursSinceWatering >= wateringIntervalHours) {
      moisture = 60 + Math.random() * 12; // jump to 60-72
      hoursSinceWatering = 0;
    }

    // Clamp moisture
    moisture = Math.max(15, Math.min(85, moisture));

    // pH: gentle random walk within 5.8-7.8
    pH += (Math.random() - 0.5) * 0.15;
    pH = Math.max(5.8, Math.min(7.8, pH));

    // Water quality: mostly stable, occasional dips
    const qualityDrift = (Math.random() - 0.5) * 2;
    const occasionalDip = Math.random() < 0.03 ? -(10 + Math.random() * 15) : 0;
    waterQuality += qualityDrift + occasionalDip;

    // Recover from dips
    if (waterQuality < 60) {
      waterQuality += 1.5;
    }
    waterQuality = Math.max(40, Math.min(98, waterQuality));

    data.push({
      timestamp,
      moisture: Math.round(moisture * 10) / 10,
      pH: Math.round(pH * 100) / 100,
      waterQuality: Math.round(waterQuality * 10) / 10,
    });
  }

  return data;
}

export const mockSensorData: SensorDataPoint[] = generateSensorData();

// Helper to get data for a specific time range
export function getSensorDataForRange(days: number): SensorDataPoint[] {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return mockSensorData.filter((d) => d.timestamp >= cutoff);
}

// Get the most recent data point
export function getLatestSensorData(): SensorDataPoint | undefined {
  return mockSensorData[mockSensorData.length - 1];
}

export default mockSensorData;
