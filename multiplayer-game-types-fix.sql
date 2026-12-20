-- Friend Deck: keep multiplayer game types aligned with the Edge Function.
-- The deployed multiplayer-game-api supports all ten values below.
-- Safe to run more than once; existing room data is preserved.
alter table public.multiplayer_rooms
  drop constraint if exists multiplayer_rooms_game_type_check;

alter table public.multiplayer_rooms
  add constraint multiplayer_rooms_game_type_check
  check (
    game_type = any (
      array[
        'burning_bridges',
        'guess_the_facts',
        'collect_fruits',
        'imposter',
        'mafia',
        'draw_guess',
        'two_truths',
        'scrabble',
        'trivia_battle',
        'spyfall'
      ]::text[]
    )
  );
