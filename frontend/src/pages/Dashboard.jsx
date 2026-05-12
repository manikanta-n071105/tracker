import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import {
  Coffee, LogOut, Trophy, Flame, Target, BookOpen,
  CheckCircle2, Clock, RefreshCw, Circle, ChevronDown,
  ChevronUp, Zap, Star, Code2, Cpu, Database, TestTube2
} from 'lucide-react';

const STATUS_CONFIG = {
  not_started: {
    label: 'Not Started',
    color: 'bg-gray-100 text-gray-500 border-gray-200',
    icon: <Circle size={14} />,
    dot: 'bg-gray-300'
  },
  in_progress: {
    label: 'In Progress',
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    icon: <Clock size={14} />,
    dot: 'bg-blue-400'
  },
  completed: {
    label: 'Completed',
    color: 'bg-green-50 text-green-600 border-green-200',
    icon: <CheckCircle2 size={14} />,
    dot: 'bg-green-400'
  },
  reviewing: {
    label: 'Reviewing',
    color: 'bg-amber-50 text-amber-600 border-amber-200',
    icon: <RefreshCw size={14} />,
    dot: 'bg-amber-400'
  },
};

const DIFFICULTY_COLOR = {
  beginner: 'bg-green-50 text-green-700 border-green-200',
  intermediate: 'bg-blue-50 text-blue-700 border-blue-200',
  advanced: 'bg-purple-50 text-purple-700 border-purple-200',
};

