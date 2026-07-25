"use client";

import {
  PointerEvent as ReactPointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Lesson } from "./learning-data";

type CourseWorld = {
  center: string;
  centerEnglish: string;
  entry: string;
  outcome: string;
  left: string;
  right: string;
  accent: string;
};

type Scene = {
  label: string;
  englishLabel: string;
  zh: string;
  en: string;
  focus: number;
  camera: { x: number; y: number; scale: number };
};

const courseWorlds: Record<string, CourseWorld> = {
  discourse: {
    center: "语篇意义",
    centerEnglish: "Discourse Meaning",
    entry: "语言形式",
    outcome: "社会意义",
    left: "文本证据",
    right: "语境解释",
    accent: "#6ea8ff",
  },
  negotiation: {
    center: "共同方案",
    centerEnglish: "Agreement",
    entry: "立场与利益",
    outcome: "价值与承诺",
    left: "谈判准备",
    right: "说服表达",
    accent: "#8b7cff",
  },
  project1: {
    center: "研究设计",
    centerEnglish: "Research Design",
    entry: "真实问题",
    outcome: "可执行计划",
    left: "理论依据",
    right: "方法证据",
    accent: "#5bbbd8",
  },
  journalism: {
    center: "核心事实",
    centerEnglish: "Verified Lead",
    entry: "公共事件",
    outcome: "可信报道",
    left: "核验来源",
    right: "数字表达",
    accent: "#4e9bea",
  },
  speaking: {
    center: "核心信息",
    centerEnglish: "One Message",
    entry: "受众需要",
    outcome: "理解与行动",
    left: "内容结构",
    right: "现场表达",
    accent: "#9a76e8",
  },
  project2: {
    center: "研究答案",
    centerEnglish: "Research Answer",
    entry: "原始数据",
    outcome: "可信结论",
    left: "系统分析",
    right: "论文答辩",
    accent: "#5e8ce6",
  },
  internship: {
    center: "职业能力",
    centerEnglish: "Competence",
    entry: "真实任务",
    outcome: "能力证据",
    left: "专业行动",
    right: "反思迁移",
    accent: "#46a98f",
  },
  sunzi: {
    center: "战略选择",
    centerEnglish: "Strategy",
    entry: "环境情报",
    outcome: "持续优势",
    left: "判断形势",
    right: "配置行动",
    accent: "#d99a45",
  },
  electives: {
    center: "能力组合",
    centerEnglish: "Portfolio",
    entry: "课程选择",
    outcome: "毕业价值",
    left: "个人优势",
    right: "成果证据",
    accent: "#6f8fd8",
  },
};

const labWorlds: Record<NonNullable<Lesson["labMode"]>, CourseWorld> = {
  network: {
    center: "关系网络",
    centerEnglish: "Relation Network",
    entry: "语言数据",
    outcome: "可检验解释",
    left: "形式证据",
    right: "语境变量",
    accent: "#63a4ff",
  },
  syntax: {
    center: "层级结构",
    centerEnglish: "Hierarchy",
    entry: "词与短语",
    outcome: "句法功能",
    left: "成分测试",
    right: "结构解释",
    accent: "#7b8cff",
  },
  waveform: {
    center: "声音信号",
    centerEnglish: "Speech Signal",
    entry: "发音输入",
    outcome: "听者理解",
    left: "声学证据",
    right: "表达表现",
    accent: "#a678ed",
  },
  timeline: {
    center: "变化机制",
    centerEnglish: "Change Mechanism",
    entry: "历史条件",
    outcome: "当代影响",
    left: "时间证据",
    right: "因果解释",
    accent: "#d99a45",
  },
  media: {
    center: "可信信息",
    centerEnglish: "Verified Meaning",
    entry: "公共事件",
    outcome: "受众行动",
    left: "来源核验",
    right: "媒介效果",
    accent: "#4e9bea",
  },
  argument: {
    center: "论证结论",
    centerEnglish: "Defensible Claim",
    entry: "研究问题",
    outcome: "可评分答案",
    left: "文本证据",
    right: "反方检验",
    accent: "#5e8ce6",
  },
  research: {
    center: "研究模型",
    centerEnglish: "Research Model",
    entry: "问题与假设",
    outcome: "数据结论",
    left: "方法设计",
    right: "效度检验",
    accent: "#5bbbd8",
  },
  language: {
    center: "学习系统",
    centerEnglish: "Learning System",
    entry: "语言输入",
    outcome: "能力输出",
    left: "练习反馈",
    right: "迁移表现",
    accent: "#46a98f",
  },
  ethics: {
    center: "负责判断",
    centerEnglish: "Responsible Choice",
    entry: "事实与价值",
    outcome: "行动责任",
    left: "利益相关者",
    right: "后果检验",
    accent: "#d48d5c",
  },
  strategy: {
    center: "行动选择",
    centerEnglish: "Strategic Choice",
    entry: "目标与约束",
    outcome: "成果证据",
    left: "资源配置",
    right: "复盘改进",
    accent: "#d99a45",
  },
};

const englishNarration = [
  (title: string) =>
    `Enter ${title} through a real problem. Observe first, then name the pattern.`,
  (title: string) =>
    `Build the first principle of ${title}. Identify its meaning, conditions, and boundaries.`,
  () =>
    `Connect the second principle to evidence. Ask what can be observed, quoted, or measured.`,
  () =>
    `Test the relationship between ideas. A strong explanation shows how and why the evidence matters.`,
  () =>
    `Turn the final principle into a high-scoring response: concept, evidence, explanation, and significance.`,
  (title: string) =>
    `Transfer ${title} to a new situation. Make a decision, justify it, and state the limits of your answer.`,
];

function buildScenes(lesson: Lesson): Scene[] {
  const points = lesson.keyPoints;
  const pointsEn = lesson.keyPointsEn ?? [];
  return [
    {
      label: "进入问题",
      englishLabel: "Enter",
      zh: lesson.summary,
      en: lesson.summaryEn ?? englishNarration[0](lesson.english),
      focus: -1,
      camera: { x: 0, y: 0, scale: 1 },
    },
    {
      label: "抓住概念",
      englishLabel: "Concept",
      zh: points[0],
      en: pointsEn[0] ?? englishNarration[1](lesson.english),
      focus: 0,
      camera: { x: 92, y: 44, scale: 1.24 },
    },
    {
      label: "找到证据",
      englishLabel: "Evidence",
      zh: points[1],
      en: pointsEn[1] ?? englishNarration[2](lesson.english),
      focus: 1,
      camera: { x: 80, y: -42, scale: 1.24 },
    },
    {
      label: "解释关系",
      englishLabel: "Explain",
      zh: points[2],
      en: pointsEn[2] ?? englishNarration[3](lesson.english),
      focus: 2,
      camera: { x: -82, y: 42, scale: 1.24 },
    },
    {
      label: "形成高分",
      englishLabel: "Score",
      zh: points[3],
      en: pointsEn[3] ?? englishNarration[4](lesson.english),
      focus: 3,
      camera: { x: -86, y: -38, scale: 1.24 },
    },
    {
      label: "迁移挑战",
      englishLabel: "Transfer",
      zh: lesson.application,
      en: lesson.applicationEn ?? englishNarration[5](lesson.english),
      focus: -1,
      camera: { x: 0, y: 0, scale: 1.08 },
    },
  ];
}

function Icon({
  name,
}: {
  name: "play" | "pause" | "previous" | "next" | "voice" | "music";
}) {
  const props = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "play")
    return (
      <svg {...props}>
        <path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "pause")
    return (
      <svg {...props}>
        <path d="M8 5v14M16 5v14" />
      </svg>
    );
  if (name === "previous")
    return (
      <svg {...props}>
        <path d="M6 5v14M18 6l-9 6 9 6Z" />
      </svg>
    );
  if (name === "next")
    return (
      <svg {...props}>
        <path d="M18 5v14M6 6l9 6-9 6Z" />
      </svg>
    );
  if (name === "voice")
    return (
      <svg {...props}>
        <path d="M5 10v4h4l5 4V6l-5 4H5ZM18 9a5 5 0 0 1 0 6" />
      </svg>
    );
  return (
    <svg {...props}>
      <path d="M9 18V6l10-2v12M9 10l10-2" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </svg>
  );
}

export function CinematicKnowledge({
  moduleId,
  lesson,
}: {
  moduleId: string;
  lesson: Lesson;
}) {
  const world =
    courseWorlds[moduleId] ??
    (lesson.labMode ? labWorlds[lesson.labMode] : courseWorlds.discourse);
  const scenes = useMemo(() => buildScenes(lesson), [lesson]);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [narrating, setNarrating] = useState(false);
  const [pace, setPace] = useState(1);
  const [connection, setConnection] = useState(72);
  const [selectedPoint, setSelectedPoint] = useState(-1);
  const [lens, setLens] = useState({ x: 430, y: 220 });
  const [dragging, setDragging] = useState(false);
  const [cameraDragging, setCameraDragging] = useState(false);
  const [yaw, setYaw] = useState(-18);
  const [pitch, setPitch] = useState(8);
  const [explode, setExplode] = useState(18);
  const [layerOpacity, setLayerOpacity] = useState(72);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [challengeAnswer, setChallengeAnswer] = useState<number | null>(null);
  const audioRef = useRef<{
    context: AudioContext;
    gain: GainNode;
    oscillators: OscillatorNode[];
  } | null>(null);
  const lastTickRef = useRef<number | null>(null);
  const cameraPointerRef = useRef({ x: 0, y: 0 });

  const scene = scenes[sceneIndex];
  const sceneDuration = 10500 / pace;
  const timelineProgress = Math.min(100, (elapsed / sceneDuration) * 100);
  const focusPoint = scene.focus >= 0 ? scene.focus : selectedPoint;
  const modelScore = Math.round(
    connection * 0.64 + layerOpacity * 0.24 + (100 - explode) * 0.12,
  );

  useEffect(() => {
    if (!playing) {
      lastTickRef.current = null;
      return;
    }
    let frame = 0;
    const tick = (now: number) => {
      const previous = lastTickRef.current ?? now;
      lastTickRef.current = now;
      setElapsed((value) => {
        const next = value + (now - previous);
        if (next < sceneDuration) return next;
        if (sceneIndex >= scenes.length - 1) {
          setPlaying(false);
          return sceneDuration;
        }
        setSceneIndex((index) => index + 1);
        return 0;
      });
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, sceneDuration, sceneIndex, scenes.length]);

  useEffect(() => {
    if (dragging) return;
    let frame = 0;
    const drift = (now: number) => {
      const targetX =
        430 +
        Math.sin(now / 1900) * (22 + connection * 0.18) +
        Math.sin(now / 670) * 5;
      const targetY =
        220 +
        Math.cos(now / 2300) * (15 + connection * 0.1) +
        Math.sin(now / 820) * 4;
      setLens((current) => ({
        x: current.x + (targetX - current.x) * 0.028,
        y: current.y + (targetY - current.y) * 0.028,
      }));
      frame = window.requestAnimationFrame(drift);
    };
    frame = window.requestAnimationFrame(drift);
    return () => window.cancelAnimationFrame(frame);
  }, [dragging, connection]);

  useEffect(() => {
    if (!autoOrbit || cameraDragging) return;
    let frame = 0;
    let previous = 0;
    const orbit = (now: number) => {
      if (!previous) previous = now;
      const delta = Math.min(32, now - previous);
      previous = now;
      setYaw((value) => {
        const next = value + delta * 0.0065 * pace;
        return next > 180 ? next - 360 : next;
      });
      setPitch((value) => value + (Math.sin(now / 2100) * 8 - value) * 0.008);
      frame = window.requestAnimationFrame(orbit);
    };
    frame = window.requestAnimationFrame(orbit);
    return () => window.cancelAnimationFrame(frame);
  }, [autoOrbit, cameraDragging, pace]);

  useEffect(() => {
    if (!voiceOn || !playing || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const chinese = new SpeechSynthesisUtterance(scene.zh);
    chinese.lang = "zh-CN";
    chinese.rate = Math.min(1.35, 0.88 * pace);
    const english = new SpeechSynthesisUtterance(scene.en);
    english.lang = "en-GB";
    english.rate = Math.min(1.3, 0.9 * pace);
    chinese.onstart = () => setNarrating(true);
    english.onend = () => setNarrating(false);
    chinese.onerror = () => setNarrating(false);
    english.onerror = () => setNarrating(false);
    window.speechSynthesis.speak(chinese);
    window.speechSynthesis.speak(english);
    return () => {
      window.speechSynthesis.cancel();
      setNarrating(false);
    };
  }, [sceneIndex, voiceOn, playing, pace, scene.en, scene.zh]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const target = musicOn ? (narrating ? 0.018 : 0.055) : 0;
    audio.gain.gain.cancelScheduledValues(audio.context.currentTime);
    audio.gain.gain.linearRampToValueAtTime(
      target,
      audio.context.currentTime + 0.28,
    );
  }, [musicOn, narrating]);

  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
      const audio = audioRef.current;
      if (audio) {
        for (const oscillator of audio.oscillators) oscillator.stop();
        void audio.context.close();
      }
    },
    [],
  );

  function goToScene(index: number) {
    const target = Math.max(0, Math.min(scenes.length - 1, index));
    setSceneIndex(target);
    setElapsed(0);
    setSelectedPoint(scenes[target].focus);
  }

  function toggleVoice() {
    setVoiceOn((value) => {
      if (value) window.speechSynthesis?.cancel();
      return !value;
    });
  }

  function toggleMusic() {
    if (!audioRef.current) {
      const AudioContextClass =
        window.AudioContext ??
        (
          window as typeof window & {
            webkitAudioContext?: typeof AudioContext;
          }
        ).webkitAudioContext;
      if (AudioContextClass) {
        const context = new AudioContextClass();
        const gain = context.createGain();
        gain.gain.value = 0;
        gain.connect(context.destination);
        const oscillators = [110, 164.81, 220].map((frequency, index) => {
          const oscillator = context.createOscillator();
          const toneGain = context.createGain();
          oscillator.type = index === 1 ? "sine" : "triangle";
          oscillator.frequency.value = frequency;
          oscillator.detune.value = index * 4 - 4;
          toneGain.gain.value = index === 0 ? 0.5 : 0.22;
          oscillator.connect(toneGain);
          toneGain.connect(gain);
          oscillator.start();
          return oscillator;
        });
        audioRef.current = { context, gain, oscillators };
      }
    }
    setMusicOn((value) => !value);
  }

  function pointerToStage(event: ReactPointerEvent<SVGElement>) {
    const svg =
      event.currentTarget instanceof SVGSVGElement
        ? event.currentTarget
        : event.currentTarget.ownerSVGElement;
    if (!svg) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const matrix = svg.getScreenCTM()?.inverse();
    if (!matrix) return;
    const local = point.matrixTransform(matrix);
    const x = Math.max(245, Math.min(615, local.x));
    const y = Math.max(105, Math.min(335, local.y));
    setLens({ x, y });
    setConnection(Math.round(35 + ((x - 245) / 370) * 65));
  }

  function beginCameraDrag(event: ReactPointerEvent<SVGRectElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    cameraPointerRef.current = { x: event.clientX, y: event.clientY };
    setCameraDragging(true);
  }

  function moveCamera(event: ReactPointerEvent<SVGRectElement>) {
    if (!cameraDragging) return;
    const deltaX = event.clientX - cameraPointerRef.current.x;
    const deltaY = event.clientY - cameraPointerRef.current.y;
    cameraPointerRef.current = { x: event.clientX, y: event.clientY };
    setYaw((value) => Math.max(-180, Math.min(180, value + deltaX * 0.55)));
    setPitch((value) => Math.max(-52, Math.min(52, value - deltaY * 0.4)));
  }

  function endCameraDrag(event: ReactPointerEvent<SVGRectElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setCameraDragging(false);
  }

  function setView(nextYaw: number, nextPitch: number) {
    setYaw(nextYaw);
    setPitch(nextPitch);
  }

  const points = useMemo(() => {
    const yawRadians = (yaw * Math.PI) / 180;
    const pitchRadians = (pitch * Math.PI) / 180;
    const expansion = 1 + explode / 170;
    const source = [
      { x: -220, y: -98, z: -82 },
      { x: -220, y: 98, z: 82 },
      { x: 220, y: -98, z: 82 },
      { x: 220, y: 98, z: -82 },
    ];
    return source.map((point) => {
      const scaledX = point.x * expansion;
      const scaledY = point.y * expansion;
      const rotatedX =
        scaledX * Math.cos(yawRadians) - point.z * Math.sin(yawRadians);
      const rotatedZ =
        scaledX * Math.sin(yawRadians) + point.z * Math.cos(yawRadians);
      const rotatedY =
        scaledY * Math.cos(pitchRadians) -
        rotatedZ * Math.sin(pitchRadians);
      const depth =
        scaledY * Math.sin(pitchRadians) +
        rotatedZ * Math.cos(pitchRadians);
      const perspective = 1 + depth / 980;
      return {
        x: 430 + rotatedX * perspective,
        y: 220 + rotatedY * perspective,
        depth,
        scale: Math.max(0.78, Math.min(1.2, perspective)),
      };
    });
  }, [explode, pitch, yaw]);
  const selectedCorrect =
    challengeAnswer !== null && challengeAnswer === lesson.quiz.answer;

  return (
    <section
      className="cinematic-knowledge"
      style={{ "--cinema-accent": world.accent } as React.CSSProperties}
    >
      <div className="cinema-topline">
        <div>
          <span>沉浸讲解</span>
          <strong>{lesson.title}</strong>
        </div>
        <div className="cinema-switches">
          <button
            type="button"
            className={voiceOn ? "active" : ""}
            onClick={toggleVoice}
            aria-pressed={voiceOn}
          >
            <Icon name="voice" />
            双语语音
          </button>
          <button
            type="button"
            className={musicOn ? "active" : ""}
            onClick={toggleMusic}
            aria-pressed={musicOn}
          >
            <Icon name="music" />
            氛围音乐
          </button>
        </div>
      </div>

      <div className="cinema-stage">
        <div className="cinema-glow" aria-hidden="true" />
        <svg
          viewBox="0 0 860 440"
          role="img"
          aria-labelledby={`cinema-title-${lesson.id} cinema-desc-${lesson.id}`}
          onPointerMove={(event) => {
            if (dragging) {
              pointerToStage(event);
            }
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <title id={`cinema-title-${lesson.id}`}>
            {`${lesson.title}互动知识动画`}
          </title>
          <desc id={`cinema-desc-${lesson.id}`}>
            点击四个知识点或拖动中央聚焦镜头，观察知识关系并完成迁移。
          </desc>
          <defs>
            <radialGradient id={`focus-${lesson.id}`}>
              <stop offset="0%" stopColor={world.accent} stopOpacity=".35" />
              <stop offset="70%" stopColor={world.accent} stopOpacity=".08" />
              <stop offset="100%" stopColor={world.accent} stopOpacity="0" />
            </radialGradient>
            <filter id={`soft-glow-${lesson.id}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g
            className="cinema-camera"
            transform={`translate(430 220) scale(${scene.camera.scale}) translate(-430 -220) translate(${scene.camera.x} ${scene.camera.y})`}
          >
            <rect
              className={`camera-drag-surface ${
                cameraDragging ? "dragging" : ""
              }`}
              x="205"
              y="56"
              width="450"
              height="328"
              rx="72"
              onPointerDown={beginCameraDrag}
              onPointerMove={moveCamera}
              onPointerUp={endCameraDrag}
              onPointerCancel={endCameraDrag}
              aria-label="拖动旋转知识模型"
            />
            <g
              className="knowledge-layers"
              style={{ opacity: layerOpacity / 100 }}
              aria-hidden="true"
            >
              <ellipse
                cx="430"
                cy={220 - explode * 0.72}
                rx="132"
                ry="44"
                transform={`rotate(${yaw * 0.16} 430 ${220 - explode * 0.72})`}
              />
              <ellipse
                cx="430"
                cy="220"
                rx="154"
                ry="55"
                transform={`rotate(${yaw * -0.12} 430 220)`}
              />
              <ellipse
                cx="430"
                cy={220 + explode * 0.72}
                rx="176"
                ry="67"
                transform={`rotate(${yaw * 0.1} 430 ${220 + explode * 0.72})`}
              />
            </g>
            <path className="cinema-orbit" d="M125 122 C280 40 350 155 430 220 C510 285 580 400 735 318" />
            <path className="cinema-orbit secondary" d="M125 318 C270 390 355 285 430 220 C505 155 590 45 735 122" />

            {points.map((point, index) => {
              const active = focusPoint === index;
              const path =
                index < 2
                  ? `M ${point.x + 82} ${point.y} C 300 ${point.y}, 340 220, 382 220`
                  : `M 478 220 C 525 220, 560 ${point.y}, ${point.x - 82} ${point.y}`;
              return (
                <g key={lesson.keyPoints[index]}>
                  <path
                    id={`path-${lesson.id}-${index}`}
                    className={`cinema-link ${active ? "active" : ""}`}
                    d={path}
                    style={{
                      opacity: 0.28 + connection / 140,
                      strokeWidth: 1 + connection / 34,
                    }}
                  />
                  <circle r="4" className="signal-dot">
                    <animateMotion
                      dur={`${Math.max(2.4, 7.2 / pace)}s`}
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                  <g
                    className={`cinema-object ${active ? "active" : ""}`}
                    transform={`translate(${point.x} ${point.y}) scale(${point.scale})`}
                    style={{
                      opacity: Math.max(
                        0.58,
                        Math.min(1, 0.78 + point.depth / 520),
                      ),
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`知识点${index + 1}：${lesson.keyPoints[index]}`}
                    onClick={() => {
                      setSelectedPoint(index);
                      goToScene(index + 1);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedPoint(index);
                        goToScene(index + 1);
                      }
                    }}
                  >
                    <circle r={active ? 52 : 45} />
                    <text textAnchor="middle" y="-5">
                      知识点 {index + 1}
                    </text>
                    <text textAnchor="middle" y="15" className="object-en">
                      {["CONCEPT", "EVIDENCE", "RELATION", "SIGNIFICANCE"][index]}
                    </text>
                  </g>
                </g>
              );
            })}

            <circle
              className="cinema-focus-field"
              cx={lens.x}
              cy={lens.y}
              r={68 + connection / 4}
              fill={`url(#focus-${lesson.id})`}
            />
            <g
              className="cinema-core"
              transform={`translate(${lens.x} ${lens.y})`}
              filter={`url(#soft-glow-${lesson.id})`}
            >
              <circle r="51" />
              <circle r="39" className="core-inner" />
              <text textAnchor="middle" y="-5">
                {world.center}
              </text>
              <text textAnchor="middle" y="15" className="core-en">
                {world.centerEnglish}
              </text>
            </g>
            <circle
              className="cinema-drag-handle"
              cx={lens.x}
              cy={lens.y + 66}
              r="12"
              role="slider"
              aria-label="拖动知识聚焦镜头"
              aria-valuemin={35}
              aria-valuemax={100}
              aria-valuenow={connection}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                setDragging(true);
                pointerToStage(event);
              }}
              onPointerMove={(event) => {
                if (dragging) pointerToStage(event);
              }}
              onPointerUp={(event) => {
                event.currentTarget.releasePointerCapture(event.pointerId);
                setDragging(false);
              }}
            />
          </g>

          <g className="cinema-entry-label">
            <text x="28" y="36">{world.entry}</text>
            <text x="832" y="36" textAnchor="end">{world.outcome}</text>
            <text x="28" y="414">{world.left}</text>
            <text x="832" y="414" textAnchor="end">{world.right}</text>
          </g>
        </svg>

        <div className="cinema-subtitles" aria-live="polite">
          <span>{scene.label} · {scene.englishLabel}</span>
          <strong>{scene.zh}</strong>
          <p>{scene.en}</p>
        </div>
        <div className="cinema-model-readout" aria-live="polite">
          <span>动态模型 · LIVE MODEL</span>
          <strong>{world.center}</strong>
          <b>
            解释可信度 = 证据匹配 × 关系强度 × 边界检验 = {modelScore}%
          </b>
        </div>
        {narrating && <span className="narrating-indicator">VOICE</span>}
      </div>

      <div className="cinema-timeline">
        <div className="cinema-transport">
          <button
            type="button"
            aria-label="上一幕"
            onClick={() => goToScene(sceneIndex - 1)}
            disabled={sceneIndex === 0}
          >
            <Icon name="previous" />
          </button>
          <button
            type="button"
            className="play"
            aria-label={playing ? "暂停讲解" : "播放讲解"}
            onClick={() => setPlaying((value) => !value)}
          >
            <Icon name={playing ? "pause" : "play"} />
          </button>
          <button
            type="button"
            aria-label="下一幕"
            onClick={() => goToScene(sceneIndex + 1)}
            disabled={sceneIndex === scenes.length - 1}
          >
            <Icon name="next" />
          </button>
        </div>
        <div className="timeline-track-wrap">
          <div className="timeline-scenes">
            {scenes.map((item, index) => (
              <button
                type="button"
                key={item.label}
                className={index === sceneIndex ? "active" : index < sceneIndex ? "passed" : ""}
                onClick={() => goToScene(index)}
              >
                <span>{index + 1}</span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="timeline-track">
            <span
              style={{
                width: `${((sceneIndex + timelineProgress / 100) / scenes.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="cinema-controls">
        <label>
          <span>关系强度 <b>{connection}%</b></span>
          <input
            type="range"
            min="35"
            max="100"
            value={connection}
            onChange={(event) => setConnection(Number(event.target.value))}
          />
        </label>
        <label>
          <span>分层拆解 <b>{explode}%</b></span>
          <input
            type="range"
            min="0"
            max="72"
            value={explode}
            onChange={(event) => setExplode(Number(event.target.value))}
          />
        </label>
        <label>
          <span>穿透透明 <b>{layerOpacity}%</b></span>
          <input
            type="range"
            min="18"
            max="100"
            value={layerOpacity}
            onChange={(event) => setLayerOpacity(Number(event.target.value))}
          />
        </label>
        <label>
          <span>讲解速度 <b>{pace.toFixed(1)}×</b></span>
          <input
            type="range"
            min="0.7"
            max="1.5"
            step="0.1"
            value={pace}
            onChange={(event) => setPace(Number(event.target.value))}
          />
        </label>
        <div className="cinema-view-controls" aria-label="知识模型视角">
          <button type="button" onClick={() => setView(0, 0)}>正面</button>
          <button type="button" onClick={() => setView(90, 0)}>侧面</button>
          <button type="button" onClick={() => setView(0, 48)}>俯视</button>
          <button
            type="button"
            className={autoOrbit ? "active" : ""}
            onClick={() => setAutoOrbit((value) => !value)}
            aria-pressed={autoOrbit}
          >
            {autoOrbit ? "自动360°" : "手动视角"}
          </button>
        </div>
        <p>拖动模型旋转；拖动中央光点改变聚焦。松手后自动演示继续。</p>
      </div>

      <div className="cinema-knowledge-list" aria-label="本章完整知识点">
        {lesson.keyPoints.map((point, index) => (
          <button
            type="button"
            key={point}
            className={focusPoint === index ? "active" : ""}
            onClick={() => {
              setSelectedPoint(index);
              goToScene(index + 1);
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>
              {point}
              {lesson.keyPointsEn?.[index] && (
                <small>{lesson.keyPointsEn[index]}</small>
              )}
            </p>
          </button>
        ))}
      </div>

      {(sceneIndex === scenes.length - 1 || challengeAnswer !== null) && (
        <div className="cinema-challenge">
          <div className="challenge-heading">
            <span>互动验证</span>
            <strong>{lesson.quiz.question}</strong>
            {lesson.quiz.questionEn && <small>{lesson.quiz.questionEn}</small>}
          </div>
          <div className="challenge-options">
            {lesson.quiz.options.map((option, index) => {
              const answered = challengeAnswer !== null;
              const className = answered
                ? index === lesson.quiz.answer
                  ? "correct"
                  : index === challengeAnswer
                    ? "wrong"
                    : ""
                : "";
              return (
                <button
                  type="button"
                  key={option}
                  className={className}
                  onClick={() => setChallengeAnswer(index)}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  <span>
                    {option}
                    {lesson.quiz.optionsEn?.[index] && (
                      <small>{lesson.quiz.optionsEn[index]}</small>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          {challengeAnswer !== null && (
            <div className={`challenge-result ${selectedCorrect ? "correct" : "wrong"}`}>
              <strong>{selectedCorrect ? "判断正确，可以迁移" : "先看解释，再重新判断"}</strong>
              <p>{lesson.quiz.explanation}</p>
              {lesson.quiz.explanationEn && (
                <small>{lesson.quiz.explanationEn}</small>
              )}
              <button type="button" onClick={() => setChallengeAnswer(null)}>
                重新验证
              </button>
            </div>
          )}
          <div className="transfer-task">
            <span>迁移练习 · Transfer</span>
            <p>{lesson.application}</p>
            {lesson.applicationEn && <small>{lesson.applicationEn}</small>}
            <small>
              高分结构 / High-score structure：概念 Concept → 证据 Evidence →
              解释 Explanation → 意义 Significance
            </small>
          </div>
        </div>
      )}
    </section>
  );
}
