import * as UAParser from 'ua-parser-js';

// Detect device type from user agent
export function getDeviceType() {
  const parser = new UAParser.UAParser();
  const device = parser.getDevice();
  if (device.type === 'mobile') return 'mobile';
  if (device.type === 'tablet') return 'tablet';
  return 'desktop';
}
