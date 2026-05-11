const handleFetch = async (url, config) => {
  try {
    const response = await fetch(url, config);
    const data = await response.json();
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};


// Fetches all journal entries from GET /api/entries.
// Returns { data, error } — data is an array of entry objects, error is null on success.
export const fetchEntries = async () => {
  // TODO 2
  const url = `/api/entries`;
  return await handleFetch(url);
};

// Creates a new entry via POST /api/entries.
// entryData should be an object: { title, date, mood, content }
// Returns { data, error } — data is the newly created entry object.
export const createEntry = async (entryData) => {
  // TODO 3
  const url = '/api/entries';
  const config = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: entryData.title,
      mood: entryData.mood,
      content: entryData.content,
      date: entryData.date,
    }),
  };
  return await handleFetch(url, config);

};

// Deletes an entry via DELETE /api/entries/:id.
// Returns { data, error } — data is the deleted entry object.
export const deleteEntry = async (id) => {
  // TODO 4

  const url = `/api/entries/${id}`;
  const config = { method: `DELETE` };
  return await handleFetch(url, config);
};
