import axios from "axios";

const PER_PAGE = 6;

export const fetchRepos = async (username, page) => {
  const response = await axios.get(
    `https://api.github.com/users/${username}/repos`,
    {
      params: {
        page,
        per_page: PER_PAGE,
        sort: "updated",
      },
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
      },
    }
  );

  return {
    repos: response.data,
    hasNextPage: response.data.length === PER_PAGE,
  };
};