'use client';

import Image from 'next/image';
import type { FC } from 'react';
import { useI18n } from '@/i18n';
import { withBasePath } from '@/lib/publicPath';

interface BrandMarkProps {
  size?: number;
  variant?: 'mark' | 'logo';
  className?: string;
  decorative?: boolean;
}

export const BrandMark: FC<BrandMarkProps> = ({
  size = 32,
  variant = 'mark',
  className = '',
  decorative = false,
}) => {
  const { t } = useI18n();

  return (
    <Image
      src={withBasePath(variant === 'logo' ? '/logo.svg' : '/favicon.svg')}
      width={size}
      height={size}
      alt={decorative ? '' : t('brand.alt')}
      aria-hidden={decorative || undefined}
      className={`shrink-0 rounded-lg ${className}`}
    />
  );
};

BrandMark.displayName = 'BrandMark';
