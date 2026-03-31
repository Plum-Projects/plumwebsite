export interface BbbResource {
  resource_id: number;
  author_id: number;
  title: string;
  tag_line: string;
  price: number;
  currency: string;
  purchase_count: number;
  download_count: number;
  review_count: number;
  review_average: number;
  cover_image_url: string;
}

export interface BbbLicense {
  resource_id: number;
  title: string;
  tag_line: string;
  cover_image_url: string;
  license_id?: number;
  status?: string;
  purchase_date?: number;
}

const BBB_BASE = 'https://api.builtbybit.com/v1';

function bbbHeaders() {
  return { Authorization: `Private ${process.env.BBB_API_TOKEN}` };
}

/** Resolve a Discord user ID → BBB member_id */
export async function getBbbMemberId(discordId: string): Promise<number | null> {
  try {
    const res = await fetch(`${BBB_BASE}/members/discords/${discordId}`, {
      headers: bbbHeaders(),
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.member_id ?? null;
  } catch {
    return null;
  }
}

/** Fetch all resources by the configured author */
export async function fetchBbbResources(sortBy = 'last_update_date'): Promise<BbbResource[]> {
  const token = process.env.BBB_API_TOKEN;
  const authorId = process.env.BBB_AUTHOR_ID;

  if (!token || !authorId || token === 'your_bbb_api_token_here') return [];

  try {
    const res = await fetch(
      `${BBB_BASE}/resources/authors/${authorId}?sort_by=${sortBy}&order=desc`,
      {
        headers: bbbHeaders(),
        next: { revalidate: 300 },
      }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data ?? [];
  } catch {
    return [];
  }
}

/**
 * Given a BBB member_id, return all author resources the member has a license for.
 * Uses GET /v1/resources/{id}/licenses/members/{member_id}
 * - 200 = member has this license
 * - 404 = member does not have this license
 */
export async function fetchMemberLicenses(memberId: number): Promise<BbbLicense[]> {
  const resources = await fetchBbbResources();
  if (!resources.length) return [];

  const results = await Promise.allSettled(
    resources.map(async (r) => {
      const res = await fetch(
        `${BBB_BASE}/resources/${r.resource_id}/licenses/members/${memberId}`,
        {
          headers: bbbHeaders(),
          next: { revalidate: 60 },
        }
      );
      if (!res.ok) return null; // 404 = no license, skip
      const json = await res.json();
      const license = json?.data;
      if (!license) return null;
      return {
        resource_id: r.resource_id,
        title: r.title,
        tag_line: r.tag_line,
        cover_image_url: r.cover_image_url,
        license_id: license.license_id,
        status: license.active ? 'active' : 'inactive',
        purchase_date: license.start_date,
      } as BbbLicense;
    })
  );

  return results
    .filter(
      (r): r is PromiseFulfilledResult<BbbLicense> =>
        r.status === 'fulfilled' && r.value !== null
    )
    .map((r) => r.value);
}
