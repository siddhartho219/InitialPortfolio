/**
 * Server-side data fetch for the blogs collection.
 *
 * Uses the Firestore REST API `:runQuery` endpoint (public endpoint, requires
 * only the project's API key — which is already NEXT_PUBLIC) so it works
 * inside Server Components without a Firebase Admin SDK. Only documents with
 * `status == "published"` are ever requested.
 *
 * Revalidation: 300 seconds (5 minutes), matching src/lib/getSkills.ts.
 */

import type { BlogPost } from "@/types";

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

type FirestoreDoc = {
  name: string;
  fields?: Record<string, FirestoreValue>;
};

type RunQueryEntry = {
  document?: FirestoreDoc;
  readTime?: string;
};

function extractString(val: FirestoreValue | undefined): string {
  if (!val) return "";
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.integerValue !== undefined) return val.integerValue;
  if (val.doubleValue !== undefined) return String(val.doubleValue);
  return "";
}

function extractDate(val: FirestoreValue | undefined): string {
  if (!val) return "";
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.timestampValue !== undefined) return val.timestampValue.slice(0, 10);
  return "";
}

function parseBlogDoc(doc: FirestoreDoc): BlogPost | null {
  const fields = doc.fields ?? {};
  const id = doc.name.split("/").pop() ?? "";
  const title = extractString(fields.title);
  const slug = extractString(fields.slug);
  const content = extractString(fields.content);

  if (!id || !title || !slug) return null;

  const excerpt = extractString(fields.excerpt);
  const coverImage = extractString(fields.coverImage) || undefined;
  const publishedDate = extractDate(fields.publishedDate) || undefined;
  const tags = fields.tags?.arrayValue?.values
    ?.map((item) => extractString(item))
    .filter(Boolean);
  const rawStatus = extractString(fields.status);
  const status =
    rawStatus === "published" || rawStatus === "draft" ? rawStatus : undefined;

  return {
    id,
    title,
    slug,
    excerpt,
    content,
    coverImage,
    publishedDate,
    ...(tags && tags.length > 0 ? { tags } : {}),
    ...(status ? { status } : {}),
  };
}

/**
 * Read Firebase config directly from env (avoids importing from
 * firebase.js which carries the "use client" directive).
 */
function getServerFirebaseConfig() {
  return {
    projectId:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ??
      process.env.REACT_APP_FIREBASE_PROJECT_ID,
    apiKey:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ??
      process.env.REACT_APP_FIREBASE_API_KEY,
  };
}

async function runBlogQuery(
  structuredQuery: Record<string, unknown>,
): Promise<BlogPost[] | null> {
  const { projectId, apiKey } = getServerFirebaseConfig();

  if (!projectId || !apiKey) {
    // Firebase not configured — return null so callers match unconfigured behavior
    return null;
  }

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery?key=${apiKey}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ structuredQuery }),
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.warn(
        `[getBlogs] Firestore REST returned ${res.status}${detail ? `: ${detail}` : ""}`,
      );
      return [];
    }

    const data = (await res.json()) as RunQueryEntry[];
    if (!Array.isArray(data)) return [];

    return data
      .map((entry) => (entry.document ? parseBlogDoc(entry.document) : null))
      .filter((post): post is BlogPost => post !== null);
  } catch (err) {
    console.warn("[getBlogs] Firestore fetch failed:", err);
    return [];
  }
}

/**
 * Fetch published blog posts from Firestore, newest first.
 * Returns null when Firebase is not configured, or an array (possibly empty)
 * when configured.
 */
export async function getPublishedBlogPosts(
  limitCount?: number,
): Promise<BlogPost[] | null> {
  const structuredQuery: Record<string, unknown> = {
    from: [{ collectionId: "blogs" }],
    where: {
      fieldFilter: {
        field: { fieldPath: "status" },
        op: "EQUAL",
        value: { stringValue: "published" },
      },
    },
    orderBy: [
      {
        field: { fieldPath: "publishedDate" },
        direction: "DESCENDING",
      },
    ],
  };

  if (limitCount && limitCount > 0) {
    structuredQuery.limit = limitCount;
  }

  return runBlogQuery(structuredQuery);
}

/**
 * Fetch a single published blog post by slug.
 */
export async function getPublishedBlogPostBySlug(slug: string): Promise<{
  configured: boolean;
  post: BlogPost | null;
}> {
  const posts = await runBlogQuery({
    from: [{ collectionId: "blogs" }],
    where: {
      compositeFilter: {
        op: "AND",
        filters: [
          {
            fieldFilter: {
              field: { fieldPath: "status" },
              op: "EQUAL",
              value: { stringValue: "published" },
            },
          },
          {
            fieldFilter: {
              field: { fieldPath: "slug" },
              op: "EQUAL",
              value: { stringValue: slug },
            },
          },
        ],
      },
    },
    limit: 1,
  });

  if (posts === null) {
    return { configured: false, post: null };
  }

  return { configured: true, post: posts[0] ?? null };
}
