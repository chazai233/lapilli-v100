<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/img/lapilli-banner-dark.png">
    <img src="docs/img/lapilli-banner-light.png" alt="Lapilli: Basalt on NVIDIA V100 GPUs. Qwen4-35B-A3B, Qwen3.8-Flash-Next, DeepSeek-V4.1-Flash, Qwen3.6-35B-A3B, Qwen3.8-27B, Hy4-flash, Inkling 2 Mini, Gemma 4 26B A4B, DaisyRose-27B, Tinfield-1, images and video, voice" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/chris83-dev/lapilli-v100/releases"><img src="https://img.shields.io/github/v/release/chris83-dev/lapilli-v100?label=release&color=c2410c" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/GPU-NVIDIA%20V100%20%C2%B7%20sm__70-76b900" alt="GPU: NVIDIA V100, sm_70">
  <img src="https://img.shields.io/badge/CUDA-12.6%20to%2012.9-0b6bcb" alt="CUDA 12.6 to 12.9">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux-57534e" alt="Platforms: Windows and Linux">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-57534e" alt="License: MIT"></a>
</p>

<p align="center">
  <b>你的 V100 还没到退休的时候。</b><br>
  这是 <a href="https://github.com/jesdga95/basalt">Basalt</a> 在 Volta（计算能力 7.0）上的移植版本，包含聊天页面、语音、图像和视频，以及实时监控功能。
</p>

<p align="center">
  <a href="#the-models">模型</a> ·
  <a href="#images-and-video">图像和视频</a> ·
  <a href="#the-voice">语音</a> ·
  <a href="docs/voice-tutorial.md">语音指南</a> ·
  <a href="#recommended-models">下载</a> ·
  <a href="#benchmarks">基准测试</a> ·
  <a href="#whats-new-in-v016">更新内容</a> ·
  <a href="#tested-by-the-community">社区</a> ·
  <a href="#quick-start-windows">快速开始</a> ·
  <a href="#build">构建</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.fr.md">Français</a>
</p>

> **关于这个 fork**：这里在 [chris83-dev/lapilli-v100](https://github.com/chris83-dev/lapilli-v100) v0.16.0-v100.1 的基础上增加了中文网页界面和 [Windows 一键启动/关闭脚本](launcher/README.md)。本说明主要由本地模型机器翻译，如有出入以 [英文原文](README.en.md) 为准。下文下载的官方发布包和从上游克隆的源码不含中文界面。

上游的 Basalt 仅针对 Blackwell（sm_120）。Lapilli 仅适用于 V100 显卡（sm_70）：对于 Blackwell 显卡，请使用 Basalt。一个
`basalt.exe` 在 V100 显卡上运行 Basalt 的九个模型家族中的七个，以及用 Basalt 自带转换器制作的它们的微调版本；
服务器保留了 Basalt 的 OpenAI 和 Anthropic API，并在 `/` 处提供 Lapilli 页面（Basalt 的仪表板移至
`/dashboard`）。页面的 **Images** 选项卡（带框风景图标）通过
[stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp) 的 `sd-server`，在同一批显卡上绘图、改图和生成视频，并带有声音。你还可以与
模型对话并听到它的回答（[语音](#the-voice)）。

*Lapilli 是火山喷发抛出的小碎片：玄武岩的小块。*

<p align="center"><img src="docs/img/lapilli-chat.png" alt="Lapilli 聊天页面：一个问题，折叠的推理过程和带有表格的格式化答案" width="860"></p>
<p align="center"><img src="docs/img/lapilli-images.png" alt="Images 选项卡：由 Qwen Image 2.1 Turbo 根据提示生成的图片" width="390">&nbsp;&nbsp;<img src="docs/img/lapilli-video.png" alt="带有 LTX-2.3 Video 的 Images 选项卡：一段带有声音、随时可播放的视频" width="462"></p>
<p align="center"><img src="docs/img/lapilli-monitor.png" alt="模型编写代码时的 Monitor：其状态、编写速度、两块 V100 和 CPU" width="600">&nbsp;&nbsp;<img src="docs/img/lapilli-phone.png" alt="手机上的聊天页面" width="178"></p>
<p align="center"><img src="docs/img/lapilli-about.png" alt="About 窗口：页面的设置，开启了在服务器上保留对话和图片，以及服务器保留的内容" width="860"></p>
<p align="center"><img src="docs/img/lapilli-settings.png" alt="Flash-Next 的 Engine 设置部分：上下文长度、图像输入、草稿以及每次相同的文本，为每个模型保留" width="600"></p>
<p align="center"><img src="docs/img/lapilli-experts.png" alt="Experts 选项卡：Flash-Next 的所有 24,576 个专家，按它们存储的位置和使用频率分类" width="860"></p>
<p align="center"><sub>聊天页面及其在手机上的版本，使用两块 V100 上的 Qwen3.8-Flash-Next；由 Qwen Image
2.1 Turbo 生成的图片和由 LTX-2.3 生成的带有声音的视频，位于 Images 选项卡中；Monitor（带有脉冲线的选项卡）和 Experts 选项卡
（三个六边形），Flash-Next 的所有 24,576 个专家，在它编写代码时；About 窗口（选项卡末尾的 ⓘ 按钮），其中在服务器上保留了对话和图片；Flash-Next 的 Engine 设置。此构建版本的截图。截图为原版界面；本 fork 的页面另有中文版本（About, <b>Page settings</b>）。</sub></p>

> 基于 Basalt 0.7.3（`fc721dec`，2026 年 12 月 10 日）及其后的 57 次提交（截至 `aaec0942`，2026 年 12 月 14 日）。
> 按原样提供，不提供支持（参见 [Support](#support)）。

<a id="the-models"></a>

## 模型

| | GPU | Pack | 写入速度 | 提示词读取 | 与 BF16 的质量对比 |
|---|---|---|---|---|---|
| **Qwen4-35B-A3B**<br><sub>35B 混合专家，3B 激活</sub> | **1 × V100** | 45.4 GB，官方 Pack，或其 GPTQ 版本（见下文） | **147** tokens/s（对话中使用 drafter），186（结构化输出） | 4K 时 5,165 tokens/s，16K 时 5,077，32K 时 4,963 | KLD 0.08923，相同 top-1 92.85%（其对话套件）；GPTQ：0.07022，93.68% |
| **Qwen3.6-35B-A3B**<br><sub>35B 混合专家，3B 激活</sub> | **1 × V100** | 22.6 GB，官方 Pack | **303** tokens/s（对话中使用 drafter），496（结构化输出） | 4K 时 7,059 tokens/s，16K 时 6,113，32K 时 5,063 | KLD 0.01218，相同 top-1 96.79%（其对话套件） |
| **Qwen3.8-27B**<br><sub>稠密，NVFP4</sub> | **1 × V100** | 21 GB，官方 Pack | **93** tokens/s（对话中使用 drafters），234（结构化输出） | 4K 时 1,351 tokens/s，16K 时 1,232，32K 时 1,102 | KLD 0.02286，相同 top-1 93.45% |
| **Inkling 2 Mini**<br><sub>26B 混合专家</sub> | **1 × V100** | 19.7 GB，官方 `DQ8` Pack | **137** tokens/s（对话中使用 DSpark drafter），262（结构化输出）；使用 DFlash 2 时为 **149** 和 259 | 4K 时 3,038 tokens/s，16K 时 2,707，32K 时 2,448 | KLD 0.00290，相同 top-1 97.82% |
| **DaisyRose-27B**<br><sub>27B 的微调版本</sub> | **1 × V100** | 23.7 GB，转换版（见下文） | **73** tokens/s（对话中使用 drafter），204（结构化输出） | 4K 时 1,360 tokens/s，16K 时 1,236，32K 时 1,101 | KLD 0.02474，相同 top-1 92.24% |
| **Gemma 4 26B A4B**<br><sub>混合专家，图像输入</sub> | **1 × V100** | 18.4 GB，官方 Pack | **221** tokens/s（对话中使用 drafter），351（结构化输出） | 4K 时 4,596 tokens/s，16K 时 3,880，32K 时 3,202 | KLD 0.03057，相同 top-1 96.17%（其对话套件） |
| **DeepSeek-V4.1-Flash Coder**<br><sub>192 专家，IQ2_XXS</sub> | 2 × V100 | 192 GB，转换版（见下文） | **96** tokens/s（代码），64（散文），使用 DSpark drafter | 4K 时 532 tokens/s | 此 Pack 无 BF16 参考（[见下文](#measured-details)） |
| **Qwen3.8-Flash-Next**<br><sub>混合专家</sub> | 2 × V100 | 115 GB，`UD-Q4_K_XL` | **145** tokens/s（带推理的长回答），103（短回答） | 4K 时 2,980 tokens/s，16K 时 3,524，32K 时 3,432 | KLD 0.04945，相同 top-1 92.75% |
| **Tinfield-1**<br><sub>Flash-Next 的微调版本</sub> | 2 × V100 | 115 GB，转换版（见下文） | **147** tokens/s（带推理的长回答），103（短回答） | 4K 时 2,993 tokens/s，16K 时 3,529，32K 时 3,437 | 与 Flash-Next 的 BF16 对比：KLD 0.04867，相同 top-1 92.82% |
| **Hy4-flash**<br><sub>220B，12B 激活</sub> | 2 × V100 | 159 GB，官方 Pack | **81** tokens/s（带推理的长回答），90（代码） | 4K 时 502 tokens/s，16K 时 844 | KLD 0.21097，相同 top-1 86.20% |

在一台机器上测得：2 × V100-SXM2 32 GB，处于其默认 300 W 功耗限制下（在 PCIe 3.0 x16 和 x4 链路上，对等访问关闭：见下文），Intel Core i9-14900K，96 GB 内存，Windows 10，CUDA 12.6，NVIDIA 驱动 561.17，模型包位于 NVMe SSD 上。
测量时间为 2026 年 12 月 19 日至 21 日，使用本仓库的构建版本，依次运行各个模型，分为两个会话交替运行 v0.14（第二次顺序反转）：每个数值为两个会话的平均值，v0.14 在同一晚次的数值见 [基准测试页面](docs/benchmarks.md#against-v014)。通过服务器测得的速度为三次运行的中位数；`basalt-bench` 的数值为其三次运行的平均值。质量评估使用 Basalt 自身的门控机制（`basalt-bench --kld 100`：100 个块通过解码路径，与 BF16 参考值对比；对于 Qwen4-35B-A3B、Qwen3.6-35B-A3B 和 Gemma 4，使用上游提供的 417 轮对话套件中的 `--quality` 参数）。Tinfield-1 没有自己的 BF16 参考值：与 Flash-Next 对比时，其数值衡量的是它与 BF16 版 Flash-Next 的差距（包含其微调部分）。

<a id="benchmarks"></a>

## 基准测试

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/bench/qwen4-dark.svg"><img src="docs/assets/bench/qwen4-light.svg" alt="Qwen4-35B-A3B 在一块 V100 上：写入和读取，其官方模型包及其 GPTQ 版本" width="860"></picture></p>
<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/bench/a3b-writing-dark.svg"><img src="docs/assets/bench/a3b-writing-light.svg" alt="Qwen3.6-35B-A3B 在一块 V100 上：在八个提示下的写入速度，Lapilli v0.11 与 250 W 下的 llama.cpp 对比，以及与 NInfer 发布的 200 W 数据对比" width="860"></picture></p>

实心柱是在此处、同一张卡、使用相同的客户端和相同的提示词测得的；斜纹柱是另一个项目自行发布的数据。与其他引擎的对比是在 v0.11 下测得的；v0.16 与 v0.14 逐模型对比：[与 v0.14 对比](docs/benchmarks.md#against-v014)。 **[所有图表、其表格、其数据及其测试条件](docs/benchmarks.md)**，其中另一个引擎领先的提示词 · **[Lapilli 在 V100 上的运行方式](docs/v100.md)**：Blackwell 被什么取代，每个部分带来了什么以及什么没有帮助。

<a id="images-and-video"></a>

## 图像和视频

页面的 **Images**（图像）选项卡根据提示生成图片、编辑您自己的图片，并制作长达五秒的视频（LTX-2.3 版本包含声音）。它在单张显卡上以第二个引擎的身份运行 stable-diffusion.cpp 的 `sd-server`：每张显卡同时只运行一个引擎，因此生成图片时会卸载聊天模型并启动 `sd-server`，而下一条聊天消息则会停止它并重新加载聊天模型。在生成过程中，页面会显示粗略预览和剩余时间。视频最终以由 `ffmpeg` 生成的 MP4 格式返回，可在页面中直接播放。

| 页面中显示的名称 | 功能说明 | 单张 V100 上的性能 | 模型许可证 |
|---|---|---|---|
| **Qwen Image 2.1 Turbo** | 8 步生成图片，并支持基于参考图片的编辑 | 1024 × 1024 分辨率需 11.4 秒 | [Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) |
| **Qwen Image 2.1** | 速度较慢但更精细，支持引导提示和负向提示 | 1024 × 1024 分辨率需 101 秒 | [Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) |
| **Qwen Image Edit 2511 Lightning** | 8 步编辑您的图片 | 1024 × 1024 分辨率需 55 秒 | Apache 2.0 |
| **Qwen Image Edit 2511** | 编辑您的图片，同时保持人脸、物体和文本不变 | 1024 × 1024 分辨率需 229 秒 | Apache 2.0 |
| **Wan 2.2 Video** | 根据提示或起始图片生成视频 | 5 秒时长、832 × 480 分辨率需 276 秒 | Apache 2.0 |
| **LTX-2.3 Video** | **带声音**的视频，根据提示或起始图片生成 | 5 秒时长、768 × 512 分辨率需 59 秒 | [LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) |

表中时间为从点击到页面中生成完成文件的时间，前提是模型已预先加载（即连续执行的第二个任务）。在聊天消息之后或模型切换后的第一个任务，会先启动 `sd-server` 并读取模型文件：Turbo 版本因模型文件位于 NVMe SSD 上，额外增加 12 秒。

**标签页会自动安装其模型。** Windows 归档文件包含为 sm_70 构建的 `sd-server`，且不含图像模型：在标签页中选择一个模型，接受其许可协议，然后点击 **Install**（安装）。服务器会从 Hugging Face 下载其文件，使用此处测量的修订版本，通过 SHA-256 校验每一个文件并将其放置到位；如果下载中断，它会在中断处继续。每个模型都有各自的许可协议，其中一些模型使用的文本编码器也有各自的许可协议：在使用它们生成的内容之前，请先阅读这些许可协议。大小、许可协议、手动设置（Linux，您自己的文件）以及服务器的选项：[docs/images.md](docs/images.md)。

<a id="the-voice"></a>

## 语音

点击聊天中的麦克风，然后说话。它会在您说完后听到，大声回答，并在您打断时停止。所说的内容会以打字对话的形式写在聊天中，您可以继续在聊天中输入。

**[语音，逐步指南](docs/voice-tutorial.md)**：从零开始到一次对话，然后到您的手机，只需十分钟。

<p align="center"><img src="docs/img/lapilli-voice.png" alt="聊天中的语音对话：三个被听到并回答的问题，以及语音在说话时的光球" width="860"></p>

所有内容都在您的机器上运行，与聊天模型并列，聊天模型保持不变：您所说的内容会以打字消息的形式到达它。默认情况下（关闭），语音不运行任何内容。

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/voice/how-dark.png"><img src="docs/img/voice/how-light.png" alt="语音的工作原理：在浏览器中，麦克风和扬声器；在运行 Lapilli 的机器上，即语音所属的机器，无论您是否说完，耳朵，您的模型，语音；从您最后一个词到其第一个声音只需 0.7 秒" width="860"></picture></p>

| 部分 | 它是什么 | 运行位置 |
|---|---|---|
| 耳朵 | Cohere Transcribe 2.0 (Apache 2.0) | 聊天模型未使用的大 V100，否则是处理器上的小模型 |
| 语音 | Pocket TTS 的 27 种声音 (MIT；每种声音都有其许可协议) | 处理器 |
| | 或 Qwen3-TTS 的 9 种声音 (Apache 2.0) | 聊天模型未使用的 V100 |
| 句子结尾 | Silero VAD 和 Smart Turn 用于语音的听感，其余部分用于单词本身 | 处理器 |
| 监听对象 | VoxLock 和 CAM++ (Apache 2.0)：一种声音，从其他声音中挑选出来 | 处理器 |

- **在你最后一个字之后 0.7 秒开始回答**，使用 Qwen3.6-35B-A3B 模型在一块 V100 上运行，耳朵在另一块 V100 上，语音在处理器上：六个问题，从句子结束到回答的第一个声音，0.70 到 0.78 秒，而一个听起来未完成的句子需要 1.4 秒。
- **聊天模型保持其速度**：该模型在没有语音的情况下以 277 tokens/s 的速度书写对话，在有耳朵、语音和下面的过滤器同时工作时，处理器上没有停顿，速度也是 277 tokens/s。Flash-Next 也在处理器上计算专家，从单独使用过滤器时的 97 降到 95，再到三个同时使用时降到 94。在模型自己的卡上，耳朵和语音会占用一半的速度，因此服务器从不单独将它们放在那里。
- **它听你说话，而不是听电视**。麦克风听到整个房间：当法语电视开启时，比人声低 12 dB，每分钟记录了 116 个词，回答等待了 8 秒直到电视安静。语音模式跟随开始对话的声音，或者你在页面上录制的声音（几句话，保存在你的机器上）。使用录制的声音，12 个人的 60 个句子都被电视听到，12% 的词错误（没有电视时是 2%），没有消息来自电视。在安静的房间里，耳朵直接获取你的麦克风。
- **它让你思考**。“我想，嗯……”不是句子的结束：它等待。在 846 个请求中，人们向银行说话，它从未将完成的请求误认为未完成的请求。
- **打喷嚏不是消息**。在 2,000 个日常噪音中，27 个以词结束；在 944 个短句子中（80 个由人发出，其他由合成语音发出），只有一个丢失。
- **它不会自己回答**。通过扬声器，它听到自己的声音回来，并将其与你的声音区分开，这样你可以在没有耳机的情况下打断它。在 Chrome 和 Firefox 中尝试，在模拟房间中。
- **Wi-Fi 暂停不会结束它**。页面在十秒内注意到，自动打开另一个连接，继续听同一个声音，回答在切断的句子处恢复。
- **法语和英语**，或其中一种：每个回答都由其语言的声音朗读。
- **从手机**：浏览器只将麦克风提供给 https 页面，因此服务器也通过 https 回答，使用同一个地址，只需一个开关。在 iPhone 上，当服务器生成自己的证书时，Safari 拒绝页面的 WebSocket：对话则通过普通请求进行，自动完成。
- **为你的程序**：OpenAI 的 `/v1/audio/transcriptions` 和 `/v1/audio/speech`。

<p align="center"><img src="docs/img/voice/install.png" alt="“关于”窗口中的“语音”部分：1，开关；2，需接受的许可协议；3，下载；下方，您所使用的语言" width="600">&nbsp;&nbsp;<img src="docs/img/voice/phone.png" alt="电话上的语音对话" width="167"></p>

“关于”中的**语音**功能可启用并下载所需内容：一种语言需 1.0 GB，大型语音模型需额外 2.1 GB。其余内容及各部分的具体测量数据见：[docs/voice.md](docs/voice.md)。

<a id="recommended-models"></a>

## 推荐模型

上述每个数据包所基于的模型及其下载位置。每个数据包在其 Hugging Face 页面上均有各自的许可证。

上下文长度、图像输入以及仅部分模型具备的设置均在页面（关于，**引擎设置**）中配置，并针对每个模型文件单独保存：默认情况下为 65,536 个 token，且当包包含视觉编码器时启用图像输入。以下命令将这些设置保留在页面中；命令行上的 `--max-context N` 或 `--vision` 参数可覆盖这些设置。多个包可以共享一个服务器：在配置文件中列出它们，并在页面（关于，**模型**）中切换，如 [docs/configuration/models.md](docs/configuration/models.md#on-two-v100s) 所示。关于，**模型** 页面还会下载服务器尚未拥有的上述包，构建那些没有现成包的模型，并在不重启的情况下将其添加到服务器列表中：详见 [从页面下载模型](docs/configuration/models.md#downloading-models-from-the-page)。

<p align="center"><img src="docs/img/lapilli-downloads.png" alt="关于窗口中的模型部分：服务器当前拥有的模型及其可下载的模型，每个模型均显示其大小及在 V100 上测得的性能" width="600"></p>

<a id="qwen4-35b-a3b-on-one-v100"></a>

### Qwen4-35B-A3B，在单张 V100 上

Qwen 的混合专家模型：350 亿参数，30 亿激活参数；40 层（30 层 Gated DeltaNet，10 层带索引器的注意力），256 个专家，每个 token 选 8 个，另有一个共享专家，支持思考、工具调用和图像输入，包内带有模型自身的 MTP 草稿模型。它的 n-gram 表留在磁盘上，每个 token 都要读取：请把模型包放在 NVMe 硬盘上。

同一模型的两个包，速度相同。选一个：

- **Qwen4-35B-A3B**：Basalt 发布的原始包。无需构建。
- **Qwen4-35B-A3B, GPTQ**：使用 Basalt 较新包中的专家，并经 GPTQ 校准的同一包。其答案更接近全精度模型：在 417 次对话中，与全精度模型的发散度（KLD）为 0.0703，而原始包为 0.0894；首次 token 与全模型一致的比例为 93.7%，而原始包为 92.8%。其读写速度与第一个包相同。在 About 的 **Models** 中，它由第一个包和较新包中约 18 GB 的数据构建而成。

此外，**Models** 还构建 **Qwen4-35B-A3B, DFlash 2**，即添加了 RadixArk 的 DFlash 2 块草稿生成器的同一包，并使用该草稿生成器启动：JSON 写入速度显著加快，散文生成速度稍慢（[v0.16 中的新功能](#whats-new-in-v016)）。

Basalt 针对此模型的最新版包（修订版 `1b307022` 及之后）还将其其他权重更改为本发行版无法读取的格式（int8 密集层和头部，FP8 超连接）：请使用以下修订版。

- **包**：`Qwen4-35B-A3B-NVFP4.basalt`，45.4 GB：官方 Basalt 包，修订版 `48ac2749`。此处数据基于其首次上传（`c0bba5d2`）测量：权重相同；仅嵌入在元数据中的许可证文本不同。
- **下载**：[jesdga/Qwen4-35B-A3B-Basalt](https://huggingface.co/jesdga/Qwen4-35B-A3B-Basalt)（修订版 `48ac2749`）·
  [直接链接](https://huggingface.co/jesdga/Qwen4-35B-A3B-Basalt/resolve/48ac27498ea36dbcc56db55fe96eba6b4b05626a/Qwen4-35B-A3B-NVFP4.basalt)
- **需求**：一块 32 GB 的 V100 GPU，包需存放在 NVMe 驱动器上

```bat
hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --revision 48ac27498ea36dbcc56db55fe96eba6b4b05626a --local-dir models
bin\basalt.exe serve models\Qwen4-35B-A3B-NVFP4.basalt --gpu 0 --port 8080
```

**手动组装 GPTQ 包**：Basalt 的转换器会取第一个包中的每个部分以及较新包中的 `experts` 部分（大小和布局相同），并在包的元数据中标注其专家来源。页面仅下载所需的三个部分（18.1 GB：头部、专家和元数据）；手动操作时，整个较新包（34.4 GB）可生成相同的文件：

```bat
hf download jesdga/Qwen4-35B-A3B-Basalt Qwen4-35B-A3B-NVFP4.basalt --revision 1b3070221a6b6d8fd40a591049c0db298378ed5f --local-dir checkpoints\qwen4-gptq
.venv\Scripts\python tools\convert\convert.py --sections-from models\Qwen4-35B-A3B-NVFP4.basalt --experts-from checkpoints\qwen4-gptq\Qwen4-35B-A3B-NVFP4.basalt --out models\Qwen4-35B-A3B-NVFP4-GPTQ.basalt
bin\basalt.exe serve models\Qwen4-35B-A3B-NVFP4-GPTQ.basalt --gpu 0 --port 8080
```

打包后的完整大小为 45,373,384,990 字节（SHA-256 `d3709314…`），即 About、**Models** 构建部分。

**与完整模型的接近程度**：两个全精度参考实现（vLLM 和 transformers，BF16）之间的 KLD 差异在 0.023 以内。为了区分引擎与打包文件，还使用从打包文件中读取的权重运行了参考实现：仅权重的四舍五入就引入了 0.072 的误差，而引擎在此基础上未增加任何可测量的误差（+0.0001 ± 0.0009）。在权重相同的情况下，V100 引擎与完整计算的差距为 0.016，比 vLLM 更接近。更好的答案需要更精确的权重：因此有了 GPTQ 打包文件。

<a id="qwen36-35b-a3b-on-one-v100"></a>

### Qwen3.6-35B-A3B，在单张 V100 上

350 亿参数、30 亿激活参数的混合专家模型：40 层（30 层 Gated DeltaNet，10 层门控注意力），256 个专家，每个 token 选 8 个，另有一个共享专家，支持思考、工具调用和图像输入，上下文最多 262,144 个 token，包内带有模型自身的 MTP 草稿模型。

- **Pack**: `Qwen3.6-35B-A3B-NVFP4.basalt`，22.6 GB：官方 Basalt 包
- **Download**: [jesdga/Qwen3.6-35B-A3B-Basalt](https://huggingface.co/jesdga/Qwen3.6-35B-A3B-Basalt)（版本 `6db0622a`）
  · [直接链接](https://huggingface.co/jesdga/Qwen3.6-35B-A3B-Basalt/resolve/6db0622af0e2027f6537c9e5d48ee537d429d63c/Qwen3.6-35B-A3B-NVFP4.basalt)
- **需求**: 一块 32 GB 的 V100

```bat
hf download jesdga/Qwen3.6-35B-A3B-Basalt Qwen3.6-35B-A3B-NVFP4.basalt --revision 6db0622af0e2027f6537c9e5d48ee537d429d63c --local-dir models
bin\basalt.exe serve models\Qwen3.6-35B-A3B-NVFP4.basalt --gpu 0 --kv int8 --port 8080
```

**持续对话**：从缓存读取的轮次会读取其之前的回复及其新消息。模型自身的模板将之前回答的思考过程排除在历史记录之外，因此这些 token 永远不会被保留。

<a id="qwen38-27b-on-one-v100"></a>

### Qwen3.8-27B，在单个 V100 上

270 亿参数的稠密模型：64 层（48 层 Gated DeltaNet，16 层门控注意力），支持思考和工具调用，上下文最多 262,144 个 token，包内有两个一次写多个 token 的草稿模型：DFlash 2 块草稿模型和模型自身的 MTP 层。引擎会根据文本，使用能保留更多 token 的那一个。

- **Pack**: `Qwen3.8-27B-QUASAR-NVFP4.basalt`, 21.1 GB：官方 Basalt 包（NVFP4 权重，来自 QUASAR 的检查点）
- **Download**: [jesdga/Qwen3.8-27B-Basalt](https://huggingface.co/jesdga/Qwen3.8-27B-Basalt) · [直接链接](https://huggingface.co/jesdga/Qwen3.8-27B-Basalt/resolve/main/Qwen3.8-27B-QUASAR-NVFP4.basalt)
- **Needs**: 一块 32 GB 的 V100

```bat
hf download jesdga/Qwen3.8-27B-Basalt Qwen3.8-27B-QUASAR-NVFP4.basalt --local-dir models
bin\basalt.exe serve models\Qwen3.8-27B-QUASAR-NVFP4.basalt --gpu 0 --kv int8 --port 8080
```

**持续对话**：从缓存读取的延续对话仅读取其新增的 token（在 v0.9 中测量，经过 9,038 个 token 后的一轮对话耗时 1.6 秒；在 v0.8 中为 2.7 秒）；其回答在末尾部分可能与从头开始读取的同一对话存在细微差异。使用 `--exact-resume` 时，服务器会保留每一轮对话的检查点，以便从头读取时能够截断块（每 4,096 个 token 一个块，在单张显卡上）：对于重新读取最多 4,095 个 token 的情况，回答逐位完全相同（经测量，在上述情况下额外耗时 1.2 秒）。

<a id="inkling-2-mini-on-one-v100"></a>

### Inkling 2 Mini，在单张 V100 上

Thinking Machines Lab 的混合专家模型：262 亿参数，34 亿激活参数（128 个专家，每个 token 选 8 个），中间 12 层对每个 token 运行三次，支持图像输入，上下文最多 1,048,576 个 token，包内带有 DSpark 草稿模型。Basalt 为它写的草稿器面向 Blackwell；Lapilli 给它提供了 V100 路径，默认开启，输出文本与关闭时相同。

- **Pack**: `Inkling-2-Mini-NVFP4-DQ8.basalt`，19.7 GB，修订版 `3d27b47c` 的官方包：其最后四层的路由专家在发行版中为 MXFP8 格式，在 Q8_0 格式下具有相同的值，V100 可通过其 dp4a 路径运行。较新的 `MX8` 包将其保留为 MXFP8 格式；未在 V100 上测试。
- **Download**:
  [jesdga/Inkling-2-Mini-Basalt](https://huggingface.co/jesdga/Inkling-2-Mini-Basalt/tree/3d27b47c40f290ecfbf3ae70265bddb65c2635c1)
  · [直接
  链接](https://huggingface.co/jesdga/Inkling-2-Mini-Basalt/resolve/3d27b47c40f290ecfbf3ae70265bddb65c2635c1/Inkling-2-Mini-NVFP4-DQ8.basalt)
- **需求**: 一块 32 GB 的 V100

```bat
hf download jesdga/Inkling-2-Mini-Basalt Inkling-2-Mini-NVFP4-DQ8.basalt --revision 3d27b47c40f290ecfbf3ae70265bddb65c2635c1 --local-dir models
bin\basalt.exe serve models\Inkling-2-Mini-NVFP4-DQ8.basalt --gpu 0 --vram-reserve-mib 700 --port 8080
```

**DFlash 2 草稿生成器**：[incoai 的块草稿生成器](https://huggingface.co/incoai/Inkling-2-Mini-DFlash2)，用于 Inkling，在几秒钟内添加到上述包中，在页面（关于、**模型**、*Inkling 2 Mini, DFlash 2*）中或通过手动方式（[如何操作](docs/configuration/models.md#downloading-models-from-the-page)）添加。相同的文本：149 / 259 / 139 tokens/s（对话 / 结构化 / 散文），而 DSpark 为 137 / 264 / 118。

**持续对话**：从缓存读取的对话轮次仅读取其新 token；其回答可能与从头开始读取的相同对话不同（在 v0.9 中测量的情况下，从第 31 个 token 开始）。使用 `--exact-resume`（在一块卡上），Inkling 以固定 4,096 个 token 的块读取提示，从提示的开头计数，服务器在每个块上保留每轮的检查点：相同的回答，逐位相同（已测量），每轮多花费约 0.5 秒，且 10,000 个 token 的提示读取速度慢了 1.2%。

<a id="daisyrose-27b-a-fine-tune-of-the-27b-on-one-v100"></a>

### DaisyRose-27B，27B 的微调版本，在一块 V100 上

RadixArk 的 [DaisyRose-27B](https://huggingface.co/RadixArk/DaisyRose-27B) 是 Qwen3.8-27B 通过强化学习进一步训练的版本（Apache 2.0 许可证），根据作者的说法，它在代理任务上优于其基础模型。它具有 27B 的架构和分词器，因此 Basalt 的转换器从 RadixArk 的 NVFP4 检查点构建其包，使用 27B 的 DFlash 2 草稿生成器，大约需要两分钟。V100 没有 FP8：其 FP8 注意力机制和 Gated DeltaNet 权重在加载时变为 Q8_0，因此在卡上比 27B 多占用 2.8 GiB，并且每个 token 读取的字节数多 17%。

- **检查点**：[RadixArk/DaisyRose-27B-NVFP4](https://huggingface.co/RadixArk/DaisyRose-27B-NVFP4)（修订版 `d7a48599`，6 个文件）
- **草稿生成器**：[z-lab/Qwen3.8-27B-DFlash2](https://huggingface.co/z-lab/Qwen3.8-27B-DFlash2)（修订版 `50307d4c`）
- **需求**：一块 32 GB 的 V100

```bat
hf download RadixArk/DaisyRose-27B-NVFP4 --revision d7a485994f1cc0c756efb9f157a9842b2df703fc --local-dir checkpoints\daisyrose-nvfp4
hf download z-lab/Qwen3.8-27B-DFlash2 --revision 50307d4c4cde6860d4eee73e2547cd786fe8e8a4 --local-dir checkpoints\dflash2
.venv\Scripts\python tools\convert\convert.py --checkpoint checkpoints\daisyrose-nvfp4 --drafter checkpoints\dflash2 --name "DaisyRose-27B NVFP4" --out models\DaisyRose-27B-NVFP4.basalt
bin\basalt.exe serve models\DaisyRose-27B-NVFP4.basalt --gpu 0 --kv int8 --port 8080
```

打包完成后的总大小为 23,749,973,433 字节。上游没有 BF16 参考版本：其质量指标所对比的模型与 Basalt 的构建方式相同，均源自 BF16 GGUF 格式（[bartowski](https://huggingface.co/bartowski/RadixArk_DaisyRose-27B-GGUF)），并通过 llama.cpp 的 `llama-perplexity` 工具进行评估。

**继续对话**：对于 27B 模型，从缓存中继续生成一个轮次耗时 1.6 秒（使用 v0.9 版本测量；v0.8 版本为 2.8 秒）；在 `--exact-resume` 参数下，输出结果逐比特完全一致（经测量，额外耗时 1.2 秒）。

<a id="gemma-4-26b-a4b-on-one-v100"></a>

### Gemma 4 26B A4B，在单张 V100 上运行

Google 的混合专家模型：260 亿参数，40 亿激活参数，30 层（其中 25 层读取 1,024 个 token 的滑动窗口），支持图像输入，上下文最多 262,144 个 token，包内自带草稿模型。V100 没有 FP8：加载时它的 FP8 矩阵会变成 Q8_0 块。从 v0.11 起，它的注意力、提示词专家和 8-bit 矩阵运行在 V100 自己的 BF16 乘积内核上，而不是模拟的 BF16 上；它的草稿模型从整个词表的索引中挑选，该索引知道对话自身用过的 token。

- **Pack**: `Gemma-4-26B-A4B-it-NVFP4-F8.basalt`，18.4 GB，修订版 `aec7c37c` 的官方包。
- **Download**:
  [jesdga/Gemma-4-Basalt](https://huggingface.co/jesdga/Gemma-4-Basalt/tree/aec7c37c4ed2c0066d56d8597aa064f0114c81e6) ·
  [直接
  链接](https://huggingface.co/jesdga/Gemma-4-Basalt/resolve/aec7c37c4ed2c0066d56d8597aa064f0114c81e6/Gemma-4-26B-A4B-it-NVFP4-F8.basalt)
- **需要**: 一块 32 GB 的 V100
- **LoRA 适配器**: GGUF 或 PEFT，使用 llama.cpp 的选项和请求字段，以及带有适配器的模型的第二个模型名称：[docs/lora.md](docs/lora.md)

```bat
hf download jesdga/Gemma-4-Basalt Gemma-4-26B-A4B-it-NVFP4-F8.basalt --revision aec7c37c4ed2c0066d56d8597aa064f0114c81e6 --local-dir models
bin\basalt.exe serve models\Gemma-4-26B-A4B-it-NVFP4-F8.basalt --gpu 0 --port 8080
```

**持续对话**：在 V100 上，如果在另一个位置截断提示词，会给出其部分行的其他位。默认情况下，从缓存继续的轮次仅读取其新 token（在 v0.9 中测量，经过 9,290 个 token 后的轮次耗时 1.9 秒；在 v0.8 中为 3.2 秒），并且其回答可能与从头开始读取的同一对话不同（在测量的案例中，从第 44 个 token 开始）。使用 `--exact-resume` 时，服务器会在从头读取时截断每个块（每 2,048 个 token）的位置保留每个轮次的检查点：下一个轮次从那里开始读取，使用相同的块，并逐位给出相同的回答（已测量），最多可重新读取 2,047 个 token（在测量的案例中额外耗时 1.3 秒）。

<a id="deepseek-v41-flash-coder-on-two-v100s"></a>

### DeepSeek-V4.1-Flash Coder，在两块 V100 上

DeepSeek-V4.1-Flash 是一种混合专家模型：40 层，每层 384 个专家，每个 token 选择 6 个专家加上一个共享专家。
ISTA-DASLab 的 GSQ-RCO Coder 是专为代码设计的版本，每层保留 384 个专家中的 192 个，采用 IQ2_XXS 格式；Unsloth 的 DSpark
草稿生成器一次写入多个 token。没有现成的 Basalt 包：你需要从 GGUF 文件构建它（下载约 184 GB，构建完成后为 192 GB）。

- **模型**：
  [ISTA-DASLab/DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-GGUF](https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-GGUF)
  （修订版 `54229d38`）：`IQ2_XXS/` 的五部分（72.1 GB）、Engram 表 `DeepSeek-V4.1-Flash-Engram-IQ4_NL.gguf`
  （110.6 GB）和 `mmproj-DeepSeek-V4.1-Flash-1017-BF16.gguf`（1.0 GB）
- **草稿生成器**：[unsloth/DeepSeek-V4.1-Flash-1017-GGUF](https://huggingface.co/unsloth/DeepSeek-V4.1-Flash-1017-GGUF)
  （修订版 `dfcee0ec`）：`dspark-DeepSeek-V4.1-Flash-1017-Q8_0.gguf`（8.0 GB）
- **需求**：两块 V100 32 GB，96 GB 内存（保留 20 GB 空闲，其内存层已固定），高速 NVMe SSD

1. 将五个 `IQ2_XXS` 部分、`mmproj` 文件和 Engram 表放入一个文件夹，将 Engram 表重命名为第六部分：`DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-IQ2_XXS-00006-of-00006.gguf`。
2. 转换，然后添加草稿生成器（转换器以内存映射方式读取 GGUF 文件：从 NVMe SSD 转换约需 10 分钟，从硬盘转换则超过一小时），然后启动服务器：

```bat
.venv\Scripts\python tools\convert\convert.py --gguf <folder>\DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-IQ2_XXS-00001-of-00006.gguf --mmproj <folder>\mmproj-DeepSeek-V4.1-Flash-1017-BF16.gguf --out models\DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-IQ2_XXS.basalt
.venv\Scripts\python tools\convert\convert.py --dspark dspark-DeepSeek-V4.1-Flash-1017-Q8_0.gguf --into models\DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-IQ2_XXS.basalt --undo-dir models\dspark-undo
bin\basalt.exe serve models\DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-IQ2_XXS.basalt --gpu 0,1 --kv fp16 --vram-reserve-mib 700 --ram-reserve-mib 20480 --port 8080
```

完成的包大小为 192,059,655,012 字节，分为 14 个部分。其针对 192 个专家的专家排名（基于模型通过 `tools/profiles/derive_pruned_profile.py` 导出）位于 `data/profiles/` 中。V100 不支持 FP8：缓存使用 fp16。

<a id="qwen38-flash-next-on-two-v100s"></a>

### Qwen3.8-Flash-Next，在两块 V100 上运行

混合专家架构：512 个专家中的 48 层（36 层 Gated DeltaNet，12 层 QSA 注意力机制），每个 token 选择 10 个专家，包中包含 MTP 草稿生成器，并支持图像输入。无法放入显存的专家从 RAM 读取，每层的 token 表为每个 token 从包中读取：请将包保留在 NVMe SSD 上。

- **包**：`Qwen3.8-FN-UD-Q4_K_XL.basalt`，115 GB（K-量化：该模型的 NVFP4 包需要 FP4 硬件支持）
- **下载**：[jesdga/Qwen3.8-Flash-Next-Basalt](https://huggingface.co/jesdga/Qwen3.8-Flash-Next-Basalt) · [直接链接](https://huggingface.co/jesdga/Qwen3.8-Flash-Next-Basalt/resolve/main/Qwen3.8-FN-UD-Q4_K_XL.basalt)
- **需求**：两块 32 GB V100，96 GB RAM，高速 NVMe SSD
- **更小版本**：`Qwen3.8-FN-UD-IQ3_XXS.basalt`（87.6 GB，同一页面），由用户在单块 16 GB V100 上运行：参见 [报告](docs/community/v100-16gb-linux.md)

```bat
hf download jesdga/Qwen3.8-Flash-Next-Basalt Qwen3.8-FN-UD-Q4_K_XL.basalt --local-dir models
bin\basalt.exe serve models\Qwen3.8-FN-UD-Q4_K_XL.basalt --gpu 0,1 --kv int8 --mmap-experts --resident-experts --peer-exclusive --vram-reserve-mib 700 --ram-reserve-mib 16384 --port 8080
```

<a id="tinfield-1-a-fine-tune-of-the-flash-next-on-two-v100s"></a>

### Tinfield-1，基于 Flash-Next 微调，在两块 V100 上运行

badtheorylabs 的 [Tinfield-1](https://huggingface.co/badtheorylabs/Tinfield-1) 是 Flash-Next 针对终端操作和长软件任务进一步训练的版本（采用 Qwen Community License 1.0 许可证）。仅更改了其注意力机制、Gated DeltaNet 和超连接权重：其专家模块、路由器、头部、嵌入层、视觉编码器以及 MTP 层均沿用 Flash-Next 的设计。因此，其模型包包含独立的 GGUF 文件，并整合了 Flash-Next 包中的草稿生成器和视觉部分，运行速度与 Flash-Next 相同。

- **模型**：[badtheorylabs/Tinfield-1-Q4_K_XL-GGUF](https://huggingface.co/badtheorylabs/Tinfield-1-Q4_K_XL-GGUF)（版本 `ea53c4c6`，分为六个部分，共 111 GB）
- **基础包**：上述 Flash-Next 包（其草稿生成器和视觉部分已复制到新包中）
- **需求**：两块 V100 32 GB 显卡、96 GB 内存、高速 NVMe SSD

```bat
hf download badtheorylabs/Tinfield-1-Q4_K_XL-GGUF --revision ea53c4c66cff9efdd08c96423838d9a221cca53e --local-dir checkpoints\tinfield
.venv\Scripts\python tools\convert\convert.py --gguf checkpoints\tinfield\tinfield-1-Q4_K_XL-00001-of-00006.gguf --sections-from models\Qwen3.8-FN-UD-Q4_K_XL.basalt --compat-bf16 --name "Tinfield-1 Q4_K_XL" --out models\Tinfield-1-Q4_K_XL.basalt
bin\basalt.exe serve models\Tinfield-1-Q4_K_XL.basalt --gpu 0,1 --kv int8 --mmap-experts --resident-experts --peer-exclusive --vram-reserve-mib 700 --ram-reserve-mib 16384 --port 8080
```

`--compat-bf16` 将 GGUF 以 Q8_0 格式存储的小矩阵转换为引擎读取的 BF16 格式。打包后的文件大小为 115,250,943,691 字节；`convert.py --verify` 会将其与 GGUF 进行比对：除 483 个被转换为 BF16 的张量外，其余每个张量都逐字节完全一致。`--dry-run` 会列出将要写入的区块，但不实际写入任何内容。

<a id="hy4-flash-on-two-v100s"></a>

### Hy4-flash，在两块 V100 上运行

腾讯的混合专家模型：220B 参数，12B 激活参数，一个在推理过程中从包中读取的 Engram 表，图片
输入，以及最多 1,048,576 个 token 的上下文（Tencent Hy License 1.0）。

- **Pack**: `Hy4-flash-NVFP4.basalt`，159 GB：官方 Basalt 包
- **Download**: [jesdga/Hy4-flash-Basalt](https://huggingface.co/jesdga/Hy4-flash-Basalt) · [直接链接](https://huggingface.co/jesdga/Hy4-flash-Basalt/resolve/main/Hy4-flash-NVFP4.basalt)
- **需求**：两块 V100 32 GB，96 GB 内存，高速 NVMe SSD。每个专家必须能放入一张显卡或内存中：在 96 GB 内存下，请保留 10 GB 作为预留空间，如下所示。

```bat
hf download jesdga/Hy4-flash-Basalt Hy4-flash-NVFP4.basalt --local-dir models
bin\basalt.exe serve models\Hy4-flash-NVFP4.basalt --gpu 0,1 --kv fp16 --vram-reserve-mib 856 --ram-reserve-mib 10240 --port 8080
```

选择你需要的上下文：如果没有 CUDA 的虚拟内存管理（测试机器上的 V100 在 Windows 下没有此功能），引擎会在启动时预留整个缓存。其中，262,144 个 token 占用第一张卡的 3.6 GiB；1,048,576 个 token 占用 14.3 GiB，这会导致卡上可用的专家更少，并使写入速度降低约三分之一。

<a id="measured-details"></a>

## 测量细节

以下数据为 v0.16 版本，测量时间为 2026 年 12 月 19 日至 21 日（条件见[模型](#the-models)）；“v0.14”是在相同夜晚交替测量得到的 v0.14 版本。更多提示词、其他长度、其他功耗限制及其他引擎：[基准测试](docs/benchmarks.md)。

写入速度取决于所写的文本：草稿生成器对某些文本的猜测优于其他文本。在单卡上，发布版本每次运行写入相同的文本，但 v0.16 和 v0.14 并不总是写入相同的文本：对于 Qwen3.8-27B 和 DaisyRose-27B 在对话和散文场景中，对于 Qwen3.6-35B-A3B 在散文场景中，以及在对话场景中可能也是如此。在这些情况下，两行之间的差距（高达 15%）是由于文本变化引起的，而这些运行无法区分引擎添加的内容。在双卡上，文本每次运行都会变化（参见 Flash-Next 和 Tinfield-1）。

<details>
<summary><b>Qwen4-35B-A3B 在单张 V100 上</b></summary>

整个模型位于一张卡上，其 NVFP4 专家在读取时进行解码，其 n-gram 表在每个 token 处从包中读取。其草稿生成器是模型自身的 MTP 层，它从整个头部的索引中选择 token。两个包，相同的引擎：官方版本及其 GPTQ 版本。

| 与 BF16 对比（上游的 417 个对话套件） | 平均 KLD | 相同 top-1 token |
|---|---|---|
| 官方包 | 0.08923 | 92.85% |
| 其 GPTQ 版本 | 0.07022 | 93.68% |

| 写入 (`basalt-bench -t conv,struct,prose`, seed 7) | 对话 | 结构化 | 散文 |
|---|---|---|---|
| 官方包，其 MTP 草稿生成器（默认） | 147 | 186 | 135 |
| 官方包，v0.14，相同夜晚 | 142 | 180 | 131 |
| 其 GPTQ 版本 | 145 | 187 | 136 |

| 提示词读取，tokens/s | 4K | 16K | 32K |
|---|---|---|---|
| 官方包 | 5,165 | 5,077 | 4,963 |
| 官方包，v0.14，相同夜晚 | 2,945 | 3,197 | 3,165 |
| 其 GPTQ 版本 | 5,170 | 5,079 | 4,979 |
| 双卡上的官方包（`--gpu 0,1`，v0.14 拒绝此配置） | 4,741 | 5,079 | 4,917 |

| 通过服务器的消息，首词 | 200 tokens | 400 | 1,500 | 12,000 |
|---|---|---|---|---|
| v0.16 | 0.13 s | 0.18 s | 0.40 s | 2.66 s |
| v0.14，相同夜晚 | 0.29 s | 0.39 s | 0.78 s | 4.13 s |

添加了 RadixArk 的 DFlash 2 起草器的官方包，使用相同引擎：

| 写作（`basalt-bench -t conv,struct,prose`，种子 7） | 对话 | 结构化 | 散文 |
|---|---|---|---|
| 其 MTP 起草器（V100 上的默认值） | 147 | 186 | 135 |
| `--drafter dflash2` | 151 | 298 | 128 |

| 提示词读取，tokens/s | 4K | 16K | 32K |
|---|---|---|---|
| 其 MTP 起草器 | 5,170 | 5,086 | 4,976 |
| `--drafter dflash2` | 4,815 | 5,023 | 4,960 |

</details>

<details>
<summary><b>Qwen3.6-35B-A3B 在单张 V100 上</b></summary>

整个模型位于单张卡上（19.3 GiB），其 NVFP4 专家和 Q8 矩阵在读取时解码；窗口内的专家仅读取一次供所有使用它们的行共用，提示词中的专家在 Volta 的张量核心上运行。其起草器是模型自身的 MTP 层：每个草稿都是一条链的一步，只要还有更多值得生成，链就会继续，并从整个头部的索引中选择其 token。

| | Lapilli，1 × V100 | Basalt 在 RTX 5090 上的数据 |
|---|---|---|
| 平均 KLD（上游的 417 场对话套件） | 0.01218 | 0.0119 |
| 相同的 top-1 token | 96.79% | 96.82% |

| 写作（`basalt-bench -t conv,struct,prose`，种子 7） | 对话 | 结构化 | 散文 |
|---|---|---|---|
| v0.16，其 MTP 起草器（默认值） | 303 | 496 | 256 |
| v0.14，相同夜晚 | 278 | 497 | 259 |
| 无起草器（`--spec 0`） | 143 | 139 | 143 |

| 提示词读取，tokens/s | 4K | 16K | 32K |
|---|---|---|---|
| v0.16 | 7,059 | 6,113 | 5,063 |
| v0.14，相同配置 | 6,468 | 5,626 | 4,705 |

| 通过服务器的消息，首词 | 200 tokens | 400 | 1,500 | 12,000 |
|---|---|---|---|---|
| v0.16 | 0.10 s | 0.11 s | 0.25 s | 1.79 s |
| v0.14，相同配置 | 0.13 s | 0.15 s | 0.28 s | 1.91 s |

</details>

<details>
<summary><b>Qwen3.8-27B 在单张 V100 上</b></summary>

V100 没有 FP4 或 FP8 张量核心。加载时，包的 NVFP4 平面就地变为 ggml 的 NVFP4 块，FP8 头变为 Q8_0；产品在 dp4a 路径上运行，对于提示词和五行或以上的窗口，则在 Volta 自身的张量核心上运行。提示词的产品就地读取 NVFP4 块，并在通往张量核心的过程中将其转换为 FP16，每次最多约一千个 token；超过此数量后，权重首先以切片方式精确解码为 FP16，使用一种固定算法。两者都为行提供相同的位数，无论块的大小如何（`BASALT_DENSE_DIRECT=0` 关闭第一个，`BASALT_DENSE_HGEMM=0` 关闭第二个）。窗口的张量核心产品提供 dp4a 产品的位数。激活值在 dp4a 路径上保持 8 位，Blackwell 在此将其舍入为 4 位。

| | Lapilli，1 × V100 | Basalt 在 RTX 5090 上的数据（int8 缓存） |
|---|---|---|
| 困惑度（BF16: 6.7411） | 6.8294 | 6.826 |
| 平均 KLD | 0.02286 | 0.0259 |
| 相同 top-1 token | 93.45% | 92.89% |

| 写入（`basalt-bench -t conv,struct,prose`，种子 7） | 对话 | 结构化 | 散文 |
|---|---|---|---|
| v0.16，其两个草稿生成器（默认） | 93 | 234 | 72 |
| v0.14，相同配置 | 81 | 234 | 74 |
| 无草稿生成器（`--spec 0`） | 39 | 39 | 39 |

| 提示词读取，tokens/s | 4K | 16K | 32K |
|---|---|---|---|
| v0.16 | 1,351 | 1,232 | 1,102 |
| v0.14，相同配置 | 1,281 | 1,182 | 1,073 |

| 通过服务器的消息，首词 | 200 tokens | 400 | 1,500 | 12,000 |
|---|---|---|---|---|
| v0.16 | 0.27 s | 0.40 s | 1.13 s | 9.24 s |
| v0.14，相同夜晚 | 0.37 s | 0.51 s | 1.18 s | 9.54 s |

每秒 token 数，以回答中的 token 计。

</details>

<details>
<summary><b>Inkling 2 Mini 在单张 V100 上</b></summary>

| | Lapilli，1 × V100 | Basalt 在 RTX 5090 上的数据 |
|---|---|---|
| 困惑度 (BF16: 7.0633) | 7.0727 | 7.0695 |
| 平均 KLD | 0.00290 | 0.00305 |
| 相同 top-1 token | 97.82% | 97.76% |

| 写作 (`basalt-bench -t conv,struct,prose`，种子 7) | 对话 | 结构化 | 散文 |
|---|---|---|---|
| v0.16，pack 的 DSpark 草稿生成器（默认） | 137 | 262 | 118 |
| v0.16，DFlash 2 草稿生成器 | 149 | 259 | 138 |
| v0.14，相同夜晚 (DSpark) | 138 | 265 | 118 |
| v0.14，相同夜晚 (DFlash 2) | 150 | 260 | 138 |
| 无草稿生成器 (`--spec 0`) | 106 | 102 | 106 |

| 提示词读取，tokens/s | 4K | 16K | 32K |
|---|---|---|---|
| v0.16 | 3,038 | 2,707 | 2,448 |
| v0.14，相同夜晚 | 3,005 | 2,693 | 2,439 |

提示词在 Volta 的张量核心上运行其注意力机制、专家模块和 8 位投影，其循环控制器以 FP32 运行。在 V100 上，为 Blackwell 的大 L2 缓存设计的专家模块 L2 预取功能已关闭。

</details>

<details>
<summary><b>DaisyRose-27B 在单张 V100 上</b></summary>

| | DaisyRose-27B | Qwen3.8-27B，相同运行 |
|---|---|---|
| 困惑度 (自身 BF16: 6.7646) | 6.8338 | 6.8294 |
| 平均 KLD | 0.02474 | 0.02286 |
| 相同 top-1 token | 92.24% | 93.45% |
| 使用草稿生成器写作，对话 / 结构化 / 散文 | 73 / 204 / 60 | 93 / 234 / 72 |
| 相同，v0.14，相同夜晚 | 82 / 204 / 59 | 81 / 234 / 74 |
| 4K / 16K / 32K 提示词读取 | 1,360 / 1,236 / 1,101 | 1,351 / 1,232 / 1,102 |
| 相同，v0.14，相同夜晚 | 1,282 / 1,183 / 1,066 | 1,281 / 1,182 / 1,073 |

| 通过服务器的消息，首词 | 200 tokens | 400 | 1,500 | 12,000 |
|---|---|---|---|---|
| v0.16 | 0.27 s | 0.40 s | 1.13 s | 9.18 s |
| v0.14，同一晚 | 0.37 s | 0.51 s | 1.19 s | 9.55 s |

</details>

<details>
<summary><b>Gemma 4 26B A4B 在单张 V100 上</b></summary>

加载时，包的 FP8 矩阵变为 Q8_0 块（229 个矩阵，2.79 GiB）。窗口产品使用 `dp4a` 读取它们，NVFP4 专家为所有使用它的行读取每个矩阵一次；提示的注意力、专家和 8 位产品在 Volta 的张量核心上运行。在单张卡上测量，带有其 fp16 缓存（默认）。

| 写入（`basalt-bench -t conv,struct,prose`，种子 7） | 对话 | 结构化 | 散文 |
|---|---|---|---|
| v0.16，带有起草器（默认） | 221 | 351 | 174 |
| v0.14，同一晚 | 221 | 352 | 174 |
| 无起草器（`--spec 0`） | 114 | 109 | 115 |

| 提示读取，tokens/s | 4K | 16K | 32K |
|---|---|---|---|
| v0.16 | 4,596 | 3,880 | 3,202 |
| v0.14，同一晚 | 4,592 | 3,874 | 3,192 |


与上游对话套件中的 BF16 相比（417 次对话，`--quality`）：KLD 0.03057 ± 0.0015，相同 top-1 token 96.17%（v0.14：0.03057，96.17%；Basalt 在 RTX 5090 上：0.0293，96.25%）。其窗口产品在 V100 上与双精度（`q8_blocks_window_test`）进行检查，16 个窗口的每一行给出的位与单独时相同。

</details>

<details>
<summary><b>DeepSeek-V4.1-Flash Coder 在两张 V100 上</b></summary>

写入，贪婪，通过服务器（预热后三次运行的中位数）：代码上 96 tokens/s（完整的 Python 类，512 tokens），散文上 64（256 tokens），使用 DSpark 起草器，两者与 v0.14，同一晚大致相同。其专家随着对话的进行而移动，其文本及其速度也随之变化，从一次运行到下一次。在十二次文本逐个写入与 v0.14 对比中：+10.2%。

| 通过服务器读取提示词 | 330 个 token | 1,500 | 5,700 |
|---|---|---|---|
| v0.16 | 2.3 秒 | 4.8 秒 | 9.4 秒 |
| v0.14，同一晚运行 | 2.4 秒 | 6.1 秒 | 12.3 秒 |

本包没有 BF16 参考基准。与完整的 DeepSeek-V4.1-Flash（384 个专家，Basalt 的 `dsv41-bf16-base.kld`，基础 PPL 2.7314）相比，它在 wikitext-2 的 100 个块上取得了 PPL 5.4274、KLD 0.85421 以及相同的 top-1 token 准确率 70.37%（v0.12：5.4213、0.85408 和 70.29%）。这些指标衡量的是移除一半专家和使用 IQ2_XXS 量化对文本整体造成的影响，而非本包自身的误差：本包专为代码设计。

该模型为其 Q5_K 产品保留了更快的 V100 布局，默认仅对此模型启用：启用后，每行的位数取决于其窗口宽度，但其文本表现还取决于专家的位置（在显卡上还是在内存中），且每次运行可能不同。设置 `BASALT_MULTI_V70=0` 可关闭此功能。

</details>

<details>
<summary><b>Qwen3.8-Flash-Next 和 Tinfield-1 在两块 V100 上的表现</b></summary>

| | Flash-Next | Tinfield-1 | Basalt 发布的 Flash-Next 包数据（RTX 5090） |
|---|---|---|---|
| 困惑度（Flash-Next 的 BF16：3.2733） | 3.3234 | 3.2170 | 3.321 |
| 平均 KLD，相对于 Flash-Next 的 BF16 | 0.04945 | 0.04867 | 0.0496 |
| 相同的 top-1 token 准确率 | 92.75% | 92.82% | 92.63% |

v0.14，同一晚使用相同命令再次运行：KLD 为 0.04963 和 0.04923，相同的 top-1 token 准确率为 92.68% 和 92.68%。

| 每秒 token 数 | Flash-Next, v0.16 | v0.14, 同一晚运行 | Tinfield-1, v0.16 | v0.14, 同一晚运行 |
|---|---|---|---|---|
| 写作，简短回答（256 个 token，温度 0） | 103 | 102 | 103 | 97 |
| 写作，带推理的长回答（1,500 个 token） | 145 | 135 | 147 | 138 |
| 写作，对话 / 结构化 / 散文（`basalt-bench`） | 102 / 200 / 95 | 95 / 185 / 91 | 102 / 199 / 93 | 95 / 186 / 90 |
| 4K / 16K / 32K 提示词读取 | 2,980 / 3,524 / 3,432 | 1,262 / 1,548 / 1,575 | 2,993 / 3,529 / 3,437 | 1,258 / 1,547 / 1,571 |

| 通过服务器的消息，首词 | 200 个 token | 400 | 1,500 | 12,000 |
|---|---|---|---|---|
| v0.16 | 0.22 秒 | 0.32 秒 | 0.69 秒 | 3.57 秒 |
| v0.14，同一晚 | 0.48 秒 | 0.70 秒 | 1.40 秒 | 7.75 秒 |

单次提示在两张卡上说明不了太多：文本本身在每次运行时都会发生变化，即使在 temperature 为 0 时，专家的位置和速度也随之改变。在同一版本的两次运行之间，同一晚：短回答和长回答最多相差 7%，对话中相差 10%，散文相差 6%；结构化输出保持其长度，速度在 2% 以内。与 v0.14 相比，十二篇依次撰写的文本：Tinfield-1 +17.4%，Flash-Next +19.2%。

</details>

<details>
<summary><b>Hy4-flash 在两张 V100 上</b></summary>

| | Lapilli，2 × V100 | Basalt 的数据（RTX 5090 和 RTX 5060 Ti） |
|---|---|---|
| 平均 KLD | 0.21097 | 0.201 |
| 相同的 top-1 token | 86.20% | 86.09% |

v0.14，同一晚使用相同命令和相同内存再次运行：KLD 0.20848，相同的 top-1 token 86.20%。

NVFP4 在此模型上比在其他模型上成本更高，在 Blackwell 上也是如此。写入：带有推理的长回答（1,500 个 token）为 81 个 token/s，代码（一个完整的 Python 类，512 个 token）为 90 个 token/s，与 v0.14 同一晚相同（其文本在每次运行时都会变化，速度也随之变化）；提示读取在 4K 时为 502 个 token/s，在 16K 时为 844 个 token/s（v0.14 为 502 和 800）。依次撰写的十二篇文本：速度与 v0.14 大致相同。其第一张卡保留了每层 512 个专家中的 141 个：其内存占用为 856 MiB。其提示注意力（MLA）在 Volta 的张量核心（WMMA）上运行；第二张卡的专家行在通过总线之前以 FP16 格式对每个 token 求和。

</details>

在一张 V100 上，229 个 GPU 奇偶校验测试中有 184 个通过，45 个被跳过：它们测试 V100 不经过的路径并说明原因（Blackwell 和 Hopper 的内核：FP8、FP4、TMA、块缩放张量核心；线程块集群；int8 张量核心；V100 不运行的融合读取；它拒绝的缓存），或者需要模型包或第二张卡，但运行未提供，或者需要驱动器的虚拟内存管理。0 个失败（v0.14 中有 10 个）。这十个是在 Blackwell 上记录的指纹，其位顺序在 Volta 上不同（V100 自己的指纹现在与它们并列），上游的容差比 V100 路径更严格，以及一个在两张卡之间分割的 GDN 混合器测试，该测试将整个层及其两半写入同一个缓冲区（分割本身是正确的）。上游检查提示的乘积在每个块宽度下给出相同的位（`prefill_width_test`），V100 在四种形状中的一种上失败，但在其要求的设置 `--exp prefill_narrow=2` 下通过。默认情况下，为了速度，cuBLAS 没有此类算法的形状（640 × 2560 及更小）仅在块的 1,024 行内保持这些位。对于单卡模型，无论其窗口宽度如何，乘积的每一行都给出相同的位，因此草稿者改变速度，从不改变答案；在两张卡上，对于给定的专家位置，这同样成立，而专家位置默认随模型写入而移动（`--adapt-fixed` 使其固定）。对于单卡，当其专家不能完全容纳时，也是如此，例如 Qwen4 在 1M 上下文（四分之三在 RAM 中）：然后答案可能在每次运行时发生变化，即使使用相同的种子，除非配置文件中的模型行设置 `"adapt-fixed": true`。

**持续对话**（使用 v0.8 和 v0.9 测量）。默认情况下，从缓存续接的对话仅读取其新 token，速度最快：其答案在末尾部分可能与从头读取的同一对话略有不同（提示词分块的方式不同导致舍入差异），且每种方式在重放时给出相同的答案。在 8,000 到 9,300 个 token 的对话的第二轮中测量：DeepSeek Coder 从第 5 个 token 开始不同，Flash-Next 从第 23 个 token 开始不同，Tinfield-1 从第 25 个 token 开始不同，Inkling 2 Mini 从第 31 个 token 开始不同，27B 从第 33 个 token 开始不同，Gemma 4 从第 44 个 token 开始不同；Hy4-flash 和 DaisyRose-27B 写出了相同的词，但位不同。使用 `--exact-resume` 时，Gemma 4、27B、DaisyRose-27B 和 Inkling 2 Mini（在一张卡上）从提示词开头开始以固定大小分块，服务器在该网格上保留每轮的检查点：续接的对话会给出与从头读取的同一对话完全相同的答案（已测量），代价是：每轮重新读取最多一个块（在约 9,000 个 token 后测量：Gemma 4 为 1.3 秒，27B 和 DaisyRose-27B 为 1.2 秒，Inkling 为 0.5 秒），且 Inkling 读取 10,000 个 token 的提示词慢 1.2%。该标志对 DeepSeek Coder、Hy4-flash、Flash-Next 和 Tinfield-1 没有任何影响，服务器在启动时会说明：它们将最常用的专家保留在卡上，并在 CPU 或第二张卡上计算其他专家，且该放置方式遵循对话；CPU 的舍入方式与卡不同。如果冻结，该放置方式将根据模型和任务消耗其写作速度的 13% 到 43%（已测量：Flash-Next 在长答案上 -27%，Tinfield-1 -28%，DeepSeek Coder 和 Hy4-flash 在结构化输出上 -43%），因此它们保持原样。

自 v0.11 起，当模型模板在答案结束后以另一种方式写入该开头时，一轮的检查点会位于答案开头之前（Qwen3.6-35B-A3B 将早期答案的思考排除在历史记录之外，Gemma 4 将空思考通道排除）：在此之前，这两个模型在每轮都会重新读取整个对话（[已测量](docs/benchmarks.md#long-conversations)）。在智能体循环中，其步骤的检查点会在用户自身轮次的检查点之前离开缓存。

<a id="whats-new-in-v016"></a>

## v0.16 的新特性

v0.15 未发布：其内容已包含在此版本中。v0.16 基于 Basalt 0.7.3 及其后的 57 个提交（v0.14 基于 Basalt 0.6.2 及其 12 月 5 日的 `main` 分支）。以下所有图表均为 v0.16 与 v0.14 的对比，测量条件相同（同一晚、同一台机器）。

- **在两块 V100 上，Flash-Next 和 Tinfield-1 读取提示的速度提高了 2.0 到 2.3 倍。** 相同的文本，同一晚，Flash-Next，首词：

  | 新 token 数 | v0.14 | v0.16 |
  |---|---|---|
  | 352 | 0.59 秒 | 0.28 秒 |
  | 1,322 | 1.23 秒 | 0.61 秒 |
  | 6,258 | 4.27 秒 | 1.96 秒 |
  | 11,827 | 7.75 秒 | 3.57 秒 |
  | 21,131 | 11.99 秒 | 5.69 秒 |

  智能体的一轮对话（在 6,000 到 92,000 的对话中新增 600 或 2,500 个 token）读取速度提高了 1.9 到 2.1 倍，并且每次只生成一个答案（默认设置）时，读取过程中被移开的专家会回到首词旁边，而 v0.14 则在读取过程中将它们放回。质量相同：Flash-Next 的 KLD 为 0.0495 对比 0.0496；Qwen4 套件中 417 次对话的 KLD 为 0.0892 对比 0.0894。逐步变更详情：[Lapilli 在 V100 上的运行方式](docs/v100.md#what-v016-changed-on-a-v100)。
- **卡片并行读取长提示的速度提高了 1.8 到 2.1 倍**（`--gpu-mode split`）：提示被切割，使得没有卡片需要等待其他卡片。Qwen4-35B-A3B 在两块 V100 上使用 INT8 K/V：807 个 token 耗时 244 毫秒，而非 509 毫秒；25,635 个 token 耗时 3.69 秒，而非 6.19 秒；使用 `basalt-bench`，4,096 / 16,384 / 32,768 个 token 的提示读取速度为 5,618 / 6,836 / 7,206 个 token/秒，而非 2,968 / 3,913 / 4,352。该问题来自 BumBee-dev，涉及三块 V100（#13）。
- **在一块 V100 上，Qwen4-35B-A3B 的读取速度提高了 1.6 到 2.3 倍**：360 个 token 耗时 148 毫秒，而非 342 毫秒；2,802 个 token 耗时 0.66 秒，而非 1.14 秒；15,212 个 token 耗时 2.9 秒，而非 4.7 秒。
- **其他单卡模型读取速度提高了 2% 到 45%，短消息提升最多。** Qwen3.8-27B 和 DaisyRose-27B 读取 200 个 token 的消息速度提高了 44% 到 45%（27B 模型：215 毫秒，而非 310 毫秒），400 个 token 的消息提高了 21%，长提示提高了 2% 到 4%；Qwen3.6-35B-A3B 在所有长度下读取速度提高了 6% 到 17%。
- **同时生成多个答案的写入速度提高了最多 3.4 倍。** 使用多个槽位时，Qwen3.6-35B-A3B 在两个答案同时写入时丢失了其草稿，而 27B 和 DaisyRose 的共享窗口超过了 V100 窗口内核所需的 16 行。两者均已修复。每秒 token 数，所有答案合计，在一块 V100 上，每个答案仅写入其独有的文本：

| 同时回答数量 | Qwen3.6-35B-A3B, v0.14 | v0.16 | Qwen3.8-27B, v0.14 | v0.16 |
|---|---|---|---|---|
| 2 | 193 | 357 | 114 | 127 |
| 4 | 192 | 486 | 84 | 157 |
| 8 | 172 | 586 | 64 | 189 |

现在在“关于”页面、**引擎设置**、**同时处理的请求数**，或使用 `--max-running` 参数时，可以指定同时处理多个回答；默认值为 1，在 Linux 下亦然（[从 v0.14 升级](#upgrading-from-v014)）。

当启用多个槽位时，Qwen4 的 MTP 草稿生成器对超过 64 个新 token 的提示词的记忆内容，现在将归属于该提示词自身的槽位（此修复来自 Basalt）。在未启用该功能的情况下，在一块 V100 GPU 上配置两个槽位（`--max-running 2`）并使用约 465 词的提示词进行测试：使用完全相同的文本，逐字符一致；草稿保留率从 65.6%（仅生成单个回答时）提升至 66.6%；生成速度提高 1.0% 至 2.4%（从 135.3 至 135.5 tokens/s 提升至 136.8 至 138.5 tokens/s）；对于同时生成的第一个回答，草稿保留率为 67.1%（原为 66.1%），第二个回答则高出 0.2 个百分点。若提示词包含的新 token 数量不超过 64 个，则……
通过解码窗口（`--short-read 64`）：对其没有任何变化。一次生成一个答案（默认设置），速度保持不变。
在 V100 上，Qwen4、Flash-Next 和 Tinfield-1 现在仅针对多个答案中的每一个，生成与其时间价值相匹配的草稿，而不是整个窗口：引擎会对其窗口进行计时，并按照每个草稿被保留的可能性顺序分配草稿，只要每个草稿每秒能带来更多 token（`BASALT_EXP_DRAFT_COST=0` 可关闭此功能；一次生成一个答案和 `--reproducible` 保持原样）。无论是否启用该功能，Qwen4 生成的文本逐字符完全一致。与 v0.14 相比，所有答案合计：在一块 V100 上，Qwen4-35B-A3B 生成两个答案的速度提升了 18%（四个答案：220 tokens/s，v0.14 为 218）；在两块 V100 上，Flash-Next 生成两个
速度快了 31%（four：133 tokens/s，v0.14 版本为 116），Tinfield-1 快了 25%。
- **拥有多个会话槽位时，每个会话保持其独立状态。** 在这三个模型上，当第一个回答刚结束时，模型记忆中的回答末尾 token 可能会被旁边正在撰写的回答的 token 所替换。在 Lapilli v0.12 及更高版本中（Linux 下默认启用，Windows 下需设置 `--max-running` 为 2 或更大）：如果一个邻居在两次回复之间进行写作，原本 12 个会话中有 12 个获得了第二次回复，而现在这 12 个会话中没有一个能获得第二次回复。此问题已修复，并向 Basalt 报告。
- **当会话内存几乎满时，服务器不再停止响应**（多个会话槽位）：一个长读取操作为正在运行的回答腾出了空间，但它自己占据了位置，其他回答等待它，它也等待其他回答，导致死锁。在相同条件下，一个有空间的短请求被拒绝，而一个回答可能在中间结束。通过用占位模型让随机客户端与真实服务器对抗测试发现：在 v0.14 中 80 个种子中有 65 个通过，此后所有种子均通过。
- **在两条消息之间请求标题不再消耗整个会话。** 聊天页面会在每次回答后向模型请求标题、标签或想法。默认情况下一次只处理一个回答，此类请求会占用整个会话的位置，导致下一条消息需要重新读取整个会话。现在会话在 RAM 中等待（一个会话占用内存，而 2.5 GB 保持空闲）；那些永远不会再出现的提示在三次之后停止被复制（设置 `--conversation-cache-min-tokens` 为一个极大值可禁用此功能）。在 3,000 token 的文本上，每条消息后生成一个标题和标签；从第二条消息开始，仅保留第一个词：

| | v0.14 | v0.16 |
|---|---|---|
| Qwen3.8-Flash-Next, 两块 V100 | 2.43 秒 | 0.41 秒 |
| Qwen3.8-27B | 2.68 秒 | 0.72 秒 |
| Qwen3.6-35B-A3B | 0.54 秒 | 0.19 秒 |

来自 Basalt 的修复：当存在多个槽位时，对于其程序未返回思考过程的命名会话，不再在每条消息时完整读取；模型使用与分词器不同的 token 拼写的回复会被识别；Inkling 2 的存储对话会被回取，而不是从头读取；长时间暂停后的回合会保留其在缓存中的位置。
- **等待轮次的客户端会收到服务器的通知。** 等待的请求（等待另一个回答结束、等待图片读取、等待模型加载）每 10 秒在四个 API 上都会收到一次心跳信号，以防止客户端放弃。Claude Code 在 10 分钟内未收到文本时仍会放弃：`docs/running.md` 说明了如何为其提供更多时间。
- **工具调用。** Qwen4 在其思考中编写的调用会被执行而不是显示；对于 Qwen4，仅显示调用样式的回答不会被作为调用执行；持有参数闭合标签的值不再丢失调用；`tool_choice: required` 配合多个工具时，允许模型按其学习的方式书写工具名称；接受带有悬空引用、包含 2,000 个元素的列表或固定选项的工具。Gemma 4 不再丢失其参数持有列表或对象的调用。接受数字或文本的参数会按原样返回数字，并保留日期或 `3.10` 的原始格式。回答中的撇号（"it's called 'strata'"）不再显示 `<|im_end|>`。
- **Codex、Claude Code 及其他客户端：** 未提供自有工具的 Codex 运行会获取其输入声明的工具；恢复的 Codex 会话、由其他服务压缩的历史记录以及 `allowed_tools` 均被接受；思考过程也作为 Codex 显示的摘要输出；被截断的调用报告为不完整，而因 token 限制截断的调用不再以文本形式输出；`/v1/chat/completions` 计算推理 token。工具搜索返回其加载的工具。在两个请求之间发送的停止信号不再丢失。来自客户端或被标题截断的半个 emoji 会被读取为 `�`，而不是被拒绝的请求。
- **图片和视频** 从名称包含空格的文件夹中读取。具有 `idle-unload` 的模型在加载后不再立即卸载。从页面构建的模型会显示进度，且不遗留未完成的文件。
- **关于页面打开一个独立窗口**，大小合适，覆盖在使用中的视图之上。左侧：回答者、通过所有设置的搜索（英文或法文，**搜索设置**，或 `/` 键），以及各部分：**Models**（模型）、**Model and engine**（模型与引擎）、**Engine settings**（引擎设置）、**Default answers**（默认回答）、**Voice**（语音）、**Hardware**（硬件）、**Connect your tools**（连接工具）、**Page settings**（页面设置）、**Credits**（致谢）。右侧：一次显示一个部分。在手机上，先显示部分列表，然后显示部分。其关闭按钮、Esc 键或点击变暗的页面可关闭它；在手机上，其箭头返回到列表。
- **页面顶部的卡片**：在模型状态旁边，每个运行该模型的卡片显示其显存使用情况（内存芯片图标、百分比和进度条）、功耗（瓦特）和负载，数据来自页面已有的读数；当模型有两个或更多时，显示卡片的编号。当头部空间不足时，功耗和负载最先隐藏，然后是芯片图标，接着是百分比，最后是进度条；手机不显示任何内容。标签页显示其图标，打开的标签页同时显示名称；关于页面仅显示其 ⓘ 按钮。每个名称在工具提示中保持完整
以及供屏幕阅读器使用。
- **法语页面以法语显示服务器的原因**，通过手势调出：引擎设置或默认答案被拒绝、重启的结果、**加载**、**使用**、**卸载**或在**模型**中下载被拒绝、在**图像**中图片或安装失败、**语音**部分的 https 开关及其文件、聊天请求被拒绝（引擎自身的行保持英文）。以模型、文件或文件夹名称开头的句子保留其大小写，同样使用英文。
- **线程跟随压缩过程。** 当页面写入长对话的摘要（**压缩对话**）时，线程跟随它，就像跟随一个回答一样：摘要和等待它的消息不再滑出底部。
- **引擎设置显示正在进行的更改** 在 **应用并重启** 之后立即显示：**等待当前响应完成…** 仅在正在写入响应时，**正在重启引擎…** 否则；之前的更改结果暂时不再显示。
- **Qwen4-35B-A3B 的 Q8_0 GGUF 转换**（Unsloth 和 bartowski 的，由 Factual6672 在 #19 中请求）。它们的第 41 个块是草稿层，而不是模型的层：它被排除在外，草稿器和视觉来自官方包。在两台串联的 V100 上（`--gpu 0,1 --gpu-mode split`）：对话中 134 tokens/s，JSON 中 166，KLD 0.0344。没有标记器的 GGUF 在句子中被拒绝。参见 [来自 GGUF](docs/models/qwen4-35b-a3b.md#from-a-gguf)。
- **Qwen4 的草稿器使用 `--kv int8`** 在 V100 的张量核心上运行注意力：Andrew Leech 的拉取请求 #15，他的提交；相同的回答（`BASALT_DRAFT_V70=0` 关闭它）。Qwen4 的草稿器现在从整个头的索引中选择其 token。
- **V100 上的 Qwen4 的 DFlash 2 草稿器。** Qwen4-35B-A3B 包采用 RadixArk 的 DFlash 2 块草稿器（`convert.py --drafter … --into …`：[草稿](docs/models/qwen4-35b-a3b.md#drafting)）。关于，**模型**，提供 **Qwen4-35B-A3B, DFlash 2**：带有该草稿器的 Qwen4 包，以它启动（`--drafter dflash2`），因为在 V100 上 MTP 仍然是具有两者的包的默认草稿器。Qwen4-35B-A3B 仍然是推荐的。一台 V100，tokens/s，MTP 然后 DFlash 2：对话中 147 和 151，JSON 中 186 和 298，散文 135 和 128；16,384 个 token 的提示读取速度为 5,086 和 5,023。贪婪回答在任一草稿器和无草稿器时保持相同的词（比较了 8 个回答）。
- **处理器的部分**：RAM 中的专家在每次取八个 token 的内核上运行（2 位到 4 位 GGUF 格式），并在处理器具有 AVX-VNNI 的地方运行。DeepSeek-V4.1-Flash Coder 读取 1,400 到 7,000 个 token 的提示快 27% 到 30%。
- **底层 Basalt 0.7.3，以及其后续的 57 次提交。** 它们在 V100 上的十个模型中带来了什么：
  - 在一张卡上同时有多个回答，Qwen4-35B-A3B 以 8,192 个 token 的片段读取长提示，其他回答在它们之间写入；它可以从另一个槽的检查点启动请求，即使该槽正在写入；
  - 停在 RAM 中的对话保持在 RAM 中，它们的内存在等待时被锁定；磁盘层在另一个回答继续时写入对话，并一次读取一个片段（`--conversation-cache-disk-queue-mib`，`--conversation-cache-disk-min-tokens`）；`--conversation-cache-eviction value` 首先释放保存读取最少的对话；
  - 在请求中，`thinking_temperature` 设置思考本身的温度，`/v1/responses` 接受类型为 `allowed_tools` 的 `tool_choice`；`/v1/models`
提供每个模型的 `context_length` 及其推理努力；`--script-filter auto` 保留提示词脚本中的答案（防止中文或西里尔字母混入英文答案）；`--thinking-max-codeblocks N` 终止反复编写代码的推理过程；
  - 配置文件支持 `//` 注释；`--health-loading 503` 用于前置代理，将任何 200 状态码视为就绪；`--reproducible` 使引擎基于固定成本做出选择，因此单独重放贪婪请求会生成相同的文本；
  - 对于所有专家都能容纳在其卡片上的模型，其“专家”选项卡现在会统计专家数量：此前一直为零。

Basalt 0.7 重写了内核，并复制了 V100 上的运行：Flash-Next 系列的头部和路由器、两张卡之间的复制、卡片间按行排列的草稿行中继、Hy4-flash 的投影。当其在 V100 上版本较慢时，v0.16 保留 V100 原生版本或针对 V100 进行重构。在两张 V100 上，Flash-Next 在 JSON 模式下写入 200 tokens/s（v0.14 为 185），在对话或散文模式下速度未变慢（分别为 102 和 95，其中文本每次运行会变化），Hy4-flash 在 JSON 模式下为 124，与 v0.14 大致相同：详见 [V100 上 v0.16 的变更](docs/v100.md#what-v016-changed-on-a-v100)。为较新卡编写、V100 无法运行的内核，若被启动则会以设备错误终止，而非计算错误。与 v0.14 逐模型对比读写：[测量详情](#measured-details)。
- **Gemma 4 26B A4B 上的 LoRA 适配器**（由 nebod99 请求，#31）。llama.cpp 的 GGUF 格式或 Hugging Face 的 PEFT 格式的适配器可在不改变模型包的情况下修改 Gemma 4 的答案：作用于每一层的每个矩阵（q、k、v、注意力输出、gate、up、down），而非其路由专家。使用 llama.cpp 的选项和请求字段，并拥有独立的模型名称：

  ```sh
  bin/basalt serve models/Gemma-4-26B-A4B-it-NVFP4-F8.basalt --alias gemma4 --lora style=lora/style.gguf --lora-init-without-apply --lora-alias gemma4-style=style:1.0
  ```

`gemma4` 作为模型本身进行回答，`gemma4-style` 使用适配器进行回答，两者共用同一份权重；它们都位于 `/v1/models`。请求也可以在 llama.cpp 的 `lora` 字段中指定自己的混合配置（例如 `[{"id": 0, "scale": 0.5}]`）。最多可同时加载 8 个适配器，并在一次回答中混合使用 4 个；具有不同混合配置的回答会一起写入，而没有使用适配器的回答则运行与模型本身相同的内核。每种混合配置都维护其独立的对话记录。vLLM 的路由会在服务器运行时加载和卸载适配器，但仅限于模型旁边的 `lora` 文件夹；服务器会计算适配器所需的显存，并在启动时保持该状态。使用适配器（比例为 1）进行写入：对话中为 200 tokens/s（不使用适配器时为 220），此时适配器也改变了文本，且其草稿生成器对文本的预测减少；读取 16K 提示词时，为 3,866 tokens/s（不使用适配器时为 3,907）；当比例为 0 时，速度等同于模型本身（对话中为 220）。与使用相同适配器的 llama.cpp 相比，KLD 为 0.0343（模型本身与相同 llama.cpp 相比：0.0303）。该页面无需命令行即可实现相同功能（关于、**引擎设置**、**LoRA 适配器**）：**添加适配器** 选取模型旁边 `lora` 文件夹中的文件及其 **比例**，卡片还设置 **选择无适配器的请求** 和 **其他模型名称**；**应用并重启** 应用这些设置，服务器会将其保留给模型。被拒绝的内容及原因：[LoRA 适配器](docs/lora.md)。

  <p align="center"><img src="docs/img/lapilli-lora.png" alt="引擎设置中的 LoRA 适配器模块：适配器样式及其文件、添加适配器、为选择无适配器的请求选择的模型本身、带有风格回答名称的其他模型名称，以及当前生效的内容" width="600"></p>
- **Lapilli 0.16.0** 在关于页面和 `/metrics` 中。

<a id="upgrading-from-v014"></a>

### 从 v0.14 升级

- **默认一次只回答一个问题，Linux 下也是如此。** v0.14 在 Linux 下会同时运行与显卡容量相匹配的多个回答；在 Windows 下则一次一个。现在两者都改为一次一个。
  若要服务多个：关于，**引擎设置**，**同时服务的请求数**（为每个模型计数的数量，最多 8 个），或在启动时指定 `--max-running N`
  （在配置文件中，模型条目中的 `"max-running": N`）：启动时窗口大小按 N 配置，因此更多意味着更多内存消耗。
- **v0.14 的包按原样运行。** Basalt 0.7 的 Qwen4-35B-A3B 包（其 34.4 GB 包、其 8 位 MXFP8 包、其社区的 STQ 包）将密集矩阵存储为 int8 或 FP8 行，V100 无法读取：引擎在启动时拒绝它们，并显示一句话。保留关于 > 模型中的包。
- **转换器的 `--nvfp4-scales` 已移除。** Qwen4 检查点的路由专家现在始终通过最小二乘法舍入为 NVFP4，正如 Basalt 所做的那样
  （v0.14 的 `--nvfp4-scales least-squares`；其默认值是 Model Optimizer 的规则）。关于 > 模型的包没有变化：其六个内置包已使用此转换器重新构建，而 v0.14 构建的五个包逐字节完全相同。
- **配置文件**可以包含 `//` 注释。一种旧格式（单个模型，没有 `"models"` 列表）在启动时仍被拒绝，并附带转换它的命令：`python3 tools/migrations/config_v1_to_v2.py OLD.json -o NEW.json`。
- **在 V100 上值得了解的新选项**：`--conversation-cache-eviction value`、`--conversation-cache-disk-queue-mib N`、`--conversation-cache-disk-min-tokens N`
  和 `--conversation-cache-prefault-mib N` 用于保存在 RAM 和磁盘上的对话；`--script-filter auto`；`--thinking-max-codeblocks N`；
  `--health-loading 503`；`--reproducible`；`--vision-exe PATH` 和 `--media-cache` 用于图片。每个选项的 `--help` 说明其作用。
- **保存在 RAM 中的对话被锁定在那里**（`--conversation-cache-mib`）：系统首先从其他地方收回内存，因此冷启动读取提示可能会在磁盘上等待稍长时间。
- **`basalt-probe` 将在下一个版本中引入。** 它建议的内容，引擎现在自行选择（其 CPU 工作线程、专家缓存、交换大小），或者
  使用 `basalt-bench` 进行测量。
- 服务器仍运行在 Python 3.10 或更高版本上。

<a id="whats-new-in-v014"></a>

## v0.14 更新内容

- **你可以与模型对话并听到它的回答**，支持法语和英语，全部在你的机器上运行：[语音功能](#the-voice)。该功能默认关闭，需在“关于”中开启。监听和发声的程序位于引擎旁边，不会单独出现在聊天模型的卡片上。房间里的电视被排除在外：它只监听一个声音，即你录制后的声音。[逐步了解语音功能](docs/voice-tutorial.md)，提供英文和[法文版本](docs/voice-tutorial.fr.md)。
- **同一地址和端口使用 HTTPS**（`--https`，或“关于”中的开关，**语音**）。浏览器仅通过 HTTPS 授予页面麦克风权限，因此手机需要此功能。服务器会生成自己的证书，或使用你提供的证书（`--https-cert`、`--https-key`）；`http://` 仍像以前一样继续工作。参见 [docs/running.md](docs/running.md#https-on-the-same-address---https)。
- **语音开启时支持 OpenAI 的音频路由**，适用于任何支持该 API 的客户端：`/v1/audio/transcriptions`（文本、JSON、SRT 或 VTT）和 `/v1/audio/speech`（WAV、PCM，以及通过 ffmpeg 支持的 MP3、Opus、AAC 或 FLAC）。
- **与其他回答并列的回答是它单独存在时的样子。** 在多个槽位（Linux 下的默认设置，Windows 下为 `--max-running`）中，如果一个回答的邻居已结束，它会回到更快的单一路径，但从开头重新读取，包括提示词：这需要完整读取的时间，以及不同于写入它的窗口的其他舍入方式。在 V100 上，Qwen3.6-35B-A3B 的 80 个贪婪回答中，有 48 个单独存在时并非相同请求得到的结果。现在它会继续之前的位置：80 个中没有一个、48 个中没有一个（使用种子绘制）、27B 上的 24 个中没有一个。
- **等待的请求保持其位置。** 一个槽位的引擎（Windows 下的默认设置）一次运行一个请求，等待超过十秒的请求会回到队列末尾：七个请求按 4 5 6 7 1 2 3 的顺序运行。
- **Windows 下出现拒绝响应。** 错误的 API 密钥或过大的请求会在请求完全读取前得到响应，而 Windows 随后会因连接问题丢弃该响应：客户端在一百次中有 6 到 18 次看到“连接重置”，对于 4 MB 的请求，这一比例高达 98%。现在每次都能收到响应。
- **请求可以携带 `priority`**（vLLM 的字段：值越低优先级越高，默认为 0），来自 b89703001 的拉取请求 #17。在 Qwen4 上三个 33,000 个 token 的提示词后，一个小问题等待了 9.8 秒而不是 30.8 秒。没有它时，到达顺序、相同的答案和相同的速度。参见 [docs/running.md](docs/running.md#concurrent-requests)。
- **页面中的三个更多设置**（“关于”，**引擎设置**），每个针对其适用的模型：Inkling 2 的上下文内存为 16 位或 8 位（在 8 位下，524,288 个 token 的上下文可以容纳在一个 32 GB 的 V100 上，而 262,144 个 token 则不行；提示词读取速度相同，写入速度最多慢 8%，平均 KLD 为 0.0034 对比 0.0029）；Flash-Next、Tinfield-1 和 Qwen4 的每次相同文本（`--adapt-fixed`，慢 2 到 3%）；在 Linux 下，模型表在 RAM 中（`--ple-io ram`），适用于慢速驱动器。在 **模型和引擎** 中，有一个开关用于每日查找更新版本。
- **speech.cpp 适用于 V100**，包含在 Windows 归档文件中（`bin\speech.exe`），Docker 镜像在其自己的阶段中构建它（`--build-arg SPEECH_CPP=` 会排除它）。两个 ggml 选择在 V100 上停止它：服务器在启动时设置第一个选择，第二个是构建选项，参见 [docs/voice.md](docs/voice.md#speechcpp-on-a-v100)。
- **引擎自身的代码仍为 v0.13 版本，逐行一致**：变更仅发生在服务器及其页面上。
- **关于页面和 `/metrics` 中显示的是 Lapilli 0.14.0**。

<p align="center"><img src="docs/img/lapilli-settings-inkling.png" alt="Inkling 2 Mini 的引擎设置卡片，其上下文内存为 16 位或 8 位" width="600"></p>

<a id="whats-new-in-v013"></a>

## v0.13 中的新功能

- **在 Linux 下，V100 的内核直接读取其所在的 KV 池单元格**。当显卡具备驱动程序的虚拟内存管理功能时，随着对话的进行，具有 KV 池的模型会从单个池为每个槽位的单元格提供Backing（`--kv-pool`，默认开启）。V100 在 Linux 下具备此功能，而在 Windows 下不具备，此时池处于关闭状态。v0.12 的 V100 注意力内核将池中的单元格视为每个缓存独立存在：在 Linux 下，27B 模型仅输出了 "!"（由 nebod99 在 Reddit 上报告，附带引擎的完整日志）。相同的内核也服务于 DaisyRose-27B 和 Qwen3.6-35B-A3B，而 Gemma 4 自身的内核也存在同样的故障。v0.13 的内核按照池放置的位置读取每个单元格。两个新的奇偶校验测试 `gqa_pool_parity` 和 `gemma4_pool_parity` 按照池的方式排列单元格，在任何显卡上运行：它们在使用 v0.12 内核时失败，在使用 v0.13 内核时通过。在没有池的情况下（如在 Windows 下），内核与 v0.12 逐字节相同（使用 CUDA 12.6 为 sm_70 构建并进行了比较），因此那里没有任何变化。我们在 Linux 下没有 V100：池本身在此处未运行。
- **使用 CUDA 12.9 构建的版本可在 V100 上运行**。使用 CUDA 12.8 和 12.9，v0.12 构建了仅针对 Blackwell 的 FP4 和 FP8 指令的目标文件，但它们也包含 V100 内核（`window_gemm_v70.cu` 以及 `q8_gemm`、`fp8_gemm`、`moe_fp4` 和 `fp4_dense` 的 sm_70 路径）：V100 随后停止在 "no kernel image"（由 FortunaVelutLuna 在 Reddit 上报告，四块 V100 在 Linux 下使用 CUDA 12.9）。现在它们为 sm_70 构建，其 Blackwell 指令位于 `__CUDA_ARCH__` 保护之后；使用 CUDA 12.6 和 12.7，如同 Windows 归档文件一样，构建不会改变。使用 CUDA 12.9 构建的版本随后在我们的两块 V100 上运行，在 Windows 下，使用 12.9 自身的运行时在我们的 12.6 驱动程序上：GPU 测试的结果与 12.6 构建相同，八个模型的质量门控给出 v0.12 的数值（DeepSeek 在其通常的范围内），并且有草稿和无草稿的答案相同。此处未尝试 CUDA 12.8。
- **用引号包裹的回答在其闭合引号处结束**，这是来自上游的修复（`149d900ed`，由 TrigrD3 提交）。当模型将多行回答用双引号包裹时，服务器将闭合引号视为开启引号：其后的回合结束标记（在 Qwen 模型上为 `<|im_end|>`）作为文本进入回答，回复继续，有时进入新的用户回合（由 nebod99 在 Reddit 上报告，使用 27B）。上游对该规则的测试在此处通过，而在旧规则上失败。它仅改变回合结束的位置。
- **在 Linux 下，驱动速度在提示读取中显示**，适用于那些在每个 token 从包中读取表格的模型（Qwen4、Flash-Next、Tinfield-1、DeepSeek Coder 和 Hy4-flash）：引擎直接从驱动器读取，绕过文件缓存（`--ple-io direct`，默认设置），而 Windows 则通过缓存。用户使用 Qwen4 从一块 NVMe 驱动器以 1,392 tokens/s 的速度读取 24K 提示，从更快的驱动器以 2,862 的速度读取，并使用 `--ple-io ram` 以 2,666 的速度读取，后者在开始时将整个表格锁定在 RAM 中（[问题 #14](https://github.com/chris83-dev/lapilli-v100/issues/14)）。`basalt-bench`
不显示它：它从一个填充文本构建其阅读提示，该文本被截断或重复到每个深度，其少数不同的 token 对和三元组保留在引擎的行缓存中（`--ple-row-cache`），因此其阅读指标是这些行在手边的速度，而不是新文本的速度。参见 [Requirements](#requirements)。

- **Inkling 2 使用 INT8 缓存读取提示的速度比之前快约三倍**（`--kv int8`），来自 Andrew Leech 的拉取请求 #11：提示的注意力现在通过内核在 V100 的张量核心上运行，该内核使用 fp16 缓存，每个 INT8 图块在返回时转换回 fp16。在一块 V100 上，与 v0.12 相比，在两个会话中：16K 时从 1,079 → 2,998 tokens/s，32K 时从 789 → 2,726，与 fp16 一样快（2,918 和 2,603）。写入保持 v0.12 的速度，无论是否有草稿。质量门限给出 KLD 0.00336，top-1 为 97.45%，与 v0.12 的 0.00342 和 97.60% 相比，答案在有或没有草稿时相同。使用 INT8 缓存时，token 与 v0.12 略有不同，因为求和顺序不同；使用 fp16 时，内核与 v0.12 逐字节相同。`BASALT_INK_PROMPT_INT8_V70=0` 返回到 v0.12 的内核。

- **来自 Andrew Leech 的两个修复，适用于我们无法在此运行的设置。** 在 Linux 下，睡眠、唤醒或关闭导致 GPU 驱动程序锁不确定的情况现在会结束引擎，而不是让它被锁定或占用（拉取请求 #6）；驱动程序检查点仅在 Linux 下存在，因此这在我们的卡上永远不会运行。使用 `--gpu-mode peer`，引擎在启动时加载所有内核：按需加载时，一个内核可能导致两张卡的线程互相等待并停滞长时间提示（拉取请求 #8）。两者都在此检查以确保不改变其他内容：服务器的测试给出相同的结果，速度也相同。

- **停止仅结束它命名的请求**，来自 Andrew Leech 的拉取请求 #10。批次槽中的每个请求现在携带一个身份，停止命名它：迟到的停止不能再结束占用下一个槽的请求，空槽的停止不再在读取其提示时阻碍其他槽。服务器以已经避免第一种情况的顺序发送其停止，因此这是一个保护。引擎的 `BGEN` 和 `BSTOP` 行随之改变：驱动引擎的程序必须发送身份，如服务器和 `basalt-bench` 所做的那样。在我们的两块 V100 上检查：批次和停止测试在 2 和 4 个槽中给出相同的 token，有或没有草稿，服务器的测试给出相同的结果，速度也相同。

- **在没有 AVX2 的 CPU 上，图像编码器不再在第一张图片处停止。** 使用 `--vision cpu`，图像通过 CPU 编码器，其矩阵乘积是为 AVX2 构建的，带有 FMA 和 F16C：在没有它们的 CPU 上，它在非法指令处停止（由 Igorxp5 报告，来自在 Xeon E5-2660 v2 上对 v0.12 的测试，其中他的拉取请求中的专家 CPU 层仅使用 AVX 运行）。现在它拒绝在那里启动并说明原因；`--vision dynamic`（默认值）或 GPU 编号在卡上读取图像。我们的 CPU 有 AVX2，因此拒绝未在此运行。

- **页面**：
  - **彩色代码**：当模型命名 highlight.js 知道的编程语言时，代码块在关闭后着色；**复制代码**仍然复制纯文本。highlight.js 11.11.1 随页面一起提供：不从互联网加载任何内容。
  - **发布更新版 Lapilli 时的通知。** 启动一分钟后，然后每天一次，服务器向 GitHub 请求
此项目的最新版本：只需一个小请求，无需账户，无需令牌，使用通用客户端名称，不涉及您的任何机器信息。页面随后会显示一条通知，其中包含一个指向发布说明的按钮；关闭后，仅当有新版本时才会再次出现。“关于”和**更新**部分会显示服务器发现的内容。不会下载或安装任何内容：更新始终由您自行决定。通过 `--no-update-check`，或在配置文件的 `server` 部分设置 `"update-check": false`，可禁用此功能。
  - **默认答案**（关于）：对于未设置的请求采样（温度、top-p、top-k、min-p、存在惩罚、频率惩罚和重复惩罚）以及思考（努力和预算），服务器会为每个使用该服务器的应用程序、每个模型保留这些值，并在无需重启的情况下应用。每个值都会标明其来源：模型文件、此卡、服务器的命令行或配置文件，这些来源仍具有最高优先级。请求自身的值也具有最高优先级。
  - **草稿开启或关闭**（关于，**引擎设置**，**草稿**）：关闭时，模型一次生成一个 token，产生相同的答案，但速度更慢。
  - **引擎运行配置**（关于，**引擎设置**）：运行引擎的所有设置、其值及其来源（配置文件、命令行、页面、默认值、引擎对卡的自主选择或服务器本身）。
- **在 Windows 下与 v0.12 版本相同的答案和速度**，Inkling 2 除外（使用 INT8 缓存，见上文）：引擎仅在上述注意力内核、对等模式启动、批处理请求的身份以及 CPU 图像编码器的检查方面发生变化。十个模型的质量门控（包括带有两个包的 Qwen4）给出的结果与 v0.12 版本精确到最后一位小数，DeepSeek Coder 在其已知范围内。六个模型在基准测试的八个提示下，无论是否使用草稿，均与 v0.12 版本逐字节一致：27B、DaisyRose-27B、Qwen3.6-35B-A3B、Gemma 4、Inkling 2 Mini 以及带有两个包的 Qwen4（共 112 个答案）。27B、Qwen3.6-35B-A3B（带和不带其草稿生成器）、Inkling 2 Mini 和 Gemma 4 的生成速度，以及 Gemma 4 的提示读取速度，在同一天分两个会话中与 v0.12 版本进行了对比测量，第二个会话的顺序进行了调整：在任何一次会话中，没有任何模型比 v0.12 慢超过 0.7%，而 v0.12 本身在不同会话间的波动高达 1.4%。Qwen3.6-35B-A3B 在不使用草稿生成器的情况下，是唯一在两次会话中都较慢的模型（慢 0.4% 至 0.6%），并在另外四次会话中进行了测量：在每种引擎加载六次的情况下，它们的平均值差异最多为 0.06%，且每种引擎在不同加载间的波动高达 2%。
- **感谢 Andrew Leech 和 nebod99。** Andrew Leech 是我们最不知疲倦的测试者，提交了此版本中的四项更改（拉取请求 #6、#8、#10 和 #11），并为改进引擎做出了最大贡献；nebod99 来自 Linux 的报告促成了两项修复（KV 池的单元格和用引号包裹的答案）。
- **Lapilli 0.13.0** 显示在“关于”和 `/metrics` 中。

<a id="whats-new-in-v012"></a>

## v0.12 更新内容

- **在单张 V100 上运行 Qwen4-35B-A3B**，这是第十个模型：在与 MTP 草稿生成器对话时达到 142 tokens/s，结构化输出时达到 180 tokens/s，读取 16K 上下文时达到 3,201 tokens/s。提供两个版本供选择（[见下文](#qwen4-35b-a3b-on-one-v100)）：官方版本及其 GPTQ 版本。GPTQ 版本在相同速度下更接近完整模型（在 417 次对话中，KLD 为 0.0703，而官方版本为 0.0894）。关于 **Models**，它是基于第一个版本和 Basalt 的新版本包（18 GB）构建的。
- **Basalt 更新至 `84cc024c`**（2026 年 12 月 5 日）：自 v0.11 基础版本以来的 701 个上游提交，其中包括 Qwen4 系列的内核、视觉编码器和草稿生成器，每个冲突都已记录并解决。仅能在 Blackwell 架构上运行的上游代码保留在源码中，但在 V100 上被排除。
- **所有模型在 v0.11 的速度或更快**：v0.11 的九个模型在同一晚交替进行了测量，分为两个会话（[表格](https://github.com/chris83-dev/lapilli-v100/blob/v0.12.0-v100.1/docs/benchmarks.md#against-v011)）。在双卡环境下，每个提示可以为每个版本生成不同的文本（专家在模型生成时移动），经过多次提示：Tinfield-1 +2.2%，Flash-Next +1.3%（24 个回答，六轮），Hy4-flash +3.4%（十二个提示，两个会话），DeepSeek Coder -0.3%（十二个提示，六轮：在噪声范围内）。在此过程中，上游更改导致 Hy4-flash 在 V100 上读取长提示的速度降低了 19% 至 31%（小型启动列表在专家副本后等待）：它们现在从映射内存中读取，如同 v0.11 一样。Basalt 的新代码在 V100 上带来了什么成本，以及如何在不改变任何答案的情况下消除这些影响：[v0.12 在 V100 上的变化](docs/v100.md#what-v012-changed-on-a-v100)。
- **答案不变**：在基准测试的八个提示中，带有草稿的文本与没有草稿的文本逐字相同。
对于单卡上的六个模型（Inkling 及其两位起草人各一个，Qwen4 及其每个包各一个），以及 27B 和 Qwen4 在批量运行与单独运行时答案相同；与 BF16 相比，v0.11 已具备的单卡五个模型给出的数值精确到最后一位小数；在双卡上，v0.12 对 Flash-Next、Tinfield-1 和 Hy4-flash 的计算方式略有不同，其门控值保持在 v0.11 的两个标准误差范围内，且在同一晚重复运行（[表格](docs/benchmarks.md#the-answers-dont-change)）。
- **`--adapt-fixed`，一个新的服务器选项，默认关闭。** 在双卡上，自适应专家层会在模型写入时将专家在卡与 RAM 之间移动。v0.11 在固定点应用每次移动；Basalt 现在在其副本完成后立即应用。这更快，但贪婪回复可能在每次运行之间略有不同（专家在
CPU 或显卡上四舍五入方式不同），且不会损失质量，正如 DeepSeek Coder 一直所做的那样。`--adapt-fixed` 恢复了 v0.11 的定点行为：每次运行相同的文本（Tinfield-1 和 Flash-Next：在 6 次运行中，24 次回复中有 24 次一致；不使用该选项时，24 次中有 1 次一致），写入速度降低 2.0% 到 3.4%（Tinfield-1 降低 2.0%，但仍比 v0.11 快 0.2%；Flash-Next 降低 3.4%，比 v0.11 慢 2.2%）。开启它可用于比较运行结果或进行测试；关闭它以追求速度。
- **来自上游的修复**（提交 `a8c99e072`，由 Jesús Gulfo 提供）：在两张显卡上，长时间会话可能会因“被驱逐的专家没有 RAM 空间”而停止。在我们的两张 V100 上测试：启用该修复后，24 次运行中 0 次停止（Tinfield-1 和 Flash-Next，无论是否启用 `--adapt-fixed`）；禁用该修复后，Flash-Next 在启用 `--adapt-fixed` 的情况下，6 次运行中有 6 次停止（在第 18 个回答后），以及在未启用 `--adapt-fixed` 的情况下，6 次运行中有 1 次停止
无需额外开销，不损失速度。
- **Inkling 2 草稿与 v0.11 相同**：上游的新规则通过卡片上专家的占比来定价其尚未计时的草稿窗口。在 V100 上，Inkling 2 在文本生成方面损失了约 1% 的性能；它再次要求 v0.11 的价格（Basalt 的 CPU 溢出形状）。答案逐位相同。
- **Hy4-flash 在其第一张卡片上每层保留 141 个专家**，与 v0.11 相同：其目录中的预留空间从 700 MiB 增加到 856 MiB。上游现在在其他地方少使用 0.15 GiB VRAM，这为第 142 个专家腾出了空间：写入速度提高约 1%，但每个长提示的复制时间增加 12 到 18 毫秒。v0.12 保留了 v0.11 的 141 个专家。
- **修复**：一个请求的答案可能依赖于前一个请求（在此修复并报告给上游，上游在同一天修复了该问题）；第二种相同类型的泄漏发生在两张卡片上；两张卡片上的恢复点；Inkling 2 在 `--gpu-mode peer` 模式下，对于超过 64 个 token 的提示，在错误的步骤布置了第二张卡片的专家（Andrew Leech 的修复，来自拉取请求 #4；Windows 下的 V100 无法到达该路径，且修复已逐位检查）。
- **来自社区**：关于四张带有 NVLink 的 16 GB V100 的报告（拉取请求 #5，[见下文](#tested-by-the-community)）以及工具中比较批量答案的说明（拉取请求 #9），其作者已致谢。
- **Lapilli 0.12.0** 在“关于”和 `/metrics` 中。

之前的版本 [v0.11.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.11.0-v100.1)、
[v0.9.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.9.0-v100.1)、
[v0.8.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.8.0-v100.1)、
[v0.7.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.7.0-v100.1)、
[v0.6.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.6.0-v100.1)、
[v0.5.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.5.0-v100.1) 和
[v0.4.0-v100.1](https://github.com/chris83-dev/lapilli-v100/releases/tag/v0.4.0-v100.1) 仍然可用。

<a id="whats-new-in-v011"></a>

## v0.11 的新特性

- **单张 V100 上的 Qwen3.6-35B-A3B**，第九个模型：对话场景下 278 tokens/s，结构化输出 496 tokens/s，读取 16K 上下文 5,373 tokens/s，质量达到 Blackwell 水平（与 Blackwell 相比 KLD 为 0.01220，Blackwell 为 0.0119，Top-1 token 准确率 96.77% 对比 96.82%）。在相同显卡、250 W 功耗下，其生成速度是 llama.cpp 使用 MTP head 时的 1.8 倍（八个提示词的几何平均值），读取 16K 提示词的速度快 3.3 倍；在 200 W 功耗下，它在 NInfer 发布的 V100 所有提示词和长度指标上均领先。所有数据、所有条件：[基准测试](docs/benchmarks.md)。
- **Gemma 4 26B A4B，速度快两到三倍**：对话场景下 221 tokens/s（v0.10: 107），结构化输出 350 tokens/s（109），散文生成 173 tokens/s（96），且提示词读取速度快五倍（16K 下 3,855 tokens/s，v0.10 为 700）。它此前运行在 V100 必须模拟的内核上；现在它拥有自己的内核。
- **27B 模型生成速度快 16%**，涵盖三十多个提示词（[v0.11 的基准测试](https://github.com/chris83-dev/lapilli-v100/blob/v0.11.0-v100.1/docs/benchmarks.md#against-v010)）：它使用两个草稿生成器，即块草稿生成器和模型自身的 MTP 层，在散文和块草稿生成器接触较少的语言中表现最佳；引擎会选择在给定文本中保留更多 token 的那个草稿。
- **每个模型的聊天下一轮仅读取新增内容**：Qwen3.6-35B-A3B 和 Gemma 4 以不同方式在历史记录中写入已完成答案的开头，因此上一轮的检查点不再是下一轮提示词的开头，导致每轮都重新读取整个对话。现在检查点位于这些 token 之前：在 A3B 上，16,700 个 token 后的短轮次仅需 61 ms，而非 2.9 s；133,000 个 token 后为 97 ms，而非 57.5 s；在 Gemma 4 上，16,700 个 token 后为 112 ms，而非 v0.10 的 23.9 s。
- **Inkling 2 Mini 配合 DFlash 2 草稿生成器**：incoai 的草稿生成器，已在几秒钟内添加到官方包中（关于页面，**Models**，*Inkling 2 Mini, DFlash 2*），对话场景下 149 tokens/s，结构化输出 259 tokens/s，散文生成 139 tokens/s。同时处理多个请求（`--parallel 2`）现在可与它及 DSpark 配合使用；之前的版本会失败。
- **提示词读取更快**：27B 模型在 16K 下为 1,201 tokens/s（996），DaisyRose-27B 为 1,207 tokens/s（834），Inkling 2 Mini 为 2,892 tokens/s（1,566），且长上下文中的短轮次响应更快：27B 模型在 133,000 个 token 后生成 70 个新 token 仅需 251 ms，而非 672 ms。
- **Flash-Next 为每个 token 生成草稿**：其草稿生成器此前从排除法语文本十分之一 token 的列表中挑选；现在它从整个词表的索引中挑选（法语 +7.9%，代码 +4.7%）。
- **答案不变**：在基准测试的八个提示词上，带草稿的文本与不带草稿的文本逐字相同，适用于单卡上的五个模型（Inkling 配合其两个草稿生成器）；与 BF16 相比的质量与 v0.10 一致，在每次门控的噪声范围内（[表格](docs/benchmarks.md#the-answers-dont-change)）。
- **工作原理**，各部分带来的提升及未产生帮助的部分：[Lapilli 如何在 V100 上运行](docs/v100.md)。
- **Lapilli 0.11.0** 出现在关于页面和 `/metrics` 中。

<a id="whats-new-in-v010"></a>

## v0.10 的新增内容

v0.10 没有独立发布：这些更改随 v0.11 一起发布。

- **11 月 30 日的 Basalt**（`main` 分支在 `c4556f21`）：自 v0.9 的基础版本以来，共有 409 个上游提交，其中包括修复跨两张卡分割的模型（Hy4-flash 和 Flash-Next：边界、泄漏、竞态条件）、Hy4-flash 的预分词器及其工具调用的语法；在服务器端，当推理达到其预算时会结束，在推理内部写入的工具调用也会结束它，以及睡眠和唤醒控制；以及用于 DeepSeek Coder 的副本草稿，它重用对话中已有的片段（`--suffix-draft`）。
- **Lapilli 仅适用于 V100 显卡**：构建目标为计算能力 7.0，并拒绝任何其他显卡，同时指向运行在 Blackwell 上的 Basalt；服务器在启动图像服务器之前会检查显卡。
- **相同的速度**：与在同一台机器上运行的 v0.9 相比，交替运行（在接近的情况下每方九个），27B、DaisyRose-27B、Gemma 4、Inkling 2 Mini、Flash-Next、Tinfield-1 和 DeepSeek Coder 的读写速度相同（在 1% 以内，或更快），Hy4-flash 的长答案写入速度快 4%。Basalt 的两个新默认设置在 V100 上会消耗性能并保持关闭：
  - Basalt 以最多 65,536 个 token 的块读取长提示：对于 Flash-Next 和 Tinfield-1，更大的块会额外锁定约 7 GB 的 RAM，对于超过 32,768 个 token 的提示，读取速度仅快 1.4%。Lapilli 保持 32,768；`--prefill auto:65536` 请求更大的块。
  - Hy4-flash 保留 v0.9 的草稿机制：没有 Basalt 的副本草稿时，代码写入速度快 2.9%，长答案写入速度快 3.9%；`--suffix-draft 3` 开启它们。DeepSeek Coder 保留它们：它们不会减慢速度。
- **相同的答案**：Basalt 的质量门（与 BF16 参考相比的 100 个块）为 27B、DaisyRose-27B、Gemma 4、Inkling 2 Mini、Flash-Next 和 Tinfield-1 提供了与 v0.9 相同的最后一位数字；Hy4-flash 的平均 KLD 为 0.20753，而不是 0.21130（相同的 top-1 token 为 86.01%，而不是 86.40%）；DeepSeek Coder 在其每次运行之间的波动范围内。
- **未移植到 V100 的缓存会在启动时被拒绝**：Basalt 的新 `--kv k8v5`（27B 和 DaisyRose-27B、Flash-Next 和 Tinfield-1）以及 Flash-Next 的新 `--kv nvfp4`。页面和服务器均未提供它们。

<a id="whats-new-in-v09"></a>

## v0.9 更新内容

- **在所有设备上查看您的对话和图像。** “关于”、**页面设置**、**将对话和图像保留在服务器上**：默认关闭（每个浏览器保持自己的数据，如前所述）；开启后，服务器保留页面的对话和图片标签页的图库，电脑、手机、任何打开页面的设备在一秒内看到相同的内容：可以继续任何对话，打开、保存或删除任何图片或视频（服务器在页面完成作业时保留每个生成的文件，并生成缩略图）。当开启时，每个浏览器自己的数据会加入服务器；关闭时，每个浏览器回到自己的数据，服务器保留其文件（[docs/running.md](docs/running.md#the-pages-conversations-and-images-in-each-browser-or-kept-by-the-server)）。
- **默认情况下，延续对话再次变快**：从缓存读取的延续轮次仅读取其新 token，在约 9,000 个 token 后比 v0.8 快 1.2 到 1.4 秒（Gemma 4 1.9 秒而非 3.2 秒，27B 1.6 秒而非 2.7 秒，DaisyRose-27B 1.6 秒而非 2.8 秒）；其答案在最后一部分可能与从头读取的同一对话略有不同。v0.8 的逐位恢复是可选的，`--exact-resume`，现在也适用于 Inkling 2 Mini（见[测量详情](#measured-details)）。
- **从页面移除模型**：“关于”、**模型**、**移除**在询问后删除模型文件夹的包，一旦服务器释放它（[docs/configuration/models.md](docs/configuration/models.md#downloading-models-from-the-page)）。
- **相同的速度**：与当天运行的 v0.8 相比，交替运行，Gemma 4、27B、DaisyRose-27B、Hy4-flash 和 DeepSeek Coder 以相同速度写入其第一轮，Inkling 2 Mini 快 3.5%（将轮次的检查点复制到 RAM 现在等待答案结束），每个模型以相同速度读取完整提示；Flash-Next 和 Tinfield-1 保持 v0.8 的路径。
- **“关于”仅显示服务器所说的内容**：在页面开始时，图像输入读取“无”一秒；在服务器回答之前，它读取“读取中…”。
- **“关于”和 `/metrics` 中的 Lapilli 0.9.0**。

<a id="whats-new-in-v08"></a>

## v0.8 更新内容

- **单张 V100 上的 Gemma 4 26B A4B**，第八个模型：Google 的混合专家模型，支持图像输入，在单张 32 GB 显卡上支持完整的 262,144-token 上下文。对话中使用草稿生成器时达到 **106** tokens/s，结构化输出时为 109；读取 16K 时达到 699 tokens/s。其 FP8 矩阵以 Q8_0 块形式运行（V100 不支持 FP8），窗口注意力及其提示在 Volta 路径上运行。参见 [Gemma 4 26B A4B](#gemma-4-26b-a4b-on-one-v100)。
- **从缓存继续的对话与从头读取的结果逐位一致**，适用于 Gemma 4、27B 和 DaisyRose-27B：服务器保留每轮的检查点，从头读取时会截断一个块，因此一轮会重新读取最多一个块（2,048 或 4,096 tokens；在测量案例中约多 1.2 秒）。其他五个模型仍可能产生不同结果：参见 [测量详情](#measured-details)。
- **从页面下载模型**。关于页面中的 **Models** 列出了本分支测量的八个模型包。**Download** 获取其中一个，在构建时（DaisyRose-27B、Tinfield-1、DeepSeek Coder）在此处构建，逐字节检查其与测量包的差异，并在不重启的情况下将其添加到列表中；每一步都会显示其速度和剩余时间。参见 [从页面下载模型](docs/configuration/models.md#downloading-models-from-the-page)。
- **Images API 的地址**位于关于页面中，与 chat API 并列。
- **不支持 AVX2 的 CPU**：专家的 CPU 层级可在仅支持 AVX 的 CPU 上运行，来自 Igorxp5 的拉取请求。此处未尝试（本机支持 AVX2）；其测试会在此类 CPU 上检查每个入口点。
- **Basalt 0.6.0 及之后版本**（`main` 分支在 `148bc449`，自 v0.7 基础版本以来有 437 个上游提交）：本分支再次跟随上游，保留所有 Volta 路径，使用 Lapilli v0.7 在两张 V100 上的默认配置（无需 `--gpu-mode`；Flash-Next 的提示与第二张卡共享专家，如同 v0.7 中一样）。
- **Inkling 2 Mini** 在 V100 启动时拒绝 `--kv nvfp4`：其两行或更多行的窗口输出为非有限值。
- **相同的结果**：27B、DaisyRose-27B、Flash-Next 和 Tinfield-1 的精度与 v0.6 一致，精确到最后一位；Inkling 2 Mini、Hy4-flash 和 DeepSeek Coder 因上游更改而有几千分之一的差异。与当天在相同条件下对 v0.7 的三次运行相比，速度在 ±2% 以内；Inkling 2 Mini 慢 1% 到 2%。
- **V100 无法运行的奇偶校验测试会明确说明**：上游的十个 GPU 测试在此处跳过，并显示原因而非失败，新增的一个测试检查 V100 上 Gemma 4 的窗口产品（参见 [测量详情](#measured-details)）。
- **About 页面和 `/metrics` 中的 Lapilli 0.8.0**。

<a id="whats-new-in-v07"></a>

## v0.7 更新内容

<p align="center"><img src="docs/img/lapilli-models.png" alt="The Models card in About: the seven recommended packs on one server, the Flash-Next loaded, Use beside each of the others" width="600"></p>

- **从页面切换模型。** 使用包含多个模型包列表的配置文件启动的服务器（[docs/configuration/models.md](docs/configuration/models.md#on-two-v100s)），会在“关于”页面的新 **Models** 卡片中显示它们，每个模型占一行：显示其状态、上下文大小以及读取内容。**Use** 切换到指定模型：服务器会卸载当前运行的模型，然后加载另一个模型，期间请求会等待。**Unload** 释放 GPU 上运行模型的显存；**Load** 将其重新加载。Load 和 Unload 功能源自 Igorxp5 的分支，此处进行了适配。
- **页面支持英语或法语。** 默认使用英语；在“关于”页面的 **Page settings** 中点击 **Français** 即可切换，浏览器会记住该选择。两种语言共有约 900 条文本；模型生成的内容不会被翻译。
- **长对话保留其文本。** 页面的 **Room kept for the next response** 设置现在默认为 **Longest response, text only**：思考过程会根据剩余空间进行调整，仅当对话文本不再适合时才会进行摘要。
- **V100 的容器镜像**，由 wzcl1 提供：`Dockerfile` 基于 CUDA 12.6.3 为 sm_70 构建（CUDA 13 不再支持 Volta 架构构建）。
- **与 v0.6 相同的引擎：** 归档中的程序与 v0.6.0-v100.1 相同，因此其准确性和速度指标依然有效。“关于”页面和 `/metrics` 端点显示 Lapilli 版本为 0.7.0。

<a id="whats-new-in-v06"></a>

## v0.6 更新内容

- **Volta 上的两个新模型系列。** **Hy4-flash** 在双 V100 上运行：其 MLA 提示注意力在张量核心上执行，第二张卡的专家行在通过总线前以 FP16 求和，由于 L2 缓存较小，关闭了专家的 L2 预读。**Inkling 2 Mini** 在单 V100 上运行：其 DSpark 草稿生成器在 V100 上运行，提示注意力在张量核心上执行，质量与 RTX 5090 上的上游版本相同。
- **微调模型，几分钟内转换完成**，使用 Basalt 自带的转换器：从 NVFP4 检查点转换 DaisyRose-27B，从 GGUF 格式转换 Tinfield-1（使用 Flash-Next 包的草稿生成器和视觉功能）。
- **27B 模型读取长提示更快：** 在 16K 长度下提升 43%，利用张量核心上的 FP16 乘积（灵感来自 [ninfer-v100-fast](https://github.com/ddominet/ninfer-v100-fast)，Apache 2.0 许可证）。在上下文末尾，它现在会停止生成而不是失败。
- **图像和视频：** “Images” 标签页，使用 `sd-server` 作为同一批卡上的第二个引擎，并通过该标签页一键安装其模型（参见 [Images and video](#images-and-video)）。
- **页面中的引擎设置**（“关于”页面）：上下文长度和图像输入，为每个模型文件单独保存，并通过重启引擎应用。
- **长对话持续进行：** 当接近上下文末尾时，页面会提前结束思考过程，或用摘要替换最早的对话轮次；被上下文截断的响应会在其气泡中继续（**Continue**），类似于 llama.cpp 页面的行为。服务器会继续以助手消息结尾的对话（`--prefill-assistant`，默认开启）。
- **“此页面已更新”：** 当服务器的文件比其运行的文件更新时，页面会提示。
- **Basalt 0.5.6：** 该分支再次跟随上游 `main`（自 v0.5 基础以来有 515 个上游提交），同时保留了所有 Volta 路径。
- **来自社区：** koldfrontier 的两个修复，一个使用 CUDA 12.8 和 gcc 14.3 构建的视觉测试，以及转换器中不再在 `hc8` 部分停止的干运行功能。
- **Lapilli 自己的版本**：About 标签页和 `/metrics` 在 Basalt（0.5.6）旁边显示 Lapilli 的数值（0.6.0）。

<a id="tested-by-the-community"></a>

## 社区测试

人们在各自的机器上测试了 Lapilli 并分享了所有数据。他们报告的结果如下：

| | 机器 | 运行内容 | 他们的结果 |
|---|---|---|---|
| **[nebod99](docs/community/one-v100-pcie-linux.md)** | 1 × V100 PCIe 32 GB, Linux (Docker 中 CUDA 12.6.3), i9-10940X, 96 GB | v0.4, Qwen3.8-Flash-Next `IQ3_S`, 7,242 个 token 的提示, 开启思考 | **100.9 tokens/s** 在 128K 上下文下 (Strata: 55.6), 首个 token **8.7 s** (22.6); 在 2,500+ 个问题上，质量与 Strata 相同 |
| **[ildargiv](docs/community/v100-16gb-linux.md)** | 1 × V100-SXM2 **16 GB**, Ubuntu 22.04, Ryzen 5 5600G, 96 GB | v0.4, Qwen3.8-Flash-Next `IQ3_XXS`, 第一张 16 GB 卡 | **67.8 / 76.0 / 70.4 tokens/s** 在 1K / 8K / 32K 提示后写入; 提示读取 497 / 1,033 / 1,174 tokens/s; 稳定的 16 GB 设置 |
| **[Csavoldi](docs/community/inkling2-mini.md)** | 2 × V100 PCIe 32 GB, 一张在使用 | **Inkling 2 Mini** 移植到 Lapilli: 上游 Basalt v0.5.5 合并了 Volta 路径 | **69 tokens/s** 写入 (42K 时 60.5, 165K 时 44.4); 提示 850 tokens/s; 512K 上下文; 5/5 top-1 优于 llama.cpp |
| **[koldfrontier](docs/community/two-v100-pcie-linux.md)** | 2 × V100 32 GB, 两张都在使用, Ubuntu 26.04, 2 × Xeon Gold 6138, 192 GB | v0.4 和 v0.5, Qwen3.8-Flash-Next 在 Q5_K 下的微调, 两个 262K 槽位 | v0.4: 同时两个请求 **每个 69.8 tokens/s** (Strata: 52.0), 最长停顿在 109K 提示旁 **0.19 s** (7.0); 一个请求 76 (Strata: 86); v0.5 速度与 v0.4 相同; 在此主板上字节精确的对等访问 |
| **[nkhaooat](docs/community/three-engines-two-v100-pcie.md)** | 2 × V100 PCIe 32 GB (Gen3 x8, 开启对等访问), Ryzen 9 7945HX3D, 96 GB, Linux | v0.5, Qwen3.8-Flash-Next `UD-Q4_K_XL`, 262K 上下文, 两个槽位, 与 Strata 和 sFNX 在 966 个分级试验中对比 | 质量与其他两者相同 (860 通过; Strata 864, sFNX 858); **146.2 tokens/s** 在编辑上 **117.6** 在代码上 (sFNX 107.7 / 101.3, Strata 59.5 / 77.1); 提示读取 1,453 tokens/s 在 35.8K (sFNX 2,060) |
| **[igorxp5](docs/community/one-v100-avx-only-v0.12.md)** | 1 × V100 PCIe 32 GB, 2 × Xeon E5-2660 v2 (**无 AVX2**, 无 FMA), 112 GB 跨越 2 个 NUMA 节点 (48 + 64 GB, 4 个通道中的 3 个在一个上), Linux | v0.12, 引擎中的 AVX1 CPU 专家内核, Qwen3.8-Flash-Next `UD-IQ3_XXS`, int8 KV, 66K 上下文 | CPU 专家层在引擎本身运行的无 AVX2 CPU 上: **132.6 tokens/s** 写入 (conv 90.8 / struct 158.7 / prose 81.4), 提示读取 1,050 / 1,081 tokens/s 在 16K / 64K, 单卡 250 W (v0.7: 135.7) |
| **[themactep](docs/community/v100-16gb-avx-only-v0.11.md)** | 4 × V100-SXM2 **16 GB** (NVLink 配对), Xeon E5-2697 v2 (无 AVX2), 121 GiB, Linux | v0.11 配合其 fork 的 16 GB 布局, Qwen3.8-Flash-Next `UD-IQ3_XXS`, 在一到四张卡上 | 每对通过 NVLink 字节精确的对等访问; 写入 **39.0 tokens/s** 在两张卡上 **57.2** 在三张卡上 (一张上 20.4); 提示读取 833 和 882 tokens/s 在 8K |
| **[rolsch](docs/community/one-v100-qwen4-debian.md)** | 1 × V100 PCIe 32 GB 在 250 W, Debian 13 (CUDA 12.9), 2 × Xeon E5-2673 v4, 512 GB | v0.14 (`5e0c7193e`), **Qwen4-35B-A3B** NVFP4-GPTQ, 每张卡上的每个专家, 旁边的图像服务器 | **110.5 到 175.5 tokens/s** 写入, 超过八个工作负载 (结构化 JSON 175.5, 代码 140.7, 对话 127.8, 散文 118.4, 故事 110.5); 提示读取 **2,725 / 2,975 / 2,950 / 2,795 tokens/s** 在 4K / 16K / 32K / 64K |

感谢 nebod99、ildargiv、Csavoldi、koldfrontier、nkhaooat、igorxp5、themactep 和 rolsch。Lapilli 此前仅在单台机器上运行过；你们将其移植到了 Linux 系统、单张显卡、16 GB 显存的 V100、新模型、开启对等访问的 PCIe 配对、不支持 AVX2 的 CPU，以及通过 NVLink 连接的四张显卡上，并与其他引擎进行了严谨的性能对比，详细记录了他人复现所需的操作步骤。每一位 V100 用户都将从你们的工作中受益。

<a id="quick-start-windows"></a>

## 快速开始（Windows）

1. 从 [releases](https://github.com/chris83-dev/lapilli-v100/releases) 下载 `lapilli-v100-v0.16.0-v100.1-windows-x64.zip` 并解压。其中 `bin\` 目录包含为七个模型家族构建的 `basalt`、`basalt-bench`、`basalt-probe`、`basalt-vision`、`sd-server` 和 `sd-cli`（用于 Images 标签页）以及 `speech`（用于语音），另有服务器、页面、`data\`、`docs\`、`requirements.txt` 和许可证；与 Basalt 的归档一样，不包含 CUDA 库和 Python 环境。
2. 安装支持 CUDA 12.6 的 NVIDIA 驱动（已测试：561.17）、放在 `PATH` 中的 CUDA 12 运行时库（`cudart64_12.dll`、`cublas64_12.dll`、`cublasLt64_12.dll`，CUDA Toolkit 12.6 到 12.9 会安装它们），以及 Microsoft Visual C++ 2015-2022 Redistributable (x64)。
3. 在归档的顶层目录创建 Python 环境：先运行 `py -3 -m venv .venv`，再运行 `.venv\Scripts\pip install -r requirements.txt`。
4. 下载一个模型包，用对应的命令启动服务器（见[推荐模型](#recommended-models)），然后打开 `http://127.0.0.1:8080/`。Images 标签页一开始就在：从里面安装模型即可。语音在 About 中开启（[分步说明](docs/voice-tutorial.md)）。

<a id="requirements"></a>

## 要求

- 一块或多块 NVIDIA V100 GPU：Qwen4-35B-A3B、Qwen3.6-35B-A3B、27B、DaisyRose-27B、Inkling 2 Mini 和 Gemma 4 26B A4B 需要一块 32 GB 显卡；DeepSeek Coder、Flash-Next、Tinfield-1 和 Hy4-flash 需要两块（按测量结果）。用户测试情况：V100 PCIe 32 GB 显卡，单独使用或成对使用，一块 V100-SXM2 16 GB 和四块带 NVLink 的显卡配合 Flash-Next，以及一块 V100 PCIe 32 GB 配合 Qwen4-35B-A3B（参见 [社区测试](#tested-by-the-community)）。
- Windows 10 或 11 x64，或 Linux（用户已在 Docker 中使用 CUDA 12.6.3 运行，在 Ubuntu 22.04 上运行，在带有 CUDA 12.8 的 Ubuntu 26.04 上运行，在带有 CUDA 12.9 的 Debian 13 上运行；以下步骤适用于 Windows）。
- CUDA Toolkit 12.6 至 12.9（CUDA 13 已不再支持 Volta），Visual Studio 2022 Build Tools（C++），CMake 3.24+，Python 3.10+。
- 系统 RAM 和用于存放无法放入 VRAM 的专家模块的快速 SSD。已在 96 GB RAM 下测试。Qwen4、Flash-Next、Tinfield-1、DeepSeek Coder 和 Hy4-flash 还会在每个 token 处从包中读取一个表格（Qwen4 的 n-gram 表格、Flash-Next 的逐层 token 表格、DeepSeek 和 Hy4-flash 的 engram 表格）。在 Linux 下，引擎直接从磁盘读取该表格，绕过文件缓存（`--ple-io direct`，默认设置），因此磁盘速度会影响提示词读取速度；`--ple-io ram` 则会在启动时将整个表格锁定在 RAM 中（如果 RAM 容量允许）。在 Windows 下，读取操作会经过文件缓存（[docs/platforms.md](docs/platforms.md#windows-limitations)）。
- 对于“图像”选项卡：磁盘上需要为其模型预留空间（每个模型 13 至 40 GB）；Windows 归档文件包含 `sd-server`，该选项卡会安装 `ffmpeg` 以支持视频（在 Linux 上：构建 `sd-server` 并安装 `ffmpeg`，参见 [docs/images.md](docs/images.md)）。
- 对于语音功能：磁盘上需要 1 GB 空间用于一种语言，4 GB 空闲 RAM，以及设备上显示浏览器的麦克风
页面。无需第二张卡（[开始之前](docs/voice-tutorial.md#before-you-start)）。

<a id="build"></a>

## 构建

从 *VS 2022 的 x64 本机工具命令提示符* 中：

```bat
git clone https://github.com/chris83-dev/lapilli-v100 lapilli && cd lapilli
cmake -S . -B build70 -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_CUDA_ARCHITECTURES=70 -DCMAKE_CUDA_RUNTIME_LIBRARY=Shared ^
  "-DBASALT_MODELS=qwen4exp;deepseek41;qwen35;qwen35moe;hy4flash;inkling2;gemma4"
cmake --build build70
py -3 -m venv .venv
.venv\Scripts\pip install -r requirements.txt
```

可执行文件位于 `bin\`，针对 [模型](#the-models) 中的十个模型的七个模型家族构建（DaisyRose-27B 和 Tinfield-1 是 27B 和 Flash-Next 的微调版本）。自 Basalt 0.6.0 起需要 `-DBASALT_MODELS`：较短的列表如 `qwen4exp;qwen35` 会构建较少的模型，而 `all` 还会构建 ERNIE-5.5-Flash 和 GLM-5.3-Flash，这些未在 V100 上测试。在配备 24 核 i9-14900K 的机器上，使用 8 个并行作业进行包含测试的七个模型家族的完整构建耗时 14 分钟。`-DCMAKE_CUDA_RUNTIME_LIBRARY=Shared` 可避免在 Windows 上链接时出现重复的 `cudart`。`-DBUILD_TESTING=ON` 添加了对齐测试（`ctest --test-dir build70 -L gpu`）。在 Linux 上，用户使用了相同的 CMake 选项进行构建（请参阅他们的报告）。

<a id="what-changed-from-basalt"></a>

## 与 Basalt 相比的变化

- **构建**：仅支持计算能力 7.0，这是默认设置（任何其他版本都会被拒绝，并指向 Basalt），使用 CUDA 12.6 到 12.9（CUDA 13 已放弃对 V100 的支持）。
- **兼容性层**（`include/basalt/kernels/volta_compat.cuh`）：引擎使用的新 PTX 指令（`cp.async`、`ldmatrix`、Turing 和 Ampere 的 `mma` 形状、tf32 和 bf16 转换）获得了正确的 sm_70 等效实现，而 `griddepcontrol` 和 L2 预取变为空操作，因此内核可以在 V100 上正确编译和运行。需要线程块集群的内核在 V100 上提供了不带集群的版本。为较新显卡编写的内核，如果 V100 无法运行，则在尝试启动时会抛出设备错误，而不是计算错误的结果。
- **热内核的 V100 路径**：llama.cpp 的 dp4a 路径用于量化提示乘积，以及它们在 Volta 张量核上具有相同位数的 NVFP4 版本；27B 长提示的 FP16 张量核乘积；V100 张量核上的 int8 提示注意力（`mma.m8n8k4`，来自 Strata）；27B、Inkling 2 Mini 和 Hy4-flash 的提示注意力在 WMMA 上；提示的路由专家、其短乘积和少量行的矩阵在各自的内核上；超连接读取、路由器、解码专家和 GDN 递归已为 Volta 重写；Inkling 的两个草稿生成器在 V100 上；DeepSeek 索引器不带集群；两张卡之间的专家交换已针对 V100 进行优化。替换关系、原因以及各部分带来的改进：[Lapilli 如何在 V100 上运行](docs/v100.md)。
- **Volta 上默认关闭点对点访问**：在测试机器上，两张 V100 之间的直接复制返回了错误数据。复制操作通过主机进行。`BASALT_PEER_NO_P2P=0` 可重新开启点对点访问，但风险自负。两名用户在他们的显卡上通过字节精确测试后，在 PCIe 对上使用它（请参阅 koldfrontier 和 nkhaooat 的报告）：在开启之前请运行此类测试。对于分布在两张卡上的模型，Andrew Leech 的分支在写入和读取提示时，如果请求且开启点对点访问，则直接将激活值从一张卡传递到另一张卡，而不是通过主机（拉取请求 #29 和 #30）：[他的分支](https://github.com/andrewleech/lapilli-v100/tree/anl/pr-peer-prefill-handoff)，此处未尝试。
- **服务器**：后续轮次的精确恢复（`--exact-resume`）；自适应专家层在固定点的移动，最多到 v0.11（`--adapt-fixed`，默认关闭）；服务器在请求时保留的页面对话及其画廊（`/api/conversations/`、`/api/galerie/`）；`/metrics` 和 `/slots` 上的专家图和槽位数据；请求的 `fit_max_tokens: true` 会将其 `max_tokens` 削减至上下文剩余的空间；以助手
消息继续；页面的引擎设置（`/api/engine-settings`），包括默认回答那些未设置的请求、草稿切换、一次性处理的请求以及 LoRA 适配器；Gemma 4 上的 LoRA 适配器，带有 llama.cpp 的选项和请求字段以及 vLLM 的路由（[docs/lora.md](docs/lora.md)）；每天一次检查是否有更新的 Lapilli 版本（`--no-update-check` 可关闭此功能）；通过 `sd-server` 处理图片和视频（`/api/images`，以及 `POST /v1/images/generations`）；语音（`/api/voice`，以及 OpenAI 的 `/v1/audio/transcriptions` 和 `/v1/audio/speech`），以及同一地址下的 HTTPS（`--https`）。
- **Lapilli 页面**位于 `/`，包含其“图片”标签页；Basalt 的仪表板位于 `/dashboard`。

端口添加的 `BASALT_*` 环境变量是在测量过程中使用的 A/B 开关；它们的默认值是在 V100 上测量得出的最佳值，并非作为设置使用。其中一些可能有所帮助：`BASALT_MMQ_HMMA=0` 和 `BASALT_ATTN_PROMPT=i8` 如果新路径在你的显卡上表现不佳，可将提示词乘积和提示词注意力放回 v0.4 路径；`BASALT_DENSE_HGEMM=0` 将 27B 模型的长提示词放回 v0.5 路径，`BASALT_DENSE_DIRECT=0` 将其短提示词放回 v0.14 路径；`BASALT_MULTI_V70=0` 关闭 DeepSeek 更快的 Q5_K 布局（`auto` 则为其他模型开启）。

<a id="not-tested"></a>

## 未测试

启用 NVLink 对等访问（有用户在四张 16 GB 显卡上运行过：见其报告）；除 Flash-Next 之外的其他模型，以及在 Linux 上的“图片”标签页；在 Linux 下的 V100 上以及在 iPhone 上的语音功能；除上述之外的其他包（以及由用户运行的 `IQ3_S`、`IQ3_XXS` 和 Flash-Next 的微调版本）；Inkling 2 Mini 的 `MX8` 包；ERNIE-5.5-Flash 和上游未列出的其他模型；Flash-Next 系列的 NVFP4 包；GDN 混合器在不相似的两张卡之间的分割；没有 AVX2 的 CPU（AVX1 路径，由 Igorxp5 在 v0.12 上运行）；使用 CUDA 12.8 的构建。

<a id="support"></a>

## 支持

此分支按原样分享，希望能为其他 V100 用户提供帮助。不提供任何支持或更新的承诺。问题可能会被阅读，但不一定会有回复。

<a id="credits-and-license"></a>

## 致谢与许可

MIT 许可，与 Basalt 相同（[LICENSE](LICENSE)）。Lapilli 建立在他人工作的基础之上：

- [Basalt](https://github.com/jesdga95/basalt)，由 Jesús Gulfo 开发（MIT 许可）：引擎、其模型系列以及专家地图的控制台，以及 v0.12 中双卡专家层级的修复（`a8c99e072`）；TrigrD3 在 v0.13 中对答案被引号包裹问题的上游修复（`149d900ed`）；在 v0.16 中，其 0.7.0 至 0.7.3 版本，包含贡献者在其注释中提到的工作，以及其后续 57 次提交（直至 `aaec0942`），包含其作者的工作。
- Andrew Leech：Inkling 2 的专家在第二张卡上相隔整数个权重块（拉取请求 #4），`batch_identity` 关于专家位置的注释（拉取请求 #9），V100 张量核心上的 INT8 提示（拉取请求 #11），解决引擎驱动锁不确定的问题（拉取请求 #6），在点对点模式下启动时加载所有内核（拉取请求 #8），批次槽位请求的身份标识（拉取请求 #10）以及 Qwen4 的草稿注意力在张量核心上的应用（拉取请求 #15）；Paul Philippov：关于四张带有 NVLink 的 16 GB V100 的报告（拉取请求 #5）。b89703001：请求的优先级（拉取请求 #17）。
- [Strata](https://github.com/Niko1221/Strata)，由 Niko1221 及 Strata 贡献者开发（MIT 许可）：Basalt 的起源，以及此处使用的 V100 提示注意力内核。
- [llama.cpp / ggml](https://github.com/ggml-org/llama.cpp)（MIT 许可）：dp4a 提示乘积；其页面的紧凑化以及 **Continue**，Lapilli 页面遵循此模式。
- [ninfer-v100-fast](https://github.com/ddominet/ninfer-v100-fast)，由 ddominet 开发（Apache 2.0 许可，基于 geoffwatts 的 ninfer-v100 和 Neroued 的 ninfer）：27B 模型 FP16 提示乘积的想法。
- [NInfer](https://github.com/ashalliants/ninfer-3090)，由 ashalliants 开发（Apache 2.0 许可，基于 Neroued 的 ninfer）：Flash-Next 包的草稿列表遗漏了欧洲语言的 token，以及 DFlash 2 草稿器在 Inkling 上的付费机制；其 V100 数据页面，[Benchmarks](docs/benchmarks.md) 引用了该页面。
- [stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp)，由 leejet 开发（MIT 许可）：图像选项卡中的 `sd-server`。
- 语音部分：[speech.cpp](https://github.com/nyosegawa/speech.cpp)，由 nyosegawa 开发（MIT 许可），负责运行耳朵和 Qwen3-TTS；[Pocket TTS](https://github.com/kyutai-labs/pocket-tts)，由 Kyutai 开发（MIT 许可）及其语音录制人员；[Cohere Transcribe 2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)，由 Cohere Labs 开发；[Qwen3-TTS](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice)，由 Qwen 团队开发（Apache 2.0 许可）；[Silero VAD](https://github.com/snakers4/silero-vad)（MIT 许可）以及由 Pipecat 开发的 [Smart Turn](https://huggingface.co/pipecat-ai/smart-turn-v3)（BSD 2-Clause 许可）；由 Arbaz Siddiqui 开发的 [VoxLock](https://huggingface.co/arbazsiddiqui/voxlock) 以及由 3D-Speaker 开发的 [CAM++](https://github.com/modelscope/3D-Speaker)（Apache 2.0 许可），用于区分你的声音与其他声音。在 MInDS-14 (PolyAI)、FLEURS (Google)、MLS (Vineel Pratap 等人) 和 MediaSpeech (Rostislav Kolobov 等人) 上测量，均为 CC BY 4.0 许可，以及 ESC-50 (Karol J. Piczak, CC BY-NC 3.0 许可)：这些均未包含在发布版本中。
- 模型的作者（Qwen、Google、DeepSeek、Tencent、Thinking Machines Lab、RadixArk、badtheorylabs、Wan-AI、Lightricks），以及包和文件：[ISTA-DASLab](https://huggingface.co/ISTA-DASLab)（192 专家 Coder），
[Unsloth](https://huggingface.co/unsloth)（DSpark 的起草者，LTX-2.3 及其他 GGUF 文件），
  [z-lab](https://huggingface.co/z-lab)（DFlash 2），[incoai](https://huggingface.co/incoai)（Inkling 的 DFlash 2），lightx2v
  （Lightning LoRA），leejet，QuantStack，city96 和 mradermacher（GGUF 文件），jesdga（Basalt 包）。
- [marked](https://github.com/markedjs/marked)（MIT）：聊天页面的文本格式；
  [highlight.js](https://github.com/highlightjs/highlight.js)（BSD 3-Clause）：其代码块的颜色。Geist 字体（SIL
  开放字体许可证）。

每条通知均在 [THIRD_PARTY_LICENSES](THIRD_PARTY_LICENSES) 中。Basalt 自己的 README，包含其模型和文档，位于
[github.com/jesdga95/basalt](https://github.com/jesdga95/basalt)；本仓库的 `docs/` 是 Basalt 的文档，为 Blackwell 编写，并添加了 Lapilli 自己的页面（基准测试、如何在 V100 上运行、Images 标签页、语音、LoRA 适配器、
社区的报告）。

法语：[README.fr.md](README.fr.md)。