const CATEGORY_ICONS = {
  Fundamentals: <Code2 size={16} />,
  OOP: <Cpu size={16} />,
  'Core Java': <Zap size={16} />,
  'Modern Java': <Star size={16} />,
  Advanced: <Flame size={16} />,
  Backend: <Database size={16} />,
  Testing: <TestTube2 size={16} />,
};

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await api.get('/progress');

      setData(res.data.data);

      const cats = Object.keys(res.data.data.topics);

      setExpandedCategories(
        cats.reduce((a, c) => ({ ...a, [c]: true }), {})
      );
    } catch (err) {
      console.error('Failed to fetch progress:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (topicId, status) => {
    setUpdating(topicId);

    try {
      await api.put(`/progress/${topicId}`, { status });
      await fetchProgress();
    } catch (err) {
      console.error('Failed to update:', err);
    } finally {
      setUpdating(null);
    }
  };

  const cycleStatus = (currentStatus, topicId) => {
    const cycle = [
      'not_started',
      'in_progress',
      'reviewing',
      'completed'
    ];

    const next =
      cycle[(cycle.indexOf(currentStatus) + 1) % cycle.length];

    updateStatus(topicId, next);
  };

  const toggleCategory = (cat) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="clay-card p-8 text-center animate-pulse-soft">
          <Coffee size={40} className="text-orange-400 mx-auto mb-3" />
          <p className="font-bold text-gray-600">
            Loading your progress...
          </p>
        </div>
      </div>
    );
  }

  const { topics, stats } = data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative">

      {/* Background blobs */}
      <div className="blob-bg">
        <div
          className="blob w-96 h-96 bg-orange-100 top-0 right-0"
          style={{
            animation: 'float 8s ease-in-out infinite',
          }}
        />

        <div
          className="blob w-80 h-80 bg-yellow-100 bottom-0 left-0"
          style={{
            animation:
              'float 10s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* NAVBAR FIXED */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-amber-50/80 px-4 pt-4 pb-2">

        <div
          className="clay-card-orange max-w-4xl mx-auto px-5 py-3 flex items-center justify-between"
          style={{ borderRadius: '16px' }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Coffee
              size={22}
              className="text-orange-500"
            />

            <span className="font-display text-xl text-gray-800">
              JavaTrack
            </span>
          </div>

          {/* User */}
          <div className="flex items-center gap-3">

            <div className="clay-card px-3 py-1.5 flex items-center gap-2">

              <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">
                {user?.username?.[0]?.toUpperCase()}
              </div>

              <span className="text-sm font-bold text-gray-700 hidden sm:block">
                {user?.username}
              </span>
            </div>

            <button
              onClick={logout}
              className="clay-btn p-2 hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
            >
              <LogOut size={16} />
            </button>

          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 pt-6 pb-6 space-y-6">

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

          {[
            {
              label: 'Completed',
              value: stats.completed,
              icon: (
                <Trophy
                  size={20}
                  className="text-yellow-500"
                />
              ),
              cardClass: 'clay-card-orange',
              color: 'text-orange-600',
            },
            {
              label: 'In Progress',
              value: stats.inProgress,
              icon: (
                <Flame
                  size={20}
                  className="text-blue-500"
                />
              ),
              cardClass: 'clay-card-blue',
              color: 'text-blue-600',
            },
            {
              label: 'Reviewing',
              value: stats.reviewing,
              icon: (
                <RefreshCw
                  size={20}
                  className="text-amber-500"
                />
              ),
              cardClass: 'clay-card',
              color: 'text-amber-600',
            },
            {
              label: 'Remaining',
              value: stats.notStarted,
              icon: (
                <Target
                  size={20}
                  className="text-gray-400"
                />
              ),
              cardClass: 'clay-card',
              color: 'text-gray-500',
            },
          ].map(({ label, value, icon, cardClass, color }) => (
            <div
              key={label}
              className={`${cardClass} p-4 text-center animate-fade-in`}
            >
              <div className="flex justify-center mb-1">
                {icon}
              </div>

              <div
                className={`text-2xl font-display ${color}`}
              >
                {value}
              </div>

              <div className="text-xs font-bold text-gray-500">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="clay-card p-5">

          <div className="flex items-center justify-between mb-3">

            <div className="flex items-center gap-2">
              <BookOpen
                size={18}
                className="text-orange-500"
              />

              <span className="font-bold text-gray-800">
                Overall Progress
              </span>
            </div>

            <span className="font-display text-2xl text-orange-500">
              {stats.percentage}%
            </span>
          </div>

          <div
            className="h-4 bg-orange-100 rounded-full border-2 border-orange-200 overflow-hidden"
            style={{
              boxShadow:
                'inset 2px 2px 4px rgba(0,0,0,0.08)',
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-orange-400 to-amber-400 rounded-full progress-bar"
              style={{
                width: `${stats.percentage}%`,
                boxShadow:
                  '2px 0 8px rgba(234, 88, 12, 0.4)',
              }}
            />
          </div>

          <p className="text-xs text-gray-500 mt-2 font-medium">
            {stats.completed} of {stats.total} topics mastered
          </p>
        </div>

        {/* Categories */}
        {Object.entries(topics).map(
          ([category, categoryTopics]) => {

            const catCompleted =
              categoryTopics.filter(
                (t) => t.status === 'completed'
              ).length;

            const catPct = Math.round(
              (catCompleted / categoryTopics.length) * 100
            );

            const isExpanded =
              expandedCategories[category];

            return (
              <div
                key={category}
                className="clay-card overflow-hidden animate-fade-in"
              >

                {/* Header */}
                <button
                  onClick={() =>
                    toggleCategory(category)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-orange-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3">

                    <div
                      className="clay-card-orange p-2 rounded-xl"
                      style={{
                        boxShadow:
                          '3px 3px 0 rgba(0,0,0,0.1)',
                      }}
                    >
                      <span className="text-orange-600">
                        {CATEGORY_ICONS[category] || (
                          <BookOpen size={16} />
                        )}
                      </span>
                    </div>

                    <div className="text-left">
                      <h2 className="font-display text-lg text-gray-800">
                        {category}
                      </h2>

                      <p className="text-xs text-gray-500 font-medium">
                        {catCompleted}/
                        {categoryTopics.length} completed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">

                    <div className="hidden sm:flex items-center gap-2">

                      <div className="w-24 h-2.5 bg-gray-100 rounded-full border border-gray-200 overflow-hidden">

                        <div
                          className="h-full bg-gradient-to-r from-orange-400 to-amber-400 rounded-full progress-bar"
                          style={{
                            width: `${catPct}%`,
                          }}
                        />
                      </div>

                      <span className="text-xs font-bold text-gray-500 w-8">
                        {catPct}%
                      </span>
                    </div>

                    {isExpanded ? (
                      <ChevronUp
                        size={16}
                        className="text-gray-400"
                      />
                    ) : (
                      <ChevronDown
                        size={16}
                        className="text-gray-400"
                      />
                    )}
                  </div>
                </button>

                {/* Topics */}
                {isExpanded && (
                  <div className="border-t-2 border-gray-100">

                    {categoryTopics.map(
                      (topic, idx) => {

                        const cfg =
                          STATUS_CONFIG[topic.status];

                        const isUpdating =
                          updating === topic.id;

                        return (
                          <div
                            key={topic.id}
                            className={`px-4 py-3 flex items-center gap-3 transition-colors hover:bg-amber-50/40 ${
                              idx <
                              categoryTopics.length - 1
                                ? 'border-b border-gray-100'
                                : ''
                            }`}
                          >

                            <div
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${cfg.dot}`}
                            />

                            <div className="flex-1 min-w-0">

                              <div className="flex flex-wrap items-center gap-2">

                                <span className="font-bold text-gray-800 text-sm">
                                  {topic.title}
                                </span>

                                <span
                                  className={`clay-badge text-xs ${DIFFICULTY_COLOR[topic.difficulty]}`}
                                >
                                  {topic.difficulty}
                                </span>
                              </div>

                              <p className="text-xs text-gray-500 mt-0.5 truncate">
                                {topic.description}
                              </p>
                            </div>

                            <button
                              onClick={() =>
                                cycleStatus(
                                  topic.status,
                                  topic.id
                                )
                              }
                              disabled={isUpdating}
                              className={`clay-badge shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform ${cfg.color} ${
                                isUpdating
                                  ? 'opacity-50'
                                  : ''
                              }`}
                            >
                              {isUpdating ? (
                                <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                              ) : (
                                cfg.icon
                              )}

                              <span className="hidden sm:inline">
                                {cfg.label}
                              </span>
                            </button>

                          </div>
                        );
                      }
                    )}
                  </div>
                )}
              </div>
            );
          }
        )}

        {/* Footer */}
        <div className="clay-card-orange p-4 flex items-center gap-3">

          <Zap
            size={18}
            className="text-orange-500 shrink-0"
          />

          <p className="text-sm text-gray-600 font-medium">
            <span className="font-bold">Tip:</span>{' '}
            Click any status badge to cycle through:
            Not Started → In Progress → Reviewing →
            Completed
          </p>
        </div>
      </div>
    </div>
  );
}