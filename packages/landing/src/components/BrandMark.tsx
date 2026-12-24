import Image from 'next/image';
import type { FC } from 'react';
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
}) => (
  <Image
    src={withBasePath(variant === 'logo' ? '/logo.svg' : '/favicon.svg')}
    width={size}
    height={size}
    alt={decorative ? '' : 'Biểu tượng Theo Dòng Lịch Sử'}
    aria-hidden={decorative || undefined}
    className={`shrink-0 rounded-lg ${className}`}
  />
);

BrandMark.displayName = 'BrandMark';
