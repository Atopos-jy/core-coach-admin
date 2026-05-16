import { FIELD_TYPE_OPTIONS } from '@/models/skill';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
  Button,
  Card,
  Collapse,
  Form,
  Input,
  Select,
  Space,
  Switch,
} from 'antd';
import React from 'react';

/**
 * 步骤配置面板
 *
 * 用于创作技能编辑 Drawer 内，管理多步骤表单的步骤和字段配置。
 * 使用 Collapse + Form.List 实现可折叠的步骤列表，
 * 每个步骤内嵌套 Form.List 管理字段数组。
 */
const StepConfigPanel: React.FC = () => {
  return (
    <Form.List name="steps">
      {(stepFields, { add: addStep, remove: removeStep }) => (
        <div>
          <Collapse
            defaultActiveKey={stepFields.map((f) => String(f.key))}
            items={stepFields.map((stepField, stepIndex) => ({
              key: String(stepField.key),
              label: (
                <div className="flex items-center justify-between w-full pr-4">
                  <span>
                    步骤 {stepIndex + 1}：
                    <Form.Item
                      noStyle
                      shouldUpdate={(prev, cur) =>
                        prev.steps?.[stepIndex]?.title !==
                        cur.steps?.[stepIndex]?.title
                      }
                    >
                      {({ getFieldValue }) =>
                        getFieldValue(['steps', stepIndex, 'title']) ||
                        '未命名步骤'
                      }
                    </Form.Item>
                  </span>
                  <DeleteOutlined
                    onClick={(e) => {
                      e.stopPropagation();
                      removeStep(stepField.name);
                    }}
                    className="text-red-400 hover:text-red-600"
                  />
                </div>
              ),
              children: (
                <div>
                  <Form.Item
                    label="步骤标题"
                    name={[stepField.name, 'title']}
                    rules={[{ required: true, message: '请输入步骤标题' }]}
                  >
                    <Input placeholder="请输入步骤标题" />
                  </Form.Item>

                  {/* 字段列表 */}
                  <Form.List name={[stepField.name, 'fields']}>
                    {(fieldFields, { add: addField, remove: removeField }) => (
                      <Card
                        size="small"
                        title="字段配置"
                        extra={
                          <Button
                            type="dashed"
                            size="small"
                            icon={<PlusOutlined />}
                            onClick={() =>
                              addField({
                                id: `field_${Date.now()}`,
                                label: '',
                                fieldType: 'input',
                                required: false,
                                sort: fieldFields.length + 1,
                              })
                            }
                          >
                            添加字段
                          </Button>
                        }
                      >
                        {fieldFields.map((field) => (
                          <Card
                            key={field.key}
                            size="small"
                            className="mb-3 bg-gray-50"
                            extra={
                              <DeleteOutlined
                                onClick={() => removeField(field.name)}
                                className="text-red-400 hover:text-red-600"
                              />
                            }
                          >
                            <Space
                              direction="vertical"
                              className="w-full"
                              size="small"
                            >
                              <div className="grid grid-cols-2 gap-3">
                                <Form.Item
                                  label="字段名称"
                                  name={[field.name, 'label']}
                                  rules={[
                                    {
                                      required: true,
                                      message: '请输入字段名称',
                                    },
                                  ]}
                                  className="mb-0"
                                >
                                  <Input placeholder="字段显示名称" />
                                </Form.Item>
                                <Form.Item
                                  label="字段类型"
                                  name={[field.name, 'fieldType']}
                                  rules={[
                                    {
                                      required: true,
                                      message: '请选择字段类型',
                                    },
                                  ]}
                                  className="mb-0"
                                >
                                  <Select
                                    placeholder="选择类型"
                                    options={FIELD_TYPE_OPTIONS}
                                  />
                                </Form.Item>
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <Form.Item
                                  label="占位提示"
                                  name={[field.name, 'placeholder']}
                                  className="mb-0"
                                >
                                  <Input placeholder="输入框占位文字" />
                                </Form.Item>
                                <Form.Item
                                  label="是否必填"
                                  name={[field.name, 'required']}
                                  valuePropName="checked"
                                  className="mb-0"
                                >
                                  <Switch
                                    checkedChildren="必填"
                                    unCheckedChildren="选填"
                                  />
                                </Form.Item>
                              </div>
                            </Space>
                          </Card>
                        ))}

                        {fieldFields.length === 0 && (
                          <div className="text-center text-gray-400 py-4">
                            暂无字段，点击上方按钮添加
                          </div>
                        )}
                      </Card>
                    )}
                  </Form.List>
                </div>
              ),
            }))}
          />

          <Button
            type="dashed"
            block
            icon={<PlusOutlined />}
            onClick={() =>
              addStep({
                id: `step_${Date.now()}`,
                title: '',
                fields: [],
                sort: stepFields.length + 1,
              })
            }
            className="mt-4"
          >
            添加步骤
          </Button>
        </div>
      )}
    </Form.List>
  );
};

export default StepConfigPanel;
