import { subDays, subHours, subMinutes, setHours, setMinutes } from 'date-fns';
import type { HistoryEvent } from '../store/useHistoryStore';

const now = new Date();

function makeEvent(
  dayOffset: number,
  hour: number,
  minute: number,
  type: HistoryEvent['type'],
  title: string,
  description: string,
  metadata?: Record<string, unknown>
): HistoryEvent {
  const date = setMinutes(setHours(subDays(now, dayOffset), hour), minute);
  return {
    id: `mock-${dayOffset}-${hour}-${minute}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    title,
    description,
    timestamp: date,
    metadata,
  };
}

export const mockHistoryEvents: HistoryEvent[] = [
  // --- Day 0 (today) ---
  makeEvent(0, 8, 15, 'sensor', 'Daily Sensor Reading', 'Moisture: 62%, pH: 6.7, Water Quality: 84/100'),
  makeEvent(0, 7, 30, 'watering', 'Auto Watering', 'Dispensed 150ml of water. Moisture rose from 38% to 65%.', { amount: 150 }),

  // --- Day 1 ---
  makeEvent(1, 8, 10, 'sensor', 'Daily Sensor Reading', 'Moisture: 55%, pH: 6.8, Water Quality: 81/100'),
  makeEvent(1, 14, 22, 'system', 'Connection Restored', 'WiFi connection re-established after brief interruption.'),

  // --- Day 2 ---
  makeEvent(2, 8, 5, 'sensor', 'Daily Sensor Reading', 'Moisture: 48%, pH: 6.9, Water Quality: 83/100'),
  makeEvent(2, 18, 0, 'watering', 'Manual Watering', 'Dispensed 200ml of water. Moisture rose from 42% to 70%.', { amount: 200 }),

  // --- Day 3 ---
  makeEvent(3, 8, 12, 'sensor', 'Daily Sensor Reading', 'Moisture: 58%, pH: 6.6, Water Quality: 79/100'),
  makeEvent(3, 10, 45, 'alert', 'pH Level Warning', 'pH dropped to 5.8 which is below the ideal range (6.0-7.5). Monitor closely.'),

  // --- Day 4 ---
  makeEvent(4, 8, 8, 'sensor', 'Daily Sensor Reading', 'Moisture: 51%, pH: 6.2, Water Quality: 80/100'),
  makeEvent(4, 9, 30, 'watering', 'Auto Watering', 'Dispensed 175ml of water. Moisture rose from 35% to 62%.', { amount: 175 }),

  // --- Day 5 ---
  makeEvent(5, 8, 20, 'sensor', 'Daily Sensor Reading', 'Moisture: 44%, pH: 6.5, Water Quality: 82/100'),
  makeEvent(5, 12, 0, 'system', 'Weekly Summary Generated', 'Average moisture: 52%, waterings: 3, health score: 87/100.'),

  // --- Day 6 ---
  makeEvent(6, 8, 0, 'sensor', 'Daily Sensor Reading', 'Moisture: 60%, pH: 6.9, Water Quality: 85/100'),

  // --- Day 7 ---
  makeEvent(7, 8, 15, 'sensor', 'Daily Sensor Reading', 'Moisture: 53%, pH: 7.0, Water Quality: 83/100'),
  makeEvent(7, 16, 30, 'watering', 'Auto Watering', 'Dispensed 150ml of water. Moisture rose from 40% to 63%.', { amount: 150 }),

  // --- Day 8 ---
  makeEvent(8, 8, 10, 'sensor', 'Daily Sensor Reading', 'Moisture: 57%, pH: 6.7, Water Quality: 80/100'),
  makeEvent(8, 11, 0, 'system', 'Firmware Update', 'Firmware updated to v2.1.4. Improved sensor calibration accuracy.'),

  // --- Day 9 ---
  makeEvent(9, 8, 5, 'sensor', 'Daily Sensor Reading', 'Moisture: 46%, pH: 6.8, Water Quality: 78/100'),
  makeEvent(9, 19, 15, 'watering', 'Manual Watering', 'Dispensed 180ml of water. Moisture rose from 33% to 61%.', { amount: 180 }),

  // --- Day 10 ---
  makeEvent(10, 8, 18, 'sensor', 'Daily Sensor Reading', 'Moisture: 55%, pH: 6.5, Water Quality: 81/100'),
  makeEvent(10, 15, 45, 'alert', 'Low Moisture Warning', 'Moisture dropped to 28%. Consider watering soon.'),

  // --- Day 11 ---
  makeEvent(11, 8, 12, 'sensor', 'Daily Sensor Reading', 'Moisture: 63%, pH: 6.9, Water Quality: 84/100'),
  makeEvent(11, 10, 0, 'watering', 'Auto Watering', 'Dispensed 160ml of water. Moisture rose from 37% to 64%.', { amount: 160 }),

  // --- Day 12 ---
  makeEvent(12, 8, 8, 'sensor', 'Daily Sensor Reading', 'Moisture: 58%, pH: 7.1, Water Quality: 82/100'),
  makeEvent(12, 14, 30, 'system', 'Weekly Summary Generated', 'Average moisture: 50%, waterings: 3, health score: 85/100.'),

  // --- Day 13 ---
  makeEvent(13, 8, 22, 'sensor', 'Daily Sensor Reading', 'Moisture: 49%, pH: 6.6, Water Quality: 79/100'),
  makeEvent(13, 20, 0, 'watering', 'Auto Watering', 'Dispensed 170ml of water. Moisture rose from 36% to 65%.', { amount: 170 }),

  // --- Day 14 ---
  makeEvent(14, 8, 15, 'sensor', 'Daily Sensor Reading', 'Moisture: 56%, pH: 6.8, Water Quality: 83/100'),
  makeEvent(14, 9, 0, 'alert', 'Bacteria Detected', 'Trace bacteria levels detected in water reservoir. Reservoir cleaning recommended.'),

  // --- Day 15 ---
  makeEvent(15, 8, 10, 'sensor', 'Daily Sensor Reading', 'Moisture: 42%, pH: 7.0, Water Quality: 68/100'),
  makeEvent(15, 11, 30, 'system', 'Reservoir Cleaned', 'Water reservoir flushed. Water quality restored to normal levels.'),
  makeEvent(15, 17, 0, 'watering', 'Manual Watering', 'Dispensed 200ml of water. Moisture rose from 34% to 68%.', { amount: 200 }),

  // --- Day 16 ---
  makeEvent(16, 8, 5, 'sensor', 'Daily Sensor Reading', 'Moisture: 60%, pH: 6.7, Water Quality: 82/100'),

  // --- Day 17 ---
  makeEvent(17, 8, 18, 'sensor', 'Daily Sensor Reading', 'Moisture: 52%, pH: 6.9, Water Quality: 84/100'),
  makeEvent(17, 15, 45, 'watering', 'Auto Watering', 'Dispensed 155ml of water. Moisture rose from 39% to 62%.', { amount: 155 }),

  // --- Day 18 ---
  makeEvent(18, 8, 12, 'sensor', 'Daily Sensor Reading', 'Moisture: 55%, pH: 6.4, Water Quality: 80/100'),
  makeEvent(18, 13, 20, 'alert', 'pH Level Warning', 'pH rose to 7.8 which is above ideal range. May need pH adjustment.'),

  // --- Day 19 ---
  makeEvent(19, 8, 8, 'sensor', 'Daily Sensor Reading', 'Moisture: 47%, pH: 7.2, Water Quality: 81/100'),
  makeEvent(19, 12, 0, 'system', 'Weekly Summary Generated', 'Average moisture: 54%, waterings: 2, health score: 82/100.'),
  makeEvent(19, 18, 30, 'watering', 'Auto Watering', 'Dispensed 190ml of water. Moisture rose from 32% to 66%.', { amount: 190 }),

  // --- Day 20 ---
  makeEvent(20, 8, 20, 'sensor', 'Daily Sensor Reading', 'Moisture: 59%, pH: 6.8, Water Quality: 83/100'),

  // --- Day 21 ---
  makeEvent(21, 8, 15, 'sensor', 'Daily Sensor Reading', 'Moisture: 50%, pH: 6.6, Water Quality: 79/100'),
  makeEvent(21, 14, 0, 'watering', 'Manual Watering', 'Dispensed 165ml of water. Moisture rose from 38% to 63%.', { amount: 165 }),

  // --- Day 22 ---
  makeEvent(22, 8, 10, 'sensor', 'Daily Sensor Reading', 'Moisture: 54%, pH: 6.9, Water Quality: 85/100'),
  makeEvent(22, 16, 15, 'system', 'Bluetooth Paired', 'New Bluetooth connection established with phone.'),

  // --- Day 23 ---
  makeEvent(23, 8, 5, 'sensor', 'Daily Sensor Reading', 'Moisture: 45%, pH: 7.0, Water Quality: 82/100'),
  makeEvent(23, 19, 0, 'watering', 'Auto Watering', 'Dispensed 175ml of water. Moisture rose from 34% to 64%.', { amount: 175 }),

  // --- Day 24 ---
  makeEvent(24, 8, 18, 'sensor', 'Daily Sensor Reading', 'Moisture: 57%, pH: 6.7, Water Quality: 80/100'),
  makeEvent(24, 10, 30, 'alert', 'Water Reservoir Low', 'Water reservoir at 15%. Please refill soon.'),

  // --- Day 25 ---
  makeEvent(25, 8, 12, 'sensor', 'Daily Sensor Reading', 'Moisture: 61%, pH: 6.5, Water Quality: 78/100'),
  makeEvent(25, 9, 45, 'system', 'Reservoir Refilled', 'Water reservoir refilled to 100%.'),
  makeEvent(25, 15, 30, 'watering', 'Auto Watering', 'Dispensed 150ml of water. Moisture rose from 40% to 65%.', { amount: 150 }),

  // --- Day 26 ---
  makeEvent(26, 8, 8, 'sensor', 'Daily Sensor Reading', 'Moisture: 58%, pH: 6.8, Water Quality: 84/100'),
  makeEvent(26, 12, 0, 'system', 'Weekly Summary Generated', 'Average moisture: 51%, waterings: 3, health score: 88/100.'),

  // --- Day 27 ---
  makeEvent(27, 8, 22, 'sensor', 'Daily Sensor Reading', 'Moisture: 43%, pH: 7.1, Water Quality: 81/100'),
  makeEvent(27, 17, 0, 'watering', 'Auto Watering', 'Dispensed 185ml of water. Moisture rose from 30% to 62%.', { amount: 185 }),

  // --- Day 28 ---
  makeEvent(28, 8, 15, 'sensor', 'Daily Sensor Reading', 'Moisture: 56%, pH: 6.6, Water Quality: 83/100'),
  makeEvent(28, 11, 0, 'system', 'Connection Established', 'WiFi connection established. Signal strength: excellent.'),

  // --- Day 29 ---
  makeEvent(29, 8, 10, 'sensor', 'Daily Sensor Reading', 'Moisture: 64%, pH: 6.9, Water Quality: 86/100'),
  makeEvent(29, 16, 45, 'watering', 'Manual Watering', 'Dispensed 140ml of water. Moisture rose from 42% to 67%.', { amount: 140 }),
  makeEvent(29, 22, 0, 'alert', 'Bacteria Detected', 'Elevated bacteria count detected in reservoir. Clean reservoir promptly.'),

  // --- Day 30 ---
  makeEvent(30, 8, 5, 'sensor', 'Daily Sensor Reading', 'Moisture: 59%, pH: 6.8, Water Quality: 72/100'),
  makeEvent(30, 9, 30, 'system', 'Initial Setup Complete', 'Verdant pot configured. Plant type: Fern. Pot name: Living Room Pot.'),
].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

export default mockHistoryEvents;
