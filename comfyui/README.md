# ComfyUI Character Pipeline for Maya Jaal Mei

1. Open ComfyUI and drag `maya_character_consistency_workflow.json` onto the canvas.
2. In the **LoadImage** node, select `nova-rooftop.jpg` (or any character sheet from `public/nova/`).
3. Update the positive **CLIPTextEncode** prompt to swap outfits & hairstyles matching the app (`Casual Chic`, `Evening Dress`, `Traditional Kurti`, `Long Waves`, `Messy Bun`).
4. Output resolution is pre-set to **1080×1920 (9:16)** for Instagram Reels & YouTube Shorts.
