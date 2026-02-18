import { Download, Calendar, Zap, DollarSign, TrendingUp, Target, Users, AlertCircle } from 'lucide-react';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { mockAdminData } from '../../data/mockData';

export function Reports() {
  const { responseTimeData, tokenCostTrend, engagementTrend } = mockAdminData;

  const maxResponseTime = Math.max(...responseTimeData.map((d) => d.avgTime));
  const maxCost = Math.max(...tokenCostTrend.map((d) => d.cost));
  const maxEngagement = Math.max(...engagementTrend.map((d) => d.sessions));

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-navy-950">Comprehensive Analytics</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Platform performance and learning effectiveness insights</p>
        </div>
        <div className="flex items-center space-x-3 flex-shrink-0">
          <div className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm">
            <Calendar size={16} className="text-navy-800" />
            <span className="text-sm text-navy-800">Last 30 Days</span>
          </div>
          <Button>
            <Download size={16} className="sm:mr-2" />
            <span className="hidden sm:inline">Export Report</span>
          </Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-navy-950 mb-4">Platform Performance</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-navy-950">Average Response Time</h4>
              <div className="bg-green-50 p-2 rounded-lg">
                <Zap className="text-green-600" size={20} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-navy-950">1.4s</span>
                <span className="text-sm text-green-600 font-medium">-12% faster</span>
              </div>
              <div className="h-40 flex items-end justify-between space-x-3">
                {responseTimeData.map((data) => {
                  const height = (data.avgTime / maxResponseTime) * 100;
                  return (
                    <div key={data.hour} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-green-500 rounded-t-lg hover:bg-green-600 transition-all"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-gray-500 mt-2">{data.hour}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-navy-950">Token Cost Analysis</h4>
              <div className="bg-navy-900/10 p-2 rounded-lg">
                <DollarSign className="text-navy-800" size={20} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-navy-950">$502</span>
                <span className="text-sm text-navy-800 font-medium">This month</span>
              </div>
              <div className="h-40 flex items-end justify-between space-x-2">
                {tokenCostTrend.map((data) => {
                  const height = (data.cost / maxCost) * 100;
                  return (
                    <div key={data.month} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-navy-800 rounded-t-lg hover:bg-navy-700 transition-all"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-gray-500 mt-2">{data.month}</span>
                      <span className="text-xs font-medium text-navy-950">${data.cost}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-navy-950 mb-4">Learning Effectiveness</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-purple-50 p-3 rounded-lg">
                <Target className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Avg Mastery Improvement</p>
                <p className="text-2xl font-bold text-navy-950">+18%</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Per topic over 4 weeks</p>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center text-green-600 text-sm">
                <TrendingUp size={16} className="mr-1" />
                <span className="font-medium">+5% vs last month</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gold-500/10 p-3 rounded-lg">
                <Users className="text-gold-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Engagement Rate</p>
                <p className="text-2xl font-bold text-navy-950">87%</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Students active weekly</p>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center text-green-600 text-sm">
                <TrendingUp size={16} className="mr-1" />
                <span className="font-medium">+3% vs last month</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-red-50 p-3 rounded-lg">
                <AlertCircle className="text-red-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Risk Detection Score</p>
                <p className="text-2xl font-bold text-navy-950">92/100</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Early intervention accuracy</p>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center text-gray-600 text-sm">
                <span className="font-medium">8 students flagged</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-navy-950">Engagement Frequency Trend</h4>
          <div className="bg-navy-900/10 p-2 rounded-lg">
            <TrendingUp className="text-navy-800" size={20} />
          </div>
        </div>
        <div className="h-48 flex items-end justify-between space-x-2">
          {engagementTrend.map((data) => {
            const height = (data.sessions / maxEngagement) * 100;
            return (
              <div key={data.week} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-navy-900 to-navy-700 rounded-t-lg hover:from-navy-800 hover:to-navy-600 transition-all"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-gray-500 mt-2">{data.week}</span>
                <span className="text-xs font-medium text-navy-950">{data.sessions}</span>
              </div>
            );
          })}
        </div>
      </Card>

      <div>
        <h3 className="text-lg font-semibold text-navy-950 mb-4">Cohort Insights</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h4 className="font-semibold text-navy-950 mb-4">Weak Topics by Cohort</h4>
            <div className="space-y-4">
              {[
                { cohort: 'Spring 2026', topic: 'Derivatives', students: 34, percentage: 68 },
                { cohort: 'Fall 2025', topic: 'Fixed Income', students: 28, percentage: 56 },
                { cohort: 'Summer 2025', topic: 'Quantitative Methods', students: 19, percentage: 38 },
              ].map((item) => (
                <div key={item.cohort}>
                  <div className="flex justify-between text-sm mb-2">
                    <div>
                      <span className="font-medium text-navy-950">{item.cohort}</span>
                      <span className="text-gray-500 ml-2">- {item.topic}</span>
                    </div>
                    <span className="text-gray-500">{item.students} students</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-gold-500 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h4 className="font-semibold text-navy-950 mb-4">Repeated Questions Reduction</h4>
            <div className="space-y-4">
              <div className="text-center py-6">
                <div className="text-5xl font-bold text-green-600 mb-2">-24%</div>
                <p className="text-sm text-gray-500">
                  Students asking fewer repeated questions as they master concepts
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-navy-950">3.2</p>
                  <p className="text-xs text-gray-500">Avg questions per topic</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-navy-950">2.4</p>
                  <p className="text-xs text-gray-500">After mastery achieved</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="p-6 bg-navy-gradient text-white border-0">
        <div className="flex items-start space-x-4">
          <div className="bg-gold-500 p-3 rounded-lg">
            <Zap className="text-navy-950" size={24} />
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">AI Performance Summary</h4>
            <p className="text-sm text-white/70 mb-3">
              The platform has demonstrated strong learning effectiveness with an 18% average improvement in topic mastery.
              Response times remain consistently fast at 1.4s average, and engagement rates continue to grow steadily.
              Early intervention systems have successfully identified 8 at-risk students for additional support.
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-gold-400 border border-gold-500/20">
                AI Adaptive Engine
              </div>
              <div className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-gold-400 border border-gold-500/20">
                Instructor Identity Preserved
              </div>
              <div className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-gold-400 border border-gold-500/20">
                Human-Supervised Learning
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
