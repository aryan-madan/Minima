import React, { useState } from 'react';
import { ComposedChart, Bar, Line, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ArrowLeft, ArrowRight, Target, Zap, TrendingUp } from 'lucide-react';

const fullImpactData = [
    { id: '01', monthlyFootprint: '200 kg CO₂e', totalValue: '1.64 T CO₂e', averageValue: '328 kg CO₂e', chartData: [{ name: 'Aug', value: 380, lineValue: 350, color: '#d97706' }, { name: 'Sep', value: 450, lineValue: 350, striped: true, color: '#4b5563' }, { name: 'Oct', value: 200, lineValue: 350, color: '#22c55e' }, { name: 'Nov', value: 320, lineValue: 350, color: '#d97706' }, { name: 'Dec', value: 290, lineValue: 350, color: '#d97706' }] },
    { id: '02', monthlyFootprint: '180 kg CO₂e', totalValue: '1.59 T CO₂e', averageValue: '318 kg CO₂e', chartData: [{ name: 'Sep', value: 450, lineValue: 340, color: '#d97706' }, { name: 'Oct', value: 200, lineValue: 340, color: '#d97706' }, { name: 'Nov', value: 320, lineValue: 340, striped: true, color: '#4b5563' }, { name: 'Dec', value: 290, lineValue: 340, color: '#d97706' }, { name: 'Jan', value: 180, lineValue: 340, color: '#22c55e' }] },
    { id: '03', monthlyFootprint: '210 kg CO₂e', totalValue: '1.61 T CO₂e', averageValue: '322 kg CO₂e', chartData: [{ name: 'Oct', value: 200, lineValue: 330, color: '#d97706' }, { name: 'Nov', value: 320, lineValue: 330, color: '#d97706' }, { name: 'Dec', value: 290, lineValue: 330, striped: true, color: '#4b5563' }, { name: 'Jan', value: 180, lineValue: 330, color: '#d97706' }, { name: 'Feb', value: 210, lineValue: 330, color: '#22c55e' }] },
    { id: '04', monthlyFootprint: '250 kg CO₂e', totalValue: '1.68 T CO₂e', averageValue: '336 kg CO₂e', chartData: [{ name: 'Nov', value: 320, lineValue: 360, color: '#d97706' }, { name: 'Dec', value: 290, lineValue: 360, color: '#d97706' }, { name: 'Jan', value: 180, lineValue: 360, striped: true, color: '#4b5563' }, { name: 'Feb', value: 210, lineValue: 360, color: '#d97706' }, { name: 'Mar', value: 250, lineValue: 360, color: '#22c55e' }] },
    { id: '05', monthlyFootprint: '230 kg CO₂e', totalValue: '1.65 T CO₂e', averageValue: '330 kg CO₂e', chartData: [{ name: 'Dec', value: 290, lineValue: 350, color: '#d97706' }, { name: 'Jan', value: 180, lineValue: 350, color: '#d97706' }, { name: 'Feb', value: 210, lineValue: 350, striped: true, color: '#4b5563' }, { name: 'Mar', value: 250, lineValue: 350, color: '#d97706' }, { name: 'Apr', value: 230, lineValue: 350, color: '#22c55e' }] },
    { id: '06', monthlyFootprint: '205 kg CO₂e', totalValue: '1.62 T CO₂e', averageValue: '324 kg CO₂e', chartData: [{ name: 'Jan', value: 180, lineValue: 340, color: '#d97706' }, { name: 'Feb', value: 210, lineValue: 340, color: '#d97706' }, { name: 'Mar', value: 250, lineValue: 340, striped: true, color: '#4b5563' }, { name: 'Apr', value: 230, lineValue: 340, color: '#d97706' }, { name: 'May', value: 205, lineValue: 340, color: '#22c55e' }] },
];


const CustomBar = (props: any) => {
    const { x, y, width, height, fill, striped } = props;
    const radius = 10;

    const getGradientId = (color: string) => {
        if (!color) return 'none';
        const hex = color.replace('#', '');
        return `url(#gradient-${hex})`;
    };

    const fillStyle = getGradientId(fill);

    if (striped) {
        return (
            <g>
                <rect x={x} y={y} width={width} height={height} rx={radius} ry={radius} fill={fillStyle} />
                <rect x={x} y={y} width={width} height={height} rx={radius} ry={radius} fill="url(#pattern-stripe-impact)" />
            </g>
        );
    }
    return <rect x={x} y={y} width={width} height={height} rx={radius} ry={radius} fill={fillStyle} />;
};


