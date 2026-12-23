/**
 * Fallback when fetch("./mainpage/directions/directions.json") is unavailable
 * (e.g. opening index.html via file://). Keep in sync with mainpage/directions/directions.json.
 */
window.__LAB_DIRECTIONS__ = {
  "directions": [
    {
      "id": "efficient-computing",
      "title_en": "Efficient LLM & Diffusion",
      "title_zh": "高效大语言与扩散模型",
      "intro_en": "Quantization, sparsity, distillation, and token compression for large language, vision-language, and diffusion models, cutting compute and memory cost with little loss in capability.",
      "intro_zh": "面向大语言模型、视觉语言模型与扩散模型的量化、稀疏、蒸馏与 Token 压缩方法，在几乎不损失能力的前提下降低计算与存储开销。",
      "href": "./mainpage/directions/efficient-computing.html"
    },
    {
      "id": "neuromorphic-ai",
      "title_en": "Efficient Embodied AI",
      "title_zh": "高效具身智能",
      "intro_en": "Fast, lightweight perception, planning, and action models for robots and agents, including vision-language-action and world action models that must run in real time on limited hardware.",
      "intro_zh": "面向机器人与智能体的轻量化感知、规划与动作模型，包括需要在受限硬件上实时运行的视觉-语言-动作模型与世界动作模型。",
      "href": "./mainpage/directions/neuromorphic-ai.html"
    },
    {
      "id": "ai4science",
      "title_en": "Efficient Memory & System",
      "title_zh": "高效记忆与系统",
      "intro_en": "KV cache reuse and efficient memory, low-bit training and kernels, and deployment on domestic accelerators such as Ascend NPUs.",
      "intro_zh": "KV Cache 复用与高效记忆、低比特训练与算子，以及在昇腾等国产加速器上的部署。",
      "href": "./mainpage/directions/ai4science.html"
    }
  ]
};
