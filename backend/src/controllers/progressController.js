const { sql } = require('../db/database');

// GET /api/progress - Get all topics with user progress
const getProgress = async (req, res) => {
  try {
    const userId = req.user.userId;

    const topics = await sql`
      SELECT 
        t.id,
        t.title,
        t.description,
        t.category,
        t.difficulty,
        t.order_index,
        COALESCE(p.status, 'not_started') as status,
        p.notes,
        p.completed_at,
        p.updated_at as progress_updated_at
      FROM java_topics t
      LEFT JOIN user_progress p ON t.id = p.topic_id AND p.user_id = ${userId}
      ORDER BY t.order_index ASC
    `;

    // Group by category
    const grouped = topics.reduce((acc, topic) => {
      if (!acc[topic.category]) acc[topic.category] = [];
      acc[topic.category].push(topic);
      return acc;
    }, {});

    // Stats
    const total = topics.length;
    const completed = topics.filter(t => t.status === 'completed').length;
    const inProgress = topics.filter(t => t.status === 'in_progress').length;
    const reviewing = topics.filter(t => t.status === 'reviewing').length;

    res.json({
      success: true,
      data: {
        topics: grouped,
        stats: {
          total,
          completed,
          inProgress,
          reviewing,
          notStarted: total - completed - inProgress - reviewing,
          percentage: Math.round((completed / total) * 100)
        }
      }
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PUT /api/progress/:topicId - Update topic status
const updateProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const topicId = parseInt(req.params.topicId);
    const { status, notes } = req.body;

    const validStatuses = ['not_started', 'in_progress', 'completed', 'reviewing'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const completedAt = status === 'completed' ? new Date().toISOString() : null;

    const result = await sql`
      INSERT INTO user_progress (user_id, topic_id, status, notes, completed_at, updated_at)
      VALUES (${userId}, ${topicId}, ${status}, ${notes || null}, ${completedAt}, NOW())
      ON CONFLICT (user_id, topic_id) 
      DO UPDATE SET 
        status = EXCLUDED.status,
        notes = EXCLUDED.notes,
        completed_at = CASE WHEN EXCLUDED.status = 'completed' THEN NOW() ELSE NULL END,
        updated_at = NOW()
      RETURNING *
    `;

    res.json({
      success: true,
      message: 'Progress updated',
      data: { progress: result[0] }
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/progress/stats - Get detailed stats
const getStats = async (req, res) => {
  try {
    const userId = req.user.userId;

    const stats = await sql`
      SELECT 
        t.category,
        t.difficulty,
        COUNT(t.id) as total,
        COUNT(CASE WHEN p.status = 'completed' THEN 1 END) as completed,
        COUNT(CASE WHEN p.status = 'in_progress' THEN 1 END) as in_progress,
        COUNT(CASE WHEN p.status = 'reviewing' THEN 1 END) as reviewing
      FROM java_topics t
      LEFT JOIN user_progress p ON t.id = p.topic_id AND p.user_id = ${userId}
      GROUP BY t.category, t.difficulty
      ORDER BY t.category
    `;

    res.json({ success: true, data: { stats } });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { getProgress, updateProgress, getStats };
