
import 'server-only';

import { sql } from './mealplanner-db';

export type FeedbackRecord = {
    id: number;
    author: string;
    rating: number;
    comment: string;
    createdAt: string;
};

export async function getFeedbackByRecipeId(
    recipeId: string
): Promise<FeedbackRecord[]> {
    const parsedRecipeId = Number(recipeId);

    if (!Number.isInteger(parsedRecipeId) || parsedRecipeId <= 0) {
        return [];
    }

    const rows = await sql`
    SELECT
      feedback.id,
      users.name AS author,
      feedback.rating,
      feedback.comment,
      feedback.created_at
    FROM feedback
    INNER JOIN users ON users.id = feedback.user_id
    WHERE feedback.recipe_id = ${parsedRecipeId}
    ORDER BY feedback.created_at DESC, feedback.id DESC
  `;

    return rows.map((row) => ({
        id: Number(row.id),
        author: String(row.author),
        rating: Number(row.rating),
        comment: row.comment ? String(row.comment) : '',
        createdAt: new Date(row.created_at as string | Date).toISOString(),
    }));
}
