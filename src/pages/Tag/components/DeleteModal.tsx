import TagSelector from '@/components/TagSelector';
import { useModel } from '@umijs/max';
import { Alert, Modal, Radio, Space } from 'antd';
import React, { useEffect, useState } from 'react';

interface DeleteModalProps {
  visible: boolean;
  tagCode: string;
  tagName: string;
  userCount: number;
  isDisabled: boolean;
  onCancel: () => void;
  onConfirm: (migrateToCode?: string) => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  visible,
  tagCode,
  tagName,
  userCount,
  isDisabled,
  onCancel,
  onConfirm,
}) => {
  const { tagList } = useModel('tag');
  const [deleteType, setDeleteType] = useState<'direct' | 'migrate'>('direct');
  const [targetTagId, setTargetTagId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      setDeleteType('direct');
      setTargetTagId(null);
      setLoading(false);
    }
  }, [visible]);

  const availableTags = tagList.filter(
    (tag) => tag.code !== tagCode && tag.status === 1,
  );

  const canConfirm =
    deleteType === 'direct' ||
    (deleteType === 'migrate' && targetTagId !== null);

  const handleConfirm = async () => {
    if (!canConfirm) return;
    setLoading(true);
    try {
      if (deleteType === 'migrate' && targetTagId !== null) {
        const targetTag = tagList.find((t) => t.id === targetTagId);
        if (targetTag) {
          await onConfirm(targetTag.code);
        }
      } else {
        await onConfirm();
      }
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
            disabled={!canConfirm || loading}
            className={`px-4 py-1.5 border-none rounded text-white text-sm font-medium transition-colors ${
              canConfirm && !loading
                ? 'bg-red-600 cursor-pointer hover:bg-red-700'
                : 'bg-gray-300 cursor-not-allowed'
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
        <>
          <Alert
            message={`该标签下共有 ${userCount} 名关联用户，删除前需选择处理方式`}
            type="warning"
            showIcon
            className="mb-4 rounded"
          />

          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
            <div className="text-sm font-semibold text-gray-900 mb-3">
              选择处理方式
            </div>

            <Radio.Group
              value={deleteType}
              onChange={(e) => {
                setDeleteType(e.target.value);
                if (e.target.value === 'direct') {
                  setTargetTagId(null);
                }
              }}
              className="w-full"
            >
              <Space direction="vertical" size={12} className="w-full">
                <div>
                  <Radio value="direct" className="text-sm text-gray-900">
                    直接删除
                  </Radio>
                  <div className="text-xs text-gray-500 ml-6 mt-1">
                    删除标签后，关联用户的标签将被清除
                  </div>
                </div>

                <div>
                  <Radio value="migrate" className="text-sm text-gray-900">
                    迁移用户后删除
                  </Radio>
                  {deleteType === 'migrate' && (
                    <div className="ml-6 mt-2">
                      <div className="text-xs text-gray-500 mb-2">
                        选择目标标签，用户将迁移到该标签：
                      </div>
                      <TagSelector
                        tagList={availableTags}
                        value={targetTagId}
                        onChange={setTargetTagId}
                        allowClear={false}
                        onlyEnabled={true}
                      />
                    </div>
                  )}
                </div>
              </Space>
            </Radio.Group>
          </div>
        </>
      )}
    </Modal>
  );
};

export default DeleteModal;
