
import { ReportData, VideoItem, KPIStatus } from "../types/report";
import { mockReportData } from "../data/mockReport";
import { validateUsername as mockValidate } from "./analysisService";

// Re-export validate function
export const validateUsername = mockValidate;

export const N8N_WEBHOOK_URL = (import.meta as any).env?.VITE_N8N_WEBHOOK_URL || "https://autowebhook.stuartagencia.site/webhook/reel";

// Utility to generate a robust unique hash for sharing
const generateReportHash = (): string => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substr(2, 9);
  return `${timestamp}-${randomPart}`;
};

// Adapter to transform N8N structure to App structure
const adaptN8NResponse = (apiResponse: any): ReportData => {
  try {
    // 1. Robust Data Extraction
    const rootItem = Array.isArray(apiResponse) ? apiResponse[0] : apiResponse;
    const data = rootItem.output || rootItem;

    if (!data) throw new Error("Invalid data structure received from API");

    // 2. Map Videos (First Pass - Extraction)
    const rawVideos = (data.videos || []).map((v: any) => ({
      url: v.url || '',
      views: v.views || 0,
      likes: v.likes !== undefined ? v.likes : 0,
      comments: v.comments || 0,
      shares: v.shares || 0,
      saves: v.saves || 0,
      durationSeconds: v.durationSeconds || 0,
      engagement: v.engagement || 0,
      tema: v.tema,
      formatoVisual: v.formatoVisual,
      hookAI: v.hookAI,
      ctaAI: v.ctaAI,
      insight: v.insight
    }));

    // 3. Calculate Real Average Views
    const totalViews = rawVideos.reduce((acc: number, curr: any) => acc + curr.views, 0);
    const calculatedAvgViews = rawVideos.length > 0 ? Math.round(totalViews / rawVideos.length) : 0;

    // 3.5 Finalize Videos (Second Pass - Add Viral Flag)
    // We consider a video viral if it performs 20% better than the average of the set
    const videos: VideoItem[] = rawVideos.map((v: any) => ({
      ...v,
      viral: v.views > (calculatedAvgViews * 1.2)
    }));

    // 4. Map KPIs
    let statusRaw = (data.kpis?.status || "average").toLowerCase();
    const validStatuses: KPIStatus[] = ["above", "average", "below"];
    if (!validStatuses.includes(statusRaw as KPIStatus)) {
        statusRaw = "average";
    }

    const kpis = {
      videosAnalyzed: data.kpis?.videosAnalyzed || videos.length,
      avgViews: calculatedAvgViews,
      avgEngagement: data.kpis?.avgEngagement || 0,
      status: statusRaw as KPIStatus,
    };

    // 5. Map Patterns
    const patterns = {
      hooks: data.patterns?.hooks || [],
      ctas: data.patterns?.ctas || [],
      formatos: data.patterns?.formatos || [],
      temas: data.patterns?.temas || []
    };

    // 6. Extract Top Hooks for "Lúdico" Section
    const sortedByViews = [...videos].sort((a, b) => b.views - a.views);
    const topHooks = sortedByViews.slice(0, 4).map(v => ({
      text: v.hookAI || "Gancho visual impactante",
      type: v.tema || "Geral"
    })).filter(h => h.text);

    const hooks = {
      topHooks: topHooks
    };

    // 7. Map Comparative
    const comparative = {
      durations: data.comparative?.durations || [],
      topics: data.comparative?.topics || []
    };

    // 8. Generate ID (If API provides it, use it, otherwise generate one)
    const reportId = data.id || generateReportHash();

    return {
      id: reportId,
      kpis,
      videos,
      patterns,
      hooks,
      comparative,
      tldr: data.tldr || []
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
  
  // --- TEST MODE BYPASS ---
  // If username is auth_edjr, bypass API and return mock data
  const cleanUser = username.toLowerCase().replace('@', '').trim();
  if (cleanUser === 'auth_edjr') {
    console.log("🔒 Auth Bypass: Loading Mock Data");
    // Simulate processing time for UX
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return mockReportData;
  }
  // ------------------------

  // If no URL is configured at all (local dev check), we might fallback.
  if (!N8N_WEBHOOK_URL) {
    await new Promise((r) => setTimeout(r, 2000));
    return {
        ...mockReportData,
        id: generateReportHash() // Ensure unique ID even on mock fallback
    };
  }

  const controller = new AbortController();
  // 30 minutes timeout
  const TIMEOUT_MS = 30 * 60 * 1000;
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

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
      signal: controller.signal,
      keepalive: true 
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}: ${response.statusText}`);
    }

    const json = await response.json();
    return adaptN8NResponse(json);

  } catch (error: any) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new Error("Request Timed Out");
    }
    
    throw error;
  }
}
