import { describe, it, expect } from "vitest";
import { calculateDailySummary, type IMeal } from "../src/pages/foodDiary/nutritionCalculator";

describe('calculateDailySummary', () => {
    it('should return zeros for empty list', () => {
        const result = calculateDailySummary([]);
        expect(result).toEqual({
            totalCalories: 0,
            totalProtein: 0,
            totalFat: 0,
            totalCarbs: 0,
        })
    })
    it('should sum meals correctly', () => {
        const testMeals: IMeal[] = [ 
            { id: '1', type: 'BREAKFAST', description: 'oatmeal', calories: 100, protein: 30, fat: 20, carbs: 20 },
            { id: '2', type: 'BREAKFAST', description: 'chicken', calories: 200, protein: 30, fat: 10, carbs: 15},
        ]
        const result = calculateDailySummary(testMeals);
        expect(result.totalCalories).toBe(300);
        expect(result.totalProtein).toBe(60);
        expect(result.totalFat).toBe(30);
        expect(result.totalCarbs).toBe(35);
    })
})