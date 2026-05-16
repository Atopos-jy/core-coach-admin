import { PlusOutlined } from '@ant-design/icons';
import { useModel } from '@umijs/max';
import type { UploadFile, UploadProps } from 'antd';
import { Form, Input, Modal, Switch, Upload, message } from 'antd';
import React, { useEffect } from 'react';

/**
 * 道具编辑弹窗
 *
 * - 弹窗开关来自 useModel('props')
 * - 包含名称、图片上传、状态
 * - 完成编辑后通过 onSuccess 回调通知父组件刷新列表
 */
interface PropsEditModalProps {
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
  if (file.url) return file.url;
  if (file.response?.url) return file.response.url;
  if (file.thumbUrl) return file.thumbUrl;
  return '';
};

const PropsEditModal: React.FC<PropsEditModalProps> = ({ onSuccess }) => {
  const propsModel = useModel('props');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const {
    editModalVisible = false,
    selectedPropId = null,
    closeModal = () => {},
    fetchPropDetail = async () => null,
    addProp = async () => {},
    editProp = async () => {},
  } = propsModel ?? {};

  const isEdit = selectedPropId !== null;

  useEffect(() => {
    if (!editModalVisible) return;

    if (isEdit && fetchPropDetail && selectedPropId) {
      setLoading(true);
      fetchPropDetail(selectedPropId)
        .then((res) => {
          if (res) {
            form.setFieldsValue({
              name: res.name,
              image: urlToFileList(res.image),
              status: res.status === 1,
            });
          }
        })
        .finally(() => setLoading(false));
    } else {
      form.resetFields();
      form.setFieldsValue({ status: true });
    }
  }, [editModalVisible, selectedPropId, isEdit]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const payload = {
        name: values.name,
        image: fileListToUrl(values.image),
        status: values.status ? 1 : 0,
      };

      if (isEdit) {
        await editProp({ id: selectedPropId!, ...payload });
        message.success('更新成功');
      } else {
        await addProp(payload);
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
      title={isEdit ? '编辑道具' : '新建道具'}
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
          label="道具名称"
          name="name"
          rules={[{ required: true, message: '请输入道具名称' }]}
        >
          <Input placeholder="请输入道具名称" />
        </Form.Item>

        <Form.Item
          label="道具图片"
          name="image"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          rules={[{ required: true, message: '请上传道具图片' }]}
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

        <Form.Item label="是否启用" name="status" valuePropName="checked">
          <div className="flex items-center">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
            <span className="ml-3 text-gray-500 text-sm">
              禁用后该道具将不可使用
            </span>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PropsEditModal;
