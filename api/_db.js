/**
 * Embedded & Robotics Club - Central Database Adapter
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Single source of truth for Authority Profiles and Photo Management.
 */

import fs from 'node:fs';
import path from 'node:path';

const INITIAL_AUTHORITY_DATA = [
  {
    id: 'lead-1',
    name: 'Saleinatrani',
    position: 'President',
    department: 'Electronics & Communication Engineering',
    classYear: 'Final Year',
    email: 'president.er@srmist.edu.in',
    phone: '+91 98765 43210',
    bio: 'President of Embedded & Robotics Club (E&R Club), leading technical initiatives, student innovation, and hardware prototyping.',
    photoUrl: null,
    order: 1,
    updatedAt: '2026-08-10T12:00:00.000Z'
  },
  {
    id: 'lead-2',
    name: 'Sujithkant',
    position: 'Vice President',
    department: 'Electronics & Communication Engineering',
    classYear: 'Third Year',
    email: 'vp.er@srmist.edu.in',
    phone: '+91 98765 43211',
    bio: 'Vice President of E&R Club, coordinating inter-team operations, technical workshops, and competitive robotics activities.',
    photoUrl: null,
    order: 2,
    updatedAt: '2026-08-10T12:00:00.000Z'
  },
  {
    id: 'lead-3',
    name: 'Aslin',
    position: 'Secretary',
    department: 'Electronics & Communication Engineering',
    classYear: 'Third Year',
    email: 'secretary.er@srmist.edu.in',
    phone: '+91 98765 43212',
    bio: 'Secretary of E&R Club, managing event documentation, institutional communications, and administrative execution.',
    photoUrl: null,
    order: 3,
    updatedAt: '2026-08-10T12:00:00.000Z'
  }
];

// In-memory cache for fast serverless responses
let memoryStore = null;

// Local file path (for local Node.js / dev server)
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'authority.json');

// Ensure local data directory exists if file system is writable
function ensureLocalDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch (err) {
    // Read-only filesystem in some serverless environments
  }
}

// Global Cloud KV / REST Sync for multi-device serverless persistence
// Uses global key storage so any device calling Vercel serverless gets the shared live state
const CLOUD_SYNC_KEY = 'srm_er_club_authority_v1';
const CLOUD_SYNC_URL = process.env.KV_REST_API_URL || process.env.CENTRAL_DB_URL || null;
const CLOUD_SYNC_TOKEN = process.env.KV_REST_API_TOKEN || process.env.CENTRAL_DB_TOKEN || null;

async function fetchFromCloudKV() {
  if (!CLOUD_SYNC_URL || !CLOUD_SYNC_TOKEN) return null;
  try {
    const res = await fetch(`${CLOUD_SYNC_URL}/get/${CLOUD_SYNC_KEY}`, {
      headers: { Authorization: `Bearer ${CLOUD_SYNC_TOKEN}` },
      cache: 'no-store'
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.result) {
        return typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
      }
    }
  } catch (err) {
    console.error('Cloud KV fetch error:', err);
  }
  return null;
}

async function saveToCloudKV(data) {
  if (!CLOUD_SYNC_URL || !CLOUD_SYNC_TOKEN) return false;
  try {
    const res = await fetch(`${CLOUD_SYNC_URL}/set/${CLOUD_SYNC_KEY}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${CLOUD_SYNC_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ value: JSON.stringify(data) })
    });
    return res.ok;
  } catch (err) {
    console.error('Cloud KV save error:', err);
    return false;
  }
}

export const DatabaseService = {
  /**
   * Get all authority records from the central database
   */
  async getAuthorityProfiles() {
    // 1. Try Cloud KV if configured
    const cloudData = await fetchFromCloudKV();
    if (cloudData && Array.isArray(cloudData) && cloudData.length > 0) {
      memoryStore = cloudData;
      return cloudData;
    }

    // 2. Try local file storage
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          memoryStore = parsed;
          return parsed;
        }
      }
    } catch (err) {
      // ignore
    }

    // 3. Try in-memory store
    if (memoryStore && Array.isArray(memoryStore) && memoryStore.length > 0) {
      return memoryStore;
    }

    // 4. Initialize with defaults (no default photos)
    memoryStore = [...INITIAL_AUTHORITY_DATA];
    await this.saveAuthorityProfiles(memoryStore);
    return memoryStore;
  },

  /**
   * Save all authority records to central database
   */
  async saveAuthorityProfiles(profiles) {
    if (!Array.isArray(profiles)) {
      throw new Error('Profiles must be an array');
    }

    memoryStore = profiles;

    // Save to Cloud KV if available
    await saveToCloudKV(profiles);

    // Save to local file storage
    try {
      ensureLocalDir();
      fs.writeFileSync(DATA_FILE, JSON.stringify(profiles, null, 2), 'utf8');
    } catch (err) {
      // In serverless read-only mode, memoryStore and Cloud KV persist
    }

    return memoryStore;
  },

  /**
   * Update a specific authority profile by ID
   */
  async updateAuthorityProfile(id, updates) {
    const list = await this.getAuthorityProfiles();
    const index = list.findIndex(item => item.id === id);

    const now = new Date().toISOString();

    if (index >= 0) {
      list[index] = {
        ...list[index],
        ...updates,
        id, // preserve ID
        updatedAt: now
      };
    } else {
      list.push({
        id,
        name: updates.name || 'New Officer',
        position: updates.position || 'Executive Officer',
        department: updates.department || 'ECE',
        classYear: updates.classYear || 'Final Year',
        email: updates.email || 'leader@srmist.edu.in',
        phone: updates.phone || '+91 98765 43210',
        bio: updates.bio || '',
        photoUrl: updates.photoUrl || null,
        order: updates.order || list.length + 1,
        updatedAt: now
      });
    }

    // Sort by order
    list.sort((a, b) => (a.order || 0) - (b.order || 0));

    await this.saveAuthorityProfiles(list);
    return list;
  },

  /**
   * Delete an authority profile by ID
   */
  async deleteAuthorityProfile(id) {
    const list = await this.getAuthorityProfiles();
    const filtered = list.filter(item => item.id !== id);
    await this.saveAuthorityProfiles(filtered);
    return filtered;
  },

  /**
   * Update photo for a specific authority ID
   */
  async updateAuthorityPhoto(id, photoUrl) {
    return await this.updateAuthorityProfile(id, { photoUrl });
  },

  /**
   * Remove photo for a specific authority ID
   */
  async removeAuthorityPhoto(id) {
    return await this.updateAuthorityProfile(id, { photoUrl: null });
  }
};
