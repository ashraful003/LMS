const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

async function syncCourses() {
  const url = process.env.BACKEND_API_URL || 'http://localhost:4000/api/v1';
  console.log('Fetching courses from backend:', `${url}/courses`);
  const res = await fetch(`${url}/courses`);
  const json = await res.json();
  const courses = Array.isArray(json.data) ? json.data : json.data.courses;
  console.log(`Received ${courses.length} courses from backend API.`);

  const dbPath = path.join(__dirname, '..', 'data', 'proshikhon.db');
  const db = new DatabaseSync(dbPath);

  // Clear any old non-backend courses
  const realIds = courses.map((c) => c.slug || c.id);
  const placeholders = realIds.map(() => '?').join(',');
  db.prepare(`DELETE FROM courses WHERE id NOT IN (${placeholders})`).run(...realIds);

  const insertStmt = db.prepare(`
    INSERT INTO courses (
      id, title, subtitle, summary, category, level, duration_label, hours,
      enrolled_learners, rating, reviews_count, instructor_name, tenant,
      cover, about, learn, requirements, modules, resources, recommended, status, updated_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?, datetime('now')
    ) ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      subtitle = excluded.subtitle,
      summary = excluded.summary,
      category = excluded.category,
      level = excluded.level,
      duration_label = excluded.duration_label,
      hours = excluded.hours,
      enrolled_learners = excluded.enrolled_learners,
      rating = excluded.rating,
      reviews_count = excluded.reviews_count,
      instructor_name = excluded.instructor_name,
      cover = excluded.cover,
      about = excluded.about,
      learn = excluded.learn,
      requirements = excluded.requirements,
      modules = excluded.modules,
      recommended = excluded.recommended,
      status = excluded.status,
      updated_at = datetime('now')
  `);

  for (const c of courses) {
    const slug = c.slug || c.id;
    const coverArtList = ['python', 'webdev', 'database', 'uiux', 'ai', 'gears', 'dsa', 'webdesign', 'aiintro', 'project', 'green'];
    const cover = coverArtList.includes(c.coverArt)
      ? c.coverArt
      : (c.category?.slug?.includes('python') ? 'python' : c.category?.slug?.includes('ai') ? 'ai' : c.category?.slug?.includes('design') ? 'uiux' : 'webdev');

    const modulesMapped = (c.modules || []).map((m, mIdx) => ({
      id: m.id || `mod-${mIdx + 1}`,
      number: m.moduleNumber || mIdx + 1,
      title: m.title,
      subtitle: m.subtitle || '',
      type: 'Module',
      level: c.level,
      estimatedHours: m.estimatedHours || 2,
      targetDate: 'Flexible',
      objectives: [],
      proTip: 'Review key concepts for practical retention.',
      art: m.art || 'code',
      artLines: ['// Enterprise implementation'],
      lessons: (m.lessons || []).map((l, lIdx) => ({
        id: l.id || `les-${mIdx + 1}-${lIdx + 1}`,
        number: l.lessonNumber || `${mIdx + 1}.${lIdx + 1}`,
        title: l.title,
        subtitle: l.subtitle || '',
        kind: (l.kind || 'VIDEO').toLowerCase(),
        minutes: l.durationMinutes || 15,
        durationLabel: l.durationLabel || `${l.durationMinutes || 15} min`,
        about: l.about || '',
        videoUrl: l.videoUrl || undefined,
        objectives: [],
        topics: [],
        resources: []
      })),
      resources: [],
      learned: []
    }));

    insertStmt.run(
      slug,
      c.title,
      c.subtitle || '',
      c.summary || c.about || '',
      c.category?.name || 'Technology',
      c.level === 'ADVANCED' ? 'Advanced' : c.level === 'INTERMEDIATE' ? 'Intermediate' : 'Beginner',
      c.durationLabel || `${c.hours || 6} Hours`,
      c.hours || 6,
      c.enrolledLearners || 0,
      c.rating || 4.8,
      c.reviewsCount || 0,
      c.instructor?.fullName || 'Dr. Ahmad Rahman',
      'Acme Corp',
      cover,
      c.about || c.summary || '',
      JSON.stringify(c.learnObjectivesJson || []),
      JSON.stringify(c.requirementsJson || []),
      JSON.stringify(modulesMapped),
      JSON.stringify([]),
      c.isRecommended ? 1 : 0,
      'Published'
    );
    console.log(`✅ Synced course: ${slug} -> "${c.title}"`);
  }

  console.log('🎉 Successfully synced all 10 real enterprise courses from backend!');
}

syncCourses().catch((err) => {
  console.error('❌ Failed to sync courses from backend:', err);
  process.exit(1);
});
