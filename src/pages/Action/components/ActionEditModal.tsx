import { PlusOutlined } from '@ant-design/icons';
import { useModel } from '@umijs/max';
import type { UploadFile, UploadProps } from 'antd';
import { Form, Input, Modal, Switch, Upload, message } from 'antd';
import React, { useEffect } from 'react';

/**
 * 动作编辑弹窗
 *
 * - 弹窗开关来自 useModel('action')
 * - 包含名称、图片上传、二维码上传、状态
 * - 完成编辑后通过 onSuccess 回调通知父组件刷新列表
 */
interface ActionEditModalProps {
  onSuccess?: () => void;
}

/** 将图片URL转为 UploadFile 格式 */
const urlToFileList = (url: string): UploadFile[] => {
  if (!url) return [];
  return [
    {
      uid: '-1',
      name: 'image',
      status: 'done',
      url,
    },
  ];
};

/** 从 UploadFile 列表中提取URL */
const fileListToUrl = (fileList: UploadFile[] | undefined): string => {
  if (!fileList || fileList.length === 0) return '';
  const file = fileList[0];
  // 如果是已有的文件（编辑回显），直接返回 url
  if (file.url) return file.url;
  // 如果是新上传的文件，返回 response 中的 url 或 thumbUrl
  if (file.response?.url) return file.response.url;
  if (file.thumbUrl) return file.thumbUrl;
  return '';
};

const ActionEditModal: React.FC<ActionEditModalProps> = ({ onSuccess }) => {
  const actionModel = useModel('action');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const {
    editModalVisible = false,
    selectedActionId = null,
    closeModal = () => {},
    fetchActionDetail = async () => null,
    addAction = async () => {},
    editAction = async () => {},
  } = actionModel ?? {};

  const isEdit = selectedActionId !== null;

  useEffect(() => {
    if (!editModalVisible) return;

    if (isEdit && fetchActionDetail && selectedActionId) {
      setLoading(true);
      fetchActionDetail(selectedActionId)
        .then((res) => {
          if (res) {
            form.setFieldsValue({
              name: res.name,
              image: urlToFileList(res.image),
              qrcode: urlToFileList(res.qrcode),
              status: res.status === 1,
            });
          }
        })
        .finally(() => setLoading(false));
    } else {
      form.resetFields();
      form.setFieldsValue({ status: true });
    }
  }, [editModalVisible, selectedActionId, isEdit]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const payload = {
        name: values.name,
        image: fileListToUrl(values.image),
        qrcode: fileListToUrl(values.qrcode),
        status: values.status ? 1 : 0,
      };

      if (isEdit) {
        await editAction({ id: selectedActionId!, ...payload });
        message.success('更新成功');
      } else {
        await addAction(payload);
        message.success('创建成功');
      }

      closeModal();
      onSuccess?.();
    } catch {
      // validateFields 失败时 antd 自动显示校验信息
    } finally {
      setLoading(false);
    }
  };

  /** 自定义上传（mock：实际项目替换为真实上传接口） */
  const customUpload: UploadProps['customRequest'] = ({
    file,
    onSuccess: onOk,
  }) => {
    // 模拟上传成功，实际项目中这里调用上传接口
    setTimeout(() => {
      onOk?.({ url: URL.createObjectURL(file as Blob) });
    }, 500);
  };

  /** 上传前校验 */
  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('只能上传图片文件');
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('图片大小不能超过 2MB');
      return false;
    }
    return true;
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>上传</div>
    </div>
  );

  return (
    <Modal
      title={isEdit ? '编辑动作' : '新建动作'}
      open={editModalVisible}
      onOk={handleSubmit}
      onCancel={closeModal}
      confirmLoading={loading}
      width={520}
      centered
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="动作名称"
          name="name"
          rules={[{ required: true, message: '请输入动作名称' }]}
        >
          <Input placeholder="请输入动作名称" />
        </Form.Item>

        <div style={{ display: 'flex', gap: 16 }}>
          <Form.Item
            label="动作图片"
            name="image"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: '请上传动作图片' }]}
            style={{ flex: 1 }}
          >
            <Upload
              listType="picture-card"
              maxCount={1}
              customRequest={customUpload}
              beforeUpload={beforeUpload}
            >
              {uploadButton}
            </Upload>
          </Form.Item>

          <Form.Item
            label="二维码"
            name="qrcode"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: '请上传二维码' }]}
            style={{ flex: 1 }}
          >
            <Upload
              listType="picture-card"
              maxCount={1}
              customRequest={customUpload}
              beforeUpload={beforeUpload}
            >
              {uploadButton}
            </Upload>
          </Form.Item>
        </div>

        <Form.Item label="是否启用" name="status" valuePropName="checked">
          <div className="flex items-center">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
            <span className="ml-3 text-gray-500 text-sm">
              禁用后该动作将不可使用
            </span>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ActionEditModal;
