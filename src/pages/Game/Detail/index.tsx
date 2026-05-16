/**
 * 文件名: src/pages/Game/Detail/index.tsx
 * 功能: 游戏详情页面
 * 所属模块: 游戏管理
 * 核心作用: 展示游戏完整信息，包括基础信息、道具、轮次、白话稿等
 */

import { ArrowLeftOutlined, CopyOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import {
  Button,
  Card,
  Collapse,
  Descriptions,
  Space,
  Steps,
  Tag,
  Typography,
  message,
} from 'antd';
import React from 'react';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const GameDetail: React.FC = () => {
  const navigate = useNavigate();
  // 模拟游戏数据
  const gameData = {
    id: 20007,
    name: '小兔子跳跳的森林寻宝大冒险',
    age: 3,
    gameType: '散点式',
    space: '≥50㎡',
    status: 1,
    createdAt: '2025-05-20 14:30',
    updatedAt: '2025-05-21 09:15',
    creator: '张老师',

    // 前期准备
    preparation: [
      { name: '三角架', count: 3, detail: '2个升降三角架+1个长三角架' },
      { name: '黄色布条', count: 1 },
      { name: '蓝色布条', count: 1 },
      { name: '绿色布条', count: 1 },
      { name: '绿色布垫', count: 1 },
      { name: '红色草莓', count: 1, detail: '泡沫道具' },
      { name: '彩色卡纸', count: 1, detail: '魔法花瓣' },
      { name: '蓝色布垫', count: 1 },
      { name: '圆石头', count: 2, detail: '光滑鹅卵石道具' },
      { name: '铃铛石子', count: 1, detail: '亮闪闪石头' },
      { name: '会说话的橡果', count: 1, detail: '带声音的玩具橡果' },
      { name: '魔法橡果', count: 1 },
    ],

    // 游戏轮次
    rounds: [
      {
        title: '第一轮次',
        props: [
          '升降三角架（矮）1个',
          '黄色布条1个',
          '绿色布垫1个',
          '红色草莓',
          '彩色卡纸',
        ],
        rules:
          '从起点并脚跳5米到蘑菇屋，弯腰钻过升降三角架下方5米，在绿色布垫找红色草莓交给松鼠奶奶，获得魔法花瓣并脚跳回起点10米',
        safety: '钻爬时头低下，不推挤前面的小兔子；跳的时候脚尖落地轻轻跳',
      },
      {
        title: '第二轮次',
        props: [
          '升降三角架（矮）1个',
          '蓝色布条1个',
          '蓝色布垫1个',
          '圆石头2颗',
          '铃铛石子',
        ],
        rules:
          '持花瓣并脚跳10米到小溪边，跨过横向放倒的升降三角架3步（每跨1步数1个数），在蓝色布垫找2颗圆石头交给小青蛙，获得亮闪闪石头慢跑回起点20米',
        safety: '跨跳时脚抬高，落地站稳再走；石头要轻轻拿，不扔不摔',
      },
      {
        title: '第三轮次',
        props: [
          '长三角架（高）1个',
          '绿色布条1个',
          '会说话的橡果1颗',
          '魔法橡果',
        ],
        rules:
          '持石头和花瓣快速跑15米到橡树林，围绕长三角架绕跑3圈（边跑边说"左绕绕/右绕绕"），在绿色布条覆盖区找1颗会说话的橡果交给猫头鹰爷爷，获得魔法橡果并脚跳回中央集合点10米',
        safety: '绕跑时保持距离，不撞到"大树"；蹲下拾橡果时慢慢起身',
      },
    ],

    // 游戏白话稿
    script: {
      opening:
        '宝宝们看！今天我们都是小兔子跳跳（分发兔子头饰），要去森林里帮妈妈找魔法礼物哦！森林里有蘑菇屋、小溪和橡树林，每个地方都有朋友等着我们帮忙～拿到花瓣、石头和橡果，就能变出彩虹糖啦！现在我们先活动活动小脚丫（带领做原地踏步+脚踝转动），准备出发！',
      round1:
        '小兔子们好呀！我是松鼠奶奶～我的草莓掉在草丛里啦，红色的哦！你们能钻过蘑菇屋的小门（指三角架下方），帮我找回来吗？找到的宝宝会得到会发光的花瓣哦！跳的时候要像小兔子一样，脚尖轻轻碰地～',
      round2:
        '呱呱！小兔子们带着花瓣来啦！小溪里的石头堆倒了，我需要3颗石头才能搭凳子～你们看（指三角架），跨过这块大石头，然后在蓝色的溪边找2颗圆石头给我，就能拿到会唱歌的石头啦！跨的时候脚要抬高，像小青蛙跳荷叶一样哦！',
      round3:
        '呼——小兔子们真棒！我的橡果藏在树叶下面啦（指绿色布条）！你们先绕着大树跑3圈（示范绕三角架跑），边跑边说"左绕绕"，然后蹲下来翻开树叶找橡果～找到的宝宝就能拿到会说话的橡果啦！跑的时候不要撞到大树，慢慢跑哦！',
      ending:
        '哇！所有小兔子都集齐了3件礼物（展示花瓣/石头/橡果）！现在请把礼物放进中间的魔法篮子里——1、2、3，变！（从篮子里拿出彩虹糖贴纸）这是你们勇敢冒险的奖励！今天我们钻过了蘑菇屋、跨过了小溪、绕着大树跑，还认识了红色草莓、圆石头和树叶下面的橡果，是不是超级棒？下次我们还可以去森林探险哦！现在轻轻拍拍小胳膊、小腿，放松一下吧～',
    },
  };

  const handleBack = () => {
    navigate('/game/list');
  };

  const handleCopyScript = () => {
    const fullScript = `【开场白】\n${gameData.script.opening}\n\n【第一轮】\n${gameData.script.round1}\n\n【第二轮】\n${gameData.script.round2}\n\n【第三轮】\n${gameData.script.round3}\n\n【结束语】\n${gameData.script.ending}`;
    navigator.clipboard.writeText(fullScript);
    message.success('白话稿已复制到剪贴板');
  };

  return (
    <PageContainer
      title={
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack}></Button>
          <Title level={3} style={{ margin: 0 }}>
            {gameData.name}
          </Title>
        </Space>
      }
      breadcrumbRender={false}
    >
      {/* 基础信息 */}
      <Card title="基础信息" style={{ marginBottom: 16 }}>
        <Descriptions column={4}>
          <Descriptions.Item label="游戏ID">{gameData.id}</Descriptions.Item>
          <Descriptions.Item label="年龄段">{gameData.age}岁</Descriptions.Item>
          <Descriptions.Item label="游戏形式">
            {gameData.gameType}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 道具总览 */}
      <Card
        title={`📦 所有道具 (${gameData.preparation.length}件)`}
        style={{ marginBottom: 16 }}
      >
        <Space wrap>
          {gameData.preparation.map((item, index) => (
            <Tag
              key={index}
              color="blue"
              style={{ fontSize: 14, padding: '4px 12px' }}
            >
              {item.name} × {item.count}
              {item.detail && ` (${item.detail})`}
            </Tag>
          ))}
        </Space>
      </Card>

      {/* 游戏轮次 */}
      <Card title="游戏轮次" style={{ marginBottom: 16 }}>
        <Steps
          direction="vertical"
          current={-1}
          items={gameData.rounds.map((round) => ({
            title: round.title,
            description: (
              <Card size="small" style={{ marginTop: 8 }}>
                <Paragraph>
                  <Text strong>所需道具：</Text>
                  <br />
                  {round.props.map((prop, i) => (
                    <Tag key={i} style={{ marginTop: 4 }}>
                      {prop}
                    </Tag>
                  ))}
                </Paragraph>
                <Paragraph>
                  <Text strong>规则简述：</Text>
                  <br />
                  {round.rules}
                </Paragraph>
                <Paragraph>
                  <Text type="danger" strong>
                    ⚠️ 安全提醒：
                  </Text>
                  <br />
                  <Text type="danger">{round.safety}</Text>
                </Paragraph>
              </Card>
            ),
          }))}
        />
      </Card>

      {/* 游戏白话稿 */}
      <Card
        title="📖 游戏白话稿"
        extra={
          <Button icon={<CopyOutlined />} onClick={handleCopyScript}>
            复制全部
          </Button>
        }
        style={{ marginBottom: 16 }}
      >
        <Collapse defaultActiveKey={['1', '2', '3', '4', '5']}>
          <Panel header="开场白" key="1">
            <Paragraph>{gameData.script.opening}</Paragraph>
          </Panel>
          <Panel header="第一轮" key="2">
            <Paragraph>{gameData.script.round1}</Paragraph>
          </Panel>
          <Panel header="第二轮" key="3">
            <Paragraph>{gameData.script.round2}</Paragraph>
          </Panel>
          <Panel header="第三轮" key="4">
            <Paragraph>{gameData.script.round3}</Paragraph>
          </Panel>
          <Panel header="结束语" key="5">
            <Paragraph>{gameData.script.ending}</Paragraph>
          </Panel>
        </Collapse>
      </Card>

      {/* 附加信息 */}
      <Card size="small">
        <Text type="secondary">
          创建时间：{gameData.createdAt} | 创建人：{gameData.creator} |
          最后修改：{gameData.updatedAt}
        </Text>
      </Card>
    </PageContainer>
  );
};

export default GameDetail;
