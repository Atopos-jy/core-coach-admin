import { useEffect } from 'react';

type AsyncFunction<T = any> = (signal: AbortSignal) => Promise<T>;

export function useAsyncEffect<T>(
  asyncFn: AsyncFunction<T>,
  deps: React.DependencyList = [],
  onSuccess?: (data: T) => void,
  onError?: (error: Error) => void,
) {
  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    asyncFn(controller.signal)
      .then((data) => {
        if (isActive && onSuccess) onSuccess(data);
      })
      .catch((error) => {
        if (error.name !== 'AbortError' && isActive && onError) {
          onError(error);
        }
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, deps);
}
