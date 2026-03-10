/**
 * 自定义蓝色主题使用示例
 * 基于 #0066ff 按钮色和 #ebf4ff 背景色系的优化样式风格
 */

import { For } from "solid-js";
import { customBlueTheme, themeConstants } from "../styles/custom-blue-theme";
import { Button } from "../components/button";
import { TextField } from "../components/text-field";
import { Card } from "../components/card";
import { Badge } from "../components/badge";

export function CustomBlueThemeExample() {
  return (
    <div style={{
      fontFamily: customBlueTheme.typography.fontFamily.sans,
      backgroundColor: themeConstants.PRIMARY_LIGHT,
      color: themeConstants.TEXT_PRIMARY,
      padding: '2rem',
      minHeight: '100vh'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* 标题 */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '600',
            color: themeConstants.TEXT_PRIMARY,
            marginBottom: '0.5rem'
          }}>
            自定义蓝色主题示例
          </h1>
          <p style={{
            fontSize: '1rem',
            color: themeConstants.TEXT_SECONDARY
          }}>
            基于 #0066ff 按钮色和 #ebf4ff 背景色系的优化样式风格
          </p>
        </div>

        {/* 颜色展示 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>色系展示</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <For each={customBlueTheme.colors.primary}>
              {(color, index) => (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: color,
                    borderRadius: '0.375rem',
                    border: '1px solid #e0e0e0'
                  }} />
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#666'
                  }}>
                    {color}
                  </div>
                </div>
              )}
            </For>
          </div>
        </div>

        {/* 按钮组件 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>按钮组件</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Button variant="primary">主要按钮</Button>
            <Button variant="secondary">次要按钮</Button>
            <Button variant="ghost">幽灵按钮</Button>
            <Button size="small">小按钮</Button>
            <Button size="large">大按钮</Button>
            <Button disabled>禁用按钮</Button>
          </div>
        </div>

        {/* 输入框组件 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>输入框组件</h2>
          <div style={{ maxWidth: '400px' }}>
            <TextField
              placeholder="请输入内容..."
              label="用户名"
              helperText="请输入有效的用户名"
            />
            <TextField
              placeholder="请输入密码..."
              label="密码"
              type="password"
              style={{ marginTop: '1rem' }}
            />
          </div>
        </div>

        {/* 卡片组件 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>卡片组件</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            <Card>
              <Card.Header>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>卡片标题</h3>
              </Card.Header>
              <Card.Body>
                <p style={{ color: themeConstants.TEXT_SECONDARY, lineHeight: '1.5' }}>
                  这是一个使用自定义蓝色主题的卡片组件。它具有清晰的视觉层次和优雅的交互效果。
                </p>
              </Card.Body>
              <Card.Footer>
                <Button variant="primary" size="small">操作按钮</Button>
              </Card.Footer>
            </Card>
          </div>
        </div>

        {/* 徽章组件 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>徽章组件</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Badge variant="primary">主要</Badge>
            <Badge variant="success">成功</Badge>
            <Badge variant="warning">警告</Badge>
            <Badge variant="error">错误</Badge>
            <Badge variant="info">信息</Badge>
          </div>
        </div>

        {/* 导航组件 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>导航组件</h2>
          <nav style={{
            display: 'flex',
            gap: '0.5rem',
            padding: '0.5rem',
            backgroundColor: themeConstants.PRIMARY_LIGHT,
            borderRadius: '0.5rem',
            marginBottom: '2rem'
          }}>
            <a href="#" style={{
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              color: themeConstants.TEXT_SECONDARY,
              textDecoration: 'none',
              transition: 'all 0.2s'
            }}>首页</a>
            <a href="#" style={{
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              backgroundColor: themeConstants.PRIMARY_COLOR,
              color: 'white',
              textDecoration: 'none',
              transition: 'all 0.2s'
            }}>关于</a>
            <a href="#" style={{
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              color: themeConstants.TEXT_SECONDARY,
              textDecoration: 'none',
              transition: 'all 0.2s'
            }}>联系</a>
          </nav>
        </div>

        {/* 主题配置展示 */}
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>主题配置</h2>
          <pre style={{
            backgroundColor: themeConstants.PRIMARY_LIGHT,
            padding: '1rem',
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
            overflow: 'auto',
            border: '1px solid #e0e0e0'
          }}>
            {JSON.stringify({
              primaryColor: themeConstants.PRIMARY_COLOR,
              primaryLight: themeConstants.PRIMARY_LIGHT,
              primaryDark: themeConstants.PRIMARY_DARK,
              hoverLight: themeConstants.HOVER_LIGHT,
              hoverDark: themeConstants.HOVER_DARK,
              textPrimary: themeConstants.TEXT_PRIMARY,
              textSecondary: themeConstants.TEXT_SECONDARY,
            }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

// 导出主题相关的工具函数
export const themeFunctions = {
  // 应用主题到DOM
  applyTheme: (theme: typeof customBlueTheme) => {
    const root = document.documentElement;

    // 应用CSS变量
    Object.entries(theme.seeds).forEach(([key, value]) => {
      root.style.setProperty(`--${key}-primary`, value);
    });

    // 应用字体
    root.style.setProperty('--font-family-sans', theme.typography.fontFamily.sans);
    root.style.setProperty('--font-family-mono', theme.typography.fontFamily.mono);

    // 应用过渡
    Object.entries(theme.transitions).forEach(([key, value]) => {
      root.style.setProperty(`--transition-${key}`, value);
    });
  },

  // 创建主题类名
  generateThemeClasses: (themeId: string) => {
    return `theme-${themeId}`;
  },

  // 检查系统暗色模式
  prefersDarkMode: () => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  },
};