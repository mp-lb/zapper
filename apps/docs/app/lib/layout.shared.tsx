import { baseOptions as presetBaseOptions } from '@mplb/fumadocs-preset';
import { appName, gitConfig } from './shared';

export function baseOptions() {
  return presetBaseOptions({ appName, gitConfig });
}
