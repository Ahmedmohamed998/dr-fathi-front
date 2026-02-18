import { Users, Activity, MessageSquare, TrendingUp, BookOpen, AlertTriangle } from 'lucide-react';
import { KPICard } from '../shared/KPICard';
import { Card } from '../shared/Card';
import { mockAdminData } from '../../data/mockData';

export function DashboardTab() {
  const { kpis, dailyActiveUsers, topicFrequency, topicDistribution, mostAskedQuestions } = mockAdminData;

  const maxFrequency = Math.max(...topicFrequency.map((t) => t.count));

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-navy-950 mb-6">Platform Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <KPICard
            title="Total Users"
            value={kpis.totalUsers}
            icon={Users}
            trend={{ value: 12, isPositive: true }}
          />
          <KPICard
            title="Active Users"
            value={kpis.activeUsers}
            icon={Activity}
            trend={{ value: 8, isPositive: true }}
          />
          <KPICard
            title="Total AI Responses"
            value={kpis.totalAIResponses.toLocaleString()}
            icon={MessageSquare}
            trend={{ value: 15, isPositive: true }}
          />
          <KPICard
            title="Avg Tokens Per User"
            value={kpis.avgTokensPerUser.toLocaleString()}
            icon={TrendingUp}
          />
          <KPICard
            title="Most Frequent Topic"
            value={kpis.mostFrequentTopic}
            icon={BookOpen}
            subtitle="Portfolio Management"
          />
          <KPICard
            title="Weakest Topic Overall"
            value={kpis.weakestTopicOverall}
            icon={AlertTriangle}
            subtitle="Needs attention"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-navy-950 mb-4">Most Frequent Topics</h3>
          <div className="space-y-3">
            {topicFrequency.map((item) => (
              <div key={item.topic}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{item.topic}</span>
                  <span className="font-medium text-navy-950">{item.count.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-navy-800 h-2 rounded-full transition-all"
                    style={{ width: `${(item.count / maxFrequency) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-navy-950 mb-4">Daily Active Users</h3>
          <div className="h-64 flex items-end justify-between space-x-2">
            {dailyActiveUsers.map((day) => {
              const maxUsers = Math.max(...dailyActiveUsers.map((d) => d.users));
              const height = (day.users / maxUsers) * 100;
              return (
                <div key={day.date} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-navy-800 rounded-t-lg transition-all hover:bg-navy-700" style={{ height: `${height}%` }} />
                  <span className="text-xs text-gray-500 mt-2">{new Date(day.date).getDate()}</span>
                  <span className="text-xs font-medium text-navy-950">{day.users}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-navy-950 mb-4">Topic Distribution</h3>
          <div className="space-y-4">
            {topicDistribution.map((item, index) => {
              const colors = [
                'bg-navy-950',
                'bg-navy-800',
                'bg-navy-700',
                'bg-gold-500',
                'bg-gold-600',
                'bg-navy-600',
                'bg-gold-700',
              ];
              return (
                <div key={item.topic} className="flex items-center">
                  <div className={`w-4 h-4 ${colors[index % colors.length]} rounded mr-3`} />
                  <span className="text-sm text-gray-700 flex-1">{item.topic}</span>
                  <span className="text-sm font-medium text-navy-950">{item.percentage}%</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-navy-950 mb-4">Most Asked Questions</h3>
          <div className="space-y-3">
            {mostAskedQuestions.map((item, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 bg-navy-800 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-navy-900">{item.question}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.count} times</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
