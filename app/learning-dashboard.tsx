"use client";

import { useEffect, useMemo, useState } from "react";
import { CinematicKnowledge } from "./cinematic-knowledge";
import { modules, totalLessons } from "./learning-data";

type ProgressEntry = {
  itemId: string;
  completed: boolean;
  score: number | null;
};

const initialModule = modules.find((item) => item.year === 3) ?? modules[0];

function Icon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "discourse")
    return (
      <svg {...common}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    );
  if (name === "negotiation")
    return (
      <svg {...common}>
        <path d="M8 12l2.5 2.5a2.1 2.1 0 0 0 3 0L20 8" />
        <path d="M4 8l4-3 4 3M20 8l-4-3-4 3M4 8v7l4 4 4-3M20 8v7l-4 4-2.5-2.2" />
      </svg>
    );
  if (name === "project")
    return (
      <svg {...common}>
        <path d="M3 7l9-4 9 4-9 4-9-4Z" />
        <path d="M5 10v6l7 4 7-4v-6M21 7v7" />
      </svg>
    );
  if (name === "journalism")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9Z" />
      </svg>
    );
  if (name === "speech")
    return (
      <svg {...common}>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
      </svg>
    );
  if (name === "internship")
    return (
      <svg {...common}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </svg>
    );
  if (name === "strategy")
    return (
      <svg {...common}>
        <path d="M4 20c4-6 7-10 16-16M8 4h12v12" />
        <path d="M5 11h5v5H5z" />
      </svg>
    );
  if (name === "elective")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    );
  if (name === "search")
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    );
  if (name === "menu")
    return (
      <svg {...common}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    );
  if (name === "check")
    return (
      <svg {...common}>
        <path d="m5 12 4 4L19 6" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function LearningDashboard({ username }: { username: string }) {
  const [activeModuleId, setActiveModuleId] = useState(initialModule.id);
  const [activeLessonId, setActiveLessonId] = useState(
    initialModule.lessons[0].id,
  );
  const [expandedModules, setExpandedModules] = useState(
    () => new Set([initialModule.id]),
  );
  const [expandedYears, setExpandedYears] = useState(
    () => new Set<number>([3]),
  );
  const [query, setQuery] = useState("");
  const [mobileTreeOpen, setMobileTreeOpen] = useState(false);
  const [memoryFlipped, setMemoryFlipped] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [progress, setProgress] = useState<Record<string, ProgressEntry>>({});
  const [saveState, setSaveState] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");

  useEffect(() => {
    fetch("/api/progress")
      .then((response) => (response.ok ? response.json() : { progress: [] }))
      .then((payload: { progress?: ProgressEntry[] }) => {
        const next: Record<string, ProgressEntry> = {};
        for (const entry of payload.progress ?? []) next[entry.itemId] = entry;
        setProgress(next);
      })
      .catch(() => undefined);
  }, []);

  const activeModule =
    modules.find((item) => item.id === activeModuleId) ?? modules[0];
  const activeLesson =
    activeModule.lessons.find((item) => item.id === activeLessonId) ??
    activeModule.lessons[0];
  const activeChapterNumber =
    activeModule.lessons.findIndex((item) => item.id === activeLesson.id) + 1;
  const activeItemId = `${activeModule.id}:${activeLesson.id}`;
  const completedCount = Object.values(progress).filter(
    (entry) => entry.completed,
  ).length;
  const readiness = Math.round((completedCount / totalLessons) * 100);

  const filteredModules = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return modules;
    return modules
      .map((learningModule) => ({
        ...learningModule,
        lessons: learningModule.lessons.filter((lesson) =>
          [
            learningModule.title,
            learningModule.english,
            lesson.title,
            lesson.english,
            lesson.summary,
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalized),
        ),
      }))
      .filter((learningModule) => learningModule.lessons.length > 0);
  }, [query]);

  const flatLessons = modules.flatMap((learningModule) =>
    learningModule.lessons.map((lesson) => ({
      learningModule,
      lesson,
    })),
  );
  const currentIndex = flatLessons.findIndex(
    (entry) =>
      entry.learningModule.id === activeModule.id &&
      entry.lesson.id === activeLesson.id,
  );

  function selectLesson(moduleId: string, lessonId: string) {
    const selectedModule = modules.find((item) => item.id === moduleId);
    setActiveModuleId(moduleId);
    setActiveLessonId(lessonId);
    setExpandedModules((current) => new Set(current).add(moduleId));
    if (selectedModule?.year) {
      setExpandedYears((current) => new Set(current).add(selectedModule.year!));
    }
    setMemoryFlipped(false);
    setSelectedAnswer(null);
    setMobileTreeOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToLesson(index: number) {
    const entry = flatLessons[index];
    if (entry) selectLesson(entry.learningModule.id, entry.lesson.id);
  }

  function toggleModule(moduleId: string) {
    setExpandedModules((current) => {
      const next = new Set(current);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  }

  function toggleYear(year: number) {
    setExpandedYears((current) => {
      const next = new Set(current);
      if (next.has(year)) next.delete(year);
      else next.add(year);
      return next;
    });
  }

  async function updateProgress(completed: boolean, score?: number | null) {
    const nextEntry = {
      itemId: activeItemId,
      completed,
      score: score ?? progress[activeItemId]?.score ?? null,
    };
    setProgress((current) => ({ ...current, [activeItemId]: nextEntry }));
    setSaveState("saving");
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(nextEntry),
      });
      if (!response.ok) throw new Error("Progress save failed");
      setSaveState("saved");
      window.setTimeout(() => setSaveState("idle"), 1200);
    } catch {
      setSaveState("error");
      window.setTimeout(() => setSaveState("idle"), 2400);
    }
  }

  function chooseAnswer(index: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    const score = index === activeLesson.quiz.answer ? 100 : 0;
    updateProgress(progress[activeItemId]?.completed ?? false, score);
  }

  const completed = progress[activeItemId]?.completed ?? false;
  const quizAnswered = selectedAnswer !== null;

  return (
    <div className="study-app">
      <header className="app-header">
        <button
          className="mobile-menu"
          onClick={() => setMobileTreeOpen((value) => !value)}
          aria-label="打开课程知识树"
        >
          <Icon name="menu" />
        </button>
        <div className="brand">
          <svg viewBox="0 0 42 48" aria-hidden="true" className="brand-mark">
            <path d="M7 3v26c0 10 6 16 14 16s14-6 14-16V8l-8 6v15c0 4-2 7-6 7s-6-3-6-7V3Z" fill="currentColor" />
            <path d="m27 8 8-6v9l-8 6Z" fill="#d92d3a" />
          </svg>
          <div>
            <strong>UTAR 英语语言</strong>
            <span>三年制完整毕业知识驾驶舱</span>
          </div>
        </div>
        <label className="global-search">
          <Icon name="search" size={19} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索章节 / 知识点 / Search"
            aria-label="搜索章节或知识点"
          />
        </label>
        <div className="weekly-goal">
          <span>本周目标</span>
          <strong>{Math.min(completedCount, 6)}/6</strong>
        </div>
        <div className="user-area">
          <div className="avatar">EL</div>
          <div className="user-menu">
            <strong>{username}</strong>
            <form action="/api/logout" method="post">
              <button type="submit">退出</button>
            </form>
          </div>
        </div>
      </header>

      <div className="app-body">
        {mobileTreeOpen && (
          <button
            className="drawer-scrim"
            aria-label="关闭课程知识树"
            onClick={() => setMobileTreeOpen(false)}
          />
        )}
        <aside className={`course-tree ${mobileTreeOpen ? "open" : ""}`}>
          <div className="tree-title">
            <strong>课程知识树</strong>
            <span>{totalLessons}章完整高分课程</span>
          </div>
          <nav aria-label="三年制课程知识树">
            {([1, 2, 3] as const).map((year) => {
              const yearModules = filteredModules.filter(
                (item) => item.year === year,
              );
              if (yearModules.length === 0) return null;
              const yearExpanded = expandedYears.has(year) || Boolean(query);
              const yearLessonCount = yearModules.reduce(
                (sum, item) => sum + item.lessons.length,
                0,
              );
              return (
                <section className="tree-year" key={year}>
                  <button
                    type="button"
                    className={`tree-year-button ${
                      activeModule.year === year ? "active" : ""
                    }`}
                    onClick={() => toggleYear(year)}
                    aria-expanded={yearExpanded}
                  >
                    <span>
                      <strong>大{["", "一", "二", "三"][year]}</strong>
                      <small>Year {year}</small>
                    </span>
                    <em>
                      {yearModules.length}门 · {yearLessonCount}章
                    </em>
                    <span
                      className={`chevron ${yearExpanded ? "expanded" : ""}`}
                    >
                      <Icon name="arrow" size={15} />
                    </span>
                  </button>
                  {yearExpanded &&
                    yearModules.map((learningModule) => {
                      const expanded =
                        expandedModules.has(learningModule.id) || Boolean(query);
                      return (
                        <div className="tree-module" key={learningModule.id}>
                          <button
                            className={`tree-module-button ${
                              activeModule.id === learningModule.id
                                ? "active"
                                : ""
                            }`}
                            onClick={() => toggleModule(learningModule.id)}
                            aria-expanded={expanded}
                          >
                            <span className="tree-icon">
                              <Icon name={learningModule.icon} />
                            </span>
                            <span className="tree-module-label">
                              <strong>{learningModule.title}</strong>
                              <small>{learningModule.english}</small>
                            </span>
                            <span
                              className={`chevron ${
                                expanded ? "expanded" : ""
                              }`}
                            >
                              <Icon name="arrow" size={16} />
                            </span>
                          </button>
                          {expanded && (
                            <div className="tree-lessons">
                              {learningModule.lessons.map(
                                (lesson, lessonIndex) => {
                                  const itemId = `${learningModule.id}:${lesson.id}`;
                                  return (
                                    <button
                                      key={lesson.id}
                                      className={
                                        activeLesson.id === lesson.id &&
                                        activeModule.id === learningModule.id
                                          ? "selected"
                                          : ""
                                      }
                                      onClick={() =>
                                        selectLesson(
                                          learningModule.id,
                                          lesson.id,
                                        )
                                      }
                                    >
                                      <span
                                        className={`lesson-status ${
                                          progress[itemId]?.completed
                                            ? "done"
                                            : ""
                                        }`}
                                      >
                                        {progress[itemId]?.completed && (
                                          <Icon name="check" size={12} />
                                        )}
                                      </span>
                                      <span>
                                        第{lessonIndex + 1}章 · {lesson.title}
                                      </span>
                                    </button>
                                  );
                                },
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </section>
              );
            })}
          </nav>
          <div className="readiness-card">
            <div>
              <span>毕业准备度</span>
              <strong>{readiness}%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${readiness}%` }} />
            </div>
            <small>
              已完成 {completedCount}/{totalLessons} 章
            </small>
          </div>
        </aside>

        <main className="lesson-content">
          <div className="breadcrumb">
            <span>
              Year {activeModule.year} · {activeModule.title}
            </span>
            <b>/</b>
            <span>
              第{activeChapterNumber}章 · {activeLesson.title}
            </span>
          </div>
          <section className="lesson-heading">
            <div>
              <h1>{activeLesson.title}</h1>
              <p className="english-title">{activeLesson.english}</p>
              <p>{activeLesson.summary}</p>
              {activeLesson.summaryEn && (
                <p className="bilingual-copy">{activeLesson.summaryEn}</p>
              )}
              <div className="course-meta">
                <span>{activeModule.nature ?? "核心课"}</span>
                <span>Trimester {activeModule.trimester ?? "按课表"}</span>
                {activeModule.selectionNote && (
                  <strong>{activeModule.selectionNote}</strong>
                )}
              </div>
            </div>
            <button
              className={`complete-button ${completed ? "completed" : ""}`}
              onClick={() => updateProgress(!completed)}
            >
              <Icon name="check" size={17} />
              {completed ? "本章已掌握" : "标记本章为已掌握"}
            </button>
          </section>

          <CinematicKnowledge
            key={`${activeModule.id}:${activeLesson.id}`}
            moduleId={activeModule.id}
            lesson={activeLesson}
          />

          <div className="learning-grid">
            <section className="key-points-panel">
              <div className="panel-title">
                <span className="title-icon blue">01</span>
                <div>
                  <h2>必须掌握</h2>
                  <p>考试、作业和答辩都能调用的核心知识</p>
                </div>
              </div>
              <ol>
                {activeLesson.keyPoints.map((point, index) => (
                  <li key={point}>
                    <span>{index + 1}</span>
                    <p>
                      {point}
                      {activeLesson.keyPointsEn?.[index] && (
                        <small>{activeLesson.keyPointsEn[index]}</small>
                      )}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="application-panel">
              <div className="panel-title">
                <span className="title-icon green">02</span>
                <div>
                  <h2>立即应用</h2>
                  <p>把理论变成可以得分的分析与表达</p>
                </div>
              </div>
              <div className="practice-prompt">
                <span>今日练习</span>
                <p>{activeLesson.application}</p>
                {activeLesson.applicationEn && (
                  <small>{activeLesson.applicationEn}</small>
                )}
              </div>
              <div className="score-formula">
                <strong>高分回答公式</strong>
                <div>
                  <span>概念</span>
                  <b>→</b>
                  <span>证据</span>
                  <b>→</b>
                  <span>解释</span>
                  <b>→</b>
                  <span>意义</span>
                </div>
              </div>
            </section>
          </div>

          <div className="lesson-navigation">
            <button
              onClick={() => goToLesson(currentIndex - 1)}
              disabled={currentIndex <= 0}
            >
              <span>←</span>
              <div>
                <small>上一章</small>
                <strong>
                  {currentIndex > 0
                    ? flatLessons[currentIndex - 1].lesson.title
                    : "已经是第一章"}
                </strong>
              </div>
            </button>
            <button
              className="next"
              onClick={() => goToLesson(currentIndex + 1)}
              disabled={currentIndex >= flatLessons.length - 1}
            >
              <div>
                <small>下一章</small>
                <strong>
                  {currentIndex < flatLessons.length - 1
                    ? flatLessons[currentIndex + 1].lesson.title
                    : "全部完成"}
                </strong>
              </div>
              <span>→</span>
            </button>
          </div>
        </main>

        <aside className="study-rail">
          <section className="rail-card progress-card">
            <h2>学习进度</h2>
            <div className="progress-ring-wrap">
              <div
                className="progress-ring"
                style={{
                  background: `conic-gradient(#2563eb ${readiness * 3.6}deg, #e5e9ef 0deg)`,
                }}
              >
                <div>
                  <strong>{readiness}%</strong>
                  <span>毕业准备</span>
                </div>
              </div>
              <dl>
                <div>
                  <dt>已掌握</dt>
                  <dd>{completedCount}章</dd>
                </div>
                <div>
                  <dt>本课章节</dt>
                  <dd>{activeModule.lessons.length}章</dd>
                </div>
              </dl>
            </div>
            <p>{activeModule.examFocus}</p>
          </section>

          <section className="rail-card memory-card-section">
            <h2>记忆卡</h2>
            <button
              className={`memory-card ${memoryFlipped ? "flipped" : ""}`}
              onClick={() => setMemoryFlipped((value) => !value)}
              aria-label="翻转记忆卡"
            >
              <span className="memory-front">
                <small>{activeLesson.english}</small>
                <strong>{activeLesson.memory}</strong>
                {activeLesson.memoryEn && <p>{activeLesson.memoryEn}</p>}
              </span>
              <span className="memory-back">
                <small>用自己的话复述</small>
                <strong>{activeLesson.summary}</strong>
              </span>
            </button>
            <button
              className="flip-button"
              onClick={() => setMemoryFlipped((value) => !value)}
            >
              <span>↻</span> 翻转卡片
            </button>
          </section>

          <section className="rail-card quiz-card">
            <div className="quiz-title">
              <div>
                <h2>5分钟测验</h2>
                <span>主动回忆比重复阅读更牢</span>
              </div>
              {progress[activeItemId]?.score !== null &&
                progress[activeItemId]?.score !== undefined && (
                  <strong>{progress[activeItemId].score}分</strong>
                )}
            </div>
            <p className="quiz-question">{activeLesson.quiz.question}</p>
            {activeLesson.quiz.questionEn && (
              <p className="quiz-question-en">
                {activeLesson.quiz.questionEn}
              </p>
            )}
            <div className="quiz-options">
              {activeLesson.quiz.options.map((option, index) => {
                let state = "";
                if (quizAnswered && index === activeLesson.quiz.answer)
                  state = "correct";
                else if (quizAnswered && index === selectedAnswer)
                  state = "wrong";
                return (
                  <button
                    key={option}
                    onClick={() => chooseAnswer(index)}
                    className={state}
                    disabled={quizAnswered}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    <span className="quiz-option-copy">
                      <strong>{option}</strong>
                      {activeLesson.quiz.optionsEn?.[index] && (
                        <small>{activeLesson.quiz.optionsEn[index]}</small>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {quizAnswered && (
              <div
                className={`quiz-feedback ${
                  selectedAnswer === activeLesson.quiz.answer ? "correct" : "wrong"
                }`}
                aria-live="polite"
              >
                <strong>
                  {selectedAnswer === activeLesson.quiz.answer
                    ? "回答正确"
                    : "再理解一次"}
                </strong>
                <p>{activeLesson.quiz.explanation}</p>
                {activeLesson.quiz.explanationEn && (
                  <small>{activeLesson.quiz.explanationEn}</small>
                )}
                <button onClick={() => setSelectedAnswer(null)}>重新作答</button>
              </div>
            )}
          </section>

          <div className="save-indicator" aria-live="polite">
            {saveState === "saving" && "正在保存学习进度…"}
            {saveState === "saved" && "学习进度已保存"}
            {saveState === "error" && "保存失败，请检查网络后重试"}
          </div>
        </aside>
      </div>
    </div>
  );
}
