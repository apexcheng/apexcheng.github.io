import { describe, expect, it } from 'vitest';
import { orderedPromptEntries, promptCategories, promptEntries } from '../src/data/prompts';

describe('prompt library', () => {
  it('contains 14 reusable prompts with unique identifiers, practice cases and complete text', () => {
    expect(promptEntries).toHaveLength(14);
    expect(new Set(promptEntries.map((entry) => entry.id)).size).toBe(14);
    for (const entry of promptEntries) {
      expect(entry.title.length).toBeGreaterThan(5);
      expect(entry.description.length).toBeGreaterThan(10);
      expect(entry.usedCase.length).toBeGreaterThan(15);
      expect(entry.content.length).toBeGreaterThan(150);
      expect(entry.content).toContain('不');
    }
  });

  it('keeps the visual brief self-contained and distinct from structural exploration', () => {
    const brief = promptEntries.find((entry) => entry.id === 'saas-product-visual-redesign')!;
    expect(brief.content).toContain('当前 App 已认可的实际页面和主题');
    expect(brief.content).toContain('不强制各 App 采用同一配色');
    expect(brief.content).toContain('轻量化不等于黑白灰');
    expect(brief.content).toContain('附属页脱离核心工作区的设计语言时，判该项不通过');
    expect(brief.content).toContain('不因 LOGO 颜色推导界面主题');
    expect(brief.content).toContain('统一视觉语言不等于统一内容布局');
    expect(brief.content).toContain('统一视觉语言不等于所有区域使用相同样式');
    expect(brief.content).toContain('不应无业务理由横跨或截断独立导航');
    expect(brief.content).toContain('真实浏览器');
    expect(brief.content).toContain('不修改代码');
    expect(brief.content).not.toContain(brief.usedCase);
    expect(brief.content).not.toContain('三套方案');
  });

  it('assigns every prompt to an available category', () => {
    expect(new Set(promptCategories).size).toBe(promptCategories.length);
    expect(promptCategories).toEqual(['业务与架构', '代码与质量', '产品与体验']);
    expect(promptCategories.map((category) => promptEntries.filter((entry) => entry.category === category).length)).toEqual([4, 5, 5]);
    for (const entry of promptEntries) expect(promptCategories).toContain(entry.category);
    for (const category of promptCategories) {
      expect(promptEntries.some((entry) => entry.category === category)).toBe(true);
    }
    expect(promptEntries.find((entry) => entry.id === 'product-structure-information-architecture-redesign')?.category).toBe('产品与体验');
    expect(promptEntries.find((entry) => entry.id === 'saas-product-visual-redesign')?.category).toBe('产品与体验');
  });

  it('puts pinned prompts first while retaining order for other entries', () => {
    expect(orderedPromptEntries[0].id).toBe('saas-product-visual-redesign');
    expect(orderedPromptEntries[0].pinned).toBe(true);
    expect(orderedPromptEntries[1].id).toBe('product-structure-information-architecture-redesign');
    expect(promptEntries.find((entry) => entry.id === 'system-execution-flow-explanation')?.pinned).toBe(true);
    expect(orderedPromptEntries.filter((entry) => entry.pinned).map((entry) => entry.id)).toEqual(
      promptEntries.filter((entry) => entry.pinned).map((entry) => entry.id),
    );
    expect(orderedPromptEntries.filter((entry) => !entry.pinned).map((entry) => entry.id)).toEqual(
      promptEntries.filter((entry) => !entry.pinned).map((entry) => entry.id),
    );
  });
});
