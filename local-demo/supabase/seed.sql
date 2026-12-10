insert into public.profiles(id, username, email, xp, level) values
  ('00000000-0000-4000-8000-000000000001', 'Local Test Student', 'student@example.test', 90, 1);
insert into public.quests(id, title, description, xp_reward) values
  ('10000000-0000-4000-8000-000000000001', 'Plan a budget', 'Disposable local test quest', 10);
insert into public.transactions(user_id, type, category, description, amount) values
  ('00000000-0000-4000-8000-000000000001', 'income', 'Sample income', 'Synthetic test data', 150),
  ('00000000-0000-4000-8000-000000000001', 'expense', 'Sample expense', 'Synthetic test data', 20);
insert into public.savings_goals(user_id, goal_name, target_amount, current_amount) values
  ('00000000-0000-4000-8000-000000000001', 'Local savings goal', 100, 99);
insert into public.achievements(name, badge_icon, xp_required) values
  ('Budget Starter', '★', 100);
