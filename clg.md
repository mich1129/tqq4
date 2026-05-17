# Pandas 数据分析实战训练营 - 代码整理

## 项目概述
这是一个完整的 Pandas 数据分析在线学习平台，包含 10 个实战项目，涵盖从入门到高级的数据分析技能。

---

## 1. HTML 主文件

**文件路径：** `index.html`

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pandas 数据分析实战训练营</title>
    <script type="module" crossorigin src="/assets/index-BcjLtxQe.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-m_mmdyyU.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

---

## 2. CSS 样式文件

**文件路径：** `assets/index-m_mmdyyU.css`

```css
/* 
注意：此文件为压缩后的 CSS 代码
使用 Tailwind CSS 框架构建
*/

/* 核心样式变量 */
*,:before,:after{
    --tw-border-spacing-x: 0;
    --tw-border-spacing-y: 0;
    --tw-translate-x: 0;
    --tw-translate-y: 0;
    --tw-rotate: 0;
    --tw-skew-x: 0;
    --tw-skew-y: 0;
    --tw-scale-x: 1;
    --tw-scale-y: 1;
    --tw-pan-x: ;
    --tw-pan-y: ;
    --tw-pinch-zoom: ;
    --tw-scroll-snap-strictness: proximity;
    --tw-gradient-from-position: ;
    --tw-gradient-via-position: ;
    --tw-gradient-to-position: ;
    --tw-ordinal: ;
    --tw-slashed-zero: ;
    --tw-numeric-figure: ;
    --tw-numeric-spacing: ;
    --tw-numeric-fraction: ;
    --tw-ring-inset: ;
    --tw-ring-offset-width: 0px;
    --tw-ring-offset-color: #fff;
    --tw-ring-color: rgb(59 130 246 / .5);
    --tw-ring-offset-shadow: 0 0 #0000;
    --tw-ring-shadow: 0 0 #0000;
    --tw-shadow: 0 0 #0000;
    --tw-shadow-colored: 0 0 #0000;
    --tw-blur: ;
    --tw-brightness: ;
    --tw-contrast: ;
    --tw-grayscale: ;
    --tw-hue-rotate: ;
    --tw-invert: ;
    --tw-saturate: ;
    --tw-sepia: ;
    --tw-drop-shadow: ;
    --tw-backdrop-blur: ;
    --tw-backdrop-brightness: ;
    --tw-backdrop-contrast: ;
    --tw-backdrop-grayscale: ;
    --tw-backdrop-hue-rotate: ;
    --tw-backdrop-invert: ;
    --tw-backdrop-opacity: ;
    --tw-backdrop-saturate: ;
    --tw-backdrop-sepia: ;
    --tw-contain-size: ;
    --tw-contain-layout: ;
    --tw-contain-paint: ;
    --tw-contain-style: ;
}

/* 完整 CSS 内容请查看 assets/index-m_mmdyyU.css 文件 */
```

---

## 3. JavaScript 主文件

**文件路径：** `assets/index-BcjLtxQe.js`

### 核心技术栈
- React 18+ (UI 框架)
- React Router v7 (路由管理)
- Pyodide (浏览器端 Python 运行环境)
- Tailwind CSS (样式框架)

### 10 个实战项目概览

#### 项目 1：数据清洗实战
**难度：入门** | **时间限制：30 分钟**

主要内容：
- 处理缺失值
- 删除重复值
- 处理异常值
- 数据类型转换

**题目示例：**
```python
import pandas as pd

df = pd.DataFrame({"price": [100, None, 200, None, 300], "quantity": [1, 2, 3, 4, 5]})

# 请在下方编写代码
```

---

#### 项目 2：分组聚合分析
**难度：入门** | **时间限制：15 分钟**

主要内容：
- groupby 分组
- agg() 多列聚合
- transform() 转换
- 多列分组

**核心概念：**
```python
# 单聚合
df.groupby("city")["sales"].sum()

# 多聚合
df.groupby("city").agg({
    "order_id": "count",
    "total_amount": ["sum", "mean"]
})
```

---

#### 项目 3：购物篮分析
**难度：进阶** | **时间限制：20 分钟**

主要内容：
- 支持度 (Support)
- 置信度 (Confidence)
- 提升度 (Lift)
- Apriori 算法思想

**关键指标：**
- 支持度 = 同时购买 A 和 B 的交易占比
- 置信度 = 购买 A 后购买 B 的概率
- 提升度 > 1 表示正相关

---

#### 项目 4：客户聚类分析
**难度：进阶** | **时间限制：20 分钟**

主要内容：
- K-Means 聚类
- RFM 模型
- 数据标准化
- 手肘法确定 K 值

**RFM 模型：**
- R (Recency)：最近消费时间
- F (Frequency)：消费频率
- M (Monetary)：消费金额

---

#### 项目 5：数据可视化
**难度：进阶** | **时间限制：15 分钟**

主要内容：
- 折线图（趋势分析）
- 柱状图（类别比较）
- 散点图（关系分析）
- 直方图（分布分析）

**常用图表类型：**
```python
import matplotlib.pyplot as plt

plt.bar(x, y)      # 柱状图
plt.plot(x, y)     # 折线图
plt.scatter(x, y)  # 散点图
plt.hist(data)     # 直方图
```

---

#### 项目 6：A/B 测试分析
**难度：进阶** | **时间限制：20 分钟**

主要内容：
- 对照组 vs 实验组
- p 值判断
- 卡方检验
- 转化率计算

**关键概念：**
- p < 0.05 表示差异统计显著
- 原假设 (H0)：两组没有差异

---

#### 项目 7：时间序列分析
**难度：进阶** | **时间限制：20 分钟**

主要内容：
- 时间顺序处理
- 移动平均平滑
- 季节性分析
- 重采样

**常用操作：**
```python
# 转换日期
df["date"] = pd.to_datetime(df["date"])

# 重采样
df.resample("M")["sales"].sum()  # 按月

# 移动平均
df["ma7"] = df["sales"].rolling(window=7).mean()
```

---

#### 项目 8：特征工程
**难度：高级** | **时间限制：20 分钟**

主要内容：
- One-Hot 编码
- 分箱处理
- 标签编码
- 日期特征提取

**常用方法：**
```python
# One-Hot 编码
pd.get_dummies(df["category"])

# 分箱
pd.qcut(df["price"], q=4)
```

---

#### 项目 9：异常值检测
**难度：高级** | **时间限制：15 分钟**

主要内容：
- IQR 方法
- Z-score 方法
- 异常值处理

---

#### 项目 10：多数据集合并
**难度：进阶** | **时间限制：20 分钟**

主要内容：
- merge() 合并
- concat() 拼接
- join() 连接

---

## 4. 图标文件

**文件路径：** `vite.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="31.88" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 257"><defs><linearGradient id="IconifyId1813088fe1fbc01fb466" x1="-.828%" x2="57.636%" y1="7.652%" y2="78.411%"><stop offset="0%" stop-color="#41D1FF"></stop><stop offset="100%" stop-color="#BD34FE"></stop></linearGradient><linearGradient id="IconifyId1813088fe1fbc01fb467" x1="43.376%" x2="50.316%" y1="2.242%" y2="89.03%"><stop offset="0%" stop-color="#FFEA83"></stop><stop offset="8.333%" stop-color="#FFDD35"></stop><stop offset="100%" stop-color="#FFA800"></stop></linearGradient></defs><path fill="url(#IconifyId1813088fe1fbc01fb466)" d="M255.153 37.938L134.897 252.976c-2.483 4.44-8.862 4.466-11.382.048L.875 37.958c-2.746-4.814 1.371-10.646 6.827-9.67l120.385 21.517a6.537 6.537 0 0 0 2.322-.004l117.867-21.483c5.438-.991 9.574 4.796 6.877 9.62Z"></path><path fill="url(#IconifyId1813088fe1fbc01fb467)" d="M185.432.063L96.44 17.501a3.268 3.268 0 0 0-2.634 3.014l-5.474 92.456a3.268 3.268 0 0 0 3.997 3.378l24.777-5.718c2.318-.535 4.413 1.507 3.936 3.838l-7.361 36.047c-.495 2.426 1.782 4.5 4.151 3.78l15.304-4.649c2.372-.72 4.652 1.36 4.15 3.788l-11.698 56.621c-.732 3.542 3.979 5.473 5.943 2.437l1.313-2.028l72.516-144.72c1.215-2.423-.88-5.186-3.54-4.672l-25.505 4.922c-2.396.462-4.435-1.77-3.759-4.114l16.646-57.705c.677-2.35-1.37-4.583-3.769-4.113Z"></path></svg>
```

---

## 项目目录结构

```
data-c-pages-dev/
├── index.html                 # 主 HTML 文件
├── vite.svg                   # 网站图标
└── assets/
    ├── index-m_mmdyyU.css     # 样式文件 (37KB)
    └── index-BcjLtxQe.js      # JavaScript 文件 (831KB)
```

---

## 技术特点

1. **纯前端实现**：所有代码在浏览器中运行，无需后端服务器
2. **Pyodide 集成**：使用 WebAssembly 在浏览器中运行 Python
3. **响应式设计**：使用 Tailwind CSS，支持多种设备
4. **10 个完整项目**：涵盖数据分析从入门到高级的全流程
5. **交互式学习**：实时运行代码，即时反馈

---

## 如何运行

1. 将所有文件保存到本地目录
2. 使用任何静态文件服务器（如 Python 的 `http.server`、Node.js 的 `http-server`、VS Code 的 Live Server 等）
3. 在浏览器中打开 `index.html`
4. 开始学习！

**示例命令（Python）：**
```bash
cd data-c-pages-dev
python3 -m http.server 8000
# 然后在浏览器中访问 http://localhost:8000
```

---

## 外部依赖

- **Pyodide**：`https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js`
  - 用于在浏览器中运行 Python 代码
  - 自动加载 Pandas、NumPy、Matplotlib、Scikit-learn 等库

---

## 版权说明

本项目代码提取自 https://data-c.pages.dev/，仅供学习和研究使用。
