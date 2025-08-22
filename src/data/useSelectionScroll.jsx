import { useEffect } from 'react';

const useSectionScroll = (containerRef, currentSectionIndex) => {
  useEffect(() => {
    if (containerRef.current) {
      if (currentSectionIndex !== 0) {
        containerRef.current.scrollTop = 4;
      } else {
        containerRef.current.scrollTop = 0;
      }
    }
  }, [containerRef, currentSectionIndex]);
};

export default useSectionScroll;