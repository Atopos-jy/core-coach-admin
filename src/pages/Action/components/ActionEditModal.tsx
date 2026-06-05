import { uploadFile } from '@/services/action';
import { PlusOutlined } from '@ant-design/icons';
import { useModel } from '@umijs/max';
import type { UploadFile, UploadProps } from 'antd';
import { Form, Input, Modal, Switch, Upload, message } from 'antd';
import React from 'react';

interface ActionEditModalProps {
  onSuccess?: () => void;
}

const urlToFileList = (url: string): UploadFile[] => {
  if (!url) return [];
  return [{ uid: '-1', name: 'image', status: 'done', url }];
};

const ActionEditModal: React.FC<ActionEditModalProps> = ({ onSuccess }) => {
  const actionModel = useModel('action');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  const [imageUploading, setImageUploading] = React.useState(false);
  const [qrcodeUploading, setQrcodeUploading] = React.useState(false);
  const [imageFileList, setImageFileList] = React.useState<UploadFile[]>([]);
  const [qrcodeFileList, setQrcodeFileList] = React.useState<UploadFile[]>([]);
  const [statusEnabled, setStatusEnabled] = React.useState(true);

  const {
    editModalVisible = false,
    selectedRecord = null,
    closeModal = () => {},
    addAction = async () => {},
    editAction = async () => {},
  } = actionModel ?? {};

  const isEdit = selectedRecord !== null;

  React.useEffect(() => {
    if (!editModalVisible) return;
    if (selectedRecord) {
      form.setFieldsValue({ action_name: selectedRecord.action_name });
      setStatusEnabled(selectedRecord.status === 1);
      setImageFileList(urlToFileList(selectedRecord.image_url));
      setQrcodeFileList(urlToFileList(selectedRecord.video_url));
    } else {
      form.resetFields();
      setStatusEnabled(true);
      setImageFileList([]);
      setQrcodeFileList([]);
    }
  }, [editModalVisible, selectedRecord]);

  const getUploadedUrl = (fileList: UploadFile[]): string => {
    if (fileList.length === 0) return '';
    const file = fileList[0];
    if (file.response?.url) return file.response.url;
    if (file.url) return file.url;
    return '';
  };

  const handleClose = () => {
    setImageFileList([]);
    setQrcodeFileList([]);
    closeModal();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const imageUrl = getUploadedUrl(imageFileList);
      const videoUrl = getUploadedUrl(qrcodeFileList);
      if (!imageUrl) {
        message.error('请上传动作图片');
        return;
      }
      if (!videoUrl) {
        message.error('请上传二维码');
        return;
      }

      setLoading(true);

      const payload = {
        action_name: values.action_name,
        image_url: imageUrl,
        video_url: videoUrl,
        status: statusEnabled ? 1 : 0,
      };

      if (isEdit) {
        await editAction({ id: selectedRecord!.id, ...payload });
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

  const createUploadHandler =
    (setUploading: (v: boolean) => void): UploadProps['customRequest'] =>
    async ({ file, onSuccess: onOk, onError: onErr }) => {
      setUploading(true);
      try {
        const res = await uploadFile(file as File);
        onOk?.({ url: res.file_url });
      } catch (err) {
        onErr?.(err as Error);
        message.error('上传失败');
      } finally {
        setUploading(false);
      }
    };

  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('只能上传图片文件');
      return Upload.LIST_IGNORE;
    }
    const isLt2M = file.size / 1024 / 1024 < 10;
    if (!isLt2M) {
      message.error('图片大小不能超过 10MB');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const uploadButton = (uploading: boolean) => (
    <div>
      <PlusOutlined spin={uploading} />
      <div style={{ marginTop: 6 }}>{uploading ? '上传中...' : '上传'}</div>
    </div>
  );

  return (
    <Modal
      key={selectedRecord?.id ?? 'create'}
      title={isEdit ? '编辑动作' : '新增动作'}
      open={editModalVisible}
      onOk={handleSubmit}
      onCancel={handleClose}
      confirmLoading={loading}
      width={520}
      centered
      destroyOnClose
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="动作名称"
          name="action_name"
          rules={[{ required: true, message: '请输入动作名称' }]}
        >
          <Input placeholder="请输入动作名称" />
        </Form.Item>

        <div style={{ display: 'flex', gap: 16 }}>
          <Form.Item label="动作图片" required style={{ flex: 1 }}>
            <Upload
              listType="picture-card"
              maxCount={1}
              fileList={imageFileList}
              customRequest={createUploadHandler(setImageUploading)}
              beforeUpload={beforeUpload}
              onChange={({ fileList }) => setImageFileList(fileList)}
              onRemove={() => setImageFileList([])}
            >
              {imageFileList.length >= 1 ? null : uploadButton(imageUploading)}
            </Upload>
          </Form.Item>

          <Form.Item label="二维码" required style={{ flex: 1 }}>
            <Upload
              listType="picture-card"
              maxCount={1}
              fileList={qrcodeFileList}
              customRequest={createUploadHandler(setQrcodeUploading)}
              beforeUpload={beforeUpload}
              onChange={({ fileList }) => setQrcodeFileList(fileList)}
              onRemove={() => setQrcodeFileList([])}
            >
              {qrcodeFileList.length >= 1
                ? null
                : uploadButton(qrcodeUploading)}
            </Upload>
          </Form.Item>
        </div>

        <Form.Item label="是否启用">
          <div className="flex items-center gap-3">
            <Switch
              checked={statusEnabled}
              onChange={setStatusEnabled}
              checkedChildren="启用"
              unCheckedChildren="禁用"
            />
            <span className="text-gray-500 text-xs">
              禁用后该动作将不可使用
            </span>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ActionEditModal;
