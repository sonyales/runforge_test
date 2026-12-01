import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { mockRuns } from '../../data/mockRuns';
import { runsApi } from '../../services';
import { RunDetailsPage } from '../RunDetailsPage/RunDetailsPage';
import { RunsPage } from './RunsPage';

vi.mock('../../services', () => ({
  runsApi: {
    getRuns: vi.fn(),
    getRunById: vi.fn(),
  },
}));

const mockedRunsApi = vi.mocked(runsApi);

function renderRunsPage() {
  return render(
    <MemoryRouter initialEntries={['/runs']}>
      <Routes>
        <Route
          path="/runs"
          element={<RunsPage theme="light" toggleTheme={vi.fn()} />}
        />
        <Route path="/runs/:id" element={<RunDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('RunsPage user scenarios', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedRunsApi.getRuns.mockImplementation(async (query = {}) =>
      mockRuns.filter((run) => {
        const matchesStatus =
          !query.status ||
          query.status === 'all' ||
          run.status === query.status;

        const search = query.search?.trim().toLocaleLowerCase() ?? '';

        const matchesSearch =
          !search ||
          run.name.toLocaleLowerCase().includes(search) ||
          run.repository.toLocaleLowerCase().includes(search);

        return matchesStatus && matchesSearch;
      }),
    );

    mockedRunsApi.getRunById.mockImplementation(async (id) => {
      const run = mockRuns.find((item) => item.id === id);

      if (!run) {
        throw new Error('Run was not found');
      }

      return run;
    });
  });

  it('filters runs by status', async () => {
    const user = userEvent.setup();

    renderRunsPage();

    await screen.findByRole('heading', {
      level: 2,
      name: 'Code Review Agent',
    });

    await user.click(
      screen.getByRole('button', { name: 'Выполняются' }),
    );

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Frontend Build Agent',
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('heading', {
        level: 2,
        name: 'Code Review Agent',
      }),
    ).not.toBeInTheDocument();
  });

  it('searches by run name or repository', async () => {
  const user = userEvent.setup();

  const { container } = renderRunsPage();

  await screen.findByRole('heading', {
    level: 2,
    name: 'Code Review Agent',
  });

  const searchInput =
    container.querySelector<HTMLInputElement>(
      'section[aria-label="Фильтры запусков"] input[type="search"]',
    );

  expect(searchInput).not.toBeNull();

  await user.clear(searchInput!);
  await user.type(searchInput!, 'Documentation');

  expect(
    await screen.findByRole('heading', {
      level: 2,
      name: 'Documentation Agent',
    }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('heading', {
      level: 2,
      name: 'Code Review Agent',
    }),
  ).not.toBeInTheDocument();
});

  it('opens run details from a run card', async () => {
    const user = userEvent.setup();

    renderRunsPage();

    const runLink = await screen.findByRole('link', {
      name: /Code Review Agent/,
    });

    await user.click(runLink);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Code Review Agent',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Execution logs',
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('Run created')).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /Back to runs/,
      }),
    ).toBeInTheDocument();
  });
});