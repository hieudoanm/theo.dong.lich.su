'use client';

import { MotionConfig } from 'motion/react';
import type { FC, PropsWithChildren } from 'react';
import { I18nProvider } from '@/i18n';

export const AppProviders: FC<PropsWithChildren> = ({ children }) => (
  <MotionConfig reducedMotion="user">
    <I18nProvider>{children}</I18nProvider>
  </MotionConfig>
);

AppProviders.displayName = 'AppProviders';
