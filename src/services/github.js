import axios from 'axios';

const githubAPI = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
  },
});

// Mengambil profil pengguna
export const getUser = async (username) => {
  const response = await githubAPI.get(`/users/${username}`);
  return response.data;
};

// Mengambil repository pengguna
export const getRepositories = async (username) => {
  const response = await githubAPI.get(
    `/users/${username}/repos`,
    {
      params: {
        sort: 'updated',
        per_page: 100,
      },
    }
  );

  return response.data;
};

// Mengambil aktivitas publik pengguna
export const getActivities = async (username) => {
  const response = await githubAPI.get(
    `/users/${username}/events/public`,
    {
      params: {
        per_page: 10,
      },
    }
  );

  return response.data;
};
export const searchRepositories = async (query) => {
  const response = await githubAPI.get('/search/repositories', {
    params: {
      q: query,
      sort: 'stars',
      order: 'desc',
      per_page: 20,
    },
  });

  return response.data.items;
};
