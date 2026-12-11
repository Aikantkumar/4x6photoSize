export interface PrintSizeSpec {
  inches: string;
  px300: string;
  ratio: string;
}

export const printSizeSpecs: Record<string, PrintSizeSpec> = {
  '4x6': { inches: '4 x 6 in', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)' },
  '5x7': { inches: '5 x 7 in', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)' },
  '8x10': { inches: '8 x 10 in', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)' },
  'mini-wallet': { inches: '2 x 3 in', px300: '600 x 900 px', ratio: '2:3 (1:1.5)' },
  'us-wallet': { inches: '2.5 x 3.5 in', px300: '750 x 1050 px', ratio: '5:7 (1:1.4)' },
  '11x14': { inches: '11 x 14 in', px300: '3300 x 4200 px', ratio: '11:14 (1:1.27)' },
};
