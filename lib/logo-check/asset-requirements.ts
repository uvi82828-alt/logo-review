import type { LogoAsset, LogoCheckTestType, TestingAssetKind } from './types';
import { TEST_REQUIREMENTS, testCanRun } from './types';

export function selectedAsset(assets: { original: LogoAsset; prepared?: LogoAsset; testingAsset: TestingAssetKind }): LogoAsset {
  return assets.testingAsset === 'prepared' && assets.prepared ? assets.prepared : assets.original;
}

export function assetStatusForTest(testType: LogoCheckTestType, asset: LogoAsset): 'ready' | 'waiting_for_transparent_asset' {
  return testCanRun(testType, asset) ? 'ready' : 'waiting_for_transparent_asset';
}

export function requirementLabel(testType: LogoCheckTestType): string {
  return TEST_REQUIREMENTS[testType].requiresTransparency ? 'transparent testing asset required' : 'works with original or prepared asset';
}
