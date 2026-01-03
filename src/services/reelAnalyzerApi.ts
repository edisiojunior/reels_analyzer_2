import { ReportData, VideoItem, KPIStatus } from "../types/report";
import { mockReportData } from "../data/mockReport";
import { validateUsername as mockValidate } from "./analysisService";

// Re-export validate function
export const validateUsername = mockValidate;

export const N8N_WEBHOOK_URL = (import.meta as any).env?.VITE_N8N_WEBHOOK_URL || "https://autowebhook.stuartagencia.site/webhook/reel";

// Adapter to transform N8N structure to App structure
const adaptN8NResponse = (apiResponse: any): ReportData => {
  try {
    // 1. Robust Data Extraction
    // Handle: [ { output: { ... } } ] OR [ { kpis: ... } ] OR { output: ... }
    const rootItem = Array.isArray(apiResponse) ? apiResponse[0] : apiResponse;
    const data = rootItem.output || rootItem;

    if (!data) throw new Error("Invalid data structure received from API");

    // 2. Map KPIs
    let statusRaw = (data.kpis?.status || "average").toLowerCase();
    const validStatuses: KPIStatus[] = ["above", "average", "below"];
    if (!validStatuses.includes(statusRaw as KPIStatus)) {
        statusRaw = "average";
    }

    const kpis = {
      videosAnalyzed: data.kpis?.videosAnalyzed || 0,
      medianViews: data.kpis?.medianViews || 0,
      avgEngagement: data.kpis?.avgEngagement || 0,
      status: statusRaw as KPIStatus,
    };

    // 3. Map Videos
    const videos: VideoItem[] = (data.videos || []).map((v: any) => ({
      date: v.date || new Date().toLocaleDateString('pt-BR'),
      url: v.url?.replace('https://', '') || '',
      views: v.views || 0,
      likes: v.likes || 0,
      engagement: v.engagement || 0,
      viral: v.viral !== undefined ? v.viral : (v.views > (kpis.medianViews * 1.2)),
    }));

    // 4. Map Patterns
    // Check if new structure (working/hurting) exists directly
    let patterns = {
      working: [],
      hurting: []
    };

    if (data.patterns?.working && Array.isArray(data.patterns.working)) {
       patterns.working = data.patterns.working;
       patterns.hurting = data.patterns.hurting || mockReportData.patterns.hurting;
    } else {
       // Fallback to old construction logic
       const constructedWorking = [
        ...(data.patterns?.structure || []),
        ...(data.patterns?.ctas || [])
      ].slice(0, 5);
      
      patterns.working = constructedWorking.length > 0 ? constructedWorking : mockReportData.patterns.working;
      patterns.hurting = mockReportData.patterns.hurting;
    }

    // 5. Map Hooks (Top Section - items list)
    let hooks = {
        idealDurationSeconds: 15,
        items: []
    };

    if (data.hooks?.items && Array.isArray(data.hooks.items)) {
        // Direct mapping from new JSON
        hooks.idealDurationSeconds = data.hooks.idealDurationSeconds || 15;
        hooks.items = data.hooks.items;
    } else {
        // Fallback Logic
        const avgViralDuration = videos.filter(v => v.viral).length 
          ? videos.filter(v => v.viral).reduce((acc, v: any) => acc + (v.durationSeconds || 0), 0) / videos.filter(v => v.viral).length
          : 30;
        
        const hookItems = (data.patterns?.hooks || []).map((h: string) => ({
            text: h.length > 60 ? h.substring(0, 60) + "..." : h,
            count: Math.floor(Math.random() * 3) + 2
        }));

        hooks.idealDurationSeconds = Math.round(avgViralDuration) || 15;
        hooks.items = hookItems.length ? hookItems : mockReportData.hooks.items;
    }

    // 6. Map Comparative Data (Charts - hookStats & commonWords)
    
    // Hook Stats (Charts)
    let hookStats = [];
    if (Array.isArray(data.comparative?.hookStats)) {
        // Direct mapping (New JSON)
        hookStats = data.comparative.hookStats;
    } else if (Array.isArray(data.comparative?.hooks)) {
        // Legacy mapping
        hookStats = data.comparative.hooks.map((h: any) => ({
            type: h.label,
            liftPercent: h.lift
        }));
    } else {
        hookStats = mockReportData.comparative.hookStats;
    }

    // Common Words (Charts)
    let commonWords = [];
    if (Array.isArray(data.comparative?.commonWords)) {
        // Direct mapping (New JSON)
        commonWords = data.comparative.commonWords;
    } else if (Array.isArray(data.comparative?.ctas)) {
        // Legacy mapping from CTAs
        commonWords = data.comparative.ctas.map((c: any) => ({
            word: c.label?.replace(/['"]/g, ''),
            impactPercent: c.lift
        }));
    } else {
        commonWords = mockReportData.comparative.commonWords;
    }

    const comparative = {
      durations: data.comparative?.durations || mockReportData.comparative.durations,
      hookStats: hookStats,
      commonWords: commonWords,
      topics: data.comparative?.topics || mockReportData.comparative.topics
    };

    // 7. Plan 7 Days
    let plan7days = mockReportData.plan7days;
    
    if (data.plan7days && Array.isArray(data.plan7days) && data.plan7days.length > 0) {
        // If API provides a full plan (New JSON), use it directly
        plan7days = data.plan7days;
    } else {
        // Else inject insights into mock plan (Legacy/Fallback)
        plan7days = mockReportData.plan7days.map((day, i) => {
            const realHook = data.patterns?.hooks?.[i % (data.patterns?.hooks?.length || 1)];
            const realCta = data.patterns?.ctas?.[i % (data.patterns?.ctas?.length || 1)];
            const realHookItem = data.hooks?.items?.[i % (data.hooks?.items?.length || 1)]?.text;

            return {
                ...day,
                hook: realHookItem || realHook || day.hook,
                cta: realCta || day.cta
            };
        });
    }

    return {
      kpis,
      videos,
      patterns,
      hooks,
      plan7days,
      comparative,
      tldr: data.tldr || mockReportData.tldr
    } as ReportData;

  } catch (error) {
    console.error("Error adapting N8N response:", error);
    throw new Error("Falha ao processar os dados retornados pela API.");
  }
};

export async function analyzeProfile(
  username: string,
  includeAudio: boolean
): Promise<ReportData> {
  // If no URL is configured at all (local dev check), we might fallback.
  // But if it IS configured, we must try to fetch and fail if it errors.
  if (!N8N_WEBHOOK_URL) {
    await new Promise((r) => setTimeout(r, 2000));
    return mockReportData;
  }

  const controller = new AbortController();
  // 10 minutes timeout (600,000 ms) for the API call
  const timeoutId = setTimeout(() => controller.abort(), 600000);

  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ 
        username, 
        includeAudio: !!includeAudio 
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}: ${response.statusText}`);
    }

    const json = await response.json();
    return adaptN8NResponse(json);

  } catch (error: any) {
    clearTimeout(timeoutId);
    
    // Distinguish timeout
    if (error.name === 'AbortError') {
      throw new Error("Request Timed Out");
    }
    
    // Rethrow to be handled by the UI
    throw error;
  }
}