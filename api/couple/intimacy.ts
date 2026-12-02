import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { validateTelegramInitData } from "./_auth.js";
import { appDate } from "../limits.js";
import { handleFeatureTrial } from "./_feature-trial.js";
import { handleLovePath } from "./_love-path.js";
import { handleNewFeaturesBroadcast } from "./_new-features-broadcast.js";

const sb = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const BOT = process.env.BOT_TOKEN!;
const APP_URL = (process.env.APP_URL ?? "").replace(/\/$/, "");
const LANGS = new Set(["ru", "en", "hi", "pt", "es"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PAYMENT_ATTEMPT = /^(?:[0-9a-f]{24}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;
const ANALYTICS_EVENTS = new Set([
  "app_open",
  "app_backgrounded",
  "screen_view",
  "task_generated",
  "flow_step",
  "language_selected",
  "onboarding_completed",
  "gender_selected",
  "button_tap",
  "paywall_viewed",
  "payment_cancelled",
  "payment_failed",
]);
const ANALYTICS_SCREENS = new Set([
  "language",
  "onboarding",
  "gender",
  "home",
  "category",
  "scenario",
  "shared_task_error",
  "games",
  "tarot",
  "love_path",
  "subscription",
]);
const ANALYTICS_ACTIONS = new Set([
  "open_menu",
  "open_tasks",
  "open_tarot",
  "open_games",
  "invite_partner",
  "mode_solo",
  "mode_together",
  "open_love_path",
  "open_premium",
  "subscribe_premium",
  "buy_extra_task",
]);
const ANALYTICS_PRODUCTS = new Set(["premium_subscription", "extra_task"]);
const ANALYTICS_ERROR_CODES = new Set([
  "invoice_generation_failed",
  "invoice_request_failed",
  "telegram_payment_failed",
  "payment_processing_failed",
  "payment_validation_failed",
  "task_generation_timeout",
  "task_generation_unavailable",
  "task_rate_limited",
  "task_limit_exceeded",
  "task_subscription_required",
  "task_unauthorized",
  "task_unknown",
  "game_limit_reached",
  "love_path_request_failed",
]);
const ANALYTICS_FLOWS = new Set(["tasks", "game", "tarot", "love_path"]);
const ANALYTICS_FLOW_STEPS = new Set([
  "tasks_opened",
  "mode_selected",
  "category_viewed",
  "category_changed",
  "generation_started",
  "generation_succeeded",
  "generation_failed",
  "task_revealed",
  "task_shared",
  "task_dismissed",
  "history_opened",
  "access_blocked",
  "game_selected",
  "game_started",
  "game_start_blocked",
  "game_action_started",
  "game_result_revealed",
  "challenge_resolved",
  "game_completed",
  "game_restarted",
  "game_resumed",
  "game_exited",
  "spread_started",
  "spread_start_blocked",
  "spread_resumed",
  "card_revealed",
  "reflection_opened",
  "spread_completed",
  "spread_restarted",
  "spread_exited",
  "path_started",
  "path_resumed",
  "path_step_opened",
  "move_selected",
  "move_saved",
  "day_completed",
  "finale_opened",
  "finale_choice_saved",
  "finale_matched",
  "path_request_failed",
  "path_exited",
]);
const ANALYTICS_MODES = new Set(["solo", "together"]);
const ANALYTICS_CATEGORIES = new Set(["compliments", "tenderness", "desire", "passion", "hard"]);
const ANALYTICS_GAMES = new Set(["pose_ball", "dice", "strip", "tarot", "love_path"]);
const ANALYTICS_OUTCOMES = new Set(["success", "blocked", "completed", "failed", "exited", "abandoned"]);

function safeAnalyticsUtm(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && /^[a-zA-Z0-9_.-]{1,80}$/.test(trimmed) ? trimmed : null;
}

function classifyAnalyticsSource(startParam: string | null): string {
  if (!startParam) return "direct";
  if (/^invite_[1-9][0-9]*$/.test(startParam)) return "telegram_invite";
  if (/^ref_[1-9][0-9]*$/.test(startParam)) return "telegram_referral";
  return "telegram_startapp";
}

type Couple = {
  id: string;
  user_a_id: number;
  user_b_id: number;
  streak_days: number;
  last_active_date: string | null;
};

function levelForScore(score: number): number {
  if (score >= 2500) return 6;
  if (score >= 1500) return 5;
  if (score >= 1000) return 4;
  if (score >= 600) return 3;
  if (score >= 300) return 2;
  if (score >= 100) return 1;
  return 0;
}

function safeLang(value: unknown): string {
  const lang = String(value ?? "en");
  return LANGS.has(lang) ? lang : "en";
}

function appUrlWith(params: Record<string, string>): string | null {
  if (!APP_URL) return null;
  try {
    const url = new URL(APP_URL);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    return url.toString();
  } catch {
    return null;
  }
}

async function sendBotMessage(coupleId: string, chatId: number, lang: string, kind: "task_waiting" | "task_done" | "scenario_waiting" | "scenario_done", url?: string | null): Promise<boolean> {
  if (!BOT) return false;
  const { data: preference, error: preferenceError } = await sb
    .from("couple_member_preferences")
    .select("telegram_notifications_enabled")
    .eq("couple_id", coupleId)
    .eq("user_id", chatId)
    .maybeSingle();
  if (preferenceError || preference?.telegram_notifications_enabled !== true) return false;
  const copy: Record<string, Record<typeof kind, { text: string; button: string }>> = {
    ru: {
      task_waiting: { text: "Партнёр отметил наше задание. Теперь твоя очередь — подтвердите его вместе в Touché.", button: "Открыть наше задание" },
      task_done: { text: "Вы подтвердили общее задание в Touché.", button: "Открыть Touché" },
      scenario_waiting: { text: "Партнёр завершил свою роль в сценарии. Теперь твоя очередь.", button: "Продолжить сценарий" },
      scenario_done: { text: "Вы подтвердили завершение сценария в Touché.", button: "Открыть Touché" },
    },
    en: {
      task_waiting: { text: "Your partner marked your shared task. It’s your turn to confirm it together in Touché.", button: "Open our task" },
      task_done: { text: "You confirmed your shared task in Touché.", button: "Open Touché" },
      scenario_waiting: { text: "Your partner finished their scenario role. It’s your turn.", button: "Continue scenario" },
      scenario_done: { text: "You confirmed your scenario in Touché.", button: "Open Touché" },
    },
    hi: {
      task_waiting: { text: "आपके साथी ने साझा कार्य पूरा किया। अब Touché में आपकी बारी है।", button: "हमारा कार्य खोलें" },
      task_done: { text: "आपने Touché में साझा कार्य की पुष्टि की।", button: "Touché खोलें" },
      scenario_waiting: { text: "आपके साथी ने अपनी भूमिका पूरी की। अब आपकी बारी है।", button: "दृश्य जारी रखें" },
      scenario_done: { text: "आपने Touché में दृश्य पूरा होने की पुष्टि की।", button: "Touché खोलें" },
    },
    pt: {
      task_waiting: { text: "Seu parceiro confirmou a tarefa compartilhada. Agora é sua vez no Touché.", button: "Abrir nossa tarefa" },
      task_done: { text: "Vocês confirmaram a tarefa compartilhada no Touché.", button: "Abrir Touché" },
      scenario_waiting: { text: "Seu parceiro terminou o papel dele. Agora é sua vez.", button: "Continuar cenário" },
      scenario_done: { text: "Vocês confirmaram o cenário no Touché.", button: "Abrir Touché" },
    },
    es: {
      task_waiting: { text: "Tu pareja confirmó la tarea compartida. Ahora te toca en Touché.", button: "Abrir nuestra tarea" },
      task_done: { text: "Confirmaron la tarea compartida en Touché.", button: "Abrir Touché" },
      scenario_waiting: { text: "Tu pareja terminó su papel. Ahora te toca a ti.", button: "Continuar escenario" },
      scenario_done: { text: "Confirmaron el escenario en Touché.", button: "Abrir Touché" },
    },
  };
  const message = (copy[lang] ?? copy.en)[kind];
  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message.text,
        reply_markup: url ? { inline_keyboard: [[{ text: message.button, web_app: { url } }]] } : undefined,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

const MAX_WISH_IMAGE_BYTES = 1_500_000;
const WISH_IMAGE_PREFIX = "data:image/jpeg;base64,";

function parseWishImage(value: unknown): Uint8Array | null {
  if (typeof value !== "string" || !value.startsWith(WISH_IMAGE_PREFIX)) return null;
  const encoded = value.slice(WISH_IMAGE_PREFIX.length);
  if (encoded.length < 16 || encoded.length > Math.ceil(MAX_WISH_IMAGE_BYTES * 4 / 3) + 4) return null;
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/u.test(encoded)) return null;
  const bytes = Buffer.from(encoded, "base64");
  if (bytes.length > MAX_WISH_IMAGE_BYTES || bytes.length < 4) return null;
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return null;
  return Uint8Array.from(bytes);
}

async function sendWishCardImage(chatId: number, lang: string, image: Uint8Array): Promise<boolean> {
  if (!BOT) return false;
  const copy: Record<string, { caption: string; button: string }> = {
    ru: { caption: "Партнёр отправил вам карточку желания в Touché.", button: "Открыть дневник желаний" },
    en: { caption: "Your partner sent you a Wish Card in Touché.", button: "Open Wish Diary" },
    hi: { caption: "आपके साथी ने Touché में आपको इच्छा कार्ड भेजा है।", button: "इच्छा डायरी खोलें" },
    pt: { caption: "Seu parceiro enviou um Cartão de Desejo pelo Touché.", button: "Abrir Diário de Desejos" },
    es: { caption: "Tu pareja te envió una Tarjeta de Deseo en Touché.", button: "Abrir Diario de Deseos" },
  };
  const message = copy[lang] ?? copy.en;
  const url = appUrlWith({ wish_map: "1" });
  const form = new FormData();
  form.append("chat_id", String(chatId));
  form.append("photo", new Blob([Uint8Array.from(image)], { type: "image/jpeg" }), "touche-wish.jpg");
  form.append("caption", message.caption);
  if (url) {
    form.append("reply_markup", JSON.stringify({
      inline_keyboard: [[{ text: message.button, web_app: { url } }]],
    }));
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT}/sendPhoto`, {
      method: "POST",
      body: form,
    });
    const result = await response.json().catch(() => null) as { ok?: unknown } | null;
    return response.ok && result?.ok === true;
  } catch {
    return false;
  }
}

async function handleGetPreferences(couple: Couple, userId: number) {
  const { data, error } = await sb
    .from("couple_member_preferences")
    .select("telegram_notifications_enabled")
    .eq("couple_id", couple.id)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return { ok: true, telegramNotificationsEnabled: data?.telegram_notifications_enabled === true };
}

async function handleUpdatePreferences(couple: Couple, userId: number, body: Record<string, unknown>) {
  if (typeof body.telegram_notifications_enabled !== "boolean") {
    return { status: 400, body: { error: "invalid_notification_preference" } };
  }
  const { error } = await sb.from("couple_member_preferences").upsert({
    couple_id: couple.id,
    user_id: userId,
    telegram_notifications_enabled: body.telegram_notifications_enabled,
    updated_at: new Date().toISOString(),
  }, { onConflict: "couple_id,user_id" });
  if (error) throw error;
  return { status: 200, body: { ok: true, telegramNotificationsEnabled: body.telegram_notifications_enabled } };
}

const WISH_HEART_THRESHOLD = 20;
const TASK_CHECKIN_DELAY_MS = 24 * 60 * 60 * 1000;

function isWishMapSchemaMissing(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const details = error as { code?: unknown; message?: unknown; details?: unknown; hint?: unknown };
  const code = String(details.code ?? "");
  const text = [details.message, details.details, details.hint].map((value) => String(value ?? "")).join(" ");
  const missingSchemaCodes = new Set(["42P01", "PGRST202", "PGRST205", "42883"]);
  return missingSchemaCodes.has(code)
    && /wish_map_[a-z_]+|submit_wish_map_task_attestation|generated_tasks/iu.test(text);
}

function getWishMapDiagnosticCode(error: unknown): string {
  if (!error || typeof error !== "object") return "unclassified";
  const details = error as { code?: unknown; message?: unknown; details?: unknown; hint?: unknown };
  const code = String(details.code ?? "");
  if (!/^[A-Z0-9_]{1,24}$/iu.test(code)) return "unclassified";
  if (code !== "42703" && code !== "PGRST204") return code;

  const text = [details.message, details.details, details.hint].map((value) => String(value ?? "")).join(" ");
  const postgresColumn = text.match(/column\s+["']?([a-z_][a-z0-9_$]*(?:\.[a-z_][a-z0-9_$]*)?)["']?\s+does not exist/iu);
  const postgrestColumn = text.match(/could not find the '([a-z_][a-z0-9_$]*)' column of '([a-z_][a-z0-9_$]*)'/iu);
  const column = postgresColumn?.[1] ?? (postgrestColumn ? `${postgrestColumn[2]}.${postgrestColumn[1]}` : null);
  return column ? `${code}:${column}` : code;
}

async function handleWishMap(couple: Couple, userId: number) {
  const cutoff = new Date(Date.now() - TASK_CHECKIN_DELAY_MS).toISOString();
  const [heartResult, cardResult, taskResult] = await Promise.all([
    sb.from("wish_map_hearts").select("couple_id", { count: "exact", head: true }).eq("couple_id", couple.id).eq("user_id", userId),
    sb.from("wish_map_cards")
      .select("id,couple_id,sender_user_id,recipient_user_id,milestone,wish_text,status,created_at")
      .eq("couple_id", couple.id)
      .or(`sender_user_id.eq.${userId},recipient_user_id.eq.${userId}`)
      .order("created_at", { ascending: false })
      .limit(1000),
    sb.from("generated_tasks")
      .select("id,category,task_text,created_at")
      .eq("couple_id", couple.id)
      .eq("mode", "together")
      .lte("created_at", cutoff)
      .order("created_at", { ascending: false })
      .limit(100),
  ]);
  if (heartResult.error || cardResult.error || taskResult.error) {
    throw heartResult.error ?? cardResult.error ?? taskResult.error;
  }

  const tasks = taskResult.data ?? [];
  const taskIds = tasks.map((task) => task.id);
  let attestedIds = new Set<string>();
  if (taskIds.length > 0) {
    const { data, error } = await sb.from("wish_map_task_attestations")
      .select("generated_task_id")
      .eq("couple_id", couple.id)
      .eq("evaluator_user_id", userId)
      .in("generated_task_id", taskIds);
    if (error) throw error;
    attestedIds = new Set((data ?? []).map((row) => String(row.generated_task_id)));
  }

  const cards = cardResult.data ?? [];
  const sent = cards.filter((card) => Number(card.sender_user_id) === userId);
  const received = cards.filter((card) => Number(card.recipient_user_id) === userId);
  const hearts = Number(heartResult.count ?? 0);
  const unlockedMilestones = Math.floor(hearts / WISH_HEART_THRESHOLD);
  const usedMilestones = new Set(sent.map((card) => Number(card.milestone)));
  let nextMilestone: number | null = null;
  for (let candidate = 1; candidate <= unlockedMilestones; candidate += 1) {
    if (!usedMilestones.has(candidate * WISH_HEART_THRESHOLD)) {
      nextMilestone = candidate * WISH_HEART_THRESHOLD;
      break;
    }
  }

  return {
    hearts,
    threshold: WISH_HEART_THRESHOLD,
    availableWishes: Math.max(0, unlockedMilestones - usedMilestones.size),
    nextMilestone,
    dueTasks: tasks
      .filter((task) => !attestedIds.has(String(task.id)))
      .slice(0, 12)
      .map((task) => ({
        taskId: String(task.id),
        category: String(task.category),
        task: String(task.task_text),
        createdAt: String(task.created_at),
      })),
    sentWishes: sent.slice(0, 20).map((card) => ({
      id: String(card.id),
      text: String(card.wish_text),
      status: card.status,
      createdAt: String(card.created_at),
      milestone: Number(card.milestone),
    })),
    receivedWishes: received.slice(0, 20).map((card) => ({
      id: String(card.id),
      text: String(card.wish_text),
      status: card.status,
      createdAt: String(card.created_at),
    })),
  };
}

async function handleWishTaskAttestation(couple: Couple, userId: number, body: Record<string, unknown>) {
  const taskId = String(body.task_id ?? "");
  const partnerCompleted = body.partner_completed;
  if (!UUID.test(taskId) || typeof partnerCompleted !== "boolean") {
    return { status: 400, body: { error: "invalid_task_attestation" } };
  }

  const { data: task, error: taskError } = await sb.from("generated_tasks")
    .select("id,created_at")
    .eq("id", taskId)
    .eq("couple_id", couple.id)
    .eq("mode", "together")
    .maybeSingle();
  if (taskError) throw taskError;
  if (!task) return { status: 404, body: { error: "shared_task_not_found" } };
  if (Date.now() - new Date(task.created_at).getTime() < TASK_CHECKIN_DELAY_MS) {
    return { status: 409, body: { error: "task_checkin_not_due" } };
  }

  const { data, error } = await sb.rpc("submit_wish_map_task_attestation", {
    p_task_id: taskId,
    p_user_id: userId,
    p_partner_completed: partnerCompleted,
  });
  if (error) throw error;
  return {
    status: 200,
    body: {
      ok: true,
      heartAdded: data?.heartAdded === true,
      alreadySubmitted: data?.alreadySubmitted === true,
    },
  };
}

async function handleCreateWish(couple: Couple, userId: number, body: Record<string, unknown>) {
  const wishId = String(body.wish_id ?? "");
  const milestone = Number(body.milestone);
  if (!UUID.test(wishId) || !Number.isSafeInteger(milestone) || milestone < WISH_HEART_THRESHOLD || milestone % WISH_HEART_THRESHOLD !== 0) {
    return { status: 400, body: { error: "invalid_wish_request" } };
  }

  const rawText = typeof body.wish_text === "string" ? body.wish_text : "";
  const wishText = rawText.replace(/[\u0000-\u001f\u007f]/gu, " ").replace(/\s+/gu, " ").trim();
  if (!wishText || wishText.length > 280) {
    return { status: 400, body: { error: "invalid_wish_text" } };
  }
  const wishImage = parseWishImage(body.wish_image);
  if (!wishImage) return { status: 400, body: { error: "invalid_wish_image" } };

  const [
    { count, error: heartError },
    { data: existingCards, error: cardsError },
    { data: existingRequest, error: requestError },
  ] = await Promise.all([
    sb.from("wish_map_hearts").select("couple_id", { count: "exact", head: true }).eq("couple_id", couple.id).eq("user_id", userId),
    sb.from("wish_map_cards").select("milestone").eq("couple_id", couple.id).eq("sender_user_id", userId),
    sb.from("wish_map_cards").select("id,milestone,wish_text").eq("id", wishId).eq("couple_id", couple.id).eq("sender_user_id", userId).maybeSingle(),
  ]);
  if (heartError || cardsError || requestError) throw heartError ?? cardsError ?? requestError;

  if (existingRequest) {
    if (Number(existingRequest.milestone) !== milestone || String(existingRequest.wish_text) !== wishText) {
      return { status: 409, body: { error: "wish_request_id_reused" } };
    }
    return { status: 200, body: { ok: true, wishId: existingRequest.id, notified: false, alreadyCreated: true } };
  }

  const unlocked = Math.floor(Number(count ?? 0) / WISH_HEART_THRESHOLD);
  const used = new Set((existingCards ?? []).map((card) => Number(card.milestone)));
  const milestoneIndex = milestone / WISH_HEART_THRESHOLD;
  if (milestoneIndex > unlocked) return { status: 403, body: { error: "wish_card_not_unlocked" } };
  if (used.has(milestone)) return { status: 409, body: { error: "wish_milestone_already_used" } };

  const partnerId = couple.user_a_id === userId ? couple.user_b_id : couple.user_a_id;
  const { data: card, error: insertError } = await sb.from("wish_map_cards")
    .insert({
      id: wishId,
      couple_id: couple.id,
      sender_user_id: userId,
      recipient_user_id: partnerId,
      milestone,
      wish_text: wishText,
    })
    .select("id,milestone,wish_text")
    .single();
  if (insertError?.code === "23505") {
    const { data: existing, error: existingError } = await sb.from("wish_map_cards")
      .select("id,milestone,wish_text")
      .eq("id", wishId)
      .eq("couple_id", couple.id)
      .eq("sender_user_id", userId)
      .maybeSingle();
    if (existingError) throw existingError;
    if (existing && Number(existing.milestone) === milestone && String(existing.wish_text) === wishText) {
      return { status: 200, body: { ok: true, wishId: existing.id, notified: false, alreadyCreated: true } };
    }
    return { status: 409, body: { error: "wish_milestone_already_used" } };
  }
  if (insertError) throw insertError;

  const notified = await sendWishCardImage(partnerId, safeLang(body.lang), wishImage);
  return { status: 200, body: { ok: true, wishId: card.id, notified } };
}

async function handleResendWishImage(couple: Couple, userId: number, body: Record<string, unknown>) {
  const wishId = String(body.wish_id ?? "");
  if (!UUID.test(wishId)) return { status: 400, body: { error: "invalid_wish_id" } };
  const wishImage = parseWishImage(body.wish_image);
  if (!wishImage) return { status: 400, body: { error: "invalid_wish_image" } };

  const { data: wish, error } = await sb.from("wish_map_cards")
    .select("id,recipient_user_id")
    .eq("id", wishId)
    .eq("couple_id", couple.id)
    .eq("sender_user_id", userId)
    .maybeSingle();
  if (error) throw error;
  if (!wish) return { status: 404, body: { error: "wish_card_not_found" } };

  const notified = await sendWishCardImage(Number(wish.recipient_user_id), safeLang(body.lang), wishImage);
  return { status: 200, body: { ok: true, wishId: wish.id, notified } };
}

async function handleRespondToWish(couple: Couple, userId: number, body: Record<string, unknown>) {
  const wishId = String(body.wish_id ?? "");
  const response = String(body.response ?? "");
  const statusMap: Record<string, string> = { accept: "accepted", adjust: "adjust", not_now: "not_now" };
  if (!UUID.test(wishId) || !statusMap[response]) {
    return { status: 400, body: { error: "invalid_wish_response" } };
  }

  const { data, error } = await sb.from("wish_map_cards")
    .update({ status: statusMap[response], responded_at: new Date().toISOString() })
    .eq("id", wishId)
    .eq("couple_id", couple.id)
    .eq("recipient_user_id", userId)
    .eq("status", "pending")
    .select("id,status")
    .maybeSingle();
  if (error) throw error;
  if (data) return { status: 200, body: { ok: true, status: data.status } };

  const { data: current, error: readError } = await sb.from("wish_map_cards")
    .select("status")
    .eq("id", wishId)
    .eq("couple_id", couple.id)
    .eq("recipient_user_id", userId)
    .maybeSingle();
  if (readError) throw readError;
  return current
    ? { status: 200, body: { ok: true, status: current.status, alreadyResponded: true } }
    : { status: 404, body: { error: "wish_card_not_found" } };
}

async function getCouple(userId: number): Promise<Couple | null> {
  const { data, error } = await sb
    .from("couples")
    .select("id,user_a_id,user_b_id,streak_days,last_active_date")
    .or(`user_a_id.eq.${userId},user_b_id.eq.${userId}`)
    .maybeSingle();
  if (error) throw error;
  return data as Couple | null;
}

async function getSharedTask(couple: Couple, userId: number, taskId: string) {
  const { data: task, error } = await sb
    .from("generated_tasks")
    .select("id,couple_id,user_id,category,task_text,completed_at,created_at,mode")
    .eq("id", taskId)
    .eq("couple_id", couple.id)
    .eq("mode", "together")
    .maybeSingle();
  if (error) throw error;
  if (!task) return null;

  const { data: completions, error: completionError } = await sb
    .from("shared_task_completions")
    .select("user_id")
    .eq("generated_task_id", task.id)
    .eq("couple_id", couple.id);
  if (completionError) throw completionError;

  const completedBy = new Set((completions ?? []).map((row) => Number(row.user_id)));
  const partnerId = couple.user_a_id === userId ? couple.user_b_id : couple.user_a_id;
  const state = task.completed_at
    ? "completed"
    : completedBy.has(userId)
      ? "waiting_for_partner"
      : completedBy.has(partnerId)
        ? "your_turn"
        : "ready";
  return {
    taskId: task.id,
    coupleId: couple.id,
    category: task.category,
    task: task.task_text,
    createdAt: task.created_at,
    completedAt: task.completed_at,
    myCompleted: completedBy.has(userId),
    partnerCompleted: completedBy.has(partnerId),
    partnerId,
    state,
  };
}

async function handleStats(couple: Couple, userId: number) {
  const today = appDate();
  const [{ data: current }, { count: tasksToday, error: todayError }, { count: totalTasks, error: totalError }, { data: todayHistory, error: historyError }, { data: recentActions, error: actionsError }, { data: latestTask, error: taskError }] = await Promise.all([
    sb.from("couples").select("intimacy_score,streak_days,last_active_date").eq("id", couple.id).maybeSingle(),
    sb.from("couple_actions").select("id", { count: "exact", head: true }).eq("couple_id", couple.id).eq("completed_by", "both").gte("completed_at", `${today}T00:00:00`),
    sb.from("couple_actions").select("id", { count: "exact", head: true }).eq("couple_id", couple.id).eq("completed_by", "both"),
    sb.from("intimacy_history").select("points_gained,points_lost").eq("couple_id", couple.id).eq("date", today).maybeSingle(),
    sb.from("couple_actions").select("category,points,completed_at").eq("couple_id", couple.id).eq("completed_by", "both").order("completed_at", { ascending: false }).limit(3),
    sb.from("generated_tasks").select("id,category,completed_at,created_at").eq("couple_id", couple.id).eq("mode", "together").order("created_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  if (todayError || totalError || historyError || actionsError || taskError) {
    throw todayError ?? totalError ?? historyError ?? actionsError ?? taskError;
  }
  if (!current) return null;

  let latestSharedTask = null;
  if (latestTask) {
    const details = await getSharedTask(couple, userId, latestTask.id);
    if (details) {
      latestSharedTask = details;
    }
  }

  const score = Number(current.intimacy_score ?? 0);
  return {
    score,
    level: levelForScore(score),
    streakDays: Number(current.streak_days ?? 0),
    lastActive: current.last_active_date,
    tasksToday: tasksToday ?? 0,
    totalTasks: totalTasks ?? 0,
    pointsGained: Number(todayHistory?.points_gained ?? 0),
    pointsLost: Number(todayHistory?.points_lost ?? 0),
    coupleId: couple.id,
    latestSharedTask,
    recentActions: recentActions ?? [],
  };
}

async function handleHistory(coupleId: string) {
  const ago = new Date();
  ago.setDate(ago.getDate() - 30);
  const { data, error } = await sb
    .from("intimacy_history")
    .select("date,points_gained,points_lost,total_score,tasks_completed")
    .eq("couple_id", coupleId)
    .gte("date", appDate(ago))
    .order("date", { ascending: true });
  if (error) throw error;
  return { history: data ?? [] };
}

async function handleCompleteTask(couple: Couple, userId: number, body: Record<string, unknown>) {
  const taskId = String(body.task_id ?? "");
  if (!UUID.test(taskId)) return { status: 400, body: { error: "invalid_task_id" } };
  const { data: task, error: taskError } = await sb
    .from("generated_tasks")
    .select("id,couple_id,mode")
    .eq("id", taskId)
    .eq("couple_id", couple.id)
    .eq("mode", "together")
    .maybeSingle();
  if (taskError) throw taskError;
  if (!task) return { status: 404, body: { error: "shared_task_not_found" } };

  const { data, error } = await sb.rpc("complete_shared_generated_task", {
    p_task_id: taskId,
    p_user_id: userId,
    p_date: appDate(),
  });
  if (error) throw error;

  const result = data ?? {};
  const lang = safeLang(body.lang);
  if (result.state === "waiting_for_partner" && result.already_confirmed !== true) {
    const partnerId = couple.user_a_id === userId ? couple.user_b_id : couple.user_a_id;
    const url = appUrlWith({ shared_task: taskId });
    result.partnerNotified = await sendBotMessage(couple.id, partnerId, lang, "task_waiting", url);
  } else if (result.state === "completed" && result.already_completed !== true) {
    const url = appUrlWith({});
    const [aNotified, bNotified] = await Promise.all([
      sendBotMessage(couple.id, couple.user_a_id, lang, "task_done", url),
      sendBotMessage(couple.id, couple.user_b_id, lang, "task_done", url),
    ]);
    result.notificationsSent = Number(aNotified) + Number(bNotified);
  }

  return { status: 200, body: result };
}

async function handleCompleteScenario(couple: Couple, userId: number, body: Record<string, unknown>) {
  const sessionId = String(body.session_id ?? "");
  if (!UUID.test(sessionId)) return { status: 400, body: { error: "invalid_session_id" } };
  const { data: session, error: sessionError } = await sb
    .from("scenario_sessions")
    .select("id,couple_id,pulled_by")
    .eq("id", sessionId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (sessionError) throw sessionError;
  if (!session) return { status: 404, body: { error: "scenario_not_found" } };

  const { data, error } = await sb.rpc("complete_shared_scenario", {
    p_session_id: sessionId,
    p_user_id: userId,
    p_date: appDate(),
  });
  if (error) throw error;
  const result = data ?? {};
  const lang = safeLang(body.lang);

  if (result.state === "waiting_for_partner" && result.already_confirmed !== true) {
    const url = appUrlWith({ scenario: sessionId, role: String(result.partnerRole ?? "b") });
    result.partnerNotified = await sendBotMessage(couple.id, Number(result.partnerId), lang, "scenario_waiting", url);
  } else if (result.state === "completed" && result.already_completed !== true) {
    const url = appUrlWith({ scenario: sessionId, role: "a" });
    const [aNotified, bNotified] = await Promise.all([
      sendBotMessage(couple.id, couple.user_a_id, lang, "scenario_done", url),
      sendBotMessage(couple.id, couple.user_b_id, lang, "scenario_done", url),
    ]);
    result.notificationsSent = Number(aNotified) + Number(bNotified);
  }

  return { status: 200, body: result };
}

async function handleSubmitScenarioFeedback(couple: Couple, userId: number, body: Record<string, unknown>) {
  const sessionId = String(body.session_id ?? "");
  if (!UUID.test(sessionId)) return { status: 400, body: { error: "invalid_session_id" } };

  const skip = body.skip === true;
  const hasRating = body.rating !== undefined && body.rating !== null;
  const rating = hasRating && typeof body.rating === "number" ? body.rating : null;
  if (skip ? hasRating : !Number.isInteger(rating) || (rating as number) < 1 || (rating as number) > 5) {
    return { status: 400, body: { error: "invalid_scenario_feedback" } };
  }

  const { data: session, error: sessionError } = await sb
    .from("scenario_sessions")
    .select("id,couple_id,completed_at,resonance_eligible")
    .eq("id", sessionId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (sessionError) throw sessionError;
  if (!session) return { status: 404, body: { error: "scenario_not_found" } };
  if (!session.resonance_eligible || !session.completed_at) {
    return { status: 409, body: { error: "scenario_feedback_not_available" } };
  }

  const { data, error } = await sb.rpc("submit_scenario_resonance", {
    p_session_id: sessionId,
    p_user_id: userId,
    p_rating: skip ? null : rating,
    p_skip: skip,
    p_date: appDate(),
  });
  if (error) throw error;
  return { status: 200, body: data ?? { ok: true } };
}

async function handleGetScenario(couple: Couple, userId: number, sessionId: string) {
  if (!UUID.test(sessionId)) return { status: 400, body: { error: "invalid_session_id" } };
  const { data: session, error } = await sb
    .from("scenario_sessions")
    .select("id,pulled_by,status_a,status_b,completed_at,resonance_eligible,resonance_feedback_processed_at")
    .eq("id", sessionId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (error) throw error;
  if (!session) return { status: 404, body: { error: "scenario_not_found" } };

  const { data: ownFeedback, error: feedbackError } = await sb
    .from("scenario_resonance_feedback")
    .select("session_id")
    .eq("session_id", sessionId)
    .eq("user_id", userId)
    .maybeSingle();
  if (feedbackError) throw feedbackError;

  const isRoleA = Number(session.pulled_by) === userId;
  const myCompleted = (isRoleA ? session.status_a : session.status_b) === "completed";
  const partnerCompleted = (isRoleA ? session.status_b : session.status_a) === "completed";
  const state = session.completed_at
    ? "completed"
    : myCompleted
      ? "waiting_for_partner"
      : partnerCompleted
        ? "your_turn"
        : "ready";
  return {
    status: 200,
    body: {
      ok: true,
      sessionId,
      state,
      myCompleted,
      partnerCompleted,
      completedAt: session.completed_at,
      feedbackEnabled: session.resonance_eligible === true,
      myFeedbackSubmitted: !!ownFeedback,
      feedbackResolved: !!session.resonance_feedback_processed_at,
    },
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-telegram-init-data");
  if (req.method === "OPTIONS") return res.status(204).end();

  const action = String(req.query.action ?? "");
  if (action === "broadcast") return handleNewFeaturesBroadcast(req, res);

  const user = validateTelegramInitData(req.headers["x-telegram-init-data"] as string, BOT);
  if (!user) return res.status(401).json({ error: "unauthorized" });

  if (req.method === "POST" && action === "feature_usage") {
    const result = await handleFeatureTrial(sb, user.id, req.body);
    return res.status(result.status).json(result.body);
  }

  if (req.method === "POST" && action === "language") {
    const body = req.body && typeof req.body === "object"
      ? req.body as Record<string, unknown>
      : {};
    const lang = typeof body.lang === "string" ? body.lang : "";
    if (!LANGS.has(lang)) return res.status(400).json({ error: "invalid_language" });

    const { error } = await sb.from("touche_user_languages").upsert({
      user_id: user.id,
      lang,
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id" });
    if (error) {
      console.error("Language preference write failed:", error.code);
      return res.status(500).json({ error: "language_write_failed" });
    }
    return res.status(204).end();
  }

  if (req.method === "POST" && action === "analytics") {
    const body = req.body && typeof req.body === "object"
      ? req.body as Record<string, unknown>
      : {};
    const eventName = typeof body.event_name === "string" ? body.event_name : "";
    const sessionId = typeof body.session_id === "string" ? body.session_id : "";
    if (!ANALYTICS_EVENTS.has(eventName)) return res.status(400).json({ error: "invalid_event" });
    if (!UUID.test(sessionId)) return res.status(400).json({ error: "invalid_session" });
    const screen = typeof body.screen === "string" && ANALYTICS_SCREENS.has(body.screen)
      ? body.screen
      : null;
    if (eventName === "screen_view" && !screen) {
      return res.status(400).json({ error: "invalid_screen" });
    }
    const actionKey = typeof body.action_key === "string" && ANALYTICS_ACTIONS.has(body.action_key)
      ? body.action_key
      : null;
    const productKey = typeof body.product_key === "string" && ANALYTICS_PRODUCTS.has(body.product_key)
      ? body.product_key
      : null;
    const attemptId = typeof body.attempt_id === "string" && PAYMENT_ATTEMPT.test(body.attempt_id)
      ? body.attempt_id
      : null;
    const errorCode = typeof body.error_code === "string" && ANALYTICS_ERROR_CODES.has(body.error_code)
      ? body.error_code
      : null;
    const flowKey = typeof body.flow_key === "string" && ANALYTICS_FLOWS.has(body.flow_key)
      ? body.flow_key
      : null;
    const stepKey = typeof body.step_key === "string" && ANALYTICS_FLOW_STEPS.has(body.step_key)
      ? body.step_key
      : null;
    const modeKey = typeof body.mode_key === "string" && ANALYTICS_MODES.has(body.mode_key)
      ? body.mode_key
      : null;
    const categoryKey = typeof body.category_key === "string" && ANALYTICS_CATEGORIES.has(body.category_key)
      ? body.category_key
      : null;
    const gameKey = typeof body.game_key === "string" && ANALYTICS_GAMES.has(body.game_key)
      ? body.game_key
      : null;
    const outcomeKey = typeof body.outcome_key === "string" && ANALYTICS_OUTCOMES.has(body.outcome_key)
      ? body.outcome_key
      : null;
    const stepNumber = Number.isInteger(body.step_number) && Number(body.step_number) >= 1 && Number(body.step_number) <= 99
      ? Number(body.step_number)
      : null;
    if (eventName === "button_tap" && !actionKey) {
      return res.status(400).json({ error: "invalid_action" });
    }
    if (["payment_started", "payment_cancelled", "payment_failed"].includes(eventName)
      && (!productKey || !attemptId)) {
      return res.status(400).json({ error: "invalid_payment_event" });
    }
    if (eventName === "payment_failed" && !errorCode) {
      return res.status(400).json({ error: "invalid_error_code" });
    }
    if (eventName === "flow_step" && (!flowKey || !stepKey || !attemptId)) {
      return res.status(400).json({ error: "invalid_flow_step" });
    }
    if (body.mode_key != null && !modeKey) return res.status(400).json({ error: "invalid_mode" });
    if (body.category_key != null && !categoryKey) return res.status(400).json({ error: "invalid_category" });
    if (body.game_key != null && !gameKey) return res.status(400).json({ error: "invalid_game" });
    if (eventName === "flow_step" && body.error_code !== undefined && !errorCode) {
      return res.status(400).json({ error: "invalid_error_code" });
    }
    if (body.outcome_key != null && !outcomeKey) {
      return res.status(400).json({ error: "invalid_outcome" });
    }
    if (eventName === "flow_step" && body.step_number !== undefined && stepNumber === null) {
      return res.status(400).json({ error: "invalid_step_number" });
    }

    try {
      const signedStartParam = new URLSearchParams(
        req.headers["x-telegram-init-data"] as string,
      ).get("start_param");
      const { error } = await sb.from("analytics_events").insert({
        session_id: sessionId,
        user_id: user.id,
        username: user.username ?? null,
        event_name: eventName,
        screen,
        action_key: actionKey,
        product_key: productKey,
        attempt_id: attemptId,
        error_code: errorCode,
        flow_key: flowKey,
        step_key: stepKey,
        mode_key: modeKey,
        category_key: categoryKey,
        game_key: gameKey,
        outcome_key: outcomeKey,
        step_number: stepNumber,
        source: classifyAnalyticsSource(signedStartParam),
        utm_source: safeAnalyticsUtm(body.utm_source),
        utm_medium: safeAnalyticsUtm(body.utm_medium),
        utm_campaign: safeAnalyticsUtm(body.utm_campaign),
      });
      if (error) {
        console.error("Analytics event insert failed:", error.code);
        return res.status(500).json({ error: "analytics_write_failed" });
      }
      return res.status(204).end();
    } catch (error) {
      console.error("Analytics event handling failed:", error);
      return res.status(500).json({ error: "analytics_write_failed" });
    }
  }

  try {
    const couple = await getCouple(user.id);
    if (!couple) return res.status(404).json({ error: "no_couple" });

    if (req.method === "GET") {
      if (action === "love_path") {
        const result = await handleLovePath(couple, user.id, "GET");
        return res.status(result.status).json(result.body);
      }
      if (action === "preferences") {
        return res.status(200).json(await handleGetPreferences(couple, user.id));
      }
      if (action === "wish_map") return res.status(200).json(await handleWishMap(couple, user.id));
      if (action === "stats") {
        const stats = await handleStats(couple, user.id);
        return stats ? res.status(200).json(stats) : res.status(404).json({ error: "not_found" });
      }
      if (action === "history") return res.status(200).json(await handleHistory(couple.id));
      if (action === "task") {
        const taskId = String(req.query.task_id ?? "");
        if (!UUID.test(taskId)) return res.status(400).json({ error: "invalid_task_id" });
        const task = await getSharedTask(couple, user.id, taskId);
        return task ? res.status(200).json({ ok: true, coupleId: couple.id, task }) : res.status(404).json({ error: "shared_task_not_found" });
      }
      if (action === "scenario") {
        const sessionId = String(req.query.session_id ?? "");
        const result = await handleGetScenario(couple, user.id, sessionId);
        return res.status(result.status).json(result.body);
      }
      if (action === "tasks") return res.status(410).json({ error: "daily_tasks_deprecated" });
      return res.status(400).json({ error: "unknown_action" });
    }

    if (req.method === "POST" && action === "love_path") {
      const result = await handleLovePath(couple, user.id, "POST", req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "complete") {
      const result = await handleCompleteTask(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "attest") {
      const result = await handleWishTaskAttestation(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "create_wish") {
      const result = await handleCreateWish(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "send_wish_photo") {
      const result = await handleResendWishImage(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "respond_wish") {
      const result = await handleRespondToWish(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "preferences") {
      const result = await handleUpdatePreferences(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "complete_scenario") {
      const result = await handleCompleteScenario(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    if (req.method === "POST" && action === "scenario_feedback") {
      const result = await handleSubmitScenarioFeedback(couple, user.id, req.body ?? {});
      return res.status(result.status).json(result.body);
    }
    return res.status(405).json({ error: "method_not_allowed" });
  } catch (error) {
    if (isWishMapSchemaMissing(error)) {
      return res.status(503).json({ error: "wish_map_setup_required" });
    }
    if (action === "wish_map") {
      const diagnosticCode = getWishMapDiagnosticCode(error);
      console.error("Wish Diary load failed:", diagnosticCode);
      return res.status(500).json({ error: "wish_map_load_failed", diagnosticCode });
    }
    console.error("Couple intimacy request failed:", error);
    return res.status(500).json({ error: "couple_intimacy_failed" });
  }
}
