export interface KnowledgePoint {
  title: string;
  content: string;
  code?: string;
}

export interface Practice {
  id: number;
  question: string;
  type: 'single' | 'multiple' | 'code';
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface Exam {
  id: number;
  question: string;
  type: 'single' | 'multiple' | 'code';
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  points: number;
}

export interface Project {
  id: number;
  name: string;
  level: '入门' | '进阶' | '高级';
  levelType: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  emoji: string;
  desc: string;
  dataset: string;
  sampleData: string;
  code: string;
  knowledgePoints: KnowledgePoint[];
  practices: Practice[];
  exam: Exam[];
}

export const projectsData: Project[] = [
  {
    id: 1,
    name: '数据清洗实战',
    level: '入门',
    levelType: 'beginner',
    duration: '30分钟',
    emoji: '🧹',
    desc: '缺失值、重复值、异常值处理，奠定数据质量基石。',
    dataset: 'retail_orders.csv',
    sampleData: '零售订单含缺失销售额，空数量、重复订单。',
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
print("\\n✅ 数据清洗完成")`,
    knowledgePoints: [
      {
        title: '缺失值检测方法',
        content: '使用 df.isnull() 或 df.isna() 检测缺失值，返回布尔DataFrame。',
        code: `df.isnull().sum()  # 统计每列缺失值数量
df.isnull().mean() # 计算每列缺失比例
df.info()          # 显示数据类型和非空计数`
      },
      {
        title: '缺失值处理方法',
        content: 'dropna()删除、fillna()填充是最常用的方法，根据业务场景选择合适策略。',
        code: `# 均值填充
df['col'].fillna(df['col'].mean(), inplace=True)
# 中位数填充（适合有异常值的数据）
df['col'].fillna(df['col'].median(), inplace=True)
# 固定值填充
df['col'].fillna(0, inplace=True)`
      },
      {
        title: '重复值检测与处理',
        content: '使用 df.duplicated() 检测重复行，keep参数控制保留策略。',
        code: `df.duplicated()  # 返回布尔Series
df.duplicated(subset=['列1','列2'])  # 指定列判断
df.drop_duplicates(inplace=True)  # 删除重复`
      },
      {
        title: '异常值检测方法',
        content: 'Z-score法和IQR法是最常用的异常值检测方法。',
        code: `# Z-score法
z_scores = np.abs((df['col'] - df['col'].mean()) / df['col'].std())
outliers = df[z_scores > 2]
# IQR法
Q1, Q3 = df['col'].quantile([0.25, 0.75])
IQR = Q3 - Q1
outliers = df[(df['col'] < Q1-1.5*IQR) | (df['col'] > Q3+1.5*IQR)]`
      }
    ],
    practices: [
      {
        id: 1,
        question: '哪个方法可以检测DataFrame中的缺失值？',
        type: 'single',
        options: ['df.isnull()', 'df.find_null()', 'df.check_missing()', 'df.missing()'],
        correctAnswer: 'A',
        explanation: '使用 df.isnull() 或 df.isna() 可以检测缺失值，两者功能完全相同。'
      },
      {
        id: 2,
        question: '处理缺失值时，以下哪种情况适合使用均值填充？',
        type: 'single',
        options: ['数据有明显异常值时', '数值列且无极端异常值时', '分类变量时', '缺失比例超过50%时'],
        correctAnswer: 'B',
        explanation: '均值填充适合数值列且无极端异常值的情况，否则应使用中位数填充。'
      },
      {
        id: 3,
        question: 'IQR方法中，异常值的判断标准是什么？',
        type: 'single',
        options: ['小于Q1-1.5×IQR或大于Q3+1.5×IQR', '小于均值-2倍标准差', '大于均值+2倍标准差', '所有偏离中位数的值'],
        correctAnswer: 'A',
        explanation: 'IQR方法的异常值边界为：下界=Q1-1.5×IQR，上界=Q3+1.5×IQR。'
      },
      {
        id: 4,
        question: '删除重复行时，如何保留最后一条重复记录？',
        type: 'single',
        options: ["df.drop_duplicates(keep='first')", "df.drop_duplicates(keep='last')", "df.drop_duplicates(keep=False)", '以上都不对'],
        correctAnswer: 'B',
        explanation: "keep='last' 参数会保留最后一条记录，删除前面的重复项。"
      }
    ],
    exam: [
      {
        id: 1,
        question: '数据清洗的第一步应该是什么？',
        type: 'single',
        options: ['直接删除缺失值', '进行缺失值分析', '填充所有缺失值', '删除所有重复值'],
        correctAnswer: 'B',
        explanation: '应该先分析缺失值的原因、比例和分布，再决定处理策略。',
        points: 10
      },
      {
        id: 2,
        question: 'fillna()方法的inplace=True参数的作用是什么？',
        type: 'single',
        options: ['创建新DataFrame', '直接修改原DataFrame', '返回填充后的副本', '删除缺失值'],
        correctAnswer: 'B',
        explanation: 'inplace=True会直接修改原DataFrame，而不是返回新对象。',
        points: 10
      },
      {
        id: 3,
        question: '关于异常值的说法，正确的是？',
        type: 'single',
        options: ['异常值一定是错误数据', '异常值可能是真实的业务事件', '异常值应该全部删除', '异常值不影响数据分析结果'],
        correctAnswer: 'B',
        explanation: '异常值可能是测量错误，也可能是真实的业务事件（如双十一销售暴增），需要结合业务判断。',
        points: 10
      }
    ]
  },
  {
    id: 2,
    name: '分组聚合分析',
    level: '入门',
    levelType: 'beginner',
    duration: '30分钟',
    emoji: '📊',
    desc: 'groupby + 透视表，多维度业务洞察。',
    dataset: 'retail_orders.csv',
    sampleData: '类别/城市/销售额/利润。',
    code: `import pandas as pd

df = pd.DataFrame({
    '城市': ['北京','上海','北京','广州','上海','深圳'],
    '类别': ['电子产品','服装','电子产品','服装','电子产品','服装'],
    '销售额': [5000, 3000, 4500, 2500, 6000, 2000],
    '利润': [800, 500, 700, 400, 900, 300]
})

print("原始数据:")
print(df)
print("="*50)

# 按城市分组统计
city_stats = df.groupby('城市').agg({
    '销售额': 'sum',
    '利润': 'sum'
}).round(2)
print("\\n按城市汇总:")
print(city_stats)

# 按类别分组统计
category_stats = df.groupby('类别').agg({
    '销售额': ['sum', 'mean'],
    '利润': ['sum', 'mean']
}).round(2)
print("\\n按类别汇总:")
print(category_stats)

# 透视表
pivot = pd.pivot_table(df, values='销售额', index='城市', columns='类别', aggfunc='sum', fill_value=0)
print("\\n透视表:")
print(pivot)`,
    knowledgePoints: [
      {
        title: 'groupby基础用法',
        content: 'groupby用于按一个或多个列分组，然后对分组后的数据进行聚合操作。',
        code: `df.groupby('列名')['数值列'].sum()
df.groupby(['列1','列2'])['数值列'].agg(['sum','mean','count'])`
      },
      {
        title: 'agg多列聚合',
        content: '使用字典形式对不同列应用不同的聚合函数。',
        code: `df.groupby('城市').agg({
    '销售额': 'sum',
    '利润': 'mean',
    '订单ID': 'count'
})`
      },
      {
        title: '透视表pivot_table',
        content: '透视表可以快速创建多维度的数据汇总表。',
        code: `pd.pivot_table(df, 
    values='销售额', 
    index='城市', 
    columns='类别', 
    aggfunc='sum',
    fill_value=0)`
      }
    ],
    practices: [
      {
        id: 1,
        question: 'groupby返回的对象类型是什么？',
        type: 'single',
        options: ['DataFrame', 'Series', 'GroupBy对象', 'Array'],
        correctAnswer: 'C',
        explanation: 'groupby返回的是一个GroupBy对象，需要进一步调用聚合方法才能得到结果。'
      },
      {
        id: 2,
        question: '如何对分组后的数据同时计算总和和平均值？',
        type: 'single',
        options: ["df.groupby('col').sum().mean()", "df.groupby('col').agg(['sum', 'mean'])", 'df.groupby(sum, mean)', 'df.groupby.mean().sum()'],
        correctAnswer: 'B',
        explanation: "使用 agg() 方法并传入列表，可以同时应用多个聚合函数。"
      },
      {
        id: 3,
        question: '透视表中fill_value参数的作用是什么？',
        type: 'single',
        options: ['填充重复值', '填充缺失组合的值', '填充错误值', '填充所有空值'],
        correctAnswer: 'B',
        explanation: 'fill_value用于指定透视表中缺失组合的填充值，默认为NaN。'
      }
    ],
    exam: [
      {
        id: 1,
        question: '单聚合和多聚合的区别是什么？',
        type: 'single',
        options: ['没有区别', '单聚合对一个指标计算，多聚合可对多个指标计算', '多聚合速度更快', '单聚合不能分组'],
        correctAnswer: 'B',
        explanation: '单聚合只能对一个指标计算，多聚合可以通过字典对多个列应用不同的聚合函数。',
        points: 10
      },
      {
        id: 2,
        question: 'transform()方法的作用是什么？',
        type: 'single',
        options: ['分组求和', '在原数据上添加聚合结果列', '创建透视表', '排序数据'],
        correctAnswer: 'B',
        explanation: 'transform()可以对分组后的数据计算聚合值，并将其广播回原DataFrame的每一行。',
        points: 10
      }
    ]
  },
  {
    id: 3,
    name: '购物篮分析',
    level: '进阶',
    levelType: 'intermediate',
    duration: '45分钟',
    emoji: '🛒',
    desc: '关联规则发现商品组合机会。',
    dataset: 'market_basket.csv',
    sampleData: '商品交易数据集，发现商品组合机会。',
    code: `import pandas as pd
from itertools import combinations

transactions = pd.DataFrame({
    'order_id': [1,2,3,4,5,6],
    'items': [
        '牛奶,面包,鸡蛋',
        '面包,黄油',
        '牛奶,鸡蛋,黄油',
        '面包,鸡蛋',
        '牛奶,面包,黄油',
        '鸡蛋,黄油'
    ]
})

print("交易记录:")
print(transactions)
print("="*50)

# 统计商品出现频率
from collections import Counter
all_items = []
for items in transactions['items']:
    all_items.extend(items.split(','))
item_counts = Counter(all_items)
print("\\n商品出现频率:")
for item, count in item_counts.most_common():
    print(f"  {item}: {count}次")

# 统计商品对共现次数
basket = transactions['items'].str.split(',')
pair_counts = {}
for items in basket:
    for pair in combinations(sorted(set(items)), 2):
        pair_counts[pair] = pair_counts.get(pair, 0) + 1

print("\\n商品对共现次数:")
for pair, count in sorted(pair_counts.items(), key=lambda x: -x[1]):
    print(f"  {pair[0]} + {pair[1]}: {count}次")

# 计算支持度
total_orders = len(transactions)
print("\\n关联规则分析:")
for pair, count in pair_counts.items():
    support = count / total_orders
    print(f"  {pair[0]} → {pair[1]}: 支持度={support:.2%}")`,
    knowledgePoints: [
      {
        title: '支持度 (Support)',
        content: '支持度表示某个商品组合在所有交易中出现的频率。',
        code: `支持度(A→B) = 包含A和B的交易数 / 总交易数`
      },
      {
        title: '置信度 (Confidence)',
        content: '置信度表示购买A商品后，同时购买B商品的概率。',
        code: `置信度(A→B) = 包含A和B的交易数 / 包含A的交易数`
      },
      {
        title: '提升度 (Lift)',
        content: '提升度大于1表示A和B正相关，等于1表示独立，小于1表示负相关。',
        code: `提升度 = 置信度(A→B) / 支持度(B)`
      }
    ],
    practices: [
      {
        id: 1,
        question: '支持度公式是什么？',
        type: 'single',
        options: ['P(A|B)', 'P(A∩B)', 'P(B|A)', 'P(A)/P(B)'],
        correctAnswer: 'B',
        explanation: '支持度是商品组合同时出现的概率，即P(A∩B)。'
      },
      {
        id: 2,
        question: '提升度大于1表示什么关系？',
        type: 'single',
        options: ['负相关', '独立', '正相关', '因果关系'],
        correctAnswer: 'C',
        explanation: '提升度大于1表示两个商品正相关，即购买一个会增加购买另一个的概率。'
      },
      {
        id: 3,
        question: 'Apriori算法的核心思想是什么？',
        type: 'single',
        options: ['先找大项集', '先找小项集', '随机组合', '暴力枚举'],
        correctAnswer: 'A',
        explanation: 'Apriori算法基于先验原理：如果一个项集是频繁的，那么它的所有子集也是频繁的。'
      }
    ],
    exam: [
      {
        id: 1,
        question: '关联规则挖掘的主要目标是什么？',
        type: 'single',
        options: ['预测销售额', '发现商品之间的关联关系', '客户分类', '库存管理'],
        correctAnswer: 'B',
        explanation: '关联规则挖掘的目标是发现数据中项之间的有趣关系和规律。',
        points: 10
      },
      {
        id: 2,
        question: '置信度P(A→B)和条件概率P(B|A)的关系是？',
        type: 'single',
        options: ['相等', '置信度=P(A∩B)/P(A)', '置信度=P(B)/P(A)', '无关'],
        correctAnswer: 'B',
        explanation: '置信度(A→B) = P(A∩B) / P(A)，这正是条件概率P(B|A)的定义。',
        points: 10
      }
    ]
  },
  {
    id: 4,
    name: '客户聚类分析',
    level: '进阶',
    levelType: 'intermediate',
    duration: '45分钟',
    emoji: '👥',
    desc: 'K-Means无监督分群，精准营销。',
    dataset: 'customer_features.csv',
    sampleData: '客户画像数据，包含消费行为特征。',
    code: `import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# 模拟客户特征数据
np.random.seed(42)
data = pd.DataFrame({
    '客户ID': range(1, 101),
    '年消费金额': np.random.normal(5000, 1500, 100),
    '购买频率': np.random.poisson(10, 100),
    '最近购买天数': np.random.exponential(30, 100)
})

print("客户特征数据 (前10行):")
print(data.head(10))
print("="*50)

# RFM模型: Recency, Frequency, Monetary
data['R'] = 1 / (data['最近购买天数'] + 1)  # 最近购买归一化
data['F'] = data['购买频率'] / data['购买频率'].max()
data['M'] = data['年消费金额'] / data['年消费金额'].max()

# 特征标准化
features = ['R', 'F', 'M']
X = data[features].values
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# K-Means聚类
kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
data['客户群'] = kmeans.fit_predict(X_scaled)

print("\\n客户分群结果:")
print(f"  聚类中心:\\n{kmeans.cluster_centers_}")
print(f"\\n各群客户数量:")
print(data['客户群'].value_counts().sort_index())

print("\\n各群客户特征均值:")
print(data.groupby('客户群')[features].mean().round(3))`,
    knowledgePoints: [
      {
        title: 'RFM模型',
        content: 'RFM是客户价值分析的经典模型：R(最近购买)、F(购买频率)、M(消费金额)。',
        code: `R (Recency): 最近一次购买距今的天数
F (Frequency): 一定时间内的购买次数
M (Monetary): 一定时间内的消费金额`
      },
      {
        title: 'K-Means聚类原理',
        content: 'K-Means通过迭代将数据点分配到K个簇中，使簇内平方和最小化。',
        code: `1. 随机选择K个中心点
2. 将每个数据点分配到最近的中心
3. 更新中心点为簇内均值
4. 重复2-3直到收敛`
      },
      {
        title: '手肘法确定K值',
        content: '通过绘制K值与簇内平方和的关系图，选择拐点处的K值。',
        code: `inertias = []
for k in range(1, 11):
    kmeans = KMeans(n_clusters=k, random_state=42)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)
# 选择拐点处的k值`
      }
    ],
    practices: [
      {
        id: 1,
        question: 'RFM模型中的R代表什么？',
        type: 'single',
        options: ['消费金额', '购买频率', '最近购买时间', '客户等级'],
        correctAnswer: 'C',
        explanation: 'R代表Recency，即最近一次购买距今的时间间隔。'
      },
      {
        id: 2,
        question: 'K-Means聚类前为什么要标准化数据？',
        type: 'single',
        options: ['加快计算速度', '避免某些特征主导聚类结果', '减少内存使用', '提高准确性'],
        correctAnswer: 'B',
        explanation: '不同特征的量纲和数值范围不同，标准化可以确保每个特征对聚类结果有同等影响。'
      },
      {
        id: 3,
        question: '手肘法选择K值的依据是什么？',
        type: 'single',
        options: ['K值越大越好', '簇内平方和的拐点', '聚类中心数量', '数据点数量'],
        correctAnswer: 'B',
        explanation: '手肘法通过观察簇内平方和下降速度的变化，选择边际效益递减的拐点作为最优K值。'
      }
    ],
    exam: [
      {
        id: 1,
        question: 'K-Means的局限性包括？',
        type: 'multiple',
        options: ['需要预先指定K值', '对异常值敏感', '只能发现球形簇', '可以处理任何形状的数据'],
        correctAnswer: ['A', 'B', 'C'],
        explanation: 'K-Means需要预先指定K值，对异常值敏感，且假设簇是球形分布。',
        points: 15
      },
      {
        id: 2,
        question: 'RFM分析中，高价值客户通常具有什么特征？',
        type: 'single',
        options: ['R高F低M低', 'R低F高M高', 'R高F高M低', 'R低F低M高'],
        correctAnswer: 'B',
        explanation: '高价值客户是最近购买(R低)、购买频繁(F高)、消费金额高(M高)的客户。',
        points: 10
      }
    ]
  },
  {
    id: 5,
    name: '数据可视化',
    level: '进阶',
    levelType: 'intermediate',
    duration: '45分钟',
    emoji: '📈',
    desc: 'Matplotlib基础与商业图表原则。',
    dataset: 'retail_orders.csv',
    sampleData: '月度销售数据、类别销售数据。',
    code: `import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
plt.rcParams['axes.unicode_minus'] = False

# 模拟销售数据
months = ['1月', '2月', '3月', '4月', '5月', '6月']
sales = [1200, 1350, 980, 1700, 2100, 1850]
profit = [200, 250, 180, 320, 400, 350]

df = pd.DataFrame({'月份': months, '销售额': sales, '利润': profit})
print("销售数据:")
print(df)
print("="*50)

# 创建图表
fig, axes = plt.subplots(2, 2, figsize=(12, 10))

# 1. 折线图 - 趋势分析
ax1 = axes[0, 0]
ax1.plot(df['月份'], df['销售额'], marker='o', linewidth=2, color='#3b82f6')
ax1.set_title('月度销售额趋势', fontsize=14, fontweight='bold')
ax1.set_xlabel('月份')
ax1.set_ylabel('销售额')
ax1.grid(True, linestyle='--', alpha=0.7)

# 2. 柱状图 - 类别比较
ax2 = axes[0, 1]
categories = ['电子产品', '服装', '食品', '家居']
values = [4500, 3200, 2800, 2100]
bars = ax2.bar(categories, values, color=['#3b82f6', '#10b981', '#f59e0b', '#ef4444'])
ax2.set_title('类别销售对比', fontsize=14, fontweight='bold')
ax2.set_ylabel('销售额')
for bar in bars:
    height = bar.get_height()
    ax2.text(bar.get_x() + bar.get_width()/2., height, f'{int(height)}', ha='center', va='bottom')

# 3. 散点图 - 关系分析
ax3 = axes[1, 0]
np.random.seed(42)
x = np.random.randn(100)
y = x * 0.8 + np.random.randn(100) * 0.5
ax3.scatter(x, y, alpha=0.6, c='#8b5cf6')
ax3.set_title('销售额与利润关系', fontsize=14, fontweight='bold')
ax3.set_xlabel('销售额')
ax3.set_ylabel('利润')
ax3.grid(True, linestyle='--', alpha=0.5)

# 4. 饼图 - 占比分析
ax4 = axes[1, 1]
sizes = [35, 25, 20, 20]
labels = ['一线城市', '二线城市', '三线城市', '其他']
colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
ax4.pie(sizes, labels=labels, colors=colors, autopct='%1.1f%%', startangle=90)
ax4.set_title('城市销售占比', fontsize=14, fontweight='bold')

plt.tight_layout()
plt.show()
print("\\n✅ 图表已生成!")`,
    knowledgePoints: [
      {
        title: '常用图表类型及适用场景',
        content: '不同图表适合展示不同类型的数据关系。',
        code: `折线图: 时间序列数据的趋势变化
柱状图: 类别之间的数量对比
散点图: 两个变量之间的关系
饼图: 部分与整体的比例关系
直方图: 数据的分布情况`
      },
      {
        title: 'Matplotlib基础语法',
        content: '掌握图表创建和美化的基本方法。',
        code: `plt.figure(figsize=(12, 8))  # 设置图表大小
plt.title('标题', fontsize=16)  # 设置标题
plt.xlabel('X轴', fontsize=12)   # 设置X轴标签
plt.ylabel('Y轴', fontsize=12)  # 设置Y轴标签
plt.grid(True)                  # 显示网格
plt.legend()                    # 显示图例
plt.show()                      # 显示图表`
      }
    ],
    practices: [
      {
        id: 1,
        question: '展示数据随时间变化的趋势，应该使用什么图表？',
        type: 'single',
        options: ['饼图', '柱状图', '折线图', '散点图'],
        correctAnswer: 'C',
        explanation: '折线图最适合展示数据随时间变化的趋势和变化规律。'
      },
      {
        id: 2,
        question: '展示各部分占总体的比例关系，应该使用什么图表？',
        type: 'single',
        options: ['折线图', '散点图', '饼图', '直方图'],
        correctAnswer: 'C',
        explanation: '饼图用于展示各部分占总体的比例关系。'
      },
      {
        id: 3,
        question: 'plt.subplots()函数的第一个参数作用是什么？',
        type: 'single',
        options: ['图表大小', '行列数量的子图布局', '颜色配置', '数据'],
        correctAnswer: 'B',
        explanation: 'plt.subplots(nrows, ncols)用于创建多子图布局，返回画布和坐标轴数组。'
      }
    ],
    exam: [
      {
        id: 1,
        question: '商业图表设计的基本原则包括？',
        type: 'multiple',
        options: ['选择正确的图表类型', '简化视觉元素', '使用3D效果增强表现力', '标注数据来源'],
        correctAnswer: ['A', 'B', 'D'],
        explanation: '商业图表应简洁清晰，避免过度装饰，选择合适的图表类型，并标注数据来源。',
        points: 15
      },
      {
        id: 2,
        question: '直方图和柱状图的区别是什么？',
        type: 'single',
        options: ['没有区别', '直方图展示分布，柱状图展示类别比较', '直方图用于类别，柱状图用于数值', '柱状图用于连续数据'],
        correctAnswer: 'B',
        explanation: '直方图用于展示连续数据的分布，柱状图用于展示离散类别的比较。',
        points: 10
      }
    ]
  },
  {
    id: 6,
    name: 'A/B测试分析',
    level: '进阶',
    levelType: 'intermediate',
    duration: '45分钟',
    emoji: '🔬',
    desc: '假设检验驱动决策。',
    dataset: 'ab_test.csv',
    sampleData: '实验组和对照组数据，用于假设检验。',
    code: `import pandas as pd
import numpy as np
from scipy import stats

np.random.seed(42)

# 模拟A/B测试数据
control = pd.DataFrame({
    '用户ID': range(1, 501),
    '组别': '对照组',
    '转化': np.random.choice([0, 1], 500, p=[0.85, 0.15])
})

treatment = pd.DataFrame({
    '用户ID': range(501, 1001),
    '组别': '实验组',
    '转化': np.random.choice([0, 1], 500, p=[0.80, 0.20])
})

df = pd.concat([control, treatment], ignore_index=True)

print("A/B测试数据概览:")
print(df.groupby('组别')['转化'].agg(['count', 'sum', 'mean']).round(4))
print("="*50)

# 计算转化率
control_rate = control['转化'].mean()
treatment_rate = treatment['转化'].mean()

print(f"\\n对照组转化率: {control_rate:.2%}")
print(f"实验组转化率: {treatment_rate:.2%}")
print(f"相对提升: {(treatment_rate - control_rate) / control_rate:.2%}")

# 统计检验 - 卡方检验
contingency_table = pd.crosstab(df['组别'], df['转化'])
chi2, p_value, dof, expected = stats.chi2_contingency(contingency_table)

print(f"\\n卡方检验结果:")
print(f"  卡方统计量: {chi2:.4f}")
print(f"  p值: {p_value:.4f}")
print(f"  自由度: {dof}")

# t检验
t_stat, t_pvalue = stats.ttest_ind(treatment['转化'], control['转化'])
print(f"\\nt检验结果:")
print(f"  t统计量: {t_stat:.4f}")
print(f"  p值: {t_pvalue:.4f}")

# 结论
alpha = 0.05
if p_value < alpha:
    print(f"\\n✅ 结论: p值={p_value:.4f} < {alpha}，差异显著！")
else:
    print(f"\\n❌ 结论: p值={p_value:.4f} >= {alpha}，差异不显著。")`,
    knowledgePoints: [
      {
        title: '假设检验基础',
        content: '原假设(H0)和备择假设(H1)是假设检验的核心概念。',
        code: `H0 (原假设): 两组没有差异
H1 (备择假设): 两组存在差异
通常设定显著性水平 α = 0.05`
      },
      {
        title: 'p值判断标准',
        content: 'p值表示在原假设为真的条件下，观察到当前结果的概率。',
        code: `p < 0.05: 拒绝原假设，差异统计显著
p >= 0.05: 无法拒绝原假设，差异不显著
p < 0.01: 高度显著`
      },
      {
        title: '卡方检验与t检验',
        content: '卡方检验用于比例比较，t检验用于均值比较。',
        code: `# 卡方检验 - 比例/频数比较
stats.chi2_contingency(contingency_table)

# t检验 - 均值比较
stats.ttest_ind(group1, group2)`
      }
    ],
    practices: [
      {
        id: 1,
        question: '原假设(H0)通常表示什么？',
        type: 'single',
        options: ['实验组更好', '两组有差异', '两组没有差异', '实验无效'],
        correctAnswer: 'C',
        explanation: '原假设通常表示我们试图否定的假设，即"没有差异"或"没有效果"。'
      },
      {
        id: 2,
        question: '当p值小于0.05时，我们应该？',
        type: 'single',
        options: ['接受原假设', '拒绝原假设', '增加样本量', '重新实验'],
        correctAnswer: 'B',
        explanation: 'p值小于显著性水平(通常0.05)时，我们拒绝原假设，认为差异显著。'
      },
      {
        id: 3,
        question: '卡方检验适用于什么类型的数据？',
        type: 'single',
        options: ['连续数值', '分类/计数数据', '时间序列', '文本数据'],
        correctAnswer: 'B',
        explanation: '卡方检验适用于检验分类变量之间的独立性或比例差异。'
      }
    ],
    exam: [
      {
        id: 1,
        question: 'A/B测试中，样本量越大越好的原因是什么？',
        type: 'single',
        options: ['降低成本', '更容易获得显著结果', '减少抽样误差，提高统计功效', '加快实验进度'],
        correctAnswer: 'C',
        explanation: '大样本可以减少抽样误差，使结果更具代表性和统计可靠性。',
        points: 10
      },
      {
        id: 2,
        question: '统计显著和业务显著的区别是什么？',
        type: 'single',
        options: ['没有区别', '统计显著是数学概念，业务显著是实际价值', '业务显著不重要', '统计显著一定带来业务价值'],
        correctAnswer: 'B',
        explanation: '统计显著只说明差异不是随机造成的，业务显著需要考虑差异的实际价值和成本收益。',
        points: 10
      }
    ]
  },
  {
    id: 7,
    name: '时间序列分析',
    level: '进阶',
    levelType: 'intermediate',
    duration: '45分钟',
    emoji: '⏰',
    desc: '趋势、季节性与预测。',
    dataset: 'time_series_sales.csv',
    sampleData: '带有时间戳的销售记录，支持趋势和季节性分析。',
    code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']

# 生成时间序列数据
dates = pd.date_range('2024-01-01', periods=90, freq='D')
np.random.seed(42)
trend = np.linspace(100, 200, 90)
seasonality = 20 * np.sin(np.linspace(0, 6 * np.pi, 90))
noise = np.random.normal(0, 10, 90)

sales = trend + seasonality + noise
df = pd.DataFrame({'日期': dates, '销售额': sales})
df.set_index('日期', inplace=True)

print("时间序列数据 (前10行):")
print(df.head(10))
print("="*50)

# 移动平均 - 平滑处理
df['MA7'] = df['销售额'].rolling(window=7).mean()
df['MA30'] = df['销售额'].rolling(window=30).mean()

print("\\n移动平均计算完成:")
print(df[['销售额', 'MA7', 'MA30']].tail(10))

# 重采样 - 按周/月汇总
weekly = df['销售额'].resample('W').sum()
monthly = df['销售额'].resample('M').sum()

print("\\n周汇总 (前5周):")
print(weekly.head())
print("\\n月汇总:")
print(monthly)

# 可视化
fig, axes = plt.subplots(2, 1, figsize=(12, 8))

# 原始数据和平滑曲线
ax1 = axes[0]
ax1.plot(df.index, df['销售额'], label='原始数据', alpha=0.5)
ax1.plot(df.index, df['MA7'], label='7日均线', linewidth=2)
ax1.plot(df.index, df['MA30'], label='30日均线', linewidth=2)
ax1.set_title('销售趋势与移动平均', fontsize=14, fontweight='bold')
ax1.legend()
ax1.grid(True, linestyle='--', alpha=0.5)

# 月度汇总柱状图
ax2 = axes[1]
monthly.plot(kind='bar', ax=ax2, color='#3b82f6')
ax2.set_title('月度销售额汇总', fontsize=14, fontweight='bold')
ax2.set_xlabel('月份')
ax2.set_ylabel('销售额')
ax2.tick_params(axis='x', rotation=45)

plt.tight_layout()
plt.show()`,
    knowledgePoints: [
      {
        title: '日期时间处理',
        content: '使用pd.to_datetime()将字符串转换为日期类型。',
        code: `df['date'] = pd.to_datetime(df['date'])
df.set_index('date', inplace=True)
df.sort_index(inplace=True)`
      },
      {
        title: '移动平均',
        content: '移动平均可以消除短期波动，展示长期趋势。',
        code: `df['MA7'] = df['sales'].rolling(window=7).mean()
df['MA30'] = df['sales'].rolling(window=30).mean()`
      },
      {
        title: '重采样',
        content: '重采样可以改变数据的粒度，如日数据聚合为月数据。',
        code: `# 按周汇总
weekly = df.resample('W')['sales'].sum()
# 按月汇总
monthly = df.resample('M')['sales'].sum()`
      }
    ],
    practices: [
      {
        id: 1,
        question: '移动平均的主要作用是什么？',
        type: 'single',
        options: ['预测未来值', '消除短期波动，展示长期趋势', '增加数据量', '排序数据'],
        correctAnswer: 'B',
        explanation: '移动平均通过平均一定窗口期内的数据点来平滑短期波动，更好地展示数据趋势。'
      },
      {
        id: 2,
        question: 'resample("M")的作用是什么？',
        type: 'single',
        options: ['按月份分组', '按分钟分组', '按月份重采样聚合', '删除月份列'],
        correctAnswer: 'C',
        explanation: 'resample("M")将数据按月份重新采样，之后需要配合聚合函数使用。'
      },
      {
        id: 3,
        question: '时间序列数据的特征包括？',
        type: 'multiple',
        options: ['趋势', '季节性', '周期性', '随机性'],
        correctAnswer: ['A', 'B', 'C', 'D'],
        explanation: '时间序列通常包含趋势、季节性、周期性和随机波动四个组成部分。'
      }
    ],
    exam: [
      {
        id: 1,
        question: '如果数据有明显的季节性，应该选择多大的移动平均窗口？',
        type: 'single',
        options: ['任意大小', '与季节周期一致', '越小越好', '越大越好'],
        correctAnswer: 'B',
        explanation: '移动平均窗口应与季节周期一致，以有效捕捉季节性变化。',
        points: 10
      },
      {
        id: 2,
        question: '时间序列分解的目的是什么？',
        type: 'single',
        options: ['预测未来', '分离趋势、季节性、残差', '可视化', '清洗数据'],
        correctAnswer: 'B',
        explanation: '时间序列分解将序列拆分为趋势、季节性和残差成分，便于理解数据规律。',
        points: 10
      }
    ]
  },
  {
    id: 8,
    name: '特征工程',
    level: '高级',
    levelType: 'advanced',
    duration: '60分钟',
    emoji: '🔧',
    desc: '特征构造、分箱、编码提升模型效果。',
    dataset: 'customer_features.csv',
    sampleData: '客户画像数据，包含消费行为特征。',
    code: `import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler, LabelEncoder

# 创建示例数据
df = pd.DataFrame({
    '年龄': [25, 32, 47, 51, 23, 35, 42, 28],
    '收入': [30000, 50000, 80000, 120000, 28000, 45000, 65000, 35000],
    '城市': ['北京', '上海', '广州', '北京', '上海', '广州', '北京', '上海'],
    '学历': ['本科', '硕士', '博士', '本科', '本科', '硕士', '本科', '博士'],
    '购买金额': [500, 1200, 3000, 2500, 300, 800, 1500, 2000]
})

print("原始数据:")
print(df)
print("="*50)

# 1. 数值特征标准化
scaler = StandardScaler()
df['收入_std'] = scaler.fit_transform(df[['收入']])
print("\\n1. 收入标准化:")
print(df[['收入', '收入_std']])

# 2. 归一化到[0,1]
minmax = MinMaxScaler()
df['年龄_norm'] = minmax.fit_transform(df[['年龄']])
print("\\n2. 年龄归一化:")
print(df[['年龄', '年龄_norm']])

# 3. One-Hot编码
df_encoded = pd.get_dummies(df, columns=['城市', '学历'], prefix=['城市', '学历'])
print("\\n3. One-Hot编码结果:")
print(df_encoded.columns.tolist())

# 4. 标签编码
le = LabelEncoder()
df['城市_label'] = le.fit_transform(df['城市'])
print("\\n4. 城市标签编码:")
print(df[['城市', '城市_label']].drop_duplicates())

# 5. 分箱处理
df['年龄段'] = pd.cut(df['年龄'], bins=[0, 25, 35, 50, 100], labels=['青年', '中青年', '中年', '中老年'])
df['收入等级'] = pd.qcut(df['收入'], q=4, labels=['低', '中低', '中高', '高'])
print("\\n5. 分箱处理:")
print(df[['年龄', '年龄段', '收入', '收入等级']])

# 6. 特征组合
df['收入年龄比'] = df['收入'] / df['年龄']
df['购买力'] = df['购买金额'] * df['收入'] / 10000
print("\\n6. 新建特征:")
print(df[['收入', '年龄', '收入年龄比', '购买金额', '购买力']])`,
    knowledgePoints: [
      {
        title: '数值特征缩放',
        content: '标准化和归一化是常用的数值特征缩放方法。',
        code: `# 标准化 (Z-score)
scaler = StandardScaler()
df['col_std'] = scaler.fit_transform(df[['col']])

# 归一化 (Min-Max)
minmax = MinMaxScaler()
df['col_norm'] = minmax.fit_transform(df[['col']])`
      },
      {
        title: '类别特征编码',
        content: 'One-Hot和标签编码是处理类别特征的主要方法。',
        code: `# One-Hot编码
pd.get_dummies(df, columns=['category'])

# 标签编码
le = LabelEncoder()
df['label'] = le.fit_transform(df['category'])`
      },
      {
        title: '分箱处理',
        content: '将连续变量转换为离散类别，可以处理异常值和发现非线性关系。',
        code: `# 等距分箱
pd.cut(df['col'], bins=5)
# 等频分箱
pd.qcut(df['col'], q=4)`
      }
    ],
    practices: [
      {
        id: 1,
        question: '标准化和归一化的主要区别是什么？',
        type: 'single',
        options: ['没有区别', '标准化基于均值标准差，归一化基于最大最小值', '归一化用于分类，标准化用于回归', '标准化更好'],
        correctAnswer: 'B',
        explanation: '标准化将数据转换为均值0标准差1的分布，归一化将数据缩放到[0,1]区间。'
      },
      {
        id: 2,
        question: '什么情况下应该使用One-Hot编码而不是标签编码？',
        type: 'single',
        options: ['类别有顺序关系时', '类别之间没有顺序关系时', '类别数量少时', '类别数量多时'],
        correctAnswer: 'B',
        explanation: '当类别之间没有顺序关系时（如城市名），One-Hot编码可以避免引入错误的顺序信息。'
      },
      {
        id: 3,
        question: 'pd.qcut和pd.cut的区别是什么？',
        type: 'single',
        options: ['qcut按频率分，cut按数值范围分', '没有区别', 'qcut用于分类变量', 'cut用于连续变量'],
        correctAnswer: 'A',
        explanation: 'pd.qcut按分位数分箱，每个箱子包含相同数量的数据点；pd.cut按数值范围等距分箱。'
      }
    ],
    exam: [
      {
        id: 1,
        question: '特征工程的目的是什么？',
        type: 'multiple',
        options: ['提高模型性能', '降低维度', '将原始数据转换为模型可用的格式', '增加数据量'],
        correctAnswer: ['A', 'C'],
        explanation: '特征工程通过创建和选择有意义的特征来提高模型性能，使数据更适合机器学习算法。',
        points: 15
      },
      {
        id: 2,
        question: '为什么树模型（如决策树、随机森林）通常不需要特征标准化？',
        type: 'single',
        options: ['树模型不支持数值特征', '树模型基于特征阈值划分，不受数值缩放影响', '树模型会自动标准化', '因为树模型不准确'],
        correctAnswer: 'B',
        explanation: '树模型通过特征阈值进行分裂，缩放不影响分裂点的选择，因此不需要标准化。',
        points: 10
      }
    ]
  },
  {
    id: 9,
    name: '异常值检测',
    level: '高级',
    levelType: 'advanced',
    duration: '45分钟',
    emoji: '🎯',
    desc: 'Z-score / IQR 方法识别数据离群点。',
    dataset: 'customer_features.csv',
    sampleData: '客户特征数据，用于识别异常行为。',
    code: `import pandas as pd
import numpy as np

# 创建示例数据
data = pd.DataFrame({
    '订单ID': range(1, 16),
    '金额': [100, 120, 110, 105, 115, 98, 2000, 112, 108, 118, 95, 105, 110, 108, 105]
})

print("订单数据:")
print(data)
print("="*50)

# 方法1: Z-score法
mean = data['金额'].mean()
std = data['金额'].std()
data['Z分数'] = np.abs((data['金额'] - mean) / std)

print("\\n1. Z-score方法:")
print(f"   均值: {mean:.2f}, 标准差: {std:.2f}")
print(data[['订单ID', '金额', 'Z分数']])
z_outliers = data[data['Z分数'] > 2]
print(f"\\n   Z-score > 2 的异常值:")
print(z_outliers)

# 方法2: IQR法
Q1 = data['金额'].quantile(0.25)
Q3 = data['金额'].quantile(0.75)
IQR = Q3 - Q1
lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

print(f"\\n2. IQR方法:")
print(f"   Q1: {Q1:.2f}, Q3: {Q3:.2f}, IQR: {IQR:.2f}")
print(f"   下界: {lower_bound:.2f}, 上界: {upper_bound:.2f}")
data['是否异常'] = (data['金额'] < lower_bound) | (data['金额'] > upper_bound)
iqr_outliers = data[data['是否异常']]
print(f"\\n   异常值:")
print(iqr_outliers)

# 异常值处理
print("\\n3. 异常值处理 - 盖帽法:")
data['金额_处理'] = data['金额'].clip(lower=lower_bound, upper=upper_bound)
print(data[['订单ID', '金额', '金额_处理', '是否异常']])`,
    knowledgePoints: [
      {
        title: 'Z-score法',
        content: 'Z-score表示数据点偏离均值的标准差倍数。',
        code: `Z = (x - μ) / σ
|Z| > 2: 可能是异常值 (约5%)
|Z| > 3: 几乎确定是异常值 (约0.3%)`
      },
      {
        title: 'IQR法',
        content: 'IQR法基于四分位数，不受极端值影响，更稳健。',
        code: `IQR = Q3 - Q1
下界 = Q1 - 1.5 × IQR
上界 = Q3 + 1.5 × IQR`
      },
      {
        title: '异常值处理策略',
        content: '根据业务场景选择删除、替换或保留异常值。',
        code: `# 删除
df = df[(df['col'] >= lower) & (df['col'] <= upper)]
# 盖帽法
df['col'] = df['col'].clip(lower=lower, upper=upper)
# 替换为均值/中位数
df.loc[outliers, 'col'] = df['col'].median()`
      }
    ],
    practices: [
      {
        id: 1,
        question: 'Z-score法中，Z>2表示什么？',
        type: 'single',
        options: ['数据正常', '数据可能异常，约5%概率', '数据肯定错误', '需要删除'],
        correctAnswer: 'B',
        explanation: '在正态分布假设下，|Z|>2的观测值约占5%，可能是异常值。'
      },
      {
        id: 2,
        question: 'IQR法和Z-score法哪个更稳健？',
        type: 'single',
        options: ['Z-score法', 'IQR法', '同样稳健', '都不稳健'],
        correctAnswer: 'B',
        explanation: 'IQR法基于分位数，不受极端值影响，而Z-score法中异常值会影响均值和标准差。'
      },
      {
        id: 3,
        question: '盖帽法的处理方式是什么？',
        type: 'single',
        options: ['删除异常值', '替换为边界值', '替换为均值', '标记但不处理'],
        correctAnswer: 'B',
        explanation: '盖帽法将小于下界的值替换为下界，大于上界的值替换为上界。'
      }
    ],
    exam: [
      {
        id: 1,
        question: '异常值一定需要处理吗？',
        type: 'single',
        options: ['是', '否，需要根据业务判断', '否，应该直接删除', '是，异常值会影响所有分析'],
        correctAnswer: 'B',
        explanation: '异常值可能是真实业务事件（如双十一销售暴增），需要结合业务理解判断是否处理。',
        points: 10
      },
      {
        id: 2,
        question: '在什么情况下应该优先使用IQR法？',
        type: 'single',
        options: ['数据呈正态分布', '数据有明显偏态或包含异常值', '样本量很大', '数据是分类变量'],
        correctAnswer: 'B',
        explanation: '当数据有偏态分布或已经包含异常值时，IQR法更稳健，不易受这些值影响。',
        points: 10
      }
    ]
  },
  {
    id: 10,
    name: '多数据集合并',
    level: '进阶',
    levelType: 'intermediate',
    duration: '45分钟',
    emoji: '🔗',
    desc: 'Merge, Concat, Join实战。',
    dataset: 'retail_orders.csv',
    sampleData: '订单表、客户表、商品表等多表关联。',
    code: `import pandas as pd

# 创建示例数据
orders = pd.DataFrame({
    'order_id': [1, 2, 3, 4],
    'customer_id': [101, 102, 101, 103],
    'product_id': [1001, 1002, 1003, 1001],
    'amount': [250, 400, 100, 300]
})

customers = pd.DataFrame({
    'customer_id': [101, 102, 103],
    'name': ['张三', '李四', '王五'],
    'city': ['北京', '上海', '广州']
})

products = pd.DataFrame({
    'product_id': [1001, 1002, 1003],
    'name': ['手机', '电脑', '耳机'],
    'price': [2000, 5000, 300]
})

print("订单表:")
print(orders)
print("\\n客户表:")
print(customers)
print("\\n商品表:")
print(products)
print("="*50)

# 1. merge - 内连接
print("\\n1. 内连接 (inner):")
merged = pd.merge(orders, customers, on='customer_id', how='inner')
print(merged)

# 2. merge - 左连接
print("\\n2. 左连接 (left):")
left_merged = pd.merge(orders, customers, on='customer_id', how='left')
print(left_merged)

# 3. 多表连接
print("\\n3. 多表连接:")
full = pd.merge(pd.merge(orders, customers, on='customer_id'), products, on='product_id')
print(full)

# 4. concat - 纵向合并
orders2 = pd.DataFrame({
    'order_id': [5, 6],
    'customer_id': [104, 105],
    'product_id': [1002, 1001],
    'amount': [500, 350]
})
print("\\n4. 纵向合并 (concat):")
concat_df = pd.concat([orders, orders2], ignore_index=True)
print(concat_df)

# 5. 按索引连接
print("\\n5. join操作:")
orders_indexed = orders.set_index('customer_id')
customers_indexed = customers.set_index('customer_id')
joined = orders_indexed.join(customers_indexed, lsuffix='_o', rsuffix='_c')
print(joined)`,
    knowledgePoints: [
      {
        title: 'merge连接类型',
        content: '内连接只保留两边都有的键，左连接保留左边所有键。',
        code: `inner: 两边都有的键
left: 只保留左边所有键
right: 只保留右边所有键
outer: 保留两边所有键`
      },
      {
        title: 'concat纵向合并',
        content: 'concat用于将多个DataFrame纵向拼接。',
        code: `pd.concat([df1, df2], ignore_index=True)
# ignore_index=True 重置索引`
      },
      {
        title: 'join索引连接',
        content: 'join基于索引进行连接，适合有层次索引的数据。',
        code: `df1.join(df2, lsuffix='_left', rsuffix='_right')`
      }
    ],
    practices: [
      {
        id: 1,
        question: 'inner join和left join的主要区别是什么？',
        type: 'single',
        options: ['速度不同', 'inner只保留两边都有匹配的，left保留左边所有', '结果数量相同', 'left更快'],
        correctAnswer: 'B',
        explanation: '内连接只保留两边都匹配的记录，左连接保留左边表的所有记录。'
      },
      {
        id: 2,
        question: 'concat和merge的主要区别是什么？',
        type: 'single',
        options: ['没有区别', 'concat是纵向拼接，merge是横向合并', 'merge更快', 'concat用于横向'],
        correctAnswer: 'B',
        explanation: 'concat用于将多个DataFrame按行拼接，merge用于按列合并相关表。'
      },
      {
        id: 3,
        question: '如果两个表有相同列名但含义不同，应该怎么处理？',
        type: 'single',
        options: ['直接合并', '使用lsuffix和rsuffix参数', '删除重复列', '重命名列'],
        correctAnswer: 'B',
        explanation: '使用lsuffix和rsuffix参数可以为重复列添加后缀区分。'
      }
    ],
    exam: [
      {
        id: 1,
        question: 'outer join会保留哪些记录？',
        type: 'single',
        options: ['只有两边都匹配的', '只有左边匹配的', '只有右边匹配的', '两边的所有记录'],
        correctAnswer: 'D',
        explanation: '外连接保留两个表中的所有记录，不匹配的用NaN填充。',
        points: 10
      },
      {
        id: 2,
        question: '数据合并时出现重复列名但不想删除，应该使用什么方法？',
        type: 'single',
        options: ['concat', 'merge with lsuffix/rsuffix', '直接赋值', '先删除再合并'],
        correctAnswer: 'B',
        explanation: 'merge的lsuffix和rsuffix参数可以为左右两边的重复列添加后缀区分。',
        points: 10
      }
    ]
  }
];
