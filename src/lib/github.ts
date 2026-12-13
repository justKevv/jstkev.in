import { GITHUB_TOKEN, getSecret } from 'astro:env/server';
import { fetchGithubData, type GithubData } from './github-data';

declare const __GITHUB_BUILD_DATA__: GithubData | null;

let pending: Promise<GithubData> | undefined;

export function getGithubData(): Promise<GithubData> {
  return (pending ??= __GITHUB_BUILD_DATA__
    ? Promise.resolve(__GITHUB_BUILD_DATA__)
    : fetchGithubData(GITHUB_TOKEN ?? getSecret('GITHUB_TOKEN')));
}
