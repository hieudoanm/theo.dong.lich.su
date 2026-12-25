import { fireEvent, render, screen } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { KnowledgeGraphExplorer } from '@/components/knowledge-graph';
import { emptyGraphFixture, graphFixture } from './graph-test-data';

const renderExplorer = (graph = graphFixture) =>
  render(
    <AppProviders>
      <KnowledgeGraphExplorer graph={graph} />
    </AppProviders>
  );

const selectEntity = (name: string) => {
  const matches = screen.getAllByRole('button', {
    name: `Chọn thực thể ${name}`,
  });
  fireEvent.click(matches[0]);
};

beforeAll(() => {
  vi.stubEnv('__NEXT_TRAILING_SLASH', 'true');
});

afterAll(() => {
  vi.unstubAllEnvs();
});

describe('KnowledgeGraphExplorer', () => {
  it('loads the graph overview without rendering a full network', () => {
    renderExplorer();

    expect(
      screen.getByRole('heading', { name: 'Đồ thị tri thức' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Tổng quan đồ thị' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('Loại thực thể').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('button', { name: 'Chọn thực thể Trưng Trắc' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('group', { name: /Sơ đồ vùng lân cận/ })
    ).not.toBeInTheDocument();
  });

  it('selects an entity and inspects its immediate neighborhood', () => {
    renderExplorer();
    selectEntity('Trưng Trắc');

    expect(
      screen.getByRole('heading', {
        name: 'Vùng lân cận trực tiếp của Trưng Trắc',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('group', {
        name: 'Sơ đồ vùng lân cận của Trưng Trắc',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Nữ lãnh đạo khởi nghĩa năm 40.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Giao chiến với: Trưng Trắc/ })
    ).toBeInTheDocument();
  });

  it('selects an edge and displays traceable evidence with canonical event links', () => {
    renderExplorer();
    selectEntity('Trưng Trắc');
    fireEvent.click(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    );

    expect(screen.getByText('Bằng chứng có thể truy xuất')).toBeInTheDocument();
    expect(screen.getByText('Hậu Hán thư')).toBeInTheDocument();
    expect(screen.getByText('uprising-leadership')).toBeInTheDocument();
    expect(
      screen.getByText(/Trưng Trắc được nêu là lãnh đạo/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/devin-cli · automated · 2026-12-25/)
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'vn-hai-ba-trung-40' }).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole('link', { name: 'vn-hai-ba-trung-40' })[0]
    ).toHaveAttribute('href', '/events/vn-hai-ba-trung-40/');
    expect(screen.getAllByText(/hỗ trợ/).length).toBeGreaterThan(0);
  });

  it('searches entities by names, variants, and descriptions', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Tìm thực thể'), {
      target: { value: 'Ma Yuan' },
    });

    expect(
      screen.getByRole('button', { name: 'Chọn thực thể Mã Viện' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Chọn thực thể Trưng Trắc' })
    ).not.toBeInTheDocument();
  });

  it('filters entities by type', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Loại thực thể'), {
      target: { value: 'place' },
    });

    expect(
      screen.getByRole('button', { name: 'Chọn thực thể Mê Linh' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Chọn thực thể Trưng Trắc' })
    ).not.toBeInTheDocument();
  });

  it('filters neighborhood relationships by type', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Loại quan hệ'), {
      target: { value: 'occurred_at' },
    });
    selectEntity('Khởi nghĩa Hai Bà Trưng');

    expect(
      screen.getByRole('button', { name: /Diễn ra tại: Khởi nghĩa/ })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Tham gia: Trưng Trắc/ })
    ).not.toBeInTheDocument();
  });

  it('filters neighborhood relationships by relationship status', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Trạng thái quan hệ'), {
      target: { value: 'disputed' },
    });
    selectEntity('Trưng Trắc');

    expect(
      screen.getByRole('button', { name: /Giao chiến với: Trưng Trắc/ })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Tham gia: Trưng Trắc/ })
    ).not.toBeInTheDocument();
  });

  it('filters relationships by start-year period', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Từ năm'), {
      target: { value: '50' },
    });
    fireEvent.change(screen.getByLabelText('Đến năm'), {
      target: { value: '2000' },
    });
    selectEntity('Trưng Trắc');

    expect(screen.getByText('Không có quan hệ hiển thị')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Tham gia: Trưng Trắc/ })
    ).not.toBeInTheDocument();
  });

  it('uses textual labels, icons, and distinct dash styles for disputed and traditional edges', () => {
    const { container } = renderExplorer();
    selectEntity('Khởi nghĩa Hai Bà Trưng');

    expect(screen.getAllByText('Theo truyền thuyết').length).toBeGreaterThan(0);
    expect(screen.getAllByText('✦').length).toBeGreaterThan(0);
    expect(
      container.querySelector('path[stroke-dasharray="11 4 2 4"]')
    ).not.toBeNull();

    selectEntity('Trưng Trắc');
    expect(screen.getAllByText('Còn tranh luận').length).toBeGreaterThan(0);
    expect(screen.getAllByText('!').length).toBeGreaterThan(0);
    expect(
      container.querySelector('path[stroke-dasharray="3 5"]')
    ).not.toBeNull();
  });

  it('does not present partial or unresolved evidence as verified', () => {
    renderExplorer();

    expect(screen.getAllByText('Được hỗ trợ một phần').length).toBeGreaterThan(
      0
    );
    expect(screen.getAllByText('Chưa có kết luận').length).toBeGreaterThan(0);
    expect(screen.queryByText(/đã xác minh/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/verified/i)).not.toBeInTheDocument();
  });

  it('distinguishes relationship valid time from the associated event period', () => {
    renderExplorer();
    selectEntity('Trưng Trắc');
    fireEvent.click(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    );

    expect(
      screen.getByText('Khoảng thời gian của quan hệ')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Niên đại của sự kiện liên quan')
    ).toBeInTheDocument();
    expect(
      screen.getByText(/không phải khoảng thời gian riêng của quan hệ/)
    ).toBeInTheDocument();
    expect(screen.getByText(/độ chi tiết niên đại: năm/)).toBeInTheDocument();
    expect(
      screen.getByText(/độ chắc chắn niên đại: đã xác lập/)
    ).toBeInTheDocument();
  });

  it('marks inherited temporal approximations when valid time is not recorded', () => {
    renderExplorer();
    selectEntity('Khởi nghĩa Hai Bà Trưng');
    fireEvent.click(
      screen.getByRole('button', { name: /Diễn ra tại: Khởi nghĩa/ })
    );

    expect(
      screen.getByText(/Chưa có khoảng thời gian riêng được ghi lại/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/ước tính theo sự kiện liên quan \(năm 40\)/)
    ).toBeInTheDocument();
  });

  it('distinguishes claim-linked and direct-source evidence modes', () => {
    renderExplorer();
    selectEntity('Trưng Trắc');
    fireEvent.click(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    );
    expect(screen.getByText('liên kết với mệnh đề')).toBeInTheDocument();

    selectEntity('Khởi nghĩa Hai Bà Trưng');
    fireEvent.click(
      screen.getByRole('button', { name: /Diễn ra tại: Khởi nghĩa/ })
    );
    expect(
      screen.getByText('liên kết trực tiếp với nguồn')
    ).toBeInTheDocument();
  });

  it('visually distinguishes automated from human assessment provenance', () => {
    renderExplorer();
    selectEntity('Trưng Trắc');
    fireEvent.click(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    );

    expect(screen.getByText('đánh giá tự động')).toBeInTheDocument();
    expect(
      screen.getByText(/Quy trình tự động đã tạo đánh giá này/)
    ).toBeInTheDocument();
    expect(screen.getAllByText('chưa rà soát').length).toBeGreaterThan(0);

    fireEvent.click(
      screen.getByRole('button', { name: /Giao chiến với: Trưng Trắc/ })
    );
    expect(screen.getByText('đánh giá bởi con người')).toBeInTheDocument();
    expect(screen.getAllByText('đồng ý với đánh giá').length).toBeGreaterThan(
      0
    );
    expect(
      screen.queryByText(/Quy trình tự động đã tạo đánh giá này/)
    ).not.toBeInTheDocument();
  });

  it('exposes the source verification state per evidence entry', () => {
    renderExplorer();
    selectEntity('Trưng Trắc');
    fireEvent.click(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    );

    expect(screen.getByText('Trạng thái kiểm tra nguồn:')).toBeInTheDocument();
    expect(screen.getByText('đã truy cập nội dung')).toBeInTheDocument();

    selectEntity('Khởi nghĩa Hai Bà Trưng');
    fireEvent.click(
      screen.getByRole('button', { name: /Diễn ra tại: Khởi nghĩa/ })
    );
    expect(screen.getByText('đang chờ kiểm tra')).toBeInTheDocument();
  });

  it('uses overlap semantics so spanning relationships survive narrow windows', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Từ năm'), {
      target: { value: '41' },
    });
    fireEvent.change(screen.getByLabelText('Đến năm'), {
      target: { value: '42' },
    });
    selectEntity('Trưng Trắc');

    expect(
      screen.getByRole('button', { name: /Tham gia: Trưng Trắc/ })
    ).toBeInTheDocument();
    expect(screen.getByText(/Bộ lọc giữ lại các quan hệ/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Từ năm'), {
      target: { value: '44' },
    });
    expect(
      screen.queryByRole('button', { name: /Tham gia: Trưng Trắc/ })
    ).not.toBeInTheDocument();
  });

  it('shows an empty state for no search results', () => {
    renderExplorer();
    fireEvent.change(screen.getByLabelText('Tìm thực thể'), {
      target: { value: 'không tồn tại' },
    });
    expect(screen.getByText('Không có thực thể phù hợp')).toBeInTheDocument();
  });

  it('shows an empty state when the graph has no entities', () => {
    renderExplorer(emptyGraphFixture);
    expect(screen.getByText('Đồ thị chưa có dữ liệu')).toBeInTheDocument();
  });

  it('exposes keyboard-accessible labels and activates SVG entities with Enter', () => {
    const { container } = renderExplorer();
    selectEntity('Khởi nghĩa Hai Bà Trưng');

    expect(screen.getByLabelText('Tìm thực thể')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Phóng to đồ thị' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Thu nhỏ đồ thị' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Đặt lại khung nhìn đồ thị' })
    ).toBeInTheDocument();

    const svgEntity = container.querySelector(
      'g[role="button"][aria-label="Chọn thực thể Mê Linh"]'
    );
    expect(svgEntity).not.toBeNull();
    fireEvent.keyDown(svgEntity as Element, { key: 'Enter' });
    expect(
      screen.getByRole('heading', {
        name: 'Vùng lân cận trực tiếp của Mê Linh',
      })
    ).toBeInTheDocument();
  });
});
