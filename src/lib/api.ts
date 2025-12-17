// src/lib/api.ts

export const API_BASE_URL = "https://hiring-dev.internal.kloudspot.com/api";

/* ---------- TYPES ---------- */

export interface DemographicsData {
  male: number;
  female: number;
  history: {
    time: string;
    male: number;
    female: number;
  }[];
}

export interface EntryExitRecord {
  id: string;
  visitorName: string;
  gender: "Male" | "Female";
  entryTime: string;
  exitTime?: string;
  dwellTime?: string;
}

/* ---------- TOKEN HELPER ---------- */
function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("cms_token"); // ✅ store token in this key after login
}

/* ---------- API HELPER ---------- */

export async function fetchAnalytics<T>(
  endpoint: string,
  body: any = {}
): Promise<T | null> {
  try {
    const token = getToken();

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });

    // ✅ handle unauthorized cleanly
    if (res.status === 401) {
      console.log("Unauthorized: token missing/expired");
      return null;
    }

    if (!res.ok) return null;

    return (await res.json()) as T;
  } catch (err) {
    console.log("fetchAnalytics error:", err);
    return null;
  }
}
