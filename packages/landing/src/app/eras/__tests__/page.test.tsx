import { describe, expect, it } from 'vitest';
import ErasPage, { metadata } from '@/app/eras/page';
import { ErasPageContent } from '@/app/eras/ErasPageContent';

const renderErasPage = ErasPage as unknown as () => React.ReactElement;

describe('ErasPage', () => {
  it('exposes metadata', () => {
    expect(metadata.title).toBeTruthy();
    expect(metadata.description).toBeTruthy();
  });

  it('default export renders the content component', () => {
    const element = renderErasPage();
    expect(element.type).toBe(ErasPageContent);
  });
});
