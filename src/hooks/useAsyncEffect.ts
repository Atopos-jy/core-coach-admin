import { useEffect, useRef } from 'react';

type AsyncFunction<T = any> = (signal: AbortSignal) => Promise<T>;

export function useAsyncEffect<T>(
  asyncFn: AsyncFunction<T>,
  deps: React.DependencyList = [],
  onSuccess?: (data: T) => void,
  onError?: (error: Error) => void,
) {
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    asyncFn(controller.signal)
      .then((data) => {
        if (isActive && onSuccessRef.current) onSuccessRef.current(data);
      })
      .catch((error) => {
        if (error.name !== 'AbortError' && isActive && onErrorRef.current) {
          onErrorRef.current(error);
        }
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, deps);
}
