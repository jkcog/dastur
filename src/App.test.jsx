import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from './App';
import { STORAGE_KEY } from './lib/progress';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe('App', () => {
  it('lists all ten topics as not started', () => {
    render(<App />);
    expect(screen.getByText('Nouns & Plurals')).toBeInTheDocument();
    expect(screen.getByText('Word Order & Relative Clauses')).toBeInTheDocument();
    expect(screen.getAllByText('Not started')).toHaveLength(10);
  });

  it('opens a topic, answers a drill, and persists the result under dastur_progress', () => {
    const { container } = render(<App />);
    fireEvent.click(screen.getByText('Nouns & Plurals'));
    fireEvent.click(screen.getByText(/Drill \(\d+\)/));

    // Answer the first drill, whatever it is, right or wrong doesn't matter
    // here - only that an attempt gets persisted.
    const input = container.querySelector('.fill-input');
    if (input) fireEvent.change(input, { target: { value: 'anything' } });
    else fireEvent.click(container.querySelector('.mcq-choice'));

    fireEvent.click(screen.getByText('Check'));

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    expect(stored.nouns.attempted).toBe(1);
  });
});
