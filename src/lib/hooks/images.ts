import { useEffect, useState } from 'react';
import { getFileUrl } from '@/lib';

export function useSrcUrl(input?: File | null) {
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (input instanceof File) {
      setLoading(true);
      getFileUrl(input).then(async (result) => {
        setLoading(false);
        setUrl(result);
      });
    }
  }, [input]);

  return { url, loading };
}
