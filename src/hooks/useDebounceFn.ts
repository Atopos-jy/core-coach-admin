import { useCallback, useRef } from 'react';

/**
 * 防抖 hook
 * @param fn 需要防抖的函数
 * @param delay 延迟毫秒数，默认 300
 * @returns 防抖后的函数，支持立即执行的 cancel 方法
 */
export function useDebounceFn<T extends (...args: any[]) => any>(
  fn: T,
  delay = 300,
): T & { cancel: () => void } {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debounced = useCallback(
    (...args: Parameters<T>) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        fn(...args);
        timerRef.current = null;
      }, delay);
    },
    [fn, delay],
  ) as T & { cancel: () => void };

  debounced.cancel = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  return debounced;
}
