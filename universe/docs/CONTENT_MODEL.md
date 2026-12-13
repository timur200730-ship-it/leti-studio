# LETI UNIVERSE — модель контента

## 1. Бренд
ЛеТИ — главный бренд. LETI UNIVERSE — публичная площадка музыкальных произведений, персонажей и историй.

## 2. Музыка
Track: id, title, slug, description, lyrics, cover_asset_id, audio_asset_id, duration_seconds, release_date, publication_status, download_enabled, sort_order.
Album: id, title, slug, description, cover_asset_id, release_date, publication_status.
Playlist: id, title, description, track_order, publication_status.

## 3. Истории
Story: id, title, slug, synopsis, cover_asset_id, story_type (shared|independent), status, publication_status.
Episode: id, story_id, title, slug, body, cover_asset_id, episode_order, in_universe_position, publication_status.

## 4. Персонажи
Character: id, name, slug, short_bio, biography, personality, visual_description, portrait_asset_id, publication_status.
StoryCharacter: story_id, character_id, role, first_appearance_episode_id.
CharacterRelation: source_character_id, target_character_id, relation_type, description, shared_world_id, publication_status.

## 5. Общий мир
SharedWorld: id, title, description, publication_status.
TimelineEvent: id, shared_world_id, story_id, episode_id, title, description, chronology_key, in_universe_date nullable.
Самостоятельные истории могут не иметь shared_world_id и не включаться в общую хронологию.

## 6. Связи
TrackCharacter, TrackEpisode, TrackStory — многие-ко-многим.
Видео связываются с песнями, историями, эпизодами и персонажами через отдельные таблицы связей.

## 7. Книги
Книга «364 шага к себе» не входит в базу контента LETI UNIVERSE. Публичный сайт содержит только информационную карточку и внешнюю ссылку на отдельное приложение.

## 8. Статусы
idea → draft → review → approved → published → archived.
Только approved и published материалы допускаются к публичной публикации; публичный интерфейс показывает только published.

## 9. Авторские права
Для каждого медиа-ресурса: правообладатель, разрешённые действия, источник, лицензия/основание, разрешено ли скачивание.
