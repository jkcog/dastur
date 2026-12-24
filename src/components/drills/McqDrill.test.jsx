import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { McqDrill } from './McqDrill';

const drill = {
  id: 'test-mcq',
  type: 'mcq',
  prompt: 'Pick the plural of کتاب.',
  choices: ['کتاب', 'کتاب‌ها', 'کتابی'],
  correctIndex: 1,
  explanation: 'Add -hā.',
};

describe('McqDrill', () => {
  it('disables Check until a choice is picked, then reports the result on Check', () => {
    const onAnswered = vi.fn();
    render(<McqDrill drill={drill} onAnswered={onAnswered} />);

    expect(screen.getByText('Check')).toBeDisabled();

    fireEvent.click(screen.getByText('کتاب‌ها'));
    expect(screen.getByText('Check')).not.toBeDisabled();

    fireEvent.click(screen.getByText('Check'));
    expect(onAnswered).toHaveBeenCalledWith(true);
    expect(screen.getByText(/Right\./)).toBeInTheDocument();
  });

  it('reports false and shows the explanation for a wrong choice', () => {
    const onAnswered = vi.fn();
    render(<McqDrill drill={drill} onAnswered={onAnswered} />);

    fireEvent.click(screen.getByText('کتابی'));
    fireEvent.click(screen.getByText('Check'));

    expect(onAnswered).toHaveBeenCalledWith(false);
    expect(screen.getByText(/Not quite\./)).toBeInTheDocument();
    expect(screen.getByText(/Add -\u2060?hā\./)).toBeInTheDocument();
  });

  it('locks in the answer after checking (choices become disabled)', () => {
    render(<McqDrill drill={drill} onAnswered={vi.fn()} />);
    fireEvent.click(screen.getByText('کتاب‌ها'));
    fireEvent.click(screen.getByText('Check'));
    expect(screen.getByText('کتاب‌ها').closest('button')).toBeDisabled();
  });
});
