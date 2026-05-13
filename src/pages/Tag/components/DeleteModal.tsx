import TagSelector from '@/components/TagSelector';
import { useModel } from '@umijs/max';
import { Alert, Modal, Radio, Space } from 'antd';
import React, { useEffect, useState } from 'react';

interface DeleteModalProps {
  visible: boolean;
  tagId: number | null;
  tagName: string;
  userCount: number;
  isDisabled: boolean;
  onCancel: () => void;
  onConfirm: (migrateToTagId?: number) => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  visible,
  tagId,
  tagName,
  userCount,
  isDisabled,
  onCancel,
  onConfirm,
}) => {
  const { tagList } = useModel('tag');
  const [migrateType, setMigrateType] = useState<'default' | 'custom'>(
    'default',
  );
  const [targetTagId, setTargetTagId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // 获取默认标签
  const defaultTag = tagList.find((tag) => tag.isDefault && tag.status === 1);

  // 重置状态
  useEffect(() => {
    if (visible) {
      setMigrateType('default');
      setTargetTagId(null);
      setLoading(false);
    }
  }, [visible]);

  // 获取可迁移的标签列表（排除当前标签和禁用标签）
  const availableTags = tagList.filter(
    (tag) => tag.id !== tagId && tag.status === 1,
  );

  // 确认按钮是否可点击
  const canConfirm =
    userCount === 0 ||
    (migrateType === 'default' && defaultTag) ||
    (migrateType === 'custom' && targetTagId !== null);

  const handleConfirm = async () => {
    if (!canConfirm) return;

    setLoading(true);
    try {
      if (userCount > 0 && migrateType === 'custom') {
        await onConfirm(targetTagId!);
      } else if (userCount > 0 && migrateType === 'default') {
        // 迁移到默认标签
        await onConfirm(defaultTag?.id);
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

      {/* 用户数量提示 */}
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
            message={`该标签下共有 ${userCount} 名关联用户，删除前需选择用户迁移方式`}
            type="warning"
            showIcon
            className="mb-4 rounded"
          />

          {/* 迁移选项区域 */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
            <div className="text-sm font-semibold text-gray-900 mb-3">
              选择用户迁移方式
            </div>

            <Radio.Group
              value={migrateType}
              onChange={(e) => {
                setMigrateType(e.target.value);
                if (e.target.value === 'default') {
                  setTargetTagId(null);
                }
              }}
              className="w-full"
            >
              <Space direction="vertical" size={12} className="w-full">
                {/* 选项1：一键迁移为基础问答功能（默认标签） */}
                <div>
                  <Radio
                    value="default"
                    className="text-sm text-gray-900"
                    disabled={!defaultTag}
                  >
                    一键迁移为基础问答功能（默认权限）
                    {defaultTag && (
                      <span
                        className="ml-2 font-semibold"
                        style={{ color: defaultTag.color }}
                      >
                        【{defaultTag.name}】
                      </span>
                    )}
                  </Radio>
                  <div className="text-xs text-gray-500 ml-6 mt-1">
                    {defaultTag
                      ? `自动将所有关联用户迁移至【${defaultTag.name}】标签，用户将拥有默认权限`
                      : '系统未设置默认标签，请选择手动迁移'}
                  </div>
                </div>

                {/* 选项2：手动迁移至其他指定标签 */}
                <div>
                  <Radio value="custom" className="text-sm text-gray-900">
                    手动迁移至其他指定标签
                  </Radio>
                  {migrateType === 'custom' && (
                    <div className="ml-6 mt-2">
                      <TagSelector
                        tagList={availableTags}
                        value={targetTagId}
                        onChange={setTargetTagId}
                        allowClear={false}
                        onlyEnabled={false}
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        仅显示正常启用、未删除的标签
                      </div>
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
