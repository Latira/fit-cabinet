// @vitest-environment jsdom
import { describe, test, expect, beforeEach, vi } from 'vitest';
import { createWorkoutPage, type SavedWorkout } from '../src/pages/createWorkout';
import { navigateTo } from '../src/utils/router';
import { getExercises } from '../src/api/exercises';

vi.mock('../src/utils/router', () => ({ navigateTo: vi.fn() }));
vi.mock('../src/components/exercisePicker', () => ({
  createExercisePicker: vi.fn((onDone) => {
    onDone([{ id: '1', name: 'Squat' }]);
    return document.createElement('div');
  }),
}));

describe('createWorkoutPage', () => {
  let page!: HTMLElement;
  const submit = () =>
    page.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
    page = createWorkoutPage();
  });

  test('renders empty form', () => {
    expect(page.querySelector('h1')?.textContent).toBe('Create new workout');
    expect(page.querySelector<HTMLInputElement>('#workout-duration')?.value).toBe('0');
  });

  test('blocks negative duration', () => {
    const duration = page.querySelector<HTMLInputElement>('#workout-duration')!;
    duration.value = '-10';
    duration.dispatchEvent(new Event('input'));
    expect(duration.value).toBe('0');
  });

  test('prevents empty submit', () => {
    submit();
    expect(window.alert).toHaveBeenCalled();
    expect(navigateTo).not.toHaveBeenCalled();
  });

  test('saves workout', () => {
    page.querySelector<HTMLInputElement>('#workout-name')!.value ='Leg Day';
    page.querySelector<HTMLButtonElement>('.create-workout-page__add-exercise-btn')!.click();
    submit();

    const saved: SavedWorkout[] = JSON.parse(localStorage.getItem('workouts')!);
    expect(saved.at(0)).toMatchObject({ name: 'Leg Day', exercises: [{ name: 'Squat' }] });
  });
});
