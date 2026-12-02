export type AnalyticsEventName =
  | "app_open"
  | "app_backgrounded"
  | "screen_view"
  | "task_generated"
  | "flow_step"
  | "language_selected"
  | "onboarding_completed"
  | "gender_selected"
  | "button_tap"
  | "paywall_viewed"
  | "payment_cancelled"
  | "payment_failed";
export type AnalyticsScreen =
  | "language"
  | "onboarding"
  | "gender"
  | "home"
  | "category"
  | "scenario"
  | "shared_task_error"
  | "games"
  | "tarot"
  | "love_path"
  | "subscription";
type Lang = "ru" | "en" | "hi" | "pt" | "es";

export type AnalyticsAction =
  | "open_menu"
  | "open_tasks"
  | "open_tarot"
  | "open_games"
  | "invite_partner"
  | "mode_solo"
  | "mode_together"
  | "open_love_path"
  | "open_premium"
  | "subscribe_premium"
  | "buy_extra_task";
export type AnalyticsProduct = "premium_subscription" | "extra_task";
export type AnalyticsErrorCode =
  | "invoice_generation_failed"
  | "invoice_request_failed"
  | "telegram_payment_failed"
  | "payment_processing_failed"
  | "payment_validation_failed"
  | "task_generation_timeout"
  | "task_generation_unavailable"
  | "task_rate_limited"
  | "task_limit_exceeded"
  | "task_subscription_required"
  | "task_unauthorized"
  | "task_unknown"
  | "game_limit_reached"
  | "love_path_request_failed";

export type AnalyticsFlowKey = "tasks" | "game" | "tarot" | "love_path";
export type AnalyticsStepKey =
  | "tasks_opened" | "mode_selected" | "category_viewed" | "category_changed"
  | "generation_started" | "generation_succeeded" | "generation_failed"
  | "task_revealed" | "task_shared" | "task_dismissed" | "history_opened" | "access_blocked"
  | "game_selected" | "game_started" | "game_start_blocked" | "game_action_started"
  | "game_result_revealed" | "challenge_resolved" | "game_completed" | "game_restarted"
  | "game_resumed" | "game_exited"
  | "spread_started" | "spread_start_blocked" | "spread_resumed" | "card_revealed"
  | "reflection_opened" | "spread_completed" | "spread_restarted" | "spread_exited"
  | "path_started" | "path_resumed" | "path_step_opened" | "move_selected" | "move_saved"
  | "day_completed" | "finale_opened" | "finale_choice_saved" | "finale_matched"
  | "path_request_failed" | "path_exited";
export type AnalyticsModeKey = "solo" | "together";
export type AnalyticsCategoryKey = "compliments" | "tenderness" | "desire" | "passion" | "hard";
export type AnalyticsGameKey = "pose_ball" | "dice" | "strip" | "tarot" | "love_path";
export type AnalyticsOutcomeKey = "success" | "blocked" | "completed" | "failed" | "exited" | "abandoned";

export interface AnalyticsDetails {
  actionKey?: AnalyticsAction;
  productKey?: AnalyticsProduct;
  attemptId?: string;
  errorCode?: AnalyticsErrorCode;
  flowKey?: AnalyticsFlowKey;
  stepKey?: AnalyticsStepKey;
  modeKey?: AnalyticsModeKey;
  categoryKey?: AnalyticsCategoryKey;
  gameKey?: AnalyticsGameKey;
  outcomeKey?: AnalyticsOutcomeKey;
  stepNumber?: number;
}

let sessionId: string | null = null;
let clickTrackingInstalled = false;

export function getAnalyticsSessionId(): string {
  if (sessionId) return sessionId;
  try {
    const saved = sessionStorage.getItem("touche_analytics_session");
    if (saved && /^[0-9a-f-]{36}$/i.test(saved)) {
      sessionId = saved;
      return saved;
    }
  } catch {}
  sessionId = crypto.randomUUID();
  try {
    sessionStorage.setItem("touche_analytics_session", sessionId);
  } catch {}
  return sessionId;
}

export function createAnalyticsAttemptId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

const CLICK_ACTIONS: Record<string, AnalyticsAction> = {
  "button-open-menu": "open_menu",
  "button-open-tasks": "open_tasks",
  "button-open-tarot": "open_tarot",
  "button-open-games": "open_games",
  "button-home-invite": "invite_partner",
  "button-mode-solo": "mode_solo",
  "button-mode-together": "mode_together",
  "button-open-love-path": "open_love_path",
  "button-open-premium": "open_premium",
  "button-subscribe-premium": "subscribe_premium",
};

export function installAnalyticsClickTracking(): void {
  if (clickTrackingInstalled || typeof document === "undefined") return;
  clickTrackingInstalled = true;
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>("[data-testid]")
      : null;
    const testId = target?.dataset.testid;
    const actionKey = testId ? CLICK_ACTIONS[testId] : undefined;
    if (actionKey) {
      trackAnalyticsEvent("button_tap", undefined, { actionKey });
    }
  }, true);
}

export function trackAnalyticsEvent(
  eventName: AnalyticsEventName,
  screen?: AnalyticsScreen,
  details: AnalyticsDetails = {},
): void {
  const initData = window.Telegram?.WebApp?.initData;
  if (!initData) return;

  const params = new URLSearchParams(window.location.search);
  const utm = {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
  };

  void fetch("/api/couple/intimacy?action=analytics", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-telegram-init-data": initData,
    },
    body: JSON.stringify({
      event_name: eventName,
      session_id: getAnalyticsSessionId(),
      screen,
      action_key: details.actionKey,
      product_key: details.productKey,
      attempt_id: details.attemptId,
      error_code: details.errorCode,
      flow_key: details.flowKey,
      step_key: details.stepKey,
      mode_key: details.modeKey,
      category_key: details.categoryKey,
      game_key: details.gameKey,
      outcome_key: details.outcomeKey,
      step_number: details.stepNumber,
      ...utm,
    }),
    keepalive: true,
  }).catch(() => {});
}

export function trackFlowStep(
  stepKey: AnalyticsStepKey,
  details: Omit<AnalyticsDetails, "stepKey"> & { flowKey: AnalyticsFlowKey; attemptId: string },
): void {
  trackAnalyticsEvent("flow_step", undefined, { ...details, stepKey });
}

export function saveLanguagePreference(lang: Lang): void {
  const telegram = window.Telegram?.WebApp;
  if (!telegram?.initData) return;

  void fetch("/api/couple/intimacy?action=language", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-telegram-init-data": telegram.initData,
    },
    body: JSON.stringify({ lang }),
    keepalive: true,
  }).catch(() => {});
}
