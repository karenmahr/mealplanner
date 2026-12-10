-- Populate image URLs for the existing catalog without replacing images that
-- users have already supplied. All image hosts are images.unsplash.com.

UPDATE recipe AS recipe
SET image_url = catalog.image_url
FROM (
  VALUES
    ('Avocado Toast with Poached Egg', 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80'),
    ('Baked Cinnamon Sugar Banana Toast', 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80'),
    ('Beef and Black Bean Tacos', 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80'),
    ('Beef and Potato Skillet Hash', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80'),
    ('Black Bean and Avocado Salad', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80'),
    ('Cheesy Chicken Quesadillas', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80'),
    ('Chicken and Broccoli Stir-Fry', 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80'),
    ('Classic Chicken and Rice', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80'),
    ('Classic Grilled Cheese Sandwich', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=80'),
    ('Creamy Garlic Parmesan Pasta', 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80'),
    ('Fluffy Banana Pancakes', 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80'),
    ('Garlic Butter Salmon', 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80'),
    ('Garlic Spinach and Chicken Pasta', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80'),
    ('Honey Banana Oatmeal Bowl', 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=1200&q=80'),
    ('Lemon Herb Baked Chicken', 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1200&q=80'),
    ('Roasted Garlic Potatoes and Carrots', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80'),
    ('Spaghetti Bolognese', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80'),
    ('Spinach and Cheddar Omelette', 'https://images.unsplash.com/photo-1510693206972-df098062cb79?auto=format&fit=crop&w=1200&q=80'),
    ('Tomato and Spinach Scrambled Eggs', 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80'),
    ('Vegetable Fried Rice', 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80')
) AS catalog(title, image_url)
WHERE recipe.title = catalog.title
  AND (recipe.image_url IS NULL OR BTRIM(recipe.image_url) = '');
