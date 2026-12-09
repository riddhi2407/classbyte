import { Chart as C, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
C.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);
const P = '#8b7cf6', L = '#cfc8fb', M = '#7fd8be';
const scales = (max) => ({ y: { beginAtZero: true, max, ticks: { precision: 0 } } });
const opt = (max) => ({ responsive: true, plugins: { legend: { display: false } }, scales: scales(max) });

export const BarChartCard = ({ labels, data, label, max }) => <Bar data={{ labels, datasets: [{ label, data, backgroundColor: P, borderRadius: 6 }] }} options={opt(max)} />;
export const LineChartCard = ({ labels, data, label, max }) => <Line data={{ labels, datasets: [{ label, data, borderColor: P, backgroundColor: L, fill: true, tension: 0.35 }] }} options={opt(max)} />;
export const DonutChartCard = ({ labels, data }) => <Doughnut data={{ labels, datasets: [{ data, backgroundColor: [M, L], borderWidth: 0 }] }} options={{ cutout: '70%', plugins: { legend: { position: 'bottom' } } }} />;
