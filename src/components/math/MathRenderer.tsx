'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface MathRendererProps {
  math: string;
  block?: boolean;
  className?: string;
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  math,
  block = false,
  className = '',
}) => {
  const renderedHtml = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch (error) {
      return `<span class="text-rose-500 font-mono">${math}</span>`;
    }
  }, [math, block]);

  return (
    <span
      dir="ltr"
      className={`inline-block select-all font-math ${
        block ? 'my-3 w-full text-center text-lg md:text-xl' : 'mx-1 text-base'
      } ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
