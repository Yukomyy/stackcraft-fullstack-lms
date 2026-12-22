import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.stackcraft.studio",
  appName: "StackCraft",
  webDir: "dist",
  server: {
    androidScheme: "https",
    cleartext: false,
  },
  android: {
    backgroundColor: "#f5f7f9",
    allowMixedContent: false,
  },
};

export default config;
