# Pandas 数据分析学习平台 - 提取源代码

> 源代码提取自: https://shujufxi.pages.dev/

## 📁 项目结构

```
shujufxi-website/
├── index.html              # 主入口文件
├── assets/
│   ├── index.css          # 编译后的CSS样式
│   └── index.js           # 编译后的JavaScript应用代码
└── data/                  # 数据文件目录
    ├── retail_orders.csv      # 零售订单数据
    ├── market_basket.csv      # 购物篮数据
    ├── customer_features.csv  # 客户特征数据
    ├── ab_test.csv           # A/B测试数据
    └── time_series_sales.csv # 时间序列销售数据
```

## 📄 1. HTML入口文件

**文件路径:** `index.html`

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📊</text></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Pandas数据分析实战训练营 - 10个精选实战项目帮助你掌握数据分析核心技能" />
    <title>Pandas 数据分析实战训练营 | 模拟在线实训</title>
    <script type="module" crossorigin src="/assets/index-Bwpu6Wqb.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-B70j4t7Q.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

**技术栈分析:**
- 框架: React SPA (单页应用)
- 构建工具: Vite
- 路由: React Router
- 样式: Tailwind CSS

---

## 🎨 2. CSS样式文件

**文件路径:** `assets/index.css`  
**文件大小:** 27KB (27,360字节)

### 2.1 主要样式特点

```css
/* 字体配置 */
@import "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap";

/* Tailwind CSS 基础重置样式 */
*,:before,:after,::backdrop{
  --tw-border-spacing-x:0;
  --tw-border-spacing-y:0;
  --tw-translate-x:0;
  --tw-translate-y:0;
  --tw-rotate:0;
  --tw-skew-x:0;
  --tw-skew-y:0;
  --tw-scale-x:1;
  --tw-scale-y:1;
  /* ... 其他Tailwind变量 */
}

/* 盒子模型 */
*,:before,:after{box-sizing:border-box;border:0 solid #e5e7eb}

/* HTML基础样式 */
html,:host{
  -webkit-text-size-adjust:100%;
  tab-size:4;
  font-feature-settings:normal;
  font-variation-settings:normal;
  -webkit-tap-highlight-color:transparent;
  font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;
  line-height:1.5
}

body{line-height:inherit;margin:0}
```

### 2.2 颜色系统

```css
/* 蓝色系 */
.bg-blue-50 { background-color: #eff6ff; }
.bg-blue-100 { background-color: #dbeafe; }
.bg-blue-200 { background-color: #bfdbfe; }
.bg-blue-500 { background-color: #3b82f6; }
.bg-blue-600 { background-color: #2563eb; }
.bg-blue-700 { background-color: #1d4ed8; }
.bg-blue-800 { background-color: #1e40af; }

/* 绿色系 */
.bg-green-50 { background-color: #f0fdf4; }
.bg-green-100 { background-color: #dcfce7; }
.bg-green-500 { background-color: #22c55e; }
.bg-green-600 { background-color: #16a34a; }
.bg-green-700 { background-color: #15803d; }

/* 紫色系 */
.bg-purple-50 { background-color: #faf5ff; }
.bg-purple-100 { background-color: #f3e8ff; }
.bg-purple-500 { background-color: #a855f7; }
.bg-purple-600 { background-color: #9333ea; }
.bg-purple-700 { background-color: #7e22ce; }

/* 文本颜色 */
.text-blue-600 { color: #2563eb; }
.text-blue-700 { color: #1d4ed8; }
.text-blue-800 { color: #1e40af; }
.text-slate-600 { color: #475569; }
.text-slate-700 { color: #334155; }
```

### 2.3 响应式布局

```css
/* 移动优先设计 */
/* 小屏幕 */
.grid { display: grid; }

/* 中等屏幕 (md: 768px) */
@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .md\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

/* 大屏幕 (lg: 1024px) */
@media (min-width: 1024px) {
  .lg\:flex { display: flex; }
}
```

---

## ⚙️ 3. JavaScript应用代码

**文件路径:** `assets/index.js`  
**文件大小:** 495KB (495,265字节) - 生产环境压缩版本

### 3.1 项目数据配置

```javascript
// 项目列表数据
const projects = [
  {
    id: 1,
    name: "数据清洗实战",
    level: "入门",
    levelType: "beginner",
    duration: "30分钟",
    desc: "缺失值、重复值、异常值处理，奠定数据质量基石。",
    dataset: "retail_orders.csv",
    sampleData: "零售订单含缺失销售额，空数量、重复订单。",
    code: `import pandas as pd
import numpy as np

data = {
    '订单ID': [1,2,3,4,5,6,1],
    '销售额': [120, np.nan, 340, 0, 500, 230, 120],
    '数量': [2,3,np.nan,1,5,2,2],
    '城市': ['北京','上海','广州',None,'深圳','上海','北京']
}
df = pd.DataFrame(data)
print("原始数据")
print(df)
print("="*50)
# 1. 缺失值处理
df['销售额'].fillna(df['销售额'].median(), inplace=True)
df.dropna(subset=['数量'], inplace=True)
# 2. 去重
df.drop_duplicates(inplace=True)
# 3. 异常值(销售额为0替换为正值均值)
mean_sales = df[df['销售额']>0]['销售额'].mean()
df.loc[df['销售额']==0, '销售额'] = mean_sales
print("清洗后数据")
print(df)
print("\\n✅ 数据清洗完成")`
  },
  {
    id: 2,
    name: "分组聚合分析",
    level: "入门",
    levelType: "beginner",
    duration: "30分钟",
    desc: "groupby + 透视表，多维度业务洞察。",
    dataset: "retail_orders.csv",
    sampleData: "类别/城市/销售额/利润。"
  },
  {
    id: 3,
    name: "购物篮分析",
    level: "进阶",
    levelType: "intermediate",
    duration: "45分钟",
    desc: "关联规则发现商品组合机会。",
    dataset: "market_basket.csv"
  },
  {
    id: 4,
    name: "客户聚类分析",
    level: "进阶",
    levelType: "intermediate",
    duration: "45分钟",
    desc: "K-Means无监督分群，精准营销。",
    dataset: "customer_features.csv"
  },
  {
    id: 5,
    name: "数据可视化",
    level: "进阶",
    levelType: "intermediate",
    duration: "45分钟",
    desc: "Matplotlib基础与商业图表原则。",
    dataset: "retail_orders.csv"
  },
  {
    id: 6,
    name: "A/B测试分析",
    level: "进阶",
    levelType: "intermediate",
    duration: "45分钟",
    desc: "假设检验驱动决策。",
    dataset: "ab_test.csv"
  },
  {
    id: 7,
    name: "时间序列分析",
    level: "进阶",
    levelType: "intermediate",
    duration: "45分钟",
    desc: "趋势、季节性与预测。",
    dataset: "time_series_sales.csv"
  },
  {
    id: 8,
    name: "特征工程",
    level: "高级",
    levelType: "advanced",
    duration: "60分钟",
    desc: "特征构造、分箱、编码提升模型效果。",
    dataset: "customer_features.csv"
  },
  {
    id: 9,
    name: "异常值检测",
    level: "高级",
    levelType: "advanced",
    duration: "45分钟",
    desc: "Z-score / IQR 方法识别数据离群点。",
    dataset: "customer_features.csv"
  },
  {
    id: 10,
    name: "多数据集合并",
    level: "进阶",
    levelType: "intermediate",
    duration: "45分钟",
    desc: "Merge, Concat, Join实战。",
    dataset: "retail_orders.csv"
  }
];
```

### 3.2 知识点详细内容

#### 📌 一、缺失值处理深度剖析

**真实数据中缺失值不可避免，产生原因包括：**
- 数据录入错误
- 系统采集故障
- 用户未填写
- 合并数据时对齐失败

**缺失值处理是数据分析的第一步，直接影响后续分析结论的可靠性。**

##### 🔍 缺失值检测方法

```python
df.isnull()        # 返回布尔DataFrame，缺失值为True
df.isna()          # 与isnull()完全等价
df.notnull()       # 返回非缺失值标记
df.isnull().sum()  # 统计每列缺失值数量
df.isnull().sum().sum()  # 统计总缺失值数量
df.isnull().mean() # 计算每列缺失比例
df.info()          # 显示数据类型和非空计数
missingno.matrix(df)  # 可视化缺失模式（需安装missingno库）
```

##### 🛠️ 缺失值处理方法详解

| 方法 | 说明 | 适用场景 | 优点 | 缺点 |
|------|------|----------|------|------|
| dropna() | 删除缺失行/列 | 缺失比例<5% | 简单直接 | 丢失数据 |
| fillna(数值) | 固定值填充 | 有明确业务默认值 | 保持样本量 | 不反映真实情况 |
| fillna(mean) | 均值填充 | 数值列，无极端异常值 | 保持均值 | 降低方差 |
| fillna(median) | 中位数填充 | 数值列，有异常值 | 不受异常值影响 | 可能偏离中心 |
| fillna(mode) | 众数填充 | 分类变量 | 符合分布 | 不唯一 |
| ffill/bfill | 前向/后向填充 | 时间序列数据 | 保持连续性 | 可能传播错误 |
| 插值 | 插值算法填充 | 连续型数据 | 平滑过渡 | 假设关系存在 |
| KNN填充 | K近邻算法填充 | 复杂缺失模式 | 考虑相似性 | 计算量大 |

##### 📐 缺失值填充公式详解

**均值填充：**
```
x̂ = (1/n) × Σ(xᵢ), 其中 xᵢ 为非缺失值
```

**中位数填充：**
```
x̂ = median(x₁, x₂, ..., xₙ)
```

**线性插值（时间序列）：**
```
x̂ = xₜ₋₁ + (xₜ₊₁ - xₜ₋₁) × ((t - t₋₁)/(t₊₁ - t₋₁))
```

##### ⚠️ 重要原则

> **永远不要在不了解数据的情况下直接删除缺失值！** 先分析缺失原因和比例，再决定处理策略。

##### 🚨 常见错误

1. ❌ 直接用均值填充所有缺失值 - 会人为降低方差
2. ❌ 用同一列的均值填充另一列的缺失 - 张冠李戴
3. ❌ 忽略缺失值的业务含义 - 如用户未填写的字段可能本身有含义
4. ❌ 对分类变量用数值填充 - 类型不匹配

---

#### 📌 二、重复值检测与处理

**重复数据会导致分析偏差，如销售额重复计算、用户画像失真等。发现重复后需要判断是真实重复还是数据错误。**

##### 🔍 检测方法详解

```python
df.duplicated()  # 返回布尔Series，重复行为True（首条不标记）
df.duplicated(subset=['列1','列2'])  # 指定列判断重复
df.duplicated().sum()  # 统计重复行数量
df.duplicated(keep=False)  # 标记所有重复行，不只是第二个及之后
```

##### 🛠️ 处理参数详解

**subset:** 指定哪些列判断重复，如 `subset=['姓名','手机号']`

**keep 参数：**
- `'first'`（默认）：保留首条，标记后续重复
- `'last'`：保留末条，标记前面重复
- `False`：标记所有重复行

##### 📋 重复数据处理流程

```
1️⃣ 识别重复：df.duplicated(subset=['关键列']).sum()
2️⃣ 查看重复记录：df[df.duplicated(keep=False)].sort_values('关键列')
3️⃣ 分析重复原因：时间重复？数据错误？系统bug？
4️⃣ 选择处理方式：删除/合并/保留特定记录
```

##### 💡 业务场景示例

- **订单表：** 按(订单ID, 商品ID)去重，保留最新状态
- **用户表：** 按(手机号, 邮箱)去重，保留注册时间最近
- **日志表：** 按(用户ID, 时间戳, 事件类型)去重

---

#### 📌 三、异常值检测方法

**异常值（Outliers）是偏离大多数数据的极端值，可能是测量错误、数据录入错误，或真实的业务事件（如双十一销售额暴增）。**

##### 📐 Z-score法（标准分数法）

```
Z = (x - μ) / σ
```

**判断标准：**
- |Z| > 2：可能是异常值（约5%概率）
- |Z| > 2.5：较大概率异常（约1.2%）
- |Z| > 3：几乎可确定异常（约0.3%）

**适用：** 数据近似正态分布

```python
# Python代码
from scipy import stats
z_scores = stats.zscore(df['col'])
outliers = df[abs(z_scores) > 3]
```

##### 📐 IQR法（四分位距法）

```
IQR = Q₃ - Q₁
下界 = Q₁ - 1.5×IQR
上界 = Q₃ + 1.5×IQR
```

**原理：**
- Q₁为25%分位数
- Q₃为75%分位数
- 约99.3%数据在边界内

**适用：** 偏态分布数据，更稳健

```python
# Python代码
Q1 = df['col'].quantile(0.25)
Q3 = df['col'].quantile(0.75)
IQR = Q3 - Q1
outliers = df[(col < Q1-1.5*IQR) | (col > Q3+1.5*IQR)]
```

##### 📊 两种方法对比

| 特性 | Z-score法 | IQR法 |
|------|----------|-------|
| 数据分布假设 | 正态分布 | 无假设 |
| 对异常值敏感性 | 敏感（异常值影响均值/标准差） | 稳健 |
| 检测到的异常数量 | 通常较少 | 通常较多 |
| 适用场景 | 质量检测、考试分数 | 收入、房价等偏态数据 |

##### 🛠️ 异常值处理策略

1. **删除** - 确认是错误数据
2. **盖帽法** - 替换为边界值
3. **对数转换** - 压缩极端值
4. **单独分析** - 可能是业务洞察

**盖帽法公式：** 将小于Q₁-1.5×IQR的值替换为Q₁-1.5×IQR，大于Q₃+1.5×IQR的值替换为Q₃+1.5×IQR

---

#### 📌 四、实战面试高频问题

**Q1: 缺失值比例超过50%应该怎么处理？**

> **A:** 需要综合考虑：
> 1. 该列的业务重要性
> 2. 是否可以找其他数据源补充
> 3. 如果必须使用，可考虑用哑变量标记缺失状态后用模型预测填充

**Q2: 如何判断是删除还是填充缺失值？**

> **A:** 经验法则：
> - 缺失 < 5%：可考虑删除
> - 5% - 30%：建议填充
> - > 30%：需谨慎处理，可能需要建模

**Q3: 异常值一定是错误数据吗？**

> **A:** 不一定！异常值可能是真实的业务事件（如双十一销售暴增），需要结合业务理解判断

---

## 📊 4. 数据集说明

### 4.1 retail_orders.csv - 零售订单数据

**用途：** 数据清洗、分组聚合、数据可视化、多数据集合并

**包含字段：**
- 订单ID
- 销售额
- 数量
- 城市
- 类别

**特点：** 含缺失销售额，空数量、重复订单

### 4.2 market_basket.csv - 购物篮数据

**用途：** 购物篮分析（关联规则）

**特点：** 商品交易数据集，用于发现商品组合机会

### 4.3 customer_features.csv - 客户特征数据

**用途：** 客户聚类分析、特征工程、异常值检测

**特点：** 客户画像数据，包含消费行为特征

### 4.4 ab_test.csv - A/B测试数据

**用途：** A/B测试分析

**特点：** 实验组和对照组数据，用于假设检验

### 4.5 time_series_sales.csv - 时间序列销售数据

**用途：** 时间序列分析

**特点：** 带有时间戳的销售记录，支持趋势和季节性分析

---

## 🛠️ 5. 技术栈详解

### 5.1 前端框架

**React 18**
- 使用最新的React Hooks
- 函数式组件架构
- 虚拟DOM优化

### 5.2 路由系统

**React Router v6**
- 基于路由的SPA导航
- 嵌套路由支持
- 编程式导航

### 5.3 构建工具

**Vite**
- 快速的开发服务器启动
- 即时模块热更新
- 生产环境优化打包

### 5.4 CSS框架

**Tailwind CSS**
- 原子化CSS设计
- JIT编译器
- 响应式设计系统

### 5.5 代码执行环境

**Pyodide (推测)**
- 在浏览器中运行Python
- WebAssembly支持
- Pandas、NumPy等库支持

---

## 📚 6. 学习路径

### 入门阶段 (项目1-2)
1. **数据清洗实战** - 掌握数据预处理基础
2. **分组聚合分析** - 学会数据汇总统计

### 进阶阶段 (项目3-7)
3. **购物篮分析** - 关联规则挖掘
4. **客户聚类分析** - 无监督学习入门
5. **数据可视化** - 图表制作与设计
6. **A/B测试分析** - 统计推断实战
7. **时间序列分析** - 趋势预测基础

### 高级阶段 (项目8-10)
8. **特征工程** - 特征构造与选择
9. **异常值检测** - 高级数据质量处理
10. **多数据集合并** - 数据整合技巧

---

## 🎯 7. 核心功能模块

### 7.1 在线代码编辑器
- 浏览器内Python代码执行
- 语法高亮
- 自动补全
- 错误提示

### 7.2 实时运行逻辑
- 即时反馈代码执行结果
- 数据预览
- 可视化图表展示

### 7.3 考试中心
- 技能认证模拟测试
- 知识点考核
- 学习进度跟踪

### 7.4 项目实战
- 真实数据集练习
- 循序渐进难度设计
- 完整业务场景覆盖

---

## 💡 8. 使用说明

### 8.1 本地运行

由于这是已编译的生产环境代码，如需本地运行：

```bash
# 1. 启动本地服务器
python -m http.server 8000
# 或
npx serve .

# 2. 访问 http://localhost:8000
```

### 8.2 代码结构

```
原始源码结构 (推测):
├── src/
│   ├── components/
│   │   ├── Home.jsx          # 首页组件
│   │   ├── ProjectList.jsx   # 项目列表
│   │   ├── ProjectDetail.jsx # 项目详情
│   │   ├── CodeEditor.jsx    # 代码编辑器
│   │   └── ExamCenter.jsx    # 考试中心
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Project.jsx
│   │   └── Exam.jsx
│   ├── data/
│   │   └── projects.js       # 项目配置数据
│   ├── styles/
│   │   └── index.css
│   └── App.jsx
├── public/
│   └── data/                 # CSV数据文件
├── package.json
└── vite.config.js
```

---

## ⚠️ 9. 重要说明

### 9.1 代码版权

> ⚠️ 本代码仅供学习研究使用，请勿用于商业目的。
> 如需商业使用，请联系原作者获取授权。

### 9.2 数据文件

数据文件通过动态加载获取，实际的CSV文件内容需要从运行中的网站获取或联系作者获取。

### 9.3 源代码重构

这是**编译后的生产环境代码**，包含：
- ✅ 压缩和混淆
- ✅ Tree-shaking优化
- ✅ 代码分割
- ❌ 源代码映射（通常不可用）
- ❌ 原始注释和变量名

如需查看**原始源代码**，建议：
1. 联系网站作者获取源码
2. 在GitHub上搜索相关开源项目
3. 使用反编译工具（但可能违反使用条款）

---

## 📞 10. 联系方式

如有问题或建议，请联系网站作者：
- 网站: https://shujufxi.pages.dev/
- GitHub: https://github.com/shujufxi

---

## 📋 11. 文件清单

| 文件名 | 类型 | 大小 | 说明 |
|--------|------|------|------|
| index.html | HTML | 744B | 主入口文件 |
| index.css | CSS | 27KB | 编译后样式 |
| index.js | JavaScript | 495KB | 编译后应用代码 |
| retail_orders.csv | CSV | - | 零售订单数据 |
| market_basket.csv | CSV | - | 购物篮数据 |
| customer_features.csv | CSV | - | 客户特征数据 |
| ab_test.csv | CSV | - | A/B测试数据 |
| time_series_sales.csv | CSV | - | 时间序列数据 |

---

## 🎓 12. 学习成果

完成本学习平台后，你将掌握：

✅ **数据清洗** - 缺失值、重复值、异常值处理  
✅ **数据分析** - 分组聚合、透视表、统计推断  
✅ **数据可视化** - 多种图表类型与设计原则  
✅ **机器学习基础** - 聚类分析、特征工程  
✅ **业务分析思维** - 从数据到决策的全流程  

---

**祝学习愉快！ 🚀**
