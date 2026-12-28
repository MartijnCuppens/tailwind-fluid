import type { PluginCreator } from 'postcss';
import type { FluidOptions } from '..';

declare const auto: PluginCreator<FluidOptions & {
  /** Prefixes of the CSS properties to resize. */
  properties?: string[];
}>;

export = auto;
