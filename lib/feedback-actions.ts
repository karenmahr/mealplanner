
'use server';

import { auth } from '@/auth';
import { sql } from '@/lib/mealplanner-db';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const feedbackSchema = z.object({
    recipeId: z.string().regex(/^[1-9]\d*$/),
    rating: z.number().int().min(1).max(5),
    comment: z.string().trim().min(1).max(1000),
});

export type SubmitFeedbackResult =
    | {
        success: true;
        feedback: {
            id: number;
            author: string;
            rating: number;
            comment: string;
            createdAt: string;
        };
    }
    | {
        success: false;
        message: string;
    };

export async function submitFeedback(
    input: unknown
): Promise<SubmitFeedbackResult> {
    const session = await auth();

    // Only authenticated users can submit feedback.
    if (!session?.user?.id) {
        return {
            success: false,
            message: 'You must sign in to submit a review.',
        };
    }

    const parsed = feedbackSchema.safeParse(input);

    if (!parsed.success) {
        return {
            success: false,
            message: 'Please provide a valid rating and comment.',
        };
    }

    const userId = Number(session.user.id);
    const recipeId = Number(parsed.data.recipeId);

    if (
        !Number.isSafeInteger(userId) ||
        userId <= 0 ||
        !Number.isSafeInteger(recipeId) ||
        recipeId <= 0
    ) {
        return {
            success: false,
            message: 'Invalid user or recipe.',
        };
    }

    try {
        // Confirm that the recipe exists before saving feedback.
        const recipes = await sql`
      SELECT id
      FROM recipe
      WHERE id = ${recipeId}
      LIMIT 1
    `;

        if (recipes.length === 0) {
            return {
                success: false,
                message: 'The requested recipe could not be found.',
            };
        }

        // Update the existing review if this user has already reviewed this recipe.
        const savedRows = await sql`
      INSERT INTO feedback (rating, comment, user_id, recipe_id)
      VALUES (
        ${parsed.data.rating},
        ${parsed.data.comment},
        ${userId},
        ${recipeId}
      )
      ON CONFLICT (user_id, recipe_id)
      DO UPDATE SET
        rating = EXCLUDED.rating,
        comment = EXCLUDED.comment,
        created_at = NOW()
      RETURNING id
    `;

        const feedbackId = savedRows[0].id;

        // Retrieve the saved review together with its author's name.
        const feedbackRows = await sql`
      SELECT
        feedback.id,
        users.name AS author,
        feedback.rating,
        feedback.comment,
        feedback.created_at
      FROM feedback
      INNER JOIN users ON users.id = feedback.user_id
      WHERE feedback.id = ${feedbackId}
      LIMIT 1
    `;

        const row = feedbackRows[0];

        if (!row) {
            throw new Error('Could not retrieve the saved feedback.');
        }

        revalidatePath(`/recipes/${recipeId}`);

        return {
            success: true,
            feedback: {
                id: Number(row.id),
                author: String(row.author),
                rating: Number(row.rating),
                comment: String(row.comment ?? ''),
                createdAt: new Date(row.created_at as string | Date).toISOString(),
            },
        };
    } catch (error) {
        console.error('Error saving recipe feedback:', error);

        return {
            success: false,
            message: 'Something went wrong while saving your review. Please try again.',
        };
    }
}
