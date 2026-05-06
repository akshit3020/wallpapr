import { NativeModules } from "react-native";
const { WallpaperModule } = NativeModules;

export const setLockScreenWallpaper = (base64) =>
  WallpaperModule.setLockScreenWallpaper(base64);

export const scheduleWallpaperRefresh = (base64, intervalMinutes) =>
  WallpaperModule.scheduleWallpaperRefresh(base64, intervalMinutes);

export const cancelSchedule = () => WallpaperModule.cancelSchedule();
