import type { TagItem } from '@/types';
import { Tag } from 'antd';
import React from 'react';

interface TagSelectorProps {
  /** 标签列表 */
  tagList: TagItem[];
  /** 当前选中的标签ID */
  value?: number | null;
  /** 选中变化回调 */
  onChange?: (tagId: number | null) => void;
  /** 是否允许取消选中 */
  allowClear?: boolean;
  /** 是否只显示启用的标签 */
  onlyEnabled?: boolean;
  /** 需要排除的标签ID列表 */
  excludeIds?: number[];
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 自定义类名 */
  className?: string;
}

/**
 * 标签选择器组件
 *
 * 用于选择会员标签，支持单选模式
 * 可配置是否允许取消选中、是否只显示启用标签等
 */
const TagSelector: React.FC<TagSelectorProps> = ({
  tagList,
  value,
  onChange,
  allowClear = true,
  onlyEnabled = true,
  excludeIds = [],
  style,
  className,
}) => {
  // 过滤标签列表
  const filteredTags = tagList.filter((tag) => {
    // 排除指定的标签
    if (excludeIds.includes(tag.id)) return false;
    // 只显示启用的标签
    if (onlyEnabled && tag.status !== 1) return false;
    return true;
  });

  const handleTagClick = (tagId: number) => {
    if (!onChange) return;

    // 如果点击的是已选中的标签
    if (value === tagId) {
      // 允许取消选中
      if (allowClear) {
        onChange(null);
      }
    } else {
      // 选中新标签
      onChange(tagId);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px 8px',
        ...style,
      }}
      className={className}
    >
      {filteredTags.length === 0 ? (
        <div style={{ color: '#999', fontSize: 14 }}>暂无可选标签</div>
      ) : (
        filteredTags.map((tag) => {
          const isChecked = value === tag.id;
          return (
            <Tag.CheckableTag
              key={tag.id}
              checked={isChecked}
              onChange={() => handleTagClick(tag.id)}
              style={{
                borderColor: tag.color,
                color: isChecked ? '#fff' : tag.color,
                backgroundColor: isChecked ? tag.color : '#fff',
                padding: '4px 12px',
                borderRadius: 4,
                fontSize: 14,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: `1px solid ${tag.color}`,
              }}
            >
              {tag.tag_name}
            </Tag.CheckableTag>
          );
        })
      )}
    </div>
  );
};

export default TagSelector;
