import React, { useState, useEffect, useRef } from 'react';
import { fetchStoreAccessStats } from '../services/storeService';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface StoreAnalyticsProps {
    storeId: string;
}

export const StoreAnalytics: React.FC<StoreAnalyticsProps> = ({ storeId }) => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedPeriod, setSelectedPeriod] = useState<'7days' | '30days' | '90days'>('30days');
    const [isExporting, setIsExporting] = useState(false);
    const analyticsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const loadStats = async () => {
            setLoading(true);
            const data = await fetchStoreAccessStats(storeId, selectedPeriod);
            setStats(data);
            setLoading(false);
        };
        loadStats();
    }, [storeId, selectedPeriod]);

    // PDF Export function
    const handleExportPDF = async () => {
        if (!analyticsRef.current) return;

        setIsExporting(true);
        try {
            const canvas = await html2canvas(analyticsRef.current, {
                scale: 2,
                useCORS: true,
                logging: false,
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 277; // A4 landscape width in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
            pdf.save(`analytics-report-${new Date().toISOString().split('T')[0]}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('PDFの生成に失敗しました');
        } finally {
            setIsExporting(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-[2.5rem] p-20 shadow-sm border border-stone-100 text-center">
                <i className="fas fa-spinner fa-spin text-indigo-600 text-4xl mb-4"></i>
                <p className="text-stone-400 font-serif italic">Loading analytics...</p>
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="bg-white rounded-[2.5rem] p-20 shadow-sm border border-stone-100 text-center">
                <i className="fas fa-chart-line text-stone-200 text-6xl mb-4"></i>
                <p className="text-stone-400 font-serif italic text-lg">No analytics data available</p>
            </div>
        );
    }

    return (
        <div ref={analyticsRef} className="space-y-8">
            {/* Header */}
            <div className="bg-stone-600 rounded-[2.5rem] p-10 shadow-lg border border-stone-500 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5"></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h4 className="text-3xl font-serif font-bold mb-2 flex items-center gap-3">
                                <i className="fas fa-chart-line text-white/80"></i>
                                アクセス解析レポート
                            </h4>
                            <p className="text-white/70 text-sm">店舗のパフォーマンスを可視化</p>
                        </div>
                        <button
                            onClick={handleExportPDF}
                            disabled={isExporting}
                            className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-2xl font-bold text-sm transition-all flex items-center gap-2 border border-white/30"
                        >
                            <i className={`fas ${isExporting ? 'fa-spinner fa-spin' : 'fa-file-pdf'}`}></i>
                            PDFエクスポート
                        </button>
                    </div>

                    {/* Period Selector */}
                    <div className="flex gap-2">
                        {[
                            { value: '7days', label: '7日間' },
                            { value: '30days', label: '30日間' },
                            { value: '90days', label: '90日間' }
                        ].map(period => (
                            <button
                                key={period.value}
                                onClick={() => setSelectedPeriod(period.value as any)}
                                className={`px-6 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${selectedPeriod === period.value
                                    ? 'bg-white text-stone-800 shadow-lg'
                                    : 'bg-white/10 text-white/60 hover:bg-white/20'
                                    }`}
                            >
                                {period.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { icon: 'fa-eye', label: 'ページビュー', value: stats.totalPageViews, color: 'bg-blue-600', change: '+12.5%' },
                    { icon: 'fa-users', label: 'ユニーク訪問者', value: stats.uniqueVisitors, color: 'bg-purple-600', change: '+8.3%' },
                    { icon: 'fa-mouse-pointer', label: 'クリック数', value: stats.totalClicks, color: 'bg-emerald-600', change: '+15.7%' },
                    { icon: 'fa-clock', label: '平均滞在時間', value: `${stats.avgDuration}分`, color: 'bg-amber-600', change: '+5.2%' }
                ].map((stat, index) => (
                    <div key={index} className="bg-white rounded-[2rem] p-6 shadow-lg border border-stone-100 hover:shadow-xl transition-all duration-300 group">
                        <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <i className={`fas ${stat.icon} text-white text-xl`}></i>
                        </div>
                        <div className="text-xs font-black text-stone-500 uppercase tracking-widest mb-1">{stat.label}</div>
                        <div className="flex items-end justify-between">
                            <div className="text-3xl font-black text-stone-900">{stat.value.toLocaleString()}</div>
                            <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                                {stat.change}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-lg border border-stone-100">
                <h5 className="text-xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3">
                    <i className="fas fa-chart-area text-indigo-600"></i>
                    アクセス推移
                </h5>
                <div className="h-80 flex items-end justify-between gap-2">
                    {stats.dailyData.map((day: any, index: number) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                            <div className="relative w-full group">
                                <div
                                    className="w-full bg-stone-500 rounded-t-xl hover:bg-stone-400 transition-all duration-300 group-hover:shadow-lg"
                                    style={{ height: `${(day.count / Math.max(...stats.dailyData.map((d: any) => d.count))) * 300}px` }}
                                >
                                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-stone-900 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {day.count.toLocaleString()}
                                    </div>
                                </div>
                            </div>
                            <div className="text-[9px] font-bold text-stone-400 text-center">
                                {day.date}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Pages */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-lg border border-stone-100">
                <h5 className="text-xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3">
                    <i className="fas fa-list-ol text-emerald-600"></i>
                    人気ページ Top 5
                </h5>
                <div className="space-y-4">
                    {stats.topPages.map((page: any, index: number) => (
                        <div key={index} className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl hover:bg-stone-100 transition-all group">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${index === 0 ? 'bg-gradient-to-br from-amber-400 to-yellow-500 text-white shadow-lg' :
                                index === 1 ? 'bg-gradient-to-br from-stone-300 to-stone-400 text-white shadow-lg' :
                                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-amber-600 text-white shadow-lg' :
                                        'bg-white text-stone-400 border border-stone-200'
                                }`}>
                                {index + 1}
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-stone-900">{page.path}</div>
                                <div className="text-xs text-stone-500 mt-1">訪問数: {page.views.toLocaleString()}</div>
                            </div>
                            <div className="text-2xl font-black text-indigo-600">
                                {page.views.toLocaleString()}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
