export function clearTimeoutSafely(timeoutId: ReturnType<typeof setTimeout> | null): void {
  if (timeoutId !== null) clearTimeout(timeoutId);
}

export function clearIntervalSafely(intervalId: ReturnType<typeof setInterval> | null): void {
  if (intervalId !== null) clearInterval(intervalId);
}

export function removeEventListenerSafely(
  target: EventTarget,
  type: string,
  listener: EventListener,
): void {
  target.removeEventListener(type, listener);
}