const Impact: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + fullImpactData.length) % fullImpactData.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % fullImpactData.length);
    };

    const { id, monthlyFootprint, totalValue, averageValue, chartData } = fullImpactData[currentIndex];

    const gradientColors = {
        '#22c55e': { stop1: '#22c55e', stop2: '#4ade80' }, // green
        '#d97706': { stop1: '#d97706', stop2: '#fb923c' }, // orange
        '#4b5563': { stop1: '#4b5563', stop2: '#6b7280' }, // gray
    };

    return (
        <section id="impact" className="py-24 bg-[#FDFDFC]">
            <div className="container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">
                <div data-animate="fade-in-up" className="flex flex-col lg:flex-row justify-between items-start mb-16">
                    <div className='lg:w-2/3'>
                        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-orange-200/50">
                            <TrendingUp className="h-5 w-5 text-orange-500" />
                            Your Impact Dashboard
                        </div>
                        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#1C1C1C] tracking-tighter leading-tight">
                            Visualize Your Footprint
                        </h2>
                    </div>
                    <div className="w-full lg:w-1/3 pt-6 lg:pl-10 mt-6 lg:mt-0">
                        <p className="text-gray-600 text-lg leading-relaxed max-w-sm">
                            See how your lifestyle choices affect carbon output.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr,1fr] gap-8 items-start">

                    <div data-animate="fade-in-right" className="grid grid-cols-1 lg:grid-cols-[1fr,0.5fr] gap-8 bg-black text-white rounded-3xl p-8 h-[550px]">
                        <div className="flex flex-col">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-400">Monthly Footprint</p>
                                    <p className="text-4xl font-bold">{monthlyFootprint}</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-12 w-12 border-2 border-green-400/50 rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop')" }}></div>
                                    <div className="h-12 w-12 border-2 border-gray-600 rounded-lg bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=1966&auto=format&fit=crop')" }}></div>
                                </div>
                            </div>

                            <div className="flex-grow my-8 -ml-8">
                                <ResponsiveContainer key={currentIndex} width="100%" height="100%">
                                    <ComposedChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                        <defs>
                                            {Object.entries(gradientColors).map(([color, stops]) => (
                                                <linearGradient key={color} id={`gradient-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor={stops.stop2} stopOpacity={0.9} />
                                                    <stop offset="95%" stopColor={stops.stop1} stopOpacity={0.9} />
                                                </linearGradient>
                                            ))}
                                            <pattern id="pattern-stripe-impact" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                                <rect width="4" height="8" transform="translate(0,0)" fill="rgba(255, 255, 255, 0.2)"></rect>
                                            </pattern>
                                        </defs>
                                        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#9ca3af' }} />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                                            contentStyle={{
                                                background: 'rgba(30, 30, 30, 0.8)',
                                                border: '1px solid #4b5563',
                                                borderRadius: '12px',
                                                color: '#fff',
                                            }}
                                            formatter={(value: number) => `${value} kg CO₂e`}
                                        />
                                        <Bar dataKey="value" barSize={40} shape={<CustomBar />}>
                                            {chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} striped={entry.striped} />
                                            ))}
                                        </Bar>
                                        <Line type="monotone" dataKey="lineValue" stroke="#a3a3a3" strokeWidth={2.5} strokeDasharray="3 3" dot={false} name="Goal" />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="flex items-end justify-between mt-auto">
                                <div>
                                    <p className="font-mono text-gray-400 text-lg">{id} <span className="text-gray-500">/06</span></p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button onClick={handlePrev} aria-label="Previous month" className="bg-gray-800 h-12 w-12 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                                        <ArrowLeft className="h-6 w-6" />
                                    </button>
                                    <button onClick={handleNext} aria-label="Next month" className="bg-brand-green h-12 w-12 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                                        <ArrowRight className="h-6 w-6" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col justify-between border-l border-gray-800 pl-8">
                            <div className="text-right">
                                <span className="font-mono text-gray-500 text-8xl opacity-30 tracking-tighter">{id}</span>
                            </div>
                            <div className="mt-auto">
                                <div className="relative mb-12">
                                    <div className="h-14 w-14 rounded-full bg-red-500 flex items-center justify-center mx-auto">
                                        <Target className="h-7 w-7" />
                                    </div>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-10 bg-gradient-to-b from-red-500 to-transparent"></div>
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-400">5-Month Total</p>
                                    <p className="text-4xl lg:text-5xl font-bold">{totalValue}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div data-animate="fade-in-left" className="bg-white text-black rounded-3xl p-8 h-[550px] flex flex-col justify-between overflow-hidden relative border border-gray-200/60 shadow-sm">
                        <div className="flex justify-between items-start">
                            <div className="relative">
                                <div className="h-14 w-14 rounded-full bg-orange-400 flex items-center justify-center">
                                    <Zap className="h-7 w-7 text-white" />
                                </div>
                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-10 bg-gradient-to-b from-orange-400 to-white"></div>
                            </div>
                        </div>

                        <div className="absolute top-10 right-0 w-80 h-80">
                            <img src="https://images.pexels.com/photos/1525054/pexels-photo-1525054.jpeg" alt="Solar panels in a green field" className="absolute top-0 right-[-40px] w-64 h-auto object-contain transform -rotate-12 transition-transform hover:scale-110 drop-shadow-2xl" />
                            <img src="https://images.pexels.com/photos/1525054/pexels-photo-1525054.jpeg" alt="Solar panels in a green field" className="absolute bottom-[-40px] left-[-20px] w-48 h-auto object-contain opacity-40 blur-sm" />
                        </div>

                        <div className="mt-auto flex justify-between items-end z-10">
                            <div>
                                <p className="text-gray-500">Monthly Average</p>
                                <p className="text-4xl lg:text-5xl font-bold">{averageValue}</p>
                            </div>
                            <span className="font-mono text-gray-200 text-8xl opacity-80 tracking-tighter">{id}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Impact;