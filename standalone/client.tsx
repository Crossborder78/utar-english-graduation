import { FormEvent, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import LearningDashboard from "../app/learning-dashboard";
import "../app/globals.css";
import "./standalone.css";

type SessionState = {
  authenticated: boolean;
  forcePasswordChange?: boolean;
  username?: string;
};

function Brand() {
  return (
    <div className="auth-brand">
      <svg viewBox="0 0 42 48" aria-hidden="true">
        <path
          d="M7 3v26c0 10 6 16 14 16s14-6 14-16V8l-8 6v15c0 4-2 7-6 7s-6-3-6-7V3Z"
          fill="currentColor"
        />
        <path d="m27 8 8-6v9l-8 6Z" fill="#d92d3a" />
      </svg>
      <div>
        <strong>UTAR 英语语言</strong>
        <span>三年制完整毕业知识驾驶舱</span>
      </div>
    </div>
  );
}

function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          username: String(form.get("username") ?? "").trim(),
          password: String(form.get("password") ?? ""),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "用户名或密码不正确，请重新输入。");
        return;
      }
      onSuccess();
    } catch {
      setError("系统暂时无法登录，请稍后再试。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <Brand />
        <div className="auth-copy">
          <h1>为高分毕业而学</h1>
          <p>
            36门课程、324章中英知识库，配合动态图解、主动回忆、即时测验、论文与答辩训练。
          </p>
        </div>
        <form className="auth-form" onSubmit={submit}>
          <label>
            <span>用户名</span>
            <input
              name="username"
              autoComplete="username"
              placeholder="请输入用户名"
              required
            />
          </label>
          <label>
            <span>密码</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="请输入密码"
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? "正在验证…" : "进入学习系统"}
          </button>
        </form>
        <div className="auth-security">
          <span>✓</span>
          首次登录必须修改初始密码；系统只保存加密摘要。
        </div>
      </section>
      <aside className="auth-visual">
        <div className="auth-map" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="map-center">
            <strong>HIGH SCORE</strong>
            <span>UNDERSTAND · REMEMBER · APPLY</span>
          </div>
          <span className="map-node node-one">语篇分析</span>
          <span className="map-node node-two">毕业论文</span>
          <span className="map-node node-three">公众演讲</span>
          <span className="map-node node-four">工业实习</span>
        </div>
        <blockquote>
          <strong>毕业不是记住答案，</strong>
          <span>而是能用知识解释、写作、演讲和答辩。</span>
        </blockquote>
      </aside>
    </main>
  );
}

function PasswordChangeScreen({ onSuccess }: { onSuccess: () => void }) {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmation = String(form.get("confirmation") ?? "");
    try {
      const response = await fetch("/api/change-password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password, confirmation }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "密码修改失败，请检查后重试。");
        return;
      }
      onSuccess();
    } catch {
      setError("系统暂时无法保存，请稍后再试。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="password-page">
      <section className="password-panel">
        <div className="password-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
          </svg>
        </div>
        <h1>首次登录，请设置新密码</h1>
        <p>修改完成后才能进入324章完整课程内容。新密码不能继续使用初始密码。</p>
        <form className="auth-form" onSubmit={submit}>
          <label>
            <span>新密码</span>
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              minLength={10}
              placeholder="至少10个字符，含字母和数字"
              required
            />
          </label>
          <label>
            <span>再次输入新密码</span>
            <input
              type="password"
              name="confirmation"
              autoComplete="new-password"
              minLength={10}
              placeholder="请再次输入"
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? "正在保存…" : "保存新密码并开始学习"}
          </button>
        </form>
        <ul>
          <li>至少10个字符</li>
          <li>同时包含英文字母和数字</li>
          <li>不要使用生日、学号或姓名</li>
        </ul>
      </section>
    </main>
  );
}

function LoadingScreen() {
  return (
    <main className="standalone-loading" aria-live="polite">
      <div className="loading-mark">U</div>
      <strong>正在打开毕业知识驾驶舱…</strong>
    </main>
  );
}

function App() {
  const [session, setSession] = useState<SessionState | null>(null);

  async function refreshSession() {
    try {
      const response = await fetch("/api/session", { cache: "no-store" });
      const payload = (await response.json()) as SessionState;
      setSession(payload);
    } catch {
      setSession({ authenticated: false });
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((payload: SessionState) => {
        if (active) setSession(payload);
      })
      .catch(() => {
        if (active) setSession({ authenticated: false });
      });
    return () => {
      active = false;
    };
  }, []);

  if (!session) return <LoadingScreen />;
  if (!session.authenticated) {
    return <LoginScreen onSuccess={refreshSession} />;
  }
  if (session.forcePasswordChange) {
    return <PasswordChangeScreen onSuccess={refreshSession} />;
  }
  return <LearningDashboard username={session.username ?? "yizhuoli"} />;
}

createRoot(document.getElementById("root")!).render(<App />);
