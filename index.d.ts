export interface FluidOptions {
  /** Minimum size in rem. Defaults to 1.5. */
  minimum?: number;
  /** Maximum viewport width in pixels. Defaults to 1200. */
  breakpoint?: number;
  /** Decimal places for the calculated value. Defaults to 5. */
  unitPrecision?: number;
  /** Number of pixels per rem. Defaults to 16. */
  remValue?: number;
}

declare const fluid: {
  (options?: FluidOptions): ReturnType<typeof import('tailwindcss/plugin')>;
  __isOptionsFunction: true;
};

export default fluid;
