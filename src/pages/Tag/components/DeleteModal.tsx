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
        <div style={{ fontSize: 16, fontWeight: 600, color: '#1f2329' }}>
          删除标签
        </div>
      }
      open={visible}
      onCancel={onCancel}
      width={520}
      footer={
        <div
          style={{
            borderTop: '1px solid #f0f0f0',
            paddingTop: 16,
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 12,
          }}
        >
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '6px 16px',
              border: '1px solid #d9d9d9',
              borderRadius: 6,
              background: '#fff',
              cursor: 'pointer',
              fontSize: 14,
              color: '#333',
            }}
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!canConfirm || loading}
            style={{
              padding: '6px 16px',
              border: 'none',
              borderRadius: 6,
              background: canConfirm && !loading ? '#f53f3f' : '#d9d9d9',
              color: '#fff',
              cursor: canConfirm && !loading ? 'pointer' : 'not-allowed',
              fontSize: 14,
              fontWeight: 500,
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => {
              if (canConfirm && !loading) {
                e.currentTarget.style.background = '#d93026';
              }
            }}
            onMouseLeave={(e) => {
              if (canConfirm && !loading) {
                e.currentTarget.style.background = '#f53f3f';
              }
            }}
          >
            {loading ? '删除中...' : '确认删除'}
          </button>
        </div>
      }
      styles={{
        body: { paddingTop: 12 },
      }}
    >
      <div style={{ fontSize: 14, color: '#666', marginBottom: 16 }}>
        是否确定删除
        <span style={{ color: '#fa8c16', fontWeight: 600, margin: '0 4px' }}>
          【{tagName}】
        </span>
        ？删除后不可恢复。
        {isDisabled && (
          <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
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
          style={{
            marginBottom: 16,
            borderRadius: 6,
            backgroundColor: '#f6ffed',
            borderColor: '#b7eb8f',
          }}
          icon={<span style={{ color: '#52c41a', fontSize: 16 }}>✓</span>}
        />
      ) : (
        <>
          <Alert
            message={`该标签下共有 ${userCount} 名关联用户，删除前需选择用户迁移方式`}
            type="warning"
            showIcon
            style={{
              marginBottom: 16,
              borderRadius: 6,
              backgroundColor: '#fff7e6',
              borderColor: '#ffd591',
            }}
            icon={<span style={{ color: '#fa8c16', fontSize: 16 }}>⚠</span>}
          />

          {/* 迁移选项区域 */}
          <div
            style={{
              background: '#fff',
              border: '1px solid #e8e8e8',
              borderRadius: 8,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: '#333',
                marginBottom: 12,
              }}
            >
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
              style={{ width: '100%' }}
            >
              <Space direction="vertical" size={12} style={{ width: '100%' }}>
                {/* 选项1：一键迁移为基础问答功能（默认标签） */}
                <div>
                  <Radio
                    value="default"
                    style={{ fontSize: 14, color: '#333' }}
                    disabled={!defaultTag}
                  >
                    一键迁移为基础问答功能（默认权限）
                    {defaultTag && (
                      <span
                        style={{
                          marginLeft: 8,
                          color: defaultTag.color,
                          fontWeight: 600,
                        }}
                      >
                        【{defaultTag.name}】
                      </span>
                    )}
                  </Radio>
                  <div
                    style={{
                      fontSize: 12,
                      color: '#999',
                      marginLeft: 24,
                      marginTop: 4,
                    }}
                  >
                    {defaultTag
                      ? `自动将所有关联用户迁移至【${defaultTag.name}】标签，用户将拥有默认权限`
                      : '系统未设置默认标签，请选择手动迁移'}
                  </div>
                </div>

                {/* 选项2：手动迁移至其他指定标签 */}
                <div>
                  <Radio value="custom" style={{ fontSize: 14, color: '#333' }}>
                    手动迁移至其他指定标签
                  </Radio>
                  {migrateType === 'custom' && (
                    <div style={{ marginLeft: 24, marginTop: 8 }}>
                      <TagSelector
                        tagList={availableTags}
                        value={targetTagId}
                        onChange={setTargetTagId}
                        allowClear={false}
                        onlyEnabled={false}
                      />
                      <div
                        style={{
                          fontSize: 12,
                          color: '#999',
                          marginTop: 4,
                        }}
                      >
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
