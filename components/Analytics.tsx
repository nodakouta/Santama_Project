
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { getAnalyticsInsights } from '../services/ai';

const dummyData = [
  { name: '10/01', pv: 400, uu: 240 },
  { name: '10/02', pv: 300, uu: 139 },
  { name: '10/03', pv: 200, uu: 980 },
  { name: '10/04', pv: 278, uu: 390 },
  { name: '10/05', pv: 189, uu: 480 },
  { name: '10/06', pv: 239, uu: 380 },
  { name: '10/07', pv: 349, uu: 430 },
];

export const Analytics: React.FC = () => {
  const [insights, setInsights] = useState<string>('AIが分析中...');

  useEffect(() => {
    const fetchInsights = async () => {
      const text = await getAnalyticsInsights(dummyData);
      setInsights(text);
    };
    fetchInsights();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-400 text-sm mb-1">今月の総PV</div>
          <div className="text-3xl font-bold text-slate-800">12,405</div>
          <div className="text-green-500 text-xs mt-2 font-medium">
            <i className="fas fa-arrow-up mr-1"></i> 12.5% vs 先月
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-400 text-sm mb-1">平均UU</div>
          <div className="text-3xl font-bold text-slate-800">1,280</div>
          <div className="text-red-500 text-xs mt-2 font-medium">
            <i className="fas fa-arrow-down mr-1"></i> 2.1% vs 先月
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-400 text-sm mb-1">コンバージョン率</div>
          <div className="text-3xl font-bold text-slate-800">4.8%</div>
          <div className="text-green-500 text-xs mt-2 font-medium">
            <i className="fas fa-arrow-up mr-1"></i> 0.4% vs 先月
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
          <i className="fas fa-chart-line text-blue-500"></i>
          アクセス推移レポート
        </h4>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dummyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Line type="monotone" dataKey="pv" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, fill: '#2563eb' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="uu" stroke="#9333ea" strokeWidth={3} dot={{ r: 4, fill: '#9333ea' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
        <h5 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
          <i className="fas fa-robot"></i>
          Gemini AI 分析インサイト
        </h5>
        <div className="text-sm text-blue-700 leading-relaxed whitespace-pre-wrap">
          {insights}
        </div>
      </div>
    </div>
  );
};
