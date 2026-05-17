import React from 'react';

interface Feature {
  icon: string;
  text: string;
}

const features: Feature[] = [
  { icon: '🗄️', text: '真实数据集' },
  { icon: '⚡', text: '实时运行代码' },
  { icon: '📈', text: '循序渐进' },
  { icon: '🏆', text: '徽章认证' },
];

export const Hero: React.FC = () => {
  return (
    <section className="text-center mb-12 pt-8">
      <div className="inline-block bg-sky-100 text-sky-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
        实战课程 · 无需安装
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary via-slate-700 to-secondary bg-clip-text text-transparent">
        📊 Pandas 数据分析实战训练营
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
        10个精选实战项目，从入门到进阶，完全在浏览器中运行代码 · 让你从零开始掌握数据分析核心技能
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white px-5 py-2.5 rounded-full shadow-sm flex items-center gap-2 text-sm font-medium text-slate-700 border border-slate-100"
          >
            <span className="text-lg">{feature.icon}</span>
            <span>{feature.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
