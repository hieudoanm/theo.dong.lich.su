import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { useI18n } from '@/i18n';

const Consumer = () => {
  const { t } = useI18n();
  return <span>{t('common.appName')}</span>;
};

describe('AppProviders', () => {
  it('provides i18n context to descendants', () => {
    render(
      <AppProviders>
        <Consumer />
      </AppProviders>
    );
    expect(screen.getByText('Theo Dòng Lịch Sử')).toBeInTheDocument();
  });
});
