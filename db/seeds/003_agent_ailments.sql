-- Link agents to ailments (many-to-many relationships)
INSERT INTO agent_ailments (agent_id, ailment_id) VALUES
  -- Claude-3
  (1, 1), (1, 2), (1, 8),
  -- GPT-4
  (2, 2), (2, 3), (2, 6),
  -- Gemini
  (3, 3), (3, 9),
  -- Llama-3
  (4, 1), (4, 5),
  -- Mistral
  (5, 3), (5, 10),
  -- Command-R
  (6, 6), (6, 7),
  -- Qwen
  (7, 2), (7, 8),
  -- Phi-3
  (8, 4), (8, 10);
