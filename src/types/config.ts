export type ColorStyle = 'auto' | 'light' | 'dark';

export interface AppConfig {
  client: string;
  port: number;
  minUploadRate: number;
  maxUploadRate: number;
  simultaneousSeed: number;
  seedRotationInterval: number;
  keepTorrentWithZeroLeechers: boolean;
  skipIfNoPeers: boolean;
  minLeechers: number;
  minSeeders: number;
  uploadRatioTarget: number;
  maxRatioTarget: number;
  minSeedTime: number;
  maxSeedTime: number;
  deleteCompletedAfterDays: number;
  allowDuplicateTorrents: boolean;
  privateTrackers: string[];
  publicTrackers: string[];
  seedPrivateTorrents: boolean;
  seedPublicTorrents: boolean;
  showFileName: boolean;
  theme: string;
  colorStyle: ColorStyle;
}
