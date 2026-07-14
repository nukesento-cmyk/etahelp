// src/pages/Admin/components/AdminChart.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  IconChevronDown,
  IconChevronUp,
  IconDownload,
  IconFilter,
  IconTrendingUp,
  IconTrendingDown
} from '../../../components/icons';

const AdminChart = ({ 
  data, 
  title = 'Chart',
  height = 300,
  showLegend = true,
  showTooltips = true,
  showGrid = true,
  type = 'line', // 'line', 'bar', 'area'
  loading = false,
  onExport,
  className = ''
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [chartDimensions, setChartDimensions] = useState({ width: 0, height: 0 });
  const chartRef = useRef(null);

  // Default colors
  const defaultColors = [
    '#F59E0B', // Gold
    '#4ADE80', // Green
    '#60A5FA', // Blue
    '#F97316', // Orange
    '#22D3EE', // Cyan
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#EF4444', // Red
  ];

  const datasets = data?.datasets || [];
  const labels = data?.labels || [];
  const colors = data?.colors || defaultColors;

  // Calculate chart dimensions
  useEffect(() => {
    if (chartRef.current) {
      const rect = chartRef.current.getBoundingClientRect();
      setChartDimensions({
        width: rect.width - 40,
        height: height - 40
      });
    }
  }, [height]);

  // Get max value for scaling
  const maxValue = Math.max(
    ...datasets.flatMap(dataset => dataset.data || []),
    100
  );

  const getYAxisTicks = () => {
    const ticks = [];
    const steps = 5;
    const stepSize = Math.ceil(maxValue / steps);
    for (let i = 0; i <= steps; i++) {
      ticks.push(i * stepSize);
    }
    return ticks;
  };

  const getXAxisTicks = () => {
    if (labels.length <= 10) return labels;
    const step = Math.ceil(labels.length / 10);
    return labels.filter((_, i) => i % step === 0);
  };

  const getPoint = (value, index, total) => {
    const x = (index / (total - 1)) * chartDimensions.width;
    const y = chartDimensions.height - (value / maxValue) * chartDimensions.height;
    return { x, y };
  };

  const getPath = (dataPoints) => {
    const total = dataPoints.length;
    const points = dataPoints.map((value, index) => {
      const point = getPoint(value, index, total);
      return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
    });
    return points.join(' ');
  };

  const getAreaPath = (dataPoints) => {
    const total = dataPoints.length;
    const points = dataPoints.map((value, index) => {
      const point = getPoint(value, index, total);
      return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
    });
    return `${points.join(' ')} L ${getPoint(dataPoints[total - 1], total - 1, total).x} ${chartDimensions.height} L ${getPoint(dataPoints[0], 0, total).x} ${chartDimensions.height} Z`;
  };

  const renderLineChart = () => {
    return datasets.map((dataset, datasetIndex) => {
      const color = colors[datasetIndex % colors.length];
      const dataPoints = dataset.data || [];
      const path = getPath(dataPoints);
      const areaPath = getAreaPath(dataPoints);
      const isSelected = selectedDataset === null || selectedDataset === datasetIndex;

      if (!isSelected) return null;

      return (
        <g key={datasetIndex}>
          {/* Area fill */}
          {type === 'area' && (
            <path
              d={areaPath}
              fill={color}
              opacity={0.1}
              className="transition-opacity duration-300"
            />
          )}

          {/* Line */}
          <path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
            className="transition-all duration-300"
          />

          {/* Gradient line */}
          <defs>
            <linearGradient id={`gradient-${datasetIndex}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Data points */}
          {showTooltips && dataPoints.map((value, index) => {
            const point = getPoint(value, index, dataPoints.length);
            const isHovered = hoveredIndex === index;

            return (
              <g
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isHovered ? 6 : 4}
                  fill={isHovered ? '#fff' : color}
                  stroke={color}
                  strokeWidth={isHovered ? 3 : 2}
                  className="transition-all duration-200"
                />

                {/* Tooltip */}
                {isHovered && (
                  <g>
                    <rect
                      x={point.x - 40}
                      y={point.y - 40}
                      width="80"
                      height="28"
                      rx="6"
                      fill="rgba(0,0,0,0.8)"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                    <text
                      x={point.x}
                      y={point.y - 22}
                      textAnchor="middle"
                      fill="#E8E8F0"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                    >
                      {value}
                    </text>
                    <text
                      x={point.x}
                      y={point.y - 36}
                      textAnchor="middle"
                      fill="#9CA3AF"
                      fontSize="9"
                      fontFamily="Inter, sans-serif"
                    >
                      {labels[index] || ''}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      );
    });
  };

  const renderBarChart = () => {
    const barWidth = chartDimensions.width / labels.length / datasets.length * 0.8;
    const groupWidth = chartDimensions.width / labels.length;

    return datasets.map((dataset, datasetIndex) => {
      const color = colors[datasetIndex % colors.length];
      const dataPoints = dataset.data || [];
      const isSelected = selectedDataset === null || selectedDataset === datasetIndex;

      if (!isSelected) return null;

      return dataPoints.map((value, index) => {
        const x = (index * groupWidth) + (datasetIndex * (barWidth / datasets.length)) + (groupWidth / 2 - (barWidth * datasets.length) / 2);
        const height = (value / maxValue) * chartDimensions.height;
        const y = chartDimensions.height - height;
        const isHovered = hoveredIndex === index && selectedDataset === datasetIndex;

        return (
          <g
            key={`${datasetIndex}-${index}`}
            onMouseEnter={() => {
              setHoveredIndex(index);
              setSelectedDataset(datasetIndex);
            }}
            onMouseLeave={() => {
              setHoveredIndex(null);
              setSelectedDataset(null);
            }}
            className="cursor-pointer"
          >
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={height}
              fill={isHovered ? color : color + '80'}
              rx="4"
              className="transition-all duration-200"
            />
            {isHovered && (
              <g>
                <rect
                  x={x + barWidth / 2 - 30}
                  y={y - 35}
                  width="60"
                  height="22"
                  rx="6"
                  fill="rgba(0,0,0,0.8)"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <text
                  x={x + barWidth / 2}
                  y={y - 20}
                  textAnchor="middle"
                  fill="#E8E8F0"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  {value}
                </text>
              </g>
            )}
          </g>
        );
      });
    });
  };

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-[${height}px] ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400 mx-auto"></div>
          <p className="text-text-secondary text-sm mt-2">Loading chart...</p>
        </div>
      </div>
    );
  }

  if (!datasets.length || !labels.length) {
    return (
      <div className={`flex items-center justify-center h-[${height}px] ${className}`}>
        <div className="text-center">
          <div className="text-4xl mb-2">📊</div>
          <p className="text-text-secondary">No data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`} ref={chartRef}>
      {/* Chart Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-text-primary">{title}</h4>
          {showLegend && (
            <div className="flex flex-wrap gap-3 ml-4">
              {datasets.map((dataset, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDataset(selectedDataset === index ? null : index)}
                  className={`flex items-center gap-1 text-xs transition-colors ${
                    selectedDataset === null || selectedDataset === index
                      ? 'text-text-primary'
                      : 'text-text-secondary opacity-50'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors[index % colors.length] }}
                  />
                  {dataset.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {onExport && (
            <button
              onClick={onExport}
              className="glass px-2 py-1 rounded-lg text-xs hover:bg-white/5 transition-colors flex items-center gap-1"
            >
              <IconDownload className="w-3 h-3" />
              Export
            </button>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="relative" style={{ height: `${height}px` }}>
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${chartDimensions.width + 40} ${chartDimensions.height + 40}`}
          preserveAspectRatio="none"
          className="overflow-visible"
        >
          {/* Grid */}
          {showGrid && (
            <g className="text-text-secondary/20">
              {getYAxisTicks().map((tick, index) => {
                const y = chartDimensions.height - (tick / maxValue) * chartDimensions.height;
                return (
                  <g key={index}>
                    <line
                      x1="20"
                      y1={y}
                      x2={chartDimensions.width + 20}
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <text
                      x="15"
                      y={y + 4}
                      textAnchor="end"
                      fill="#6B7280"
                      fontSize="10"
                      fontFamily="Inter, sans-serif"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Chart Content */}
          <g transform="translate(20, 0)">
            {type === 'bar' ? renderBarChart() : renderLineChart()}

            {/* X-Axis Labels */}
            <g className="text-text-secondary">
              {labels.map((label, index) => {
                const x = (index / (labels.length - 1)) * chartDimensions.width;
                return (
                  <text
                    key={index}
                    x={x}
                    y={chartDimensions.height + 20}
                    textAnchor={index === 0 ? 'start' : index === labels.length - 1 ? 'end' : 'middle'}
                    fill="#6B7280"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                    className="select-none"
                  >
                    {label}
                  </text>
                );
              })}
            </g>
          </g>
        </svg>

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-background-primary/50 backdrop-blur-sm flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminChart;