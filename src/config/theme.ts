/**
 * 全局主题色常量
 * ConfigProvider 的 Design Token 需要真实颜色值（不能用 CSS 变量），统一在此定义
 */
export const PRIMARY_COLOR = '#FF7A00';
export const PRIMARY_COLOR_HOVER = '#ff9a2a';
export const PRIMARY_COLOR_LIGHT = 'rgba(255, 122, 0, 0.1)';

/** 登录页暗色主题 token */
export const loginDarkToken = {
  colorPrimary: PRIMARY_COLOR,
  colorPrimaryHover: PRIMARY_COLOR_HOVER,
  borderRadius: 8,
  colorBgContainer: 'rgba(255, 255, 255, 0.05)',
  colorBorder: '#333',
} as const;

/** 登录页组件级 token */
export const loginComponentToken = {
  Input: {
    colorBgContainer: 'rgba(255, 255, 255, 0.05)',
    colorBorder: '#333',
    activeBorderColor: PRIMARY_COLOR,
    hoverBorderColor: PRIMARY_COLOR,
  },
  Tabs: {
    itemActiveColor: PRIMARY_COLOR,
    itemHoverColor: PRIMARY_COLOR,
    itemSelectedColor: PRIMARY_COLOR,
    inkBarColor: PRIMARY_COLOR,
  },
  Checkbox: {
    colorPrimary: PRIMARY_COLOR,
    colorPrimaryHover: PRIMARY_COLOR,
  },
} as const;
