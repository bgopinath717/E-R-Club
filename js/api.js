/**
 * Embedded & Robotics Club - Central API Client Service
 * SRM IST Ramapuram Campus - Department of ECE
 * 
 * Manages communication with backend APIs for real-time multi-device synchronization.
 */

const ApiService = {
  AUTHORITY_PIN: '2026',

  getHeaders(pin) {
    const headers = {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache'
    };
    const activePin = pin || this.AUTHORITY_PIN;
    if (activePin) {
      headers['x-authority-pin'] = String(activePin).trim();
    }
    return headers;
  },

  /**
   * Fetch current authority profiles from central database
   */
  async getAuthority() {
    try {
      const res = await fetch(`/api/authority?_t=${Date.now()}`, {
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        },
        cache: 'no-store'
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) {
        return json.data;
      }
      return typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    } catch (err) {
      console.warn('API fetch failed, falling back to local memory data:', err);
      return typeof initialLeadership !== 'undefined' ? initialLeadership : [];
    }
  },

  /**
   * Save or update an authority profile
   */
  async saveAuthority(member, pin) {
    try {
      const res = await fetch('/api/authority', {
        method: 'PUT',
        headers: this.getHeaders(pin),
        body: JSON.stringify(member)
      });
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('API save error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Save entire authority roster
   */
  async saveAllAuthority(authorityList, pin) {
    try {
      const res = await fetch('/api/authority', {
        method: 'PUT',
        headers: this.getHeaders(pin),
        body: JSON.stringify({ authority: authorityList })
      });
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('API roster save error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Delete an authority profile
   */
  async deleteAuthority(id, pin) {
    try {
      const res = await fetch(`/api/authority?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: this.getHeaders(pin)
      });
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('API delete error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Upload or change photo
   */
  async uploadPhoto(id, photoData, pin) {
    try {
      const res = await fetch('/api/authority/photo', {
        method: 'POST',
        headers: this.getHeaders(pin),
        body: JSON.stringify({ id, photoData })
      });
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('API photo upload error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  },

  /**
   * Remove photo
   */
  async removePhoto(id, pin) {
    try {
      const res = await fetch(`/api/authority/photo?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: this.getHeaders(pin)
      });
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('API photo removal error:', err);
      return { success: false, message: 'Update failed. Please try again.' };
    }
  }
};
