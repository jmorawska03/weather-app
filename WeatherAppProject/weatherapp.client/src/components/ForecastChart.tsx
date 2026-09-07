import React, { useMemo, useState, useEffect, useRef } from "react";
import "./ForecastChart.css";

type Point = {
    time: string;
    temperature: number;
};

type Props = {
    chart: Point[];
};

const ForecastChart: React.FC<Props> = ({ chart }) => {
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
    const lineRef = useRef<SVGPathElement | null>(null);
    const pointSpace = 72;
    const xOffset = pointSpace / 2;
    const width = chart.length * pointSpace + pointSpace;
    const height = 220;

    const avgTemp = useMemo(() => chart.reduce((a, b) => a + b.temperature, 0) / (chart.length || 1), [chart]);
    const strokeColor = avgTemp < 5 ? "#579fdf" : avgTemp < 15 ? "#35ea74" : "#d36067";
    const { points, path, fillPath } = useMemo(() => {
        if (!chart.length) return { points: [], path: "", fillPath: ""};
        const max = Math.max(...chart.map((p) => p.temperature));
        const min = Math.min(...chart.map((p) => p.temperature));
        const range = max - min || 1;
        const pts = chart.map((p, i) => ({
            x: i * pointSpace + xOffset, y: height - ((p.temperature - min) / range) * 140 - 40
        }));

        const pathData = pts.map((p, i) => {
                if (i === 0) return `M ${p.x} ${p.y}`;
                const prev = pts[i - 1];
                const cx = (prev.x + p.x) / 2;
                return `Q ${cx} ${prev.y}, ${p.x} ${p.y}`;
            }).join(" ");

        const fillPathData = `${pathData} L ${pts[pts.length - 1].x},${height} L ${pts[0].x},${height} Z`;
        return { points: pts, path: pathData, fillPath: fillPathData };}, [chart]);


    useEffect(() => {
        if (!lineRef.current) return;
        const length = lineRef.current.getTotalLength();
        lineRef.current.style.strokeDasharray = `${length}`;
        lineRef.current.style.strokeDashoffset = `${length}`;

        const timer = setTimeout(() => {
            if (lineRef.current) {
                lineRef.current.style.transition = "stroke-dashoffset 1.5s ease-out";
                lineRef.current.style.strokeDashoffset = "0";
            }
        }, 100);
        return () => clearTimeout(timer);
    }, [chart]);

    return (
        <div className="chart-scroll">
            <div style={{width, minWidth: "100%",}}>
                <svg width={width} height={height}>
                    <defs>
                        <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={strokeColor} stopOpacity={0.4} />
                            <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <line x1="0" y1={height - 20} x2={width} y2={height - 20} stroke="rgba(255,255,255,0.1)"/>
                    <path d={fillPath} fill="url(#tempGradient)" />
                    <path ref={lineRef} d={path} stroke={strokeColor} strokeWidth="3" fill="none" strokeLinecap="round"/>

                    {hoverIndex !== null && (
                        <line x1={points[hoverIndex].x} x2={points[hoverIndex].x} y1={0} y2={height} stroke="rgba(255,255,255,0.3)" strokeDasharray="2 2"/>
                    )}

                    {points.map((p, i) => (
                        <g key={i} onMouseEnter={() => setHoverIndex(i)} onMouseLeave={() => setHoverIndex(null)} style={{ cursor: "pointer" }}>
                            <circle cx={p.x} cy={p.y} r={hoverIndex === i ? 6 : 4} fill={hoverIndex === i ? "#fff" : strokeColor}/>

                            {hoverIndex === i && (
                                <g>
                                    <rect x={p.x - 25} y={Math.max(p.y - 40, 10)} width={50} height={24} rx={6} fill="#000" opacity={0.85}/>
                                    <text x={p.x} y={Math.max(p.y - 24, 24)} fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle">
                                        {chart[i].temperature}°
                                    </text>
                                </g>
                            )}
                        </g>
                    ))}
                </svg>

                <div className="chart-x">
                    {chart.map((p, i) => {
                        const [day, time] = p.time.split(", ");
                        const prevDay = i > 0 ? chart[i - 1].time.split(", ")[0] : null;
                        const showDay = i === 0 || day !== prevDay;
                        return (
                            <div key={i} className={`chart-item ${i === hoverIndex ? "active" : ""}`}>
                                {showDay && (
                                    <div className="chart-day" >{day}</div>
                                )}
                                <div
                                    className="chart-time">
                                    {time}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ForecastChart;