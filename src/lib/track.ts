type Gtag = (command: 'event', name: string) => void;

export function track(name: string): void {
  (globalThis as { gtag?: Gtag }).gtag?.('event', name);
}
