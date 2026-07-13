/**
 * 文件名: src/pages/Game/Detail/index.tsx
 * 功能: 游戏方案详情页面
 * 所属模块: 游戏管理
 * 核心作用: 展示游戏方案完整信息，包括基础信息、游戏大纲、白话稿等
 */

import PermissionSkeleton from '@/components/PermissionSkeleton';
import { getAdminFavoriteDetail, getGamePlanDetail } from '@/services/game';
import type { AdminFavoriteDetail, GamePlanDetail } from '@/types/game';
import { getTagColor } from '@/utils/tagColor';
import { ArrowLeftOutlined, CopyOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useNavigate, useParams, useSearchParams } from '@umijs/max';
import {
  Button,
  Card,
  Collapse,
  Descriptions,
  Space,
  Spin,
  Steps,
  Tag,
  Typography,
  message,
} from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

interface ParsedRound {
  title: string;
  props: string;
  rules: string;
  safety: string;
}

interface ParsedScript {
  title: string;
  content: string;
}

interface ParsedContent {
  gameName: string;
  gameType: string;
  space: string;
  preparation: string;
  rounds: ParsedRound[];
  scripts: ParsedScript[];
}

const parseGeneratedContent = (content: string): ParsedContent => {
  const result: ParsedContent = {
    gameName: '',
    gameType: '',
    space: '',
    preparation: '',
    rounds: [],
    scripts: [],
  };

  if (!content) return result;

  // 按大段落分割（1️⃣~6️⃣）
  const sections = content.split(/(?=\d️⃣【)/);

  for (const section of sections) {
    if (section.includes('【游戏名称】')) {
      result.gameName = section.replace(/.*【游戏名称】[：:]\s*/, '').trim();
    } else if (section.includes('【游戏形式】')) {
      result.gameType = section.replace(/.*【游戏形式】[：:]\s*/, '').trim();
    } else if (section.includes('【活动空间】')) {
      result.space = section.replace(/.*【活动空间】[：:]\s*/, '').trim();
    } else if (section.includes('【前期准备】')) {
      result.preparation = section.replace(/.*【前期准备】[：:]\s*/, '').trim();
    } else if (section.includes('【游戏大纲】')) {
      const roundBlocks = section.split(/(?=▶❶|▶❷|▶❸|▶❹|▶❺|▶❻|▶❼|▶❽|▶❾)/);
      for (const block of roundBlocks) {
        if (!block.includes('▶')) continue;
        const roundTitle =
          block.match(/▶(❶|❷|❸|❹|❺|❻|❼|❽|❾)【(.+?)】/)?.[2] || '';
        const propsMatch = block.match(
          /▷①（所需道具）[：:]\s*([\s\S]*?)(?=▷②)/,
        );
        const rulesMatch = block.match(
          /▷②（规则简述）[：:]\s*([\s\S]*?)(?=▷③)/,
        );
        const safetyMatch = block.match(
          /▷③（安全提醒）[：:]\s*([\s\S]*?)(?=$|▶)/,
        );
        result.rounds.push({
          title: roundTitle,
          props: propsMatch?.[1]?.trim() || '',
          rules: rulesMatch?.[1]?.trim() || '',
          safety: safetyMatch?.[1]?.trim() || '',
        });
      }
    } else if (section.includes('【游戏白话稿】')) {
      const scriptBlocks = section.split(/(?=▶❶|▶❷|▶❸|▶❹|▶❺|▶❻|▶❼|▶❽|▶❾)/);
      for (const block of scriptBlocks) {
        if (!block.includes('▶')) continue;
        const titleMatch = block.match(/▶(❶|❷|❸|❹|❺|❻|❼|❽|❾)(.*?)[：:]/);
        const scriptTitle = titleMatch?.[2]?.trim() || '';
        const scriptContent = block
          .replace(/▶(❶|❷|❸|❹|❺|❻|❼|❽|❾).*?[：:]\s*/, '')
          .trim();
        result.scripts.push({
          title: scriptTitle,
          content: scriptContent,
        });
      }
    }
  }

  return result;
};

const GameDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const source = searchParams.get('source');
  const isFavorite = source === 'favorite';
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState<GamePlanDetail | null>(null);
  const [favoriteDetail, setFavoriteDetail] =
    useState<AdminFavoriteDetail | null>(null);
  const [noPermission, setNoPermission] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    const fetcher = isFavorite
      ? getAdminFavoriteDetail(Number(id)).then((res) => {
          setFavoriteDetail(res);
          return res;
        })
      : getGamePlanDetail(Number(id)).then((res) => {
          setDetail(res);
          return res;
        });
    fetcher
      .catch((error) => {
        if (error?.message === '无权限访问') {
          setNoPermission(true);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, isFavorite]);

  if (loading) {
    return (
      <PageContainer breadcrumbRender={false}>
        <div style={{ textAlign: 'center', padding: 100 }}>
          <Spin size="large" />
        </div>
      </PageContainer>
    );
  }

  if (noPermission) {
    return (
      <PageContainer breadcrumbRender={false}>
        <PermissionSkeleton permission="admin:game:detail" type="descriptions">
          <div />
        </PermissionSkeleton>
      </PageContainer>
    );
  }

  const current = isFavorite ? favoriteDetail : detail;
  if (!current) {
    return (
      <PageContainer breadcrumbRender={false}>
        <div style={{ textAlign: 'center', padding: 100 }}>
          <Text type="secondary">未找到游戏方案详情</Text>
        </div>
      </PageContainer>
    );
  }

  const parsed = parseGeneratedContent(current.generated_content);

  const handleBack = () => {
    navigate(isFavorite ? '/game/admin' : '/game/list');
  };

  const handleCopyContent = () => {
    navigator.clipboard.writeText(current.generated_content);
    message.success('内容已复制到剪贴板');
  };

  const timeLabel = isFavorite ? '收藏时间' : '创建时间';
  const timeValue = isFavorite
    ? (favoriteDetail as AdminFavoriteDetail).collected_at
    : (detail as GamePlanDetail).created_at;

  return (
    <PageContainer
      title={
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack}></Button>
          <Title level={3} style={{ margin: 0 }}>
            {current.game_name}
          </Title>
        </Space>
      }
      breadcrumbRender={false}
    >
      <PermissionSkeleton permission="admin:game:detail" type="descriptions">
        {/* 基础信息 */}
        <Card title="基础信息" style={{ marginBottom: 16 }}>
          <Descriptions column={4}>
            <Descriptions.Item label="年龄段">
              {current.age}岁
            </Descriptions.Item>
            <Descriptions.Item label="游戏形式">
              <Tag color={getTagColor(current.game_type)}>
                {current.game_type}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="收藏人">
              {current.user_nick_name || '-'} (ID: {current.user_id})
            </Descriptions.Item>
            <Descriptions.Item label={timeLabel}>
              {timeValue ? dayjs(timeValue).format('YYYY-MM-DD HH:mm:ss') : '-'}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* 活动空间 */}
        {parsed.space && (
          <Card title="活动空间" style={{ marginBottom: 16 }}>
            <Paragraph>{parsed.space}</Paragraph>
          </Card>
        )}

        {/* 前期准备 */}
        {parsed.preparation && (
          <Card title="前期准备" style={{ marginBottom: 16 }}>
            <Paragraph>{parsed.preparation}</Paragraph>
          </Card>
        )}

        {/* 游戏轮次 */}
        {parsed.rounds.length > 0 && (
          <Card title="游戏轮次" style={{ marginBottom: 16 }}>
            <Steps
              direction="vertical"
              current={-1}
              items={parsed.rounds.map((round) => ({
                title: round.title,
                description: (
                  <Card size="small" style={{ marginTop: 8 }}>
                    <Paragraph>
                      <Text strong>所需道具：</Text>
                      <br />
                      {round.props}
                    </Paragraph>
                    <Paragraph>
                      <Text strong>规则简述：</Text>
                      <br />
                      {round.rules}
                    </Paragraph>
                    <Paragraph>
                      <Text type="danger" strong>
                        安全提醒：
                      </Text>
                      <br />
                      <Text type="danger">{round.safety}</Text>
                    </Paragraph>
                  </Card>
                ),
              }))}
            />
          </Card>
        )}

        {/* 游戏白话稿 */}
        {parsed.scripts.length > 0 && (
          <Card
            title="游戏白话稿"
            extra={
              <Button icon={<CopyOutlined />} onClick={handleCopyContent}>
                复制全部
              </Button>
            }
            style={{ marginBottom: 16 }}
          >
            <Collapse>
              {parsed.scripts.map((script, index) => (
                <Panel
                  header={script.title || `第${index + 1}部分`}
                  key={index}
                >
                  <Paragraph>{script.content}</Paragraph>
                </Panel>
              ))}
            </Collapse>
          </Card>
        )}

        {/* 背景音乐 */}
        {current.music_url && (
          <Card title="背景音乐" style={{ marginBottom: 16 }}>
            <audio controls src={current.music_url} style={{ width: '100%' }} />
          </Card>
        )}

        {/* 原始内容 */}
        <Card
          title="原始生成内容"
          extra={
            <Button icon={<CopyOutlined />} onClick={handleCopyContent}>
              复制
            </Button>
          }
        >
          <Paragraph
            style={{
              whiteSpace: 'pre-wrap',
              maxHeight: 400,
              overflow: 'auto',
              background: '#fafafa',
              padding: 16,
              borderRadius: 8,
            }}
          >
            {current.generated_content}
          </Paragraph>
        </Card>
      </PermissionSkeleton>
    </PageContainer>
  );
};

export default GameDetail;
