import { createMusic, updateMusic, uploadMusic } from '@/services/music';
import type { MusicItem, UploadMusicResponse } from '@/types/music';
import { UploadOutlined } from '@ant-design/icons';
import type { ProFormInstance } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import type { UploadFile } from 'antd';
import { Button, Upload, message } from 'antd';
import React, { useRef, useState } from 'react';

interface EditModalProps {
  open: boolean;
  record: MusicItem | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const EditModal: React.FC<EditModalProps> = ({
  open,
  record,
  onCancel,
  onSuccess,
}) => {
  const formRef = useRef<ProFormInstance>();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploadResult, setUploadResult] = useState<UploadMusicResponse | null>(
    null,
  );
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await uploadMusic(formData);
      setUploadResult(res);
      formRef.current?.setFieldsValue({
        music_name: res.file_name,
        duration: res.duration,
      });
      message.success('文件上传成功');
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setUploading(false);
    }
  };

  const handleReset = () => {
    setFileList([]);
    setUploadResult(null);
    formRef.current?.resetFields();
  };

  return (
    <ModalForm
      title={record ? '编辑音乐' : '新增音乐'}
      formRef={formRef}
      open={open}
      onOpenChange={(visible) => {
        if (!visible) {
          handleReset();
          onCancel();
        }
      }}
      initialValues={record ?? { status: 1 }}
      onFinish={async (formValues) => {
        if (!record) {
          if (!uploadResult) {
            message.error('请先上传音乐文件');
            return false;
          }
          await createMusic({
            music_name: formValues.music_name,
            music_url: uploadResult.url,
            duration: uploadResult.duration,
            status: formValues.status ?? 1,
          });
          message.success('新增成功');
        } else {
          await updateMusic(record.id, formValues.music_name);
          message.success('修改成功');
        }
        handleReset();
        onSuccess();
        return true;
      }}
    >
      <ProFormText
        name="music_name"
        label="音乐名称"
        rules={[{ required: true }]}
      />
      <ProFormText
        name="duration"
        label="时长"
        placeholder="上传后自动填充"
        disabled
      />
      {!record && (
        <ProFormSwitch
          name="status"
          label="状态"
          checkedChildren="启用"
          unCheckedChildren="禁用"
          valuePropName="checked"
          getValueFromEvent={(checked) => (checked ? 1 : 0)}
          initialValue={1}
        />
      )}
      {!record && (
        <Upload
          accept=".mp3"
          maxCount={1}
          fileList={fileList}
          beforeUpload={(file) => {
            if (file.size > 30 * 1024 * 1024) {
              message.error('文件大小不能超过15MB');
              return false;
            }
            setFileList([file]);
            handleUpload(file);
            return false;
          }}
          onRemove={() => {
            setFileList([]);
            setUploadResult(null);
            formRef.current?.setFieldsValue({ duration: undefined });
          }}
        >
          <Button icon={<UploadOutlined />} loading={uploading}>
            {uploadResult ? '重新上传' : '选择音乐文件 (MP3, 最大15MB)'}
          </Button>
        </Upload>
      )}
    </ModalForm>
  );
};

export default EditModal;
