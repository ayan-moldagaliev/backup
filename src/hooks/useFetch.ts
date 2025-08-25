import { useEffect, useState } from 'react';
import axios from 'axios';

import { type Payload } from 'slices/payloadSlice';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useFetch = <T>(payload: Payload) => {
  const baseUrl = 'https://master.dev.solvatech.kz/lab-api/api/data';

  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!payload) {
      return;
    }

    const controller = new AbortController();

    setState((prev) => ({ ...prev, loading: true, error: null }));

    axios
      .post<T>(baseUrl, payload, { signal: controller.signal })
      .then((response) => {
        setState({ data: response.data, loading: false, error: null });
      })
      .catch((error: unknown) => {
        if (axios.isAxiosError(error)) {
          setState((prev) => ({ ...prev, loading: false, error: error.message }));
        } else {
          setState((prev) => ({ ...prev, loading: false, error: 'Unexpected error' }));
        }
      });

    // eslint-disable-next-line consistent-return
    return () => controller.abort();
  }, [payload]);

  return state;
};
