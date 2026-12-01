import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DrillRunner } from './DrillRunner';

const drills = [
  { id: 'd1', type: 'mcq', prompt: 'Q1', choices: ['a', 'b'], correctIndex: 0, explanation: 'e1' },
  { id: 'd2', type: 'fill', prompt: 'Q2', accepted: ['x'], explanation: 'e2' },
];

describe('DrillRunner', () => {
  it('walks through every drill in order, calling onResult once per drill, then shows a summary', () => {
    const onResult = vi.fn();
    render(<DrillRunner drills={drills} onResult={onResult} />);

    expect(screen.getByText('Drill 1 / 2')).toBeInTheDocument();
    fireEvent.click(screen.getByText('a'));
    fireEvent.click(screen.getByText('Check'));
    expect(onResult).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByText('Next →'));
    expect(screen.getByText('Drill 2 / 2')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/romanization/i), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByText('Check'));
    expect(onResult).toHaveBeenCalledWith(false);
    expect(onResult).toHaveBeenCalledTimes(2);

    fireEvent.click(screen.getByText('Finish →'));
    expect(screen.getByText(/Session complete: 1 \/ 2 correct\./)).toBeInTheDocument();
  });

  it('hides the Next button until the current drill has been answered', () => {
    render(<DrillRunner drills={drills} onResult={vi.fn()} />);
    expect(screen.queryByText(/Next →/)).not.toBeInTheDocument();
  });
});
