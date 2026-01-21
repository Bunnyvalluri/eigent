// Polyfill for Electron APIs in Web Browser
if (typeof window !== 'undefined' && !window.ipcRenderer) {
  console.log('🚧 Running in Web Mode - Mocking Electron APIs 🚧');

  // Mock ipcRenderer
  (window as any).ipcRenderer = {
    invoke: async (channel: string, ...args: any[]) => {
      console.log(`[Mock IPC] Invoke: ${channel}`, args);

      // Mock specific channel responses
      if (channel === 'get-system-language') return 'en';
      if (channel === 'get-app-version') return '1.0.0-web';
      if (channel === 'get-platform') return 'web';

      return null;
    },
    on: (channel: string, listener: any) => {
      console.log(`[Mock IPC] Listening on: ${channel}`);
      return (window as any).ipcRenderer; // chainable
    },
    removeListener: () => { },
    send: (channel: string, ...args: any[]) => {
      console.log(`[Mock IPC] Send: ${channel}`, args);
    }
  };

  // Mock electronAPI
  (window as any).electronAPI = {
    minimize: () => console.log('[Mock] Window Minimize'),
    maximize: () => console.log('[Mock] Window Maximize'),
    close: () => console.log('[Mock] Window Close'),
    getAppVersion: () => Promise.resolve('1.0.0-web'),
    platform: 'web'
  };
}

export { };
