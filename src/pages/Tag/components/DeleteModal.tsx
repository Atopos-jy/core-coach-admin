import { Alert, Modal } from 'antd';
import React, { useEffect, useState } from 'react';

interface DeleteModalProps {
  visible: boolean;
  tagCode: string;
  tagName: string;
  userCount: number;
  isDisabled: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  visible,
  tagName,
  userCount,
  isDisabled,
  onCancel,
  onConfirm,
}) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      setLoading(false);
    }
  }, [visible]);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={
        <div className="text-base font-semibold text-gray-900">删除标签</div>
      }
      open={visible}
      onCancel={onCancel}
      width={520}
      footer={
        <div className="border-t border-gray-200 pt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-1.5 border border-gray-300 rounded bg-white cursor-pointer text-sm text-gray-800 hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className={`px-4 py-1.5 border-none rounded text-white text-sm font-medium transition-colors ${
              loading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-red-600 cursor-pointer hover:bg-red-700'
            }`}
          >
            {loading ? '删除中...' : '确认删除'}
          </button>
        </div>
      }
      styles={{
        body: { paddingTop: 12 },
      }}
    >
      <div className="text-sm text-gray-600 mb-4">
        是否确定删除
        <span className="text-amber-600 font-semibold mx-1">【{tagName}】</span>
        ？删除后不可恢复。
        {isDisabled && (
          <div className="text-xs text-gray-500 mt-1">
            该标签已禁用，删除不影响历史用户数据
          </div>
        )}
      </div>

      {userCount === 0 ? (
        <Alert
          message="当前标签下无关联用户，可直接删除"
          type="success"
          showIcon
          className="mb-4 rounded"
        />
      ) : (
        <Alert
          message={`该标签下共有 ${userCount} 名关联用户，删除后这些用户的标签将被清除`}
          type="warning"
          showIcon
          className="mb-4 rounded"
        />
      )}
    </Modal>
  );
};

export default DeleteModal;
