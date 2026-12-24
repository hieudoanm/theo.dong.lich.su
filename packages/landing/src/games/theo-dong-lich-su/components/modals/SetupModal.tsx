import { FC } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { Modal } from '@/components/Modal';
import { ERAS, VIETNAM_EVENTS } from '../../data/constants';
import { formatYear } from '../../engine';
import { useGameStore } from '../../store';

interface SetupModalProps {
  onStart: () => void;
  onBrowse: () => void;
  onClose: () => void;
}

export const SetupModal: FC<SetupModalProps> = ({
  onStart,
  onBrowse,
  onClose,
}) => {
  const highScore = useGameStore((state) => state.highScore);
  const firstYear = VIETNAM_EVENTS.at(0)?.year ?? 0;
  const lastYear = VIETNAM_EVENTS.at(-1)?.year ?? 0;

  return (
    <Modal
      title="Theo Dòng Lịch Sử"
      size="lg"
      onClose={onClose}
      bodyClassName="overflow-y-auto"
    >
      <div className="flex flex-col gap-6 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <BrandMark size={56} />
          <div>
            <p className="text-base-content/70 text-sm leading-6 sm:text-base sm:leading-7">
              {VIETNAM_EVENTS.length} sự kiện, một dòng thời gian và một quy tắc
              duy nhất: mỗi sự kiện đúng được một điểm, sai một lần là ván chơi
              kết thúc.
            </p>
            <p className="text-base-content/65 mt-2 text-xs">
              Dữ liệu từ {formatYear(firstYear)} đến {formatYear(lastYear)}
            </p>
          </div>
        </div>

        <dl className="border-base-300 grid grid-cols-3 gap-3 border-y py-4">
          <div className="flex flex-col">
            <dt className="text-base-content/65 order-2 text-xs">
              lượt tối đa
            </dt>
            <dd className="order-1 m-0 font-mono text-xl font-semibold tabular-nums sm:text-2xl">
              {Math.max(0, VIETNAM_EVENTS.length - 2)}
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-base-content/65 order-2 text-xs">điểm cao</dt>
            <dd className="order-1 m-0 font-mono text-xl font-semibold tabular-nums sm:text-2xl">
              {highScore}
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-base-content/65 order-2 text-xs">thời đại</dt>
            <dd className="order-1 m-0 font-mono text-xl font-semibold tabular-nums sm:text-2xl">
              {ERAS.length}
            </dd>
          </div>
        </dl>

        <section>
          <h3 className="font-display text-lg font-bold">Cách chơi</h3>
          <ol className="mt-3 flex flex-col gap-2.5">
            {[
              'Đọc sự kiện khi năm và các manh mối thời gian bị che.',
              'Chọn một khoảng trống giữa các mốc trên dòng thời gian.',
              'Sự kiện đúng được đánh dấu xanh và chuyển ngay sang lượt mới; đặt sai là ván chơi kết thúc.',
            ].map((item, index) => (
              <li key={item} className="flex gap-3 text-sm leading-6">
                <span className="text-primary font-mono font-semibold tabular-nums">
                  {index + 1}.
                </span>
                <span className="text-base-content/70">{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStart}
            className="btn btn-primary btn-lg flex-1"
          >
            Bắt đầu chơi
          </button>
          <button
            type="button"
            onClick={onBrowse}
            className="btn btn-outline btn-lg flex-1"
          >
            Xem dòng thời gian
          </button>
        </div>
      </div>
    </Modal>
  );
};

SetupModal.displayName = 'SetupModal';
