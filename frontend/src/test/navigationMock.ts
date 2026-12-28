import { vi } from 'vitest';

export const router = {
  push: vi.fn((_path: string) => Promise.resolve(true)),
  replace: vi.fn((_path: string) => Promise.resolve(true)),
  back: vi.fn(() => {}),
  refresh: vi.fn(() => Promise.resolve()),
  prefetch: vi.fn(() => Promise.resolve()),
};

export const useRouter = () => router;
export const usePathname = () => '/';
export const useSearchParams = () => new URLSearchParams();
export const useParams = vi.fn(() => ({}));

export const resetNavigationMock = () => {
  vi.clearAllMocks();
};
