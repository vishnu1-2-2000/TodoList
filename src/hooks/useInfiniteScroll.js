
import { useRef, useCallback } from 'react';

const useInfiniteScroll = (loading, hasMore, fetchMore) => {
  const observer = useRef();

  const lastElementRef = useCallback(
    (node) => {
      if (loading || !hasMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          fetchMore();
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore, fetchMore]
  );

  return lastElementRef;
};

export default useInfiniteScroll;