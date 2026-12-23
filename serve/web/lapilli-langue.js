/* (Lapilli, V100) The page in English or in French.
 *
 * The language is the one chosen in About → Page settings, kept in this browser; without a choice, English, whatever
 * the browser's language (v0.7: Lapilli is used around the world, French is a choice). It is set once, before the other scripts run (this file is
 * loaded first): they write their texts through tr(english, french), and the HTML's French texts sit beside the English ones
 * in data-fr attributes, put in place here. Changing the language reloads the page (every text is written again).
 * Only the page's own texts change: what the model writes, what you type, and the server's own messages stay as they are.
 */
"use strict";

/* (v0.14) This same page by https, opened from its http address for the microphone (lapilli-voix.js): for the browser it is another
 * site, which has kept nothing yet; the language and the theme come with the link. */
(() => {
  const m = /^#sure\/(en|fr|zh)\/(light|dark)$/.exec(location.hash);
  if (!m) return;
  try {
    if (!localStorage.getItem("lapilli-langue")) localStorage.setItem("lapilli-langue", m[1]);
    if (!localStorage.getItem("lapilli.theme")) { localStorage.setItem("lapilli.theme", m[2]); document.documentElement.dataset.theme = m[2]; }
  } catch (_) { /* private browsing: for this visit, the defaults */ }
  history.replaceState(null, "", location.pathname + location.search);
})();

const LANGUE = (() => {
  try {
    const l = localStorage.getItem("lapilli-langue");
    if (l === "fr" || l === "en" || l === "zh") return l;
  } catch (_) { /* private browsing: English */ }
  return "zh";
})();
const LOCALE = LANGUE === "fr" ? "fr-FR" : LANGUE === "zh" ? "zh-CN" : "en-US";

/** The text in the page's language: the English one, or the French one beside it. */
// Chinese: dictionaries keyed by the English text, and by the French one for the HTML
const ZH = new Map(Object.entries({"No setting matches.":"没有匹配的设置。","Fast. Makes images, and edits them from reference images.":"快速。生成图像，并根据参考图像进行编辑。","Slower and finer, with guidance and a negative prompt.":"较慢但更精细，支持引导和负向提示。","The file could not be read":"无法读取文件","Your own width and height":"自定义宽高","Custom":"自定义","The proportions of the first reference image":"第一个参考图像的比例","Same shape as the reference":"与参考图像形状相同","Not installed yet":"尚未安装","Its files are not on the server.":"其文件不在服务器上。","The proportions of the start image":"起始图像的比例","Same shape as the start image":"与起始图像形状相同","Create a video":"创建视频","Create an image":"创建图像","your own size":"自定义尺寸","like the start image":"类似起始图像","like the reference":"类似参考图像","one after the other":"依次排列","set by the model":"由模型设定","Remove":"移除","Start image ":"起始图像 ","Reference images ":"参考图像 ","Add":"添加","Add the image the video starts from (or drop it here, or paste it in the prompt)":"添加视频起始图像（或拖拽至此，或粘贴到提示词中）","Add a reference image (or drop it here, or paste it in the prompt)":"添加参考图像（或拖拽至此，或粘贴到提示词中）","The server has no vision projector: editing is off":"服务器无视觉投影器：编辑功能已关闭","required":"必填","optional":"选填","A video starts from one image: remove the others.":"视频从一个图像开始：移除其他图像。","The video starts from this image: say in the prompt what happens next.":"视频从此图像开始：在提示词中说明后续发生什么。","To bring an image to life, add it here: the video starts from it.":"要让图像动起来，请在此添加：视频将从它开始。","Editing needs the vision projector (mmproj) in the server's text_encoders folder.":"编辑功能需要服务器 text_encoders 文件夹中的视觉投影器（mmproj）。","Say in the prompt what to change, or how to combine them.":"在提示词中说明要更改的内容，或如何组合它们。","This model edits an image you give it: add it here, then say in the prompt what to change.":"此模型可编辑你提供的图像：在此添加，然后在提示词中说明要更改的内容。","To change an image or combine several, add them here and say what to do in the prompt.":"要更改图像或组合多张图像，请在此添加，并在提示词中说明要执行的操作。","Add the image to edit first.":"先添加要编辑的图像。","Ctrl+Enter: generate":"Ctrl+Enter：生成","the image could not be redrawn":"图像无法重绘","Editing is off":"编辑已关闭","The server has no vision projector (mmproj).":"服务器没有视觉投影器（mmproj）。","One start image at most":"最多一个起始图像","A video starts from one image: remove it to add another.":"视频从一个图像开始：移除它即可添加另一个。","Remove one to add another.":"移除一个即可添加另一个。","Not an image":"不是图像","This image could not be read":"无法读取此图像","This video cannot be made":"无法生成此视频","This image cannot be made":"无法生成此图像","the server":"服务器","The video could not be started":"无法启动视频","The image could not be started":"无法启动图像","The server restarted before it was finished.":"服务器在生成完成前重启了。","Your video is ready":"你的视频已就绪","Show":"显示","the image":"图像","Your images are ready":"你的图像已就绪","Your image is ready":"你的图像已就绪","Not kept in this browser":"未在此浏览器中保留","Video deleted":"视频已删除","Image deleted":"图像已删除","Undo":"撤销","The video could not be deleted":"视频无法删除","The image could not be deleted":"图片无法删除","The video could not be restored":"视频无法恢复","The image could not be restored":"图片无法恢复","kept by the server, for every device":"服务器为每个设备保留","not kept: this browser blocks storage":"未保留：此浏览器阻止存储","kept in this browser":"在此浏览器中保留","Reading the gallery…":"正在读取画廊…","With sound":"带声音","Queued":"已排队","Waiting for the GPUs: a response is being written":"等待 GPU：正在写入响应","Waiting for the GPUs: a model is loading":"等待 GPU：正在加载模型","Waiting for the GPUs":"等待 GPU","Unloading the chat model":"卸载聊天模型","Reading the start image":"读取起始图像","Drawing":"绘制中","Decoding the frames":"解码帧","Decoding the sound":"解码声音","Saving the video":"保存视频","Preparing":"准备中","Reading the reference images":"读取参考图像","Saving":"保存中","almost done":"即将完成","Close":"关闭","Stopped":"已停止","Making your video":"正在生成你的视频","Making your images":"正在生成你的图片","Making your image":"正在生成你的图片","the image server gave no reason":"图像服务器未提供原因","Last video":"上一个视频","Last images":"最近图像","Last image":"最近图像","Open in full size":"全屏查看","Images of this run":"本次运行的图像","with sound":"带声音","from a start image":"基于起始图像","Download":"下载","Use as reference":"用作参考","Use settings":"使用设置","Delete":"删除","Added as a reference image":"已添加为参考图像","Say in the prompt what to change.":"在提示词中说明需要修改的内容。","Settings applied":"设置已应用","Starting":"启动中","Checking what an earlier install left":"检查之前安装遗留的内容","The connection was cut: trying again":"连接已断开：正在重试","Making the model's file, about 2 min":"正在生成模型文件，约需 2 分钟","Checking the model's file":"正在检查模型文件","Unpacking ffmpeg":"正在解压 ffmpeg","Licenses:":"许可证：","Its file is made here from the release's BF16 file, in about 2 min.":"其文件由发布版的 BF16 文件在此生成，约需 2 分钟。","Accept the licenses first":"请先接受许可证","The install could not be stopped":"无法停止安装","The install was stopped":"安装已停止","pasted image":"已粘贴图像","Default settings restored":"已恢复默认设置","The prompt and the size stay as they are.":"提示词和尺寸保持不变。","Video":"视频","preparing":"准备中","reading the start image":"读取起始图像","reading references":"正在读取参考文件","decoding the frames":"正在解码帧","decoding":"正在解码","decoding the sound":"正在解码音频","saving":"正在保存","2 × V100 32 GB":"2 × V100 32 GB","1 × V100 32 GB":"1 × V100 32 GB","Build":"构建","Check":"检查","Ready":"就绪","It joined the list of models.":"已加入模型列表。","Use it":"使用它","The download was stopped":"下载已停止","The download could not be stopped":"无法停止下载","The files kept were removed":"保留的文件已被移除","The files kept could not be removed":"无法移除保留的文件","To download; the pack is built from it here":"用于下载；模型包在此处构建","The pack's size":"模型包大小","96 GB of RAM":"96 GB 内存","Built here":"在此构建","In the model folder: it joins the list when the server starts.":"在模型文件夹中：服务器启动时加入列表。","Resume":"继续","Another download is running: wait for it.":"另一个下载正在运行：请等待。","Cancel":"取消","Removing…":"正在移除…","In the model folder":"在模型文件夹中","Available to download":"可下载","Checking":"正在检查","Building":"正在构建","Adding":"正在添加","Downloading":"下载中","To download":"下载","Nothing left: all of it is here":"无剩余：全部已就位","Already here":"已存在","Room needed":"需要空间","Free on the disk":"磁盘可用空间","Folder":"文件夹","Its pack is built here from its published files, then compared, byte for byte, with the pack measured.":"其模型包由已发布的文件在此构建，随后逐字节与测量得到的模型包进行比对。","Joining the server's list of models…":"加入服务器模型列表…","adding its drafter":"添加草稿模型","writing the pack":"写入模型包","Its SHA-256, against the pack measured":"其 SHA-256 与测量得到的模型包比对","What an earlier download left, before it goes on":"保留之前下载未完成的部分","It is in the model folder.":"它位于模型文件夹中。","Nothing was kept.":"未保留任何内容。","Try again":"重试","Stop the build":"停止构建","Stop the check":"停止校验","Stop the download":"停止下载","< 1%":"< 1%","> 99%":"> 99%","Done":"完成","Max length":"最大长度","Error":"错误","Tool call":"工具调用","The curve starts within a few seconds":"曲线将在几秒内开始","now":"当前","in all":"总计","Now":"现在","After the first response":"首次响应后","GPU 0":"GPU 0","GPU 1":"GPU 1","GPU 1 or PCIe":"GPU 1 或 PCIe","CPU":"CPU","Disk":"磁盘","Open the map":"打开地图","Connecting…":"连接中…","Loading the model":"加载模型","Reading the message":"读取消息","Thinking":"思考中","Writing":"生成中","Idle":"空闲","Model unloaded":"模型已卸载","Asleep":"休眠","Waiting":"等待","tokens":"tokens","token":"token","Waiting for a question":"等待提问","last response":"上次回复","busy":"忙碌","no response yet":"暂无回复","Writing speed over the last minute":"过去一分钟的生成速度","tokens/s":"tokens/s","this message":"当前消息","last long message":"上次长消息","read":"读取","after a message of 256 tokens or more":"在 256 个 token 或以上的消息之后","Reading speed over the last minute":"过去一分钟的读取速度","Reading":"读取中","no reading":"无读取","Load":"加载","CPU load":"CPU 负载","GB":"GB","GB/s":"GB/s","MB/s":"MB/s","Disk reads":"磁盘读取","Read":"读取","lookups/s":"查找/秒","after the first response":"首次响应后","no expert map from this engine":"此引擎无专家映射","8-bit":"8 位","4-bit":"4 位","16-bit":"16 位","8- and 4-bit":"8 位和 4 位","Context size":"上下文大小","In use":"使用中","Context memory":"上下文内存","Kept conversations":"保留的对话","Restored":"已恢复","Evicted":"已驱逐","Reused from the cache":"从缓存中复用","First token":"首个 token","Written":"已写入","Drafts accepted":"草稿接受数","Finish":"完成","Duration":"耗时","No expert counts for this response":"此响应无专家计数","Status":"状态","No response yet":"暂无响应","Fastest writing":"最快写入","Fastest reading":"最快阅读速度","Records appear after a few responses.":"记录在几次响应后出现。","Responses":"响应","Tokens read":"已读取 token","none":"无","Tokens written":"已写入 token","none yet":"暂无","Anthropic API":"Anthropic API","OpenAI API":"OpenAI API","No request is waiting.":"没有等待的请求。"," One slot: a request waits while another runs.":"一个槽位：一个请求等待时，另一个正在运行。","No responses yet":"暂无响应","Reused":"已复用","duration":"持续时间","Tokens per response":"每次响应的 token 数","Reading the slots…":"正在读取槽位…","The model is not loaded: no slot to show.":"模型未加载：无可显示的槽位。","Context used":"已使用上下文","Drafts accepted, by position":"按位置接受的草稿","Tokens per window":"每个窗口的 token 数","Its experts":"其专家","figures of its last request":"其最近请求的数据","reused":"已复用","after the reading":"读取后","no drafts":"无草稿","Drafts accepted by position":"按位置接受的草稿","accepted":"已接受","No drafts in its last request":"其最近请求中无草稿","Tokens written per verify window, by second":"每秒验证窗口中写入的 token 数","No expert counts yet":"暂无专家计数","idle":"空闲","Power":"功耗","Temperature":"温度","PCIe link":"PCIe 链路","Memory":"显存","PCIe traffic":"PCIe 流量","No GPU reading.":"无 GPU 读数。","Weights, context and work buffers":"权重、上下文和工作缓冲区","To the GPU":"至 GPU","From the GPU":"来自 GPU","% load":"负载百分比","MB/s read":"读取速度 (MB/s)","Everything else":"其他","Free":"空闲","experts kept in RAM are pinned":"驻留在 RAM 中的专家已固定","GB/s read":"读取速度 (GB/s)","Write":"写入","Disk traffic":"磁盘流量","60 seconds, one reading a second":"60 秒，每秒一次读数","warning":"警告","error":"错误","engine":"引擎","server":"服务器","No warnings or errors.":"无警告或错误。","No lines yet.":"暂无数据。","No lookups right now":"当前无查询","Served by GPU 1 or PCIe":"由 GPU 1 或 PCIe 提供服务","Served by GPU 1":"由 GPU 1 提供服务","Served from RAM":"从 RAM 提供","Computed by the CPU":"由 CPU 计算","Lookups":"查找","they are counted while writing":"写入时统计","no map from this engine":"此引擎无映射","Served by GPU 0":"由 GPU 0 服务","experts there":"专家在此","expert there":"专家在此","Reading the map…":"读取映射中…","This engine does not send its expert map: the map appears with an engine that does (Lapilli with DeepSeek).":"此引擎不发送其专家映射：映射仅在发送映射的引擎上显示（如 Lapilli 与 DeepSeek）。","No experts: this model is not a mixture of experts.":"无专家：此模型不是混合专家模型。","RAM: CPU or PCIe":"RAM：CPU 或 PCIe","CPU, from RAM":"CPU，来自 RAM","CPU, from the SSD":"CPU，来自 SSD","while writing, one reading a second":"写入时，每秒读取一次","Expert lookups a second over the last minute":"过去一分钟每秒专家查找次数","No lookups from this engine: it does not send its expert map":"此引擎无查找：它不发送其专家映射","quiet":"空闲","Activity: how many lookups each expert had in the last seconds, wherever it is kept. Hover an expert for its figures.":"活动：过去几秒内每个专家的查找次数，无论其存放位置。悬停专家可查看具体数据。","RAM (the CPU, or GPU 0 over PCIe)":"RAM（CPU，或 GPU 0 通过 PCIe）","RAM (the CPU computes it)":"RAM（由 CPU 计算）","Placement: where each expert is kept now. Hover an expert for its figures.":"位置：当前每个专家的存放位置。悬停专家可查看具体数据。","One hexagon per expert, one block per layer. The color says where it is kept, the brightness how much it was used in the last seconds. Hover an expert for its figures.":"每个专家一个六边形，每层一个区块。颜色表示存放位置，亮度表示过去几秒内的使用频率。悬停专家可查看具体数据。","RAM: the CPU computes it, or GPU 0 copies it over PCIe":"RAM：由 CPU 计算，或由 GPU 0 通过 PCIe 复制","RAM: the CPU computes it":"RAM：由 CPU 计算","the SSD: the CPU reads and computes it":"SSD：由 CPU 读取并计算","lookups a second now":"当前每秒查找次数","recent lookups (fading)":"近期查找（渐隐）","This engine does not say where it keeps its experts.":"此引擎未说明其专家的存放位置。","the CPU computes them":"由 CPU 计算","GPU 0 copies some over PCIe":"GPU 0 通过 PCIe 复制部分","experts":"专家","expert":"专家","places":"位置","place":"位置","one pool for every layer":"每层一个池","the experts used most first":"优先使用最常用的专家","copies of the experts used most":"最常用的专家的副本","swapped while it writes":"写入时交换","kept only there":"仅保留在此处","it computes them and sends the result over PCIe":"计算它们并通过 PCIe 发送结果","read from the disk when needed":"需要时从磁盘读取","none on the SSD: every expert fits in memory":"SSD 上无：每个专家都适合内存","Each hexagon stands for several experts: no figures by layer.":"每个六边形代表多个专家：未按层显示数据。","No expert map from this engine.":"此引擎无专家映射。","who served its recent lookups":"服务于其最近查找的","where its experts are kept (no lookups lately)":"其专家存放位置（近期无查找）","By layer":"按层","No expert map from this engine":"此引擎无专家映射","used":"已使用","No lookups lately: they are counted while the model writes.":"近期无查找：在模型写入时计数。","each of its layers holds many":"其每层包含许多","Light and quick, on the processor.":"轻量且快速，在处理器上运行。","Pocket TTS, large":"口袋 TTS，大型","Pocket, large":"口袋，大型","Four times the size, and three times the work for the processor. Its authors give it as a preview.":"体积大四倍，处理器工作量三倍。作者将其作为预览提供。","Qwen3 0.6B":"Qwen3 0.6B","Nine voices, the same ones in every language. It needs a card that the model does not use.":"九种声音，每种语言相同。需要一张模型未使用的显卡。","Qwen3 1.7B":"Qwen3 1.7B","The same nine voices, finer, and you can tell them how to speak. It needs a card that the model does not use.":"相同的九种声音，更细腻，你可以指导它们如何说话。需要一张模型未使用的显卡。","Listening":"监听","The filter of the other voices":"其他声音的过滤器","The setting could not be changed":"设置无法更改","Me":"我","This voice cannot be heard":"听不到这个声音","Set when the server was started":"服务器启动时设置","On":"开启","Off: nothing runs and nothing is loaded.":"关闭：不运行任何内容，也不加载任何内容。","Its files are missing: download them below.":"缺少其文件：请在下方下载。","The microphone is in Chat, beside the Send button.":"麦克风位于聊天界面中，发送按钮旁边。","Talk now":"现在说话","Either one":"任选其一","It hears which language you speak, and each answer is read by the voice of its own language.":"它会识别你使用的语言，每个回答都会用对应语言的声音朗读。","Hands free":"免提","Push to talk":"按住说话","It hears when you have finished. Speak to interrupt it.":"它会在你结束后自动停止。说话可打断它。","Hold the orb, or the space bar, while you talk.":"说话时按住球体或空格键。","This page uses it: turn it off from the http address":"此页面正在使用它：请从 http 地址关闭它","Browsers give the microphone to https pages only. On, this server answers https too, at the same address.":"浏览器仅将麦克风权限授予 https 页面。开启后，服务器也会在同一地址响应 https。","The browser warns once: the server made its certificate itself.":"浏览器会提示一次：服务器自行生成了证书。","Copy":"复制","One voice":"单一声音","My voice":"我的声音","Everyone":"所有人","This server's processor is too slow to leave the other voices out: it hears everyone.":"此服务器的处理器太慢，无法排除其他声音：它会听到所有人。","The filter stopped twice, and it hears everyone: Monitor > Logs says why.":"过滤器已触发两次，且它听到了所有人：监控 > 日志 中说明了原因。","Restart this server to try it again.":"重启此服务器以再次尝试。","Choose again to try it again.":"重新选择以再次尝试。","It follows the voice that starts the conversation and ignores the others. With a television on, record your voice instead.":"它会跟随开启对话的声音，忽略其他声音。如果有电视开着，请改为录制你的声音。","It hears the whole room, a television too.":"它会听到整个房间的声音，包括电视。","It listens to the voices recorded here only, even with a television on.":"它仅监听在此处录制的声音，即使有电视开着。","No voice is recorded here yet: for now, it follows the voice that starts.":"目前尚未在此处录制任何声音：当前它会跟随开启对话的声音。","Remove it?":"移除它？","Hear it":"试听","Remove it":"移除","Checking what an earlier download left":"检查之前下载残留的内容","Opening the archive":"正在解压归档文件","Voice":"语音","Hear and choose":"试听并选择","no commercial use":"不可商用","It needs a card, and this server has none for it":"需要显卡，但此服务器未提供","this card is free: the model does not use it":"此显卡空闲：模型未使用它","the cards are kept for the model":"显卡已分配给模型","as you chose":"按你的选择","this one runs on the processor only":"此模型仅在处理器上运行","it needs a card: on the processor it would be too slow":"需要显卡：仅在处理器上运行会太慢","this card is not in the machine":"此显卡不在本机中","no card is free of the model":"无显卡空闲供模型使用","to download":"下载","it stopped on its card":"已在显卡上停止","on the processor":"在处理器上","Try the card again":"重试显卡","Ear in use":"麦克风使用中","Voice in use":"语音使用中","In memory":"在内存中","yes":"是","1 conversation open":"1 个对话已打开","no, a conversation loads them":"否，对话加载它们","Automatic":"自动","Automatic, from what is free":"自动，从空闲资源中选择","Processor":"处理器","Remove its files":"移除其文件",", not here":"，不在这里","The download could not start":"下载无法开始","The voice's files are here":"语音文件在这里","You can talk to the model.":"你可以与模型对话。","The download failed":"下载失败","It could not be removed":"无法移除","Accept and download":"接受并下载","Start reading":"开始阅读","Saving…":"保存中…","That is enough, the microphone is off: press I am done":"够了，麦克风已关闭：按“我已完成”","I'm listening: read the text":"我在听：请朗读文本","That's good, go on to the end":"很好，继续读完","That is enough: press I am done":"够了：按“我已完成”","Your voice is being recorded":"正在录制你的声音","Press I am done, or Cancel, in About > Voice first.":"请先在“关于 > 语音”中按“我已完成”或“取消”。","The recording stopped when you left this page: start again.":"你离开此页面时录音已停止：请重新开始。","A voice conversation is open: close it first.":"语音对话已打开：请先关闭它。","The microphone was unplugged.":"麦克风已断开。","The microphone heard almost nothing in a minute: check it, then start again.":"一分钟内麦克风几乎没听到声音：请检查后重新开始。","Your voice is recorded":"你的声音已录制","From now on, it listens to the voices recorded here only.":"从现在开始，它只监听在此录制的声音。","Who it listens to was set when this server was started: your voice is kept, and not used for now.":"监听对象在服务器启动时已设定：你的声音会被保留，目前不会使用。","Getting ready…":"准备中…","Reconnecting…":"重新连接中…","I'm listening":"我在听","I'm listening to you only":"我只听你的","Hold the orb, or the space bar, to talk":"按住球体或空格键说话","Hold the orb to talk":"按住球体说话","I hear you":"我听到你了","One moment…":"稍等…","Thinking…":"思考中…","Tap the orb to interrupt":"点击球体以中断","Microphone off":"麦克风已关闭","No microphone here":"未检测到麦克风","This browser cannot record sound.":"此浏览器无法录音。","The microphone needs a secure page":"麦克风需要安全页面","One click opens the same page by https. Your browser warns once: that is expected.":"一键通过 https 打开同一页面。浏览器会提示一次：这是正常现象。","Browsers give the microphone to https pages only. This button opens the same page by https; your browser warns once, because this server made its certificate itself.":"浏览器仅向 https 页面提供麦克风权限。此按钮通过 https 打开同一页面；浏览器会提示一次，因为该服务器使用了自签名证书。","The conversations kept in this browser stay at the http address.":"在此浏览器中保存的对话仍位于 http 地址。","Open it by https":"通过 https 打开","https could not be turned on":"无法启用 https","The browser refused the microphone: allow it for this page, beside its address.":"浏览器拒绝了麦克风权限：请在地址栏旁允许此页面使用麦克风。","No microphone was found on this device.":"此设备上未找到麦克风。","Another program is using the microphone.":"麦克风正被其他程序占用。","The server refused: check the API key (About > Page settings).":"服务器拒绝响应：请检查 API 密钥（关于 > 页面设置）。","The connection to the server was lost.":"与服务器的连接已断开。","The voice conversation ended":"语音对话已结束","The voice mode is off: turn it on in About > Voice.":"语音模式已关闭：请在“关于 > 语音”中开启。","Too many voice conversations are open on this server already.":"此服务器上已打开过多语音对话。","Other voices are speaking already: try again in a moment.":"已有其他语音正在播放：请稍后再试。","Some of the voice's files are not here yet: download them in About > Voice.":"部分语音文件尚未下载：请在“关于 > 语音”中下载。","This machine is short of memory for the voice.":"此设备内存不足，无法处理语音。","The card set for the ear has no room left.":"分配给“耳朵”的显卡已无剩余空间。","This server cannot answer https.":"此服务器无法响应 https 请求。","Every card holds the model: choose the processor for the ear in About > Voice.":"每张显卡都加载了模型：请在“关于 > 语音”中选择“耳朵”的处理器。","It hears everyone now":"现在可听取所有声音","This server's processor is too slow to leave the other voices out.":"此服务器的处理器速度过慢，无法排除其他语音。","The filter that leaves the other voices out stopped: Monitor > Logs says why.":"语音排除过滤器已停止工作：监控 > 日志说明了原因。","Someone else is talking in the room":"房间内有其他人在说话","Is a television on? It can listen to your recorded voice only.":"电视是否开着？它只能监听你录制的语音。","Is a television on? Record your voice once, and it will listen to you only.":"电视开着吗？录制一次你的声音，它只会听你的。","My voice only":"只听我的声音","Record my voice":"录制我的声音","The microphone hears the voice":"麦克风正在接收声音","This browser does not take it out. With headphones, or a lower volume, you can interrupt it by speaking; a touch of the orb always does.":"此浏览器不支持该功能。使用耳机或调低音量时，你可以通过说话打断它；点击球体始终可以打断。","This answer is not said aloud":"此答案不会朗读","That sentence was not understood":"未理解该句子","The voice mode was turned off.":"语音模式已关闭。","The server is stopping.":"服务器正在停止。","Turn the microphone on":"开启麦克风","Turn the microphone off":"关闭麦克风","Dismiss notification":"关闭通知","Could not copy":"无法复制","The browser denied access to the clipboard.":"浏览器拒绝了剪贴板访问权限。","Copied to the clipboard":"已复制到剪贴板","Today":"今天","Yesterday":"昨天","just now":"刚刚","Switch to light theme":"切换至浅色主题","Switch to dark theme":"切换至深色主题","This server requires an API key: add it under About.":"此服务器需要 API 密钥：在“关于”中添加。","The server refuses requests coming from this page's address.":"服务器拒绝来自此页面地址的请求。","The engine is starting or restarting: try again in a moment.":"引擎正在启动或重启：请稍后再试。","The message is too long for the model's context.":"消息长度超出模型的上下文限制。","The model is busy with another request.":"模型正忙于处理其他请求。","Thinking has already finished.":"思考已完成。","The server no longer knows this response.":"服务器不再保留该响应。","Attach a text file or an image (or drop them here, or paste a screenshot)":"附加文本文件或图片（或拖拽至此，或粘贴截图）","Attach a text file (or drop it here)":"附加文本文件（或拖拽至此）","Attach a text file or an image":"附加文本文件或图片","Attach a text file":"附加文本文件","API key saved":"API 密钥已保存","It stays in this browser.":"它仅保存在当前浏览器中。","the server cannot be reached":"无法连接服务器","the server's answer could not be read":"无法读取服务器响应","Engine restarted":"引擎已重启","Engine settings not applied":"引擎设置未应用","The previous settings did not start either: see About.":"之前的设置同样未能启动：请参阅“关于”。","The engine is back on its previous settings.":"引擎已恢复至上一次设置。","one request at a time":"每次仅处理一个请求","the model's table in RAM":"模型表在 RAM 中","the model's table read from the drive":"从磁盘读取的模型表","no LoRA adapter":"无 LoRA 适配器","In 8-bit it takes a little over half the room on the card: the context can be twice as long. Prompts are read as fast; writing is up to 8% slower, and the answers are almost as exact (measured on a V100).":"使用 8 位精度时，显卡占用空间略少于一半：上下文长度可翻倍。提示词读取速度相同；写入速度降低最多 8%，且答案精度几乎不变（在 V100 上测试）。","At temperature 0 or with a seed, the same requests in the same order give the same text after each start. The experts then change places at fixed moments: writing is 2 to 3% slower.":"当温度为 0 或设置了种子时，每次启动后按相同顺序发送相同请求，将生成相同文本。此时专家会按固定时机轮换：写入速度降低 2% 至 3%。","The model looks tokens up in a table of its file. In RAM, long prompts are read faster when the drive is slow. ":"模型在其文件中的表里查找 token。当磁盘较慢时，在 RAM 中读取长提示词会更快。","this model takes no adapters: Lapilli applies them to Gemma 4 for now":"此模型不支持适配器：目前 Lapilli 仅对 Gemma 4 应用适配器","this engine cannot apply adapters":"此引擎无法应用适配器","serving":"服务中","applied at the next start":"下次启动时应用","LoRA adapters: known once the model has loaded.":"LoRA 适配器：模型加载后才会显示。","A model on several engines (":"跨多个引擎运行的模型（"," pool) takes its adapters from the command line.":" 池）从命令行获取其适配器。","Set on the server's command line or in its config file (":"在服务器命令行或配置文件中设置（","): change it there.":"）：请在此处修改。","Adapter name":"适配器名称","File":"文件","Scale":"缩放比例","Remove this adapter":"移除此适配器","“The model alone” loads them all the same: other model names and a request's lora field apply them.":"“仅模型”加载时仍会加载所有适配器：其他模型名称和请求中的 lora 字段也会应用它们。","Other model name":"其他模型名称","answers with":"回答方式","Remove this name":"移除此名称","Adapter":"适配器","Remove this adapter from the name":"从名称中移除此适配器","Another adapter":"另一个适配器","config file":"配置文件","command line":"命令行","set here":"在此设置","engine's choice":"引擎选择","on":"开启","Set on the server's command line (":"在服务器命令行上设置（","Several slots each hold the whole context (":"每个槽位保存完整的上下文（","): set ":"）：在命令行上设置 "," on the command line.":"。","This model file carries no image encoder.":"此模型文件不包含图像编码器。","This model writes one token at a time (no drafter).":"此模型一次生成一个 token（无草稿模型）。","The model writes one token at a time: the same answers, written more slowly.":"此模型一次生成一个 token：答案相同，但生成速度更慢。","Waiting for the current response to finish…":"等待当前响应完成…","Restarting the engine…":"正在重启引擎…","Not applied yet.":"尚未应用。","Higher writes more freely; 0 always gives the same answer.":"值越高，生成越自由；0 始终给出相同答案。","Keeps the most likely words that add up to this share.":"保留累计概率达到该比例的最高概率词。","Keeps this many of the most likely words (0: all of them).":"保留最高概率的指定数量词（0：全部保留）。","Drops the words far less likely than the best one.":"剔除与最佳词概率相差过大的词。","Presence penalty":"存在惩罚","Above 0, pushes towards words not used yet.":"大于 0 时，倾向于选择尚未使用的词。","Frequency penalty":"频率惩罚","Above 0, holds back the words already used often.":"大于 0 时，抑制已频繁使用的词。","Repetition penalty":"重复惩罚","Above 1, holds back repeated words (1: none).":"大于 1 时，抑制重复词（1：不抑制）。","Thinking effort":"思考力度","For the requests that name none.":"适用于未指定模型名的请求。","Thinking budget":"思考预算","At most this many tokens of thinking (0: no limit).":"最多使用的思考 token 数（0：无限制）。","none (no thinking)":"无（不思考）","very high":"非常高","model file":"模型文件","engine default":"引擎默认","the model's own":"模型自身","Back to the engine's default":"恢复为引擎默认值","Not saved yet.":"尚未保存。","This page was updated":"此页面已更新","Reload to use the new version. Your conversations stay in this browser.":"重新加载以使用新版本。你的对话仍保留在此浏览器中。","Reload":"重新加载","text, images and video":"文本、图像和视频","text and images":"文本和图像","text":"文本","Removed":"已移除","Waiting…":"等待中…","Loading…":"加载中…","Unloading…":"卸载中…","Loaded":"已加载","Did not load":"未加载","Not loaded":"未加载","Unload":"卸载","Switch":"切换","Wait for the response being written to finish.":"等待正在生成的回复完成。","A change of model is under way.":"正在切换模型。","The server cannot be reached.":"无法连接服务器。","A response is being written: unload it when it has finished.":"正在生成回复：完成后卸载。","Use":"使用","One model on this server. Download another below: it joins this list by itself, and one runs at a time.":"此服务器上运行一个模型。在下面下载另一个：它会自动加入列表，每次只运行一个。","To switch between several models, list them in the server's config file (":"要在多个模型之间切换，请在服务器的配置文件中列出它们（","): one runs at a time.":"）：每次只运行一个。","Not unloaded: a response is being written or waiting. Unload it when it has finished.":"未卸载：正在生成或等待回复。完成后请卸载。","This server requires an API key: add it under Page settings.":"此服务器需要 API 密钥：在页面设置中添加。","API key required":"需要 API 密钥","This server requires a key: add it under About.":"此服务器需要密钥：在关于中添加。","Add the key":"添加密钥","Server reachable again":"服务器再次可达","Server unreachable":"服务器不可达","Video model loaded":"视频模型已加载","Image model loaded":"图像模型已加载",": ":"：","Writing · 888.8 tokens/s":"生成中 · 888.8 token/s","100%":"100%","888 W":"888 W","100% load":"100% 负载","reading…":"读取中…","Model":"模型","Engine":"引擎","Updates":"更新","Context":"上下文","supported (vision on)":"支持（视觉开启）","no (vision off)":"不支持（视觉关闭）","Experts on the GPUs":"GPU 上的专家","Drafts":"草稿模型","GPUs":"GPU","PCIe links":"PCIe 链路","Driver":"驱动","OpenAI URL":"OpenAI 网址","Anthropic URL":"Anthropic 网址","Model name":"模型名称","Images URL":"图片网址","Release notes":"更新日志","not checked (--no-update-check)":"未勾选 (--no-update-check)","not checked":"未勾选","not checked yet (GitHub out of reach)":"尚未检查（GitHub 无法访问）","not checked yet":"尚未检查","Turned off on the server's command line or in its config file (":"在服务器命令行或配置文件中关闭（","Once a day, this server asks GitHub whether a newer Lapilli is out, and this page says so. Nothing is downloaded.":"服务器每天向 GitHub 询问是否有新版 Lapilli 发布，此页面会显示结果。不会下载任何内容。","Copy code":"复制代码","The conversation could not be read":"无法读取对话","Conversations and images kept on the server":"保存在服务器上的对话和图片","Every device that opens this page sees the same conversations and images.":"所有打开此页面的设备都会看到相同的对话和图片。","Conversations and images kept in each browser":"保存在每个浏览器中的对话和图片","This browser's own are back; the server keeps its conversations and images.":"此浏览器自己的数据已恢复；服务器保留其对话和图片。","Conversation deleted on another device":"对话已在其他设备上删除","The server's conversations could not be read":"无法读取服务器上的对话","Conversation not saved on the server":"对话未保存在服务器上","The conversation could not be deleted":"无法删除对话","Conversation deleted":"对话已删除","The conversation could not be restored":"无法恢复对话","Kept by the server, for every device.":"由服务器保存，供所有设备使用。","Saved in this browser only.":"仅保存在本浏览器中。","Conversations and images are kept by the server; settings and the key stay in this browser.":"对话和图片由服务器保存；设置和密钥保留在本浏览器中。","Conversations, images, settings and the key stay in this browser.":"对话、图片、设置和密钥均保留在本浏览器中。","On the server":"在服务器上","Browser storage full":"浏览器存储空间已满","This conversation will not be kept after the page is closed.":"关闭页面后，此对话将不会被保留。","Made room in the browser":"在浏览器中腾出空间","Images removed from the browser":"从浏览器中移除图片","Reading the conversations…":"正在读取对话…","No conversations yet.":"暂无对话。","Delete conversation":"删除对话","Lapilli is still writing":"Lapilli 仍在生成","Stop the response before switching conversations.":"在切换对话前停止响应。","Stop the response before starting a new conversation.":"在开始新对话前停止响应。","Stop the response before deleting this conversation.":"在删除此对话前停止响应。","The context is too full for a summary. Make it longer under About, or start a new conversation.":"上下文已满，无法生成摘要。请在“关于”中增加上下文长度，或开始新对话。","The conversation no longer fits in the model's context. Make it longer under About, or start a new conversation.":"对话已超出模型的上下文容量。请在“关于”中增加上下文长度，或开始新对话。","The engine reported an error.":"引擎报告错误。","The model returned no summary.":"模型未返回摘要。","Compaction failed":"压缩失败","Copy summary":"复制摘要","Remove this compaction":"移除此压缩","Compacting conversation":"正在压缩对话","writing the summary":"正在撰写摘要","thinking":"思考中","reading":"读取中","Earlier thinking left out":"已省略之前的思考过程","Conversation compacted":"对话已压缩","The thinking of the responses above is no longer sent to the model. Every message stays as written.":"上述响应的思考过程将不再发送给模型。每条消息均保持原样。","Compaction removed":"压缩已移除","The model reads the earlier thinking again.":"模型将重新读取之前的思考过程。","The model reads the whole conversation again.":"模型将重新读取整个对话。","Known after the next response.":"下次响应后可知。","Known after the first response.":"首次响应后可知。","Nothing to compact yet.":"暂无内容可压缩。","The model summarizes the conversation; the last steps stay as written.":"模型会总结对话；最后几步保持原样。","Leaves out the thinking of earlier responses; every message stays as written.":"省略早期回复中的思考过程；每条消息保持原样。","Spoken":"语音","You":"你","Copy message":"复制消息","Copy response":"复制回复","Regenerate response":"重新生成回复","Stopped before writing a response.":"在生成回复前已停止。","Response interrupted: the page was reloaded while it was being written.":"回复被中断：页面在生成过程中被重新加载。","No written response.":"无文字回复。","About":"关于",", most of them for its thinking":"，其中大部分用于其思考过程","Compact and continue":"压缩并继续","Compact and try again":"压缩并重试","Settings":"设置","Continue":"继续","Interrupted":"已中断","Tool call in progress:":"工具调用进行中：","Tool call:":"工具调用：","unnamed":"未命名","No arguments.":"无参数。","The call was cut off before it ended.":"调用在结束前被截断。","No thinking":"无思考","Short thinking":"简短思考","Medium thinking":"中等思考","Long thinking":"深入思考","answers right away":"立即回答","thinks a little":"稍作思考","thinks, then answers":"思考后回答","thinks it through":"深思熟虑","no limit":"无限制","No limit":"无限制","Change it under About":"在“关于”中更改","0 · always the same":"0 · 始终相同"," (default)":"（默认）","Saved in this browser.":"保存在当前浏览器中。","Default settings restored.":"已恢复默认设置。","No images":"无图片","This server reads text only (vision is off).":"此服务器仅读取文本（视觉功能已关闭）。","Image too large":"图片过大","Unreadable image":"无法识别的图片","Not a text file":"不是文本文件","File too large":"文件过大","Could not read the file":"无法读取文件","Waiting in line":"排队等待中","Reading the conversation":"正在读取对话","Reading your message":"正在读取你的消息","End of thinking requested":"已请求结束思考","Stop thinking and answer right away":"停止思考并立即回答","Answer now":"立即回答","Answer requested":"已请求回答","Lapilli is wrapping up its thinking to answer.":"Lapilli 正在结束思考以生成回答。","continued":"继续","The response could not go on":"响应无法继续","The response failed":"响应失败","Nothing to save":"无内容可保存","The conversation is empty.":"对话为空。","_The thinking of the responses above was left out of the context from here on._":"_从此刻起，上述回答的思考过程将不再包含在上下文中。_","## Conversation compacted":"## 对话已压缩","_Summary of the earlier exchange, written by the model:_":"_由模型撰写的早期对话摘要：_","## You":"## 你","<details><summary>Thinking</summary>":"<details><summary>思考中</summary>","Conversation saved":"对话已保存","Formatting unavailable":"格式不可用","Text is shown raw (marked could not be loaded).":"文本以原始形式显示（标记内容无法加载）。"}));
const ZH_HTML = new Map(Object.entries({"Afficher ou masquer les conversations":"显示或隐藏对话","Lapilli, aller à la discussion":"Lapilli，前往对话","Vues":"视图","Discussion":"对话","Moniteur":"监控","À propos":"关于","Connexion…":"登录…","Cartes":"显卡","Thème clair ou sombre":"浅色或深色主题","Passer du thème clair au thème sombre":"切换到深色主题","Nouvelle":"新建","Commencer une nouvelle conversation":"开始新对话","Gardées dans ce navigateur seulement.":"仅保存在当前浏览器中。","Bonjour, de quoi veux-tu parler ?":"你好，你想聊点什么？","Lapilli tourne sur tes propres cartes. Rien ne sort de ta machine.":"Lapilli 在你自己的显卡上运行。数据不会离开你的设备。","Explique simplement comment fonctionne un volcan, avec un petit tableau des types d'éruption.":"简单解释火山的工作原理，并附一个小型的喷发类型表格。","Comment fonctionne un volcan ?":"火山是如何运作的？","Écris une fonction Python qui calcule la moyenne et la médiane d'une liste, avec des exemples.":"写一个 Python 函数，计算列表的平均值和中位数，并给出示例。","Une fonction Python commentée":"带注释的 Python 函数","Propose un menu de la semaine simple et équilibré, sous forme de tableau.":"提供一个简单均衡的周菜单，以表格形式呈现。","Un menu de la semaine":"一周菜单","Résume en cinq points ce qu'il faut savoir pour bien entretenir une voiture.":"用五个要点总结保养汽车的关键知识。","Cinq conseils en bref":"五条简短建议","Aller à la fin de la conversation":"跳转到对话末尾","Écris un message…":"输入消息…","Ton message":"你的消息","Joindre un fichier texte (ou le déposer ici)":"附加文本文件（或拖拽至此）","Joindre un fichier texte":"附加文本文件","Nouvelle conversation":"新对话","Enregistrer la conversation (Markdown)":"保存对话（Markdown）","Enregistrer la conversation":"保存对话","Réglages des réponses":"回复设置","Réflexion moyenne":"思考时长：中等","Contexte":"上下文","Contexte utilisé":"已用上下文","Maj+Entrée : nouvelle ligne":"Shift+Enter：换行","Arrêter la réponse":"停止回复","Arrêter":"停止","Parler au modèle":"对模型说话","Envoyer (Entrée)":"发送（Enter）","Envoyer":"发送","Conversation à voix haute":"语音对话","Couper le micro":"关闭麦克风","Interrompre, ou dire que tu as fini":"中断，或表示你已说完","Une autre voix, ignorée":"另一个声音，被忽略","C'était moi":"刚才是我说的","Revenir au clavier (Échap)":"返回键盘（Esc）","Revenir au clavier":"返回键盘","Créer une image":"生成图像","Description":"描述","Décris l'image : son sujet, le lieu, la lumière, le style…":"描述图像：主题、场景、光线、风格等","Images de référence":"参考图像","facultatif":"可选","Modèle":"模型","J'accepte ces licences":"我接受这些许可协议","Installer":"安装","Annuler l'installation":"取消安装","Taille":"大小","Grande":"大","Largeur":"宽度","Hauteur":"高度","Durée":"时长","Réglages avancés":"高级设置","Nombre d'images":"图像数量","Étapes":"步数","Guidage":"引导系数","À éviter":"避免生成","description négative":"负面描述","flou, texte déformé…":"模糊、文字扭曲等","Graine":"随机种子","vide : au hasard":"留空：随机","Au hasard":"随机","Réinitialiser":"重置","Générer":"生成","Galerie":"画廊","Voir plus":"查看更多","Sections du moniteur":"监控器部分","Aperçu":"预览","Requêtes":"请求","Créneaux":"槽位","Matériel":"硬件","Journal":"日志","État du modèle":"模型状态","En attente d'une question":"等待问题","Au repos":"空闲","Lecture":"读取","Réflexion":"思考","Écriture":"写入","En attente":"等待中","jetons/s":"token/秒","Dernière réponse":"最后回复","Où ses experts ont travaillé":"专家工作位置","Records et totaux":"记录与总计","En attente d'un créneau":"等待槽位","Réponses récentes":"最近回复","Heure":"时间","Le numéro de la réponse depuis le départ du serveur":"自服务器启动以来的回复编号","Créneau":"槽位","Point d'entrée":"入口点","Fin":"结束","Jetons du message lus par le modèle":"模型读取的消息 token","Jetons réutilisés depuis le cache : ils n'ont pas été relus":"从缓存中重用的 token：未重新读取","Réutilisés":"重用","Écrits":"写入","Jetons lus par seconde, pour un message d'au moins 256 jetons (jetons réutilisés exclus)":"每秒读取 token 数（消息至少 256 个 token，排除重用的 token）","Jetons écrits par seconde":"每秒写入 token 数","Délai jusqu'au premier jeton écrit":"首个 token 写入延迟","Premier jeton":"首个 token","Pas encore de réponse":"暂无回复","Jetons par réponse":"每次回复的 token 数","Lecture des créneaux…":"正在读取时间片…","Lignes montrées":"显示的行数","Tout":"全部","Avertissements et erreurs":"警告与错误","Suivre":"跟随","Suivre les lignes les plus récentes":"跟随最新行","Journal du serveur et du moteur":"服务器与引擎日志","Aller aux plus récentes":"跳转到最新","Mis à jour chaque seconde depuis le serveur de Lapilli.":"每秒从 Lapilli 服务器更新。","Le tableau de bord détaillé de Basalt":"Basalt 的详细仪表盘","Plan des experts":"专家分布","Ce que montrent les couleurs":"颜色含义","En direct":"实时","Emplacement":"位置","Activité":"活动","Consultations par seconde":"每秒查询数","Où les experts sont gardés":"专家存储位置","Par couche":"按层","Experts les plus sollicités":"最常被调用的专家","Couche":"层","Gardé sur":"存储于","Consultations par seconde, sur la dernière seconde":"每秒查询数（最近一秒）","Actuel":"当前","Consultations récentes, qui s'effacent de 15 % par seconde":"近期查询，每秒衰减 15%","Récent":"近期","Pas encore de consultation":"暂无查询","Comment lire cette page":"如何阅读此页面","Fermer":"关闭","Fermer (Échap)":"关闭（Esc）","Chercher un réglage":"搜索设置","Réglages trouvés":"找到的设置","Serveur":"服务器","Modèles":"模型","Modèle et moteur":"模型与引擎","Réglages du moteur":"引擎设置","Réponses par défaut":"默认回复","Voix":"语音","Connecter tes outils":"连接你的工具","Cette page":"此页面","Réglages de la page":"页面设置","Crédits":"致谢","Toutes les rubriques":"所有类别","Fermer la carte du téléchargement":"关闭下载卡片","Arrêter le téléchargement":"停止下载","Annuler":"取消","À télécharger":"待下载","Chercher les nouvelles versions":"检查新版本","Ce serveur les garde pour ce modèle, pour tous ceux qui s'en servent. Appliquer relance le moteur ; une réponse en cours d'écriture se termine d'abord.":"服务器为所有使用该模型的用户保留此内容。应用后重启引擎；正在生成的回答会先完成。","Longueur du contexte":"上下文长度","Lecture des images":"图像读取","Brouillons":"草稿模型","Demandes servies à la fois":"并发请求数","Mémoire du contexte":"上下文内存","Même texte à chaque fois":"每次使用相同文本","Table du modèle en RAM":"模型 RAM 表","Adaptateurs LoRA":"LoRA 适配器","De petits fichiers qui changent la façon de répondre de ce modèle, sans toucher à ses poids : jusqu'à 8, et une requête en mélange jusqu'à 4.":"小型文件，可改变模型的响应方式，而不修改其权重：最多支持 8 个，单个请求中混合使用最多 4 个。","Ajouter un adaptateur":"添加适配器","De -10 à 10 : 1 tel qu'il a été entraîné, 0 éteint, une échelle négative retire ce qu'il ajoute.":"范围从 -10 到 10：1 表示按训练状态使用，0 表示关闭，负值会抵消其效果。","Requêtes qui n'en choisissent aucun":"不选择任何适配器的请求","Avec les adaptateurs":"使用适配器","Le modèle seul":"仅模型","Sans la partie images":"不含图像部分","Un adaptateur qui change aussi la lecture des images est refusé. Activé : sa partie texte s'applique, et le départ dit ce qu'il a laissé.":"同时改变图像读取的适配器将被拒绝。启用时，其文本部分生效，启动时会提示已移除的内容。","Autres noms du modèle":"模型的其他名称","Ajouter un nom":"添加名称","Chacun est un nom de modèle pour les clients, servi par les mêmes poids (GET /v1/models le liste).":"每个名称都是面向客户端的模型名，由同一组权重提供服务（GET /v1/models 列出）。","Ce avec quoi le moteur tourne":"引擎运行的基础","Chaque réglage du moteur en service, et d'où il vient.":"每个运行中引擎的设置及其来源。","Appliquer et relancer":"应用并重启","Pour toutes les applications qui utilisent ce serveur, quand une requête ne les donne pas. Enregistrer les applique tout de suite, sans relancer le moteur. La discussion de cette page garde sa propre réflexion, et sa température, son top-p et son top-k quand tu les règles.":"适用于所有使用该服务器的应用，当请求未指定时。保存后立即生效，无需重启引擎。本页面的对话保留其独立的思考过程，以及你设置的温度、top-p 和 top-k。","Enregistrer":"保存","Parle au modèle dans la discussion, et écoute sa réponse. L'écoute et la voix tournent sur cette machine : rien de ce que tu dis n'en sort. <a href=\"https://github.com/chris83-dev/lapilli-v100/blob/main/docs/voice-tutorial.fr.md\" target=\"_blank\" rel=\"noopener noreferrer\">Le guide pas à pas</a>":"在对话中与模型交流，并听取它的回答。语音功能在此机器上运行：你所说的内容不会传出。<a href=\"https://github.com/chris83-dev/lapilli-v100/blob/main/docs/voice-tutorial.fr.md\" target=\"_blank\" rel=\"noopener noreferrer\">逐步指南</a>","Mode vocal":"语音模式","Télécharger":"下载","Parler maintenant":"现在说话","Langue que tu parles":"你使用的语言","Qui il écoute":"监听对象","Ajouter une voix":"添加语音","Enregistrer ta voix":"录制你的声音","Lis ce texte à voix haute, avec ta voix et ton micro de tous les jours.":"用你日常的声音和麦克风朗读此文本。","Nom":"名称","J'ai fini":"完成","Le son reste dans le dossier de la voix, sur cette machine. Tu peux le réécouter et l'effacer.":"音频保存在本机的语音文件夹中。你可以重听或删除它。","Pour parler":"用于说话","Patience":"耐心","Combien de temps il attend la suite quand ta phrase semble inachevée.":"当你的句子似乎未完成时，它等待后续内容的时间。","Réfléchir avant de répondre à voix haute":"在语音回答前思考","Éteint, il répond tout de suite. Sa réflexion n'est jamais lue.":"关闭时立即回答。其思考过程不会被朗读。","Micro des autres appareils":"其他设备的麦克风","Plus de réglages":"更多设置","L'oreille":"耳朵","Sans « nano », deux fois moins de fautes sur les phrases très courtes ; au processeur, 0,4 s de plus.":"没有“nano”时，极短句子的错误率减半；但处理器耗时增加 0.4 秒。","Où elle écoute":"它倾听的位置","Modèle de voix":"语音模型","Où elle parle":"它说话的位置","Sa façon de parler":"它的说话方式","Calmement, avec chaleur":"平静而温暖地","Consigne donnée au modèle":"给模型的指令","Dite une fois, au début d'une conversation à voix haute.":"在语音对话开始时说一次。","Reprendre celle d'origine":"恢复原始设置","Fichiers sur ce serveur":"服务器上的文件","Tout client compatible avec OpenAI ou Anthropic marche avec ces adresses.":"所有兼容 OpenAI 或 Anthropic 的客户端都可以使用这些地址。","Langue de la page":"页面语言","Thème sombre":"深色主题","Garder les conversations et les images sur le serveur":"将对话和图像保存在服务器上","Tous les appareils qui ouvrent cette page voient alors les mêmes conversations et les mêmes images ; éteint, chaque navigateur garde les siennes.":"所有打开此页面的设备将看到相同的对话和图像；关闭后，每个浏览器保留自己的数据。","Éteindre ? Chaque navigateur retrouve ses propres conversations et images ; celles que garde le serveur y restent, et reviennent si tu le rallumes.":"关闭？每个浏览器恢复自己的对话和图像；服务器保存的数据仍会保留，重新开启时会再次显示。","Éteindre":"关闭","Clé d'API":"API 密钥","si le serveur en demande une":"如果服务器要求提供","Colle la clé ici":"在此粘贴密钥","Les conversations, les images, les réglages et la clé restent dans ce navigateur.":"对话、图像、设置和密钥将保留在此浏览器中。","Lapilli est un portage de <a href=\"https://github.com/jesdga95/basalt\" target=\"_blank\" rel=\"noopener noreferrer\">Basalt</a> pour les cartes NVIDIA V100 (Volta), avec le travail de ces projets.":"Lapilli 是 <a href=\"https://github.com/jesdga95/basalt\" target=\"_blank\" rel=\"noopener noreferrer\">Basalt</a> 在 NVIDIA V100（Volta）显卡上的移植版本，并整合了这些项目的工作成果。","le moteur que Lapilli porte sur les cartes NVIDIA V100 (Volta)":"Lapilli 在 NVIDIA V100（Volta）显卡上运行的引擎","par jesdga95":"由 jesdga95 制作","l'esprit que suit cette interface":"本界面遵循的设计精神","par Niko1221":"由 Niko1221 制作","met en forme le texte":"文本格式化","colore le code":"代码高亮","fait les images et les vidéos":"图像与视频生成","par leejet":"由 leejet 制作","fait tourner les modèles de la voix":"语音模型运行","par nyosegawa":"由 nyosegawa 制作","écoute":"语音识别","par Cohere Labs":"由 Cohere Labs 提供","parle":"语音合成","par l'équipe Qwen":"由 Qwen 团队提供","parle aussi":"也支持语音合成","par Kyutai":"由 Kyutai 提供","reconnaît ta voix parmi les autres":"从其他声音中识别你的声音","par Arbaz Siddiqui":"由 Arbaz Siddiqui 制作","par 3D-Speaker":"由 3D-Speaker 提供","la police":"字体","Fermer les réglages":"关闭设置","Aucune":"无","Courte":"短","Moyenne":"中","Longue":"长","Longueur maximale":"最大长度","réflexion comprise":"包含思考过程","1 024 jetons":"1,024 个 token","2 048 jetons":"2,048 个 token","4 096 jetons":"4,096 个 token","8 192 jetons":"8,192 个 token","16 384 jetons":"16,384 个 token","32 768 jetons":"32,768 个 token","Sans limite":"无限制","Montrer la réflexion":"显示思考过程","ouverte pendant qu'elle s'écrit":"在生成时展开","Compacter la conversation":"压缩对话","Compaction du contexte":"上下文压缩","Compacter le contexte tout seul":"自动压缩上下文","Avant l'envoi d'un message, quand le contexte atteint le seuil plus bas, ou laisse moins que la place gardée pour la prochaine réponse (plus bas). La réflexion des réponses d'avant part d'abord ; la conversation est résumée quand cela ne suffit pas.":"在发送消息前，当上下文达到较低阈值，或剩余空间不足以容纳下一次回复（较低）时触发。优先保留之前的思考过程；若仍不足，则对对话进行摘要。","Reprendre toute seule une réponse coupée":"自动续接截断的回复","Quand une réponse remplit le contexte après avoir écrit du texte, sa réflexion est retirée et elle continue dans sa bulle, si cela libère de la place.":"当回复文本填满上下文后，移除其思考过程，并在气泡中继续生成，以释放空间。","Seuil de compaction automatique (%)":"自动压缩阈值 (%)","Place gardée pour la prochaine réponse":"为下次回复保留的空间","Réponse la plus longue, réflexion comprise":"最长回复（含思考过程）","Réponse la plus longue, texte seul":"最长回复（仅文本）","Réflexion comprise : moins de réponses coupées, plus de résumés. Texte seul : la réflexion s'adapte à la place qui reste, et la conversation n'est résumée que quand son texte ne tient plus.":"含思考过程：减少截断，增加摘要。仅文本：思考过程适应剩余空间，仅当文本无法容纳时才摘要对话。","Étapes gardées par la compaction":"压缩保留的步骤数","Les dernières étapes qu'une compaction garde telles quelles après le résumé, sans leur réflexion, tant qu'elles tiennent dans la moitié du contexte. Une étape est un de tes messages, ou une réponse.":"摘要后，压缩操作保留的最近步骤数（不含思考过程），前提是它们不超过上下文的一半。一个步骤指你的一条消息或一条回复。","Consigne de compaction":"压缩指令","La consigne envoyée au modèle pour compacter une conversation.":"发送给模型用于压缩对话的指令。","Température":"温度","0 : toujours le mot le plus probable (des réponses qui se refont à l'identique)":"0：始终选择最可能的词（导致重复相同的回答）","Gardés dans ce navigateur.":"保存在此浏览器中。","Image précédente":"上一张图片","Image suivante":"下一张图片","Images":"图像","Experts":"专家","Standard":"标准","Format":"格式","Message":"消息"}));

function tr(en, fr, zh) {
  if (LANGUE === "zh") return zh ?? ZH.get(en) ?? en;
  return LANGUE === "fr" && fr != null ? fr : en;
}

/** Plural helper: tr(n === 1 ? one : many) for both languages at once. French counts 0 and 1 as singular. */
function trN(n, enUn, enPlus, frUn, frPlus, zh) {
  if (LANGUE === "zh") return zh ?? ZH.get(enPlus) ?? enPlus;
  if (LANGUE === "fr") return Math.abs(n) < 2 ? frUn : frPlus;
  return n === 1 ? enUn : enPlus;
}

/** The HTML's French texts, put in place once, before the other scripts read the page. */
function traduirePageZh(racine) {
  document.documentElement.lang = "zh-CN";
  const zh = (fr) => ZH_HTML.get(fr);
  const garder = (el, t) => { if (t && el.closest("#apropos") && !("en" in el.dataset)) el.dataset.en = t.trim(); };
  for (const el of racine.querySelectorAll("[data-fr]")) { const z = zh(el.dataset.fr); if (z) { garder(el, el.textContent); el.textContent = z; } }
  for (const el of racine.querySelectorAll("[data-fr-texte]")) {
    const n = [...el.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()), z = zh(el.dataset.frTexte);
    if (n && z) { garder(el, n.textContent); n.textContent = n.textContent.replace(n.textContent.trim(), () => z); }
  }
  for (const el of racine.querySelectorAll("[data-fr-html]")) { const z = zh(el.dataset.frHtml); if (z) el.innerHTML = z; }
  for (const el of racine.querySelectorAll("[data-fr-q]")) { const z = zh(el.dataset.frQ); if (z) el.dataset.q = z; }
  for (const a of ["title", "placeholder", "aria-label", "alt"]) {
    for (const el of racine.querySelectorAll(`[data-fr-${a}]`)) { const z = zh(el.getAttribute(`data-fr-${a}`)); if (z) el.setAttribute(a, z); }
  }
}

function traduirePage(racine = document) {
  if (LANGUE === "zh") return traduirePageZh(racine);
  if (LANGUE !== "fr") return;
  document.documentElement.lang = "fr";
  // (v0.16) in the About window, the English words stay beside the French ones (data-en): its search finds a setting in both languages
  const garder = (el, t) => { if (t && el.closest("#apropos") && !("en" in el.dataset)) el.dataset.en = t.trim(); };
  for (const el of racine.querySelectorAll("[data-fr]")) { garder(el, el.textContent); el.textContent = el.dataset.fr; }
  // an element with icons or fields beside its words: only its own words change (its children stay the same elements)
  for (const el of racine.querySelectorAll("[data-fr-texte]")) {
    const n = [...el.childNodes].find(x => x.nodeType === 3 && x.textContent.trim());
    if (n) { garder(el, n.textContent); n.textContent = n.textContent.replace(n.textContent.trim(), el.dataset.frTexte); }
  }
  for (const el of racine.querySelectorAll("[data-fr-html]")) el.innerHTML = el.dataset.frHtml;
  // the welcome suggestions: the message a click sends, in the page's language
  for (const el of racine.querySelectorAll("[data-fr-q]")) el.dataset.q = el.dataset.frQ;
  for (const a of ["title", "placeholder", "aria-label", "alt"]) {
    for (const el of racine.querySelectorAll(`[data-fr-${a}]`)) el.setAttribute(a, el.getAttribute(`data-fr-${a}`));
  }
}

/** Texts the SERVER writes in English (its images catalog, its install checks, its errors), said in the page's language
 *  where they are shown: each known form (its numbers kept), anything else as it is. */
const SERVEUR_FR = [
  [/^Fast\. Makes images, and edits them from reference images\.$/, () => "Rapide. Crée des images, et les modifie à partir d'images de référence."],
  [/^Slower and finer, with guidance and a negative prompt\.$/, () => "Plus lent et plus fin, avec le guidage et ce qu'il faut éviter."],
  [/^Edits your images in (\d+) steps, about four times faster\.$/, (n) => `Modifie tes images en ${n}\u00a0étapes, environ quatre fois plus vite.`],
  [/^Edits your images and keeps faces, objects and text as they are\.$/, () => "Modifie tes images en gardant tels quels les visages, les objets et le texte."],
  [/^Makes videos of up to (\d+) seconds from a prompt, or brings a start image to life\.$/,
   (n) => `Crée des vidéos de ${n}\u00a0secondes au plus à partir d'une description, ou anime une image de départ.`],
  [/^Makes videos with their sound, up to (\d+) seconds, from a prompt or a start image\.$/,
   (n) => `Crée des vidéos avec leur son, de ${n}\u00a0secondes au plus, à partir d'une description ou d'une image de départ.`],
  [/^FFmpeg, GPL \(for the videos\)$/, () => "FFmpeg, GPL (pour les vidéos)"],
  [/^the image server stopped during the job$/, () => "le serveur d'images s'est arrêté pendant la création"],
  [/^It needs ([\d.]+) GB free on this disk; ([\d.]+) GB are free\.$/,
   (a, b) => `Il faut ${a.replace(".", ",")}\u00a0Go de libre sur ce disque\u00a0; il y en a ${b.replace(".", ",")}\u00a0Go.`],
  // (v0.8) About > Models: the catalog's descriptions, the machine's fit, the download's refusals and errors
  [/^A dense model of 27 billion parameters, with thinking and tools; its drafter writes several tokens at a time\.$/,
   () => "Un modèle dense de 27\u00a0milliards de paramètres, avec réflexion et outils\u00a0; son brouillon écrit plusieurs jetons à la fois."],
  [/^A mixture of experts: 35 billion parameters, 3 billion active, with thinking and tools, image input; its drafter writes several tokens at a time\.$/,
   () => "Un mélange d'experts\u00a0: 35\u00a0milliards de paramètres, 3\u00a0milliards actifs, avec réflexion et outils, lecture des images\u00a0; son brouillon écrit plusieurs jetons à la fois."],
  [/^Qwen's mixture of experts: 35 billion parameters, 3 billion active, with thinking and tools, image input; its drafter writes several tokens at a time\. The pack as Basalt publishes it\.$/,
   () => "Le mélange d'experts de Qwen\u00a0: 35\u00a0milliards de paramètres, 3\u00a0milliards actifs, avec réflexion et outils, lecture des images\u00a0; son brouillon écrit plusieurs jetons à la fois. Le paquet tel que Basalt le publie."],
  [/^The same model with its experts calibrated by GPTQ: answers closer to the full-precision model's \(21% less divergence, measured here\), at the same speed\. Built here from the Qwen4-35B-A3B pack and about 18 GB of Basalt's newer pack\.$/,
   () => "Le même modèle avec ses experts calibrés par GPTQ\u00a0: des réponses plus proches de celles du modèle en pleine précision (21\u00a0% d'écart en moins, mesuré ici), à la même vitesse. Construit ici à partir du paquet de Qwen4-35B-A3B et d'environ 18\u00a0Go du paquet plus récent de Basalt."],
  [/^The same model with RadixArk's block drafter, which it starts with: JSON is written much faster than with its own drafter, prose a little slower \(measured on a V100\)\. Made here from the Qwen4-35B-A3B pack, which stays the one advised\.$/,
   () => "Le même modèle avec le brouillon par blocs de RadixArk, avec lequel il démarre\u00a0: le JSON s'écrit bien plus vite qu'avec son propre brouillon, la prose un peu moins vite (mesuré sur une V100). Construit ici à partir du paquet de Qwen4-35B-A3B, qui reste le conseillé."],
  [/^Thinking Machines Lab's mixture of experts: 26\.2 billion parameters, 3\.4 billion active, image input\.$/,
   () => "Le mélange d'experts de Thinking Machines Lab\u00a0: 26,2\u00a0milliards de paramètres, 3,4\u00a0milliards actifs, lecture des images."],
  [/^The same model with incoai's block drafter, which writes faster than its own on most texts; made here from the Inkling 2 Mini pack\.$/,
   () => "Le même modèle avec le brouillon par blocs d'incoai, qui écrit plus vite que le sien sur la plupart des textes\u00a0; construit ici à partir du paquet d'Inkling 2 Mini."],
  [/^Google's mixture of experts: 26 billion parameters, 4 billion active, image input\.$/,
   () => "Le mélange d'experts de Google\u00a0: 26\u00a0milliards de paramètres, 4\u00a0milliards actifs, lecture des images."],
  [/^RadixArk's fine-tune of the 27B for agent tasks, built here from its NVFP4 checkpoint with the 27B's drafter\.$/,
   () => "Le 27B affiné par RadixArk pour les tâches d'agent, construit ici à partir de son point de contrôle NVFP4 avec le brouillon du 27B."],
  [/^ISTA-DASLab's version of DeepSeek-V4\.1-Flash for code \(192 of its 384 experts in each layer\), built here from its GGUF files with Unsloth's drafter\.$/,
   () => "La version pour le code de DeepSeek-V4.1-Flash par ISTA-DASLab (192 de ses 384\u00a0experts par couche), construite ici à partir de ses fichiers GGUF avec le brouillon d'Unsloth."],
  [/^A mixture of experts: 512 experts in each of its 48 layers, image input; the experts that do not fit on the cards are read from RAM\.$/,
   () => "Un mélange d'experts\u00a0: 512\u00a0experts dans chacune de ses 48\u00a0couches, lecture des images\u00a0; les experts qui ne tiennent pas sur les cartes sont lus dans la RAM."],
  [/^badtheorylabs' fine-tune of the Flash-Next for terminal work, built here from its GGUF files and the Flash-Next pack\.$/,
   () => "Le Flash-Next affiné par badtheorylabs pour le travail au terminal, construit ici à partir de ses fichiers GGUF et du paquet du Flash-Next."],
  [/^Tencent's mixture of experts: 220 billion parameters, 12 billion active, image input\.$/,
   () => "Le mélange d'experts de Tencent\u00a0: 220\u00a0milliards de paramètres, 12\u00a0milliards actifs, lecture des images."],
  [/^It was measured on (one|two) 32 GB V100s?; this server sees (no|one|two|\d+) such cards?\.$/,
   (a, b) => `Il a été mesuré sur ${a === "two" ? "deux V100" : "une V100"} 32\u00a0Go\u00a0; ce serveur ${b === "no" ? "n'en voit aucune" : `en voit ${{one: "une", two: "deux"}[b] || b}`}.`],
  [/^it was measured on (one|two|\d+) cards?; this server sees (none|one|two|\d+)$/,
   (a, b) => `il a été mesuré sur ${{one: "une carte", two: "deux cartes"}[a] || `${a}\u00a0cartes`}\u00a0; ce serveur ${b === "none" ? "n'en voit aucune" : `en voit ${{one: "une", two: "deux"}[b] || b}`}`],
  [/^It needs 96 GB of RAM; this machine has (\d+) GB\.$/, (n) => `Il lui faut 96\u00a0Go de RAM\u00a0; cette machine en a ${n}.`],
  [/^Another file named (.+) is in the model folder: move or rename it first\.$/,
   (n) => `Un autre fichier nommé ${n} est dans le dossier des modèles\u00a0: déplace-le ou renomme-le d'abord.`],
  [/^This copy of Lapilli has no converter \(tools\/convert\): build the pack by hand as the README says\.$/,
   () => "Cette copie de Lapilli n'a pas de convertisseur (tools/convert)\u00a0: construis le paquet à la main, comme le dit le README."],
  [/^Another download is running: wait for it, or stop it\.$/, () => "Un autre téléchargement est en cours\u00a0: attends-le, ou arrête-le."],
  [/^Accept the licenses first\.$/, () => "Accepte d'abord les licences."],
  [/^(.+) is already in the model folder\.?$/s, (n) => `Le modèle ${n} est déjà dans le dossier des modèles.`],
  [/^(.+) is already on this server\.?$/s, (n) => `Le modèle ${n} est déjà sur ce serveur.`],
  [/^The converter stopped \(exit code (-?\d+)\): (.*)$/, (c, t) => `Le convertisseur s'est arrêté (code de sortie ${c})\u00a0: ${t}`],
  [/^The pack built here is not the one measured \(another converter\?\): it was removed; see (.+)\.$/,
   (f) => `Le paquet construit ici n'est pas celui qui a été mesuré (un autre convertisseur\u00a0?)\u00a0: il a été supprimé\u00a0; voir ${f}.`],
  [/^The machine ran short of memory \(([\d.]+) GB available\): the build was stopped\.$/,
   (n) => `La machine manquait de mémoire (${n.replace(".", ",")}\u00a0Go disponibles)\u00a0: la construction a été arrêtée.`],
  [/^(.+) arrived damaged \(its checksum differs\): it was removed; the next download fetches it again\.?$/s,
   (n) => `Le fichier ${n} est arrivé abîmé (son empreinte diffère)\u00a0: il a été supprimé\u00a0; le prochain téléchargement le reprend.`],
  [/^(.+): the download failed \((.*)\); ([\d.]+) GB kept: the next download goes on from there\.?$/s,
   (n, e, g) => `Le téléchargement de ${n} a échoué (${e})\u00a0; ${g.replace(".", ",")}\u00a0Go gardés\u00a0: le prochain téléchargement continue à partir de là.`],
  [/^(.+): the server refused it \(HTTP (\d+)\)\.?$/s, (n, c) => `Le serveur a refusé ${n} (HTTP ${c}).`],
  [/^(.+): the server sent the whole file, not the part asked for\.?$/s,
   (n) => `Le serveur a envoyé tout le fichier ${n}, pas le morceau demandé.`],
  [/^a model of this server is already named (.+)$/, (n) => `un modèle de ce serveur s'appelle déjà ${n}`],
  [/^its settings were refused(?:: (.*))?$/, (e) => (e ? `ses réglages ont été refusés\u00a0: ${e}` : "ses réglages ont été refusés")],
  // (v0.9) About > Models' Remove: why not (the page reads them as sentences, Catalogue.raison)
  [/^[Aa] download is running: wait for it to end\.?$/, () => "Un téléchargement est en cours\u00a0: attends sa fin."],
  [/^[Ii]t is not in the model folder\.?$/, () => "Il n'est pas dans le dossier des modèles."],
  [/^[Ii]ts file is a link out of the model folder: the page leaves it\.?$/,
   () => "Son fichier est un lien hors du dossier des modèles\u00a0: la page n'y touche pas."],
  [/^[Tt]he server's config names it: remove it there\.?$/, () => "Le fichier de config du serveur le nomme\u00a0: retire-le de là."],
  [/^(.+) is the model in service: switch to another model, or unload it, first\.?$/s,
   (n) => `Le modèle ${n} est celui en service\u00a0: passe à un autre modèle, ou décharge-le, d'abord.`],
  [/^(.+) is loading or a request waits for it: try again when it is idle\.?$/s,
   (n) => `Le modèle ${n} se charge, ou une requête l'attend\u00a0: réessaie quand il sera au repos.`],
  [/^(.+) is the server's first model, which holds the settings the models share\.?$/s,
   (n) => `Le modèle ${n} est le premier du serveur, celui qui porte les réglages communs aux modèles.`],
  [/^(.+) is the server's only model\.?$/s, (n) => `Le modèle ${n} est le seul du serveur.`],
  [/^This server cannot take a model out of its list\.$/, () => "Ce serveur ne sait pas retirer un modèle de sa liste."],
  [/^Its file could not be deleted: (.*)\.$/, (e) => `Son fichier n'a pas pu être effacé\u00a0: ${e}.`],
  // (v0.9) the conversations kept by the server (serve/page_conversations.py)
  [/^this server does not keep the page's conversations and images: each browser keeps its own \(About > Page settings\)$/,
   () => "ce serveur ne garde pas les conversations et les images de la page\u00a0: chaque navigateur garde les siennes (À propos › Réglages de la page)"],
  // (v0.9) the gallery kept by the server (serve/page_gallery.py)
  [/^this server does not keep a gallery$/, () => "ce serveur ne garde pas de galerie"],
  [/^this item has no (\w+) here$/, () => "ce fichier n'est plus sur le serveur"],
  [/^this item is no longer in the trash$/, () => "cet élément n'est plus dans la corbeille"],
  [/^an item holds at most (\d+) MB on the server$/, (n) => `un élément tient au plus ${n}\u00a0Mo sur le serveur`],
  [/^the server keeps at most (\d+) images and videos: delete some first$/, (n) => `le serveur garde au plus ${n} images et vidéos\u00a0: supprimes-en d'abord`],
  [/^the item could not be written: (.*)$/, (e) => `l'élément n'a pas pu être écrit\u00a0: ${e}`],
  [/^the item could not be deleted: (.*)$/, (e) => `l'élément n'a pas pu être supprimé\u00a0: ${e}`],
  [/^the item could not come back from the trash: (.*)$/, (e) => `l'élément n'a pas pu revenir de la corbeille\u00a0: ${e}`],
  [/^the gallery's state could not be written: (.*)$/, (e) => `l'état de la galerie n'a pas pu être écrit\u00a0: ${e}`],
  [/^this server does not keep conversations$/, () => "ce serveur ne garde pas de conversations"],
  [/^the server keeps at most (\d+) conversations: delete some first$/, (n) => `le serveur garde au plus ${n} conversations\u00a0: supprimes-en d'abord`],
  [/^a conversation holds at most (\d+) MB on the server, its images included$/,
   (n) => `une conversation tient au plus ${n}\u00a0Mo sur le serveur, ses images comprises`],
  [/^the conversation could not be written: (.*)$/, (e) => `la conversation n'a pas pu être écrite\u00a0: ${e}`],
  [/^the conversation could not be deleted: (.*)$/, (e) => `la conversation n'a pas pu être supprimée\u00a0: ${e}`],
  [/^the server's conversation state could not be written: (.*)$/, (e) => `l'état des conversations du serveur n'a pas pu être écrit\u00a0: ${e}`],
  // the images' files that sd-cli makes here (serve/images_install.py)
  [/^(.+): sd-cli made another file than the one measured, and it was removed\. .*$/s,
   (f) => `Le programme sd-cli a fait pour ${f} un autre fichier que celui qui a été mesuré, et il a été retiré. C'est une autre version de sd-cli\u00a0: docs/images.md donne le commit de stable-diffusion.cpp à compiler.`],
  // (v0.14) the voices recorded here (serve/voice_people.py)
  [/^the microphone heard almost nothing$/, () => "le micro n'a presque rien entendu\u00a0: parle plus fort, ou plus près"],
  [/^(\d+) s of speech were heard: (\d+) are needed$/, (a, b) => `${a}\u00a0s de voix entendues, il en faut au moins ${b}`],
  [/^(\d+) voices are recorded already: remove one first$/, (n) => `${n} voix sont déjà enregistrées\u00a0: efface-en une d'abord`],
  [/^name: from 1 to (\d+) characters$/, (n) => `le nom fait de 1 à ${n} lettres`],
  [/^there is no such voice here$/, () => "cette voix n'est plus ici"],
  [/^who: no voice is recorded here yet$/, () => "aucune voix n'est encore enregistrée ici"],
  // (v0.14) the voice: why it cannot listen, or speak (serve/voice.py, _why; serve/voice_companions.py; serve/voice_session.py)
  [/^the detectors stopped .*$/s, () => "l'écoute s'est arrêtée plusieurs fois de suite\u00a0: Moniteur › Journal dit pourquoi"],
  [/^(the ear|the voice): its files are not here yet, download them in About > Voice$/, (q) => `${QUI_FR[q]}\u00a0: ses fichiers ne sont pas encore là, télécharge-les dans À propos › Voix`],
  [/^(the ear|the voice) stopped on card (\d+): .*$/s, (q, n) => `${QUI_FR[q]} s'est arrêtée sur la carte ${n}\u00a0: Moniteur › Journal dit pourquoi`],
  [/^(the ear|the voice): not enough free memory on card (\d+)(?: \(([\d.]+) GB needed, ([\d.]+) free\))?$/,
   (q, n, a, b) => `${QUI_FR[q]}\u00a0: pas assez de place sur la carte ${n}${a ? ` (il faut ${a.replace(".", ",")}\u00a0Go, il y a ${b.replace(".", ",")}\u00a0Go)` : ""}`],
  [/^(the ear|the voice): this machine has no card (\d+)$/, (q, n) => `${QUI_FR[q]}\u00a0: cette machine n'a pas de carte ${n}`],
  [/^(the ear|the voice): no card is free of the chat model, and this one needs a card$/, (q) => `${QUI_FR[q]}\u00a0: aucune carte n'est libre du modèle, et il lui en faut une`],
  [/^(the ear|the voice): this one needs a card, it does not run well on the processor$/, (q) => `${QUI_FR[q]}\u00a0: il lui faut une carte, elle est trop lente sur le processeur`],
  [/^(the ear|the voice): not enough free memory in this machine(?: \(([\d.]+) GB needed, ([\d.]+) free\))?$/,
   (q, a, b) => `${QUI_FR[q]}\u00a0: pas assez de mémoire dans cette machine${a ? ` (il faut ${a.replace(".", ",")}\u00a0Go, il y a ${b.replace(".", ",")}\u00a0Go)` : ""}`],
  [/^(the ear|the voice|the listening companion|pocket-tts)[ :].*$/s, (q) => `${QUI_FR[q]} a échoué\u00a0: Moniteur › Journal dit pourquoi`],
  // (v0.16) About › Default answers, a refused Save (serve/service.py set_answer_defaults, serve/engine/settings.py check_default):
  // the key keeps its name, as in English
  [/^(\w+) is set on the server's command line or in its config file: change it there$/,
   (k) => `${k} vient de la ligne de commande du serveur ou de son fichier de config\u00a0: change-le là`],
  [/^(temperature|top_p|top_k|min_p|presence_penalty|frequency_penalty|repetition_penalty): expected (.+), not (.+)$/s,
   (k, att, v) => `${k}\u00a0: il faut ${ATTENDU_FR[att] || att}, pas ${nombreFr(v)}`],
  [/^reasoning_budget_tokens: a whole number of tokens from 0 \(none\) to (\d+), not (.+)$/s,
   (n, v) => `reasoning_budget_tokens\u00a0: un nombre entier de jetons, de 0 (sans limite) à ${Number(n).toLocaleString("fr-FR")}, pas ${nombreFr(v)}`],
  [/^this server cannot keep answer defaults for this model$/, () => "ce serveur ne peut pas garder de réponses par défaut pour ce modèle"],
  // (v0.16) About › Engine settings, "Apply and restart" refused (serve/service.py request_engine_settings and check_page_lora,
  // serve/api/lora.py check_page, api_path and refused_file, serve/engine/settings.py check_context). Keys and flags keep their names. The
  // adapters' refusals start with "lora: ", which the French leaves out: where it carried the meaning, the French says "adaptateur"
  [/^this server cannot change its engine settings$/, () => "ce serveur ne peut pas changer les réglages de son moteur"],
  [/^the context is set on the server's command line \(--max-context\): change it there$/,
   () => "le contexte vient de la ligne de commande du serveur (--max-context)\u00a0: change-le là"],
  [/^several slots each hold the whole context \(--no-kv-pool\): set --max-context on the command line$/,
   () => "plusieurs places gardent chacune tout le contexte (--no-kv-pool)\u00a0: donne --max-context sur la ligne de commande"],
  [/^image input is set on the server's command line \(--vision\): change it there$/,
   () => "la lecture des images vient de la ligne de commande du serveur (--vision)\u00a0: change-la là"],
  [/^this model file carries no image projector$/, () => "ce fichier de modèle n'a pas de projecteur de vision"],
  [/^the drafts are set on the server's command line or in its config file \(--spec\): change it there$/,
   () => "les brouillons viennent de la ligne de commande du serveur ou de son fichier de config (--spec)\u00a0: change-les là"],
  [/^this model has no drafter$/, () => "ce modèle n'a pas de brouillon"],
  [/^(\w+): this model has no such setting$/, (k) => `${k}\u00a0: ce modèle n'a pas ce réglage`],
  [/^(\w+): set on the server's command line or in its config file \((--[\w-]+)\): change it there$/,
   (k, f) => `${k} vient de la ligne de commande du serveur ou de son fichier de config (${f})\u00a0: change-le là`],
  [/^the table takes up to (\d+) GB of RAM, and (\d+) GB are free$/, (a, b) => `la table du modèle prend jusqu'à ${a}\u00a0Go de RAM, et ${b}\u00a0Go sont libres`],
  [/^context: at least (\d+) tokens$/, (n) => `context\u00a0: au moins ${Number(n).toLocaleString("fr-FR")}\u00a0jetons`],
  [/^context: this model reads at most (\d+) tokens$/, (n) => `context\u00a0: ce modèle lit au plus ${Number(n).toLocaleString("fr-FR")}\u00a0jetons`],
  [/^lora: this server cannot change its adapters from the page$/, () => "ce serveur ne peut pas changer ses adaptateurs depuis la page"],
  [/^lora: the adapters are set on the server's command line or in its config file \(--lora\): change it there$/,
   () => "les adaptateurs viennent de la ligne de commande du serveur ou de son fichier de config (--lora)\u00a0: change-les là"],
  [/^lora: the adapters of a model on several engines \(--gpu-mode pool\) are set on its command line$/,
   () => "les adaptateurs d'un modèle sur plusieurs moteurs (--gpu-mode pool) se donnent sur sa ligne de commande"],
  [/^lora: what this model takes is known once it has loaded: load it first$/,
   () => "les adaptateurs que ce modèle accepte se sauront quand il aura chargé\u00a0: charge-le d'abord"],
  [/^lora: this model takes no adapters: Lapilli applies them to Gemma 4 for now$/,
   () => "ce modèle ne prend pas d'adaptateurs\u00a0: Lapilli les applique à Gemma 4 pour l'instant"],
  [/^lora: this engine cannot apply adapters$/, () => "ce moteur ne sait pas appliquer d'adaptateurs"],
  [/^lora: the (adapter name|model name) (['"])(.*)\2 is not a name: letters, digits, '\.', '_' and '-', 64 at most$/s,
   (q, _, n) => `${q === "model name" ? "l'autre nom du modèle" : "le nom de l'adaptateur"} «\u00a0${n}\u00a0» ne convient pas\u00a0: des lettres, des chiffres, «\u00a0.\u00a0», «\u00a0_\u00a0» et «\u00a0-\u00a0», 64\u00a0caractères au plus`],
  [/^lora: two adapters are named (.+): give each its own$/s, (n) => `deux adaptateurs s'appellent ${n}\u00a0: donne à chacun le sien`],
  [/^lora: the scale of (.+) in the model name (.+) must be a number from -10 to 10$/s,
   (a, n) => `l'échelle de ${a} dans l'autre nom du modèle ${n} doit être un nombre de -10 à 10`],
  [/^lora: the scale of (.+) must be a number from -10 to 10$/s, (a) => `l'échelle de l'adaptateur ${a} doit être un nombre de -10 à 10`],
  [/^lora: (\d+) adapters, the most is (\d+)$/, (n, m) => `${n}\u00a0adaptateurs\u00a0: ${m} au plus`],
  [/^lora: at most (\d+) adapters apply at once: give some a scale of 0, or keep the model alone for the requests that choose no adapter$/,
   (n) => `${n}\u00a0adaptateurs au plus s'appliquent à la fois\u00a0: mets l'échelle de certains à 0, ou choisis «\u00a0Le modèle seul\u00a0» pour les requêtes qui n'en choisissent aucun`],
  [/^lora: the model name (.+) applies no adapter$/s, (n) => `l'autre nom du modèle ${n} n'applique aucun adaptateur`],
  [/^lora: the model name (.+) applies (.+), which the list does not load$/s, (n, a) => `l'autre nom du modèle ${n} applique ${a}, que la liste ne charge pas`],
  [/^lora: the model name (.+): at most (\d+) adapters in one mix$/s, (n, m) => `l'autre nom du modèle ${n}\u00a0: ${m}\u00a0adaptateurs au plus dans un mélange`],
  [/^lora: the name (.+) is taken$/s, (n) => `le nom ${n} est déjà pris`],
  [/^lora: (\d+) adapters with those the API loaded, the most is (\d+)$/, (n, m) => `${n}\u00a0adaptateurs avec ceux que l'API a chargés\u00a0: ${m} au plus`],
  [/^lora: these adapters need (\d+) MiB of VRAM, --lora-vram-mib (\d+) keeps less: give --lora-vram-mib (\d+) or more on the command line$/,
   (a, b, c) => `ces adaptateurs demandent ${a}\u00a0Mo de VRAM, et --lora-vram-mib ${b} en garde moins\u00a0: donne --lora-vram-mib ${c} ou plus sur la ligne de commande`],
  // an adapter's file: refused at Apply (with "lora: ") or left out at a start (without it, "Left out at the last start")
  [/^(?:lora: )?no such file: (.+) in (.+)$/s, (f, d) => `pas de fichier d'adaptateur ${f} dans ${d}`],
  [/^(?:lora: )?this model has no adapters folder$/, () => "ce modèle n'a pas de dossier d'adaptateurs"],
  [/^(?:lora: )?(.+) is not inside the adapters folder (.+)$/s, (f, d) => `${f} n'est pas dans le dossier des adaptateurs ${d}`],
  [/^(?:lora: )?(.+): (.+) is a link out of the adapters folder (.+)$/s, (f, n, d) => `${f}\u00a0: ${n} est un lien hors du dossier des adaptateurs ${d}`],
  [/^(?:lora: )?(.+) is a pickle file, which can run code: use safetensors or GGUF$/s,
   (n) => `${n} est un fichier pickle, qui peut faire tourner du code\u00a0: prends un safetensors ou un GGUF`],
  [/^(?:lora: )?(.+) is not an adapter: it has no general\.type$/s, (n) => `${n} n'est pas un adaptateur\u00a0: il n'a pas de general.type`],
  [/^(?:lora: )?(.+) is a (.+), not an adapter \(general\.type\)$/s, (n, t) => `${n} est un ${t}, pas un adaptateur (general.type)`],
  [/^(?:lora: )?(.+) is not a LoRA adapter \(adapter\.type (.*)\)$/s, (n, k) => `${n} n'est pas un adaptateur LoRA (adapter.type ${k})`],
  [/^(?:lora: )?(.+) does not say which model it is made for \(general\.architecture\)$/s,
   (n) => `${n} ne dit pas pour quel modèle il est fait (general.architecture)`],
  [/^(?:lora: )?(.+) is made for (.+), this model is (.+)$/s, (n, a, m) => `${n} est fait pour ${a}, ce modèle est ${m}`],
  [/^(?:lora: )?(.+) does not fit in the (\d+) MiB of VRAM kept for adapters \(with it they need (\d+)\): start the model with --lora-vram-mib (\d+)$/s,
   (n, k, b, c) => `${n} ne tient pas dans les ${k}\u00a0Mo de VRAM gardés pour les adaptateurs (avec lui, il en faut ${b})\u00a0: démarre le modèle avec --lora-vram-mib ${c}`],
  [/^(?:lora: )?it applies (.+), which was left out$/s, (a) => `il applique ${a}, qui a été laissé de côté`],
  // (v0.16) Engine settings, "Not applied" after the restart (its error, its note, the previous settings' own error), and Models'
  // Load and Use: the server's words about the engine (serve/engine/process.py, progress.py, serve/service.py, serve/router.py,
  // serve/handler.py). The engine's own lines (C++) stay as they are, inside the French sentence
  [/^(.+)\. mtp: the draft head does not fit\. (.*)$/s, (r, h) => `${trServeur(r)}. mtp\u00a0: la tête du brouillon ne tient pas. ${
    h === "Hint: free VRAM, or run without the drafter (--spec 0)" ? "Conseil\u00a0: libère de la VRAM, ou lance sans le brouillon (--spec 0)" : h}`],
  [/^(.+); the next request restarts it$/s, (r) => `${trServeur(r)}\u00a0; la prochaine requête relance le moteur`],
  [/^the engine did not report READY within (\d+) s$/, (n) => `le moteur n'a pas dit READY en ${n}\u00a0s`],
  [/^the engine exited before it was ready$/, () => "le moteur s'est arrêté avant d'être prêt"],
  [/^the engine could not be started: (.*)$/s, (e) => `le moteur n'a pas pu démarrer\u00a0: ${e}`],
  [/^the engine stopped unexpectedly \(exit code (-?\d+|None)\)$/, (c) => `le moteur s'est arrêté sans prévenir (code de sortie ${c})`],
  [/^the engine stopped while this request waited; it was not sent$/, () => "le moteur s'est arrêté pendant que cette requête attendait\u00a0: elle n'a pas été envoyée"],
  [/^the engine is unavailable; this request was not sent$/, () => "le moteur n'est pas disponible\u00a0: cette requête n'a pas été envoyée"],
  [/^the engine said nothing for (\d+) s during the request$/, (n) => `le moteur n'a rien dit pendant ${n}\u00a0s au milieu de la requête`],
  [/^the engine ended$/, () => "le moteur s'est arrêté"],
  [/^the engine ended while the server waited for its reply$/, () => "le moteur s'est arrêté pendant que le serveur attendait sa réponse"],
  [/^the engine is not running$/, () => "le moteur ne tourne pas"],
  [/^the engine is still releasing GPU\/RAM; retry (starting|unloading) after it exits$/,
   (q) => `le moteur libère encore la mémoire des cartes et la RAM\u00a0: ${q === "starting" ? "réessaie de le démarrer" : "réessaie de le décharger"} quand il se sera arrêté`],
  [/^the engine could not be ended; retry unloading after it exits$/, () => "le moteur n'a pas pu être arrêté\u00a0: réessaie de le décharger quand il se sera arrêté"],
  [/^the engine is starting \(a minute or two\); try again shortly$/, () => "le moteur démarre (une minute ou deux)\u00a0: réessaie dans un instant"],
  [/^not kept for the next start \((.*)\)$/s, (e) => `pas gardé pour le prochain démarrage (${e})`],
  [/^a request is running or queued$/, () => "une requête est en cours ou en attente"],
  [/^model not found$/, () => "modèle introuvable"],
  [/^the GPU is in use by another program: (\d+) MiB of VRAM free, the model needs (\d+) \(min_free_vram_mib\)(?:; held by (.+?))? - it stays unloaded until that is free$/s,
   (a, b, h) => `la carte sert à un autre programme\u00a0: ${Number(a).toLocaleString("fr-FR")}\u00a0Mo de VRAM libres, le modèle en demande ${Number(b).toLocaleString("fr-FR")} (min_free_vram_mib)${h ? `, elle est tenue par ${h}` : ""}\u00a0; il reste déchargé tant qu'elle n'est pas libre`],
  [/^GPU control is held; POST \/wake before (loading a model|using the model)$/,
   (q) => `un autre outil tient les cartes\u00a0: réveille le serveur (POST /wake) avant ${q === "using the model" ? "de te servir du modèle" : "de charger un modèle"}`],
  [/^the model was put to sleep externally; POST \/wake before using it$/, () => "le modèle a été mis en veille par un autre outil\u00a0: réveille-le (POST /wake) avant de t'en servir"],
  [/^the model cannot wake: (.*)$/s, (e) => `le modèle ne se réveille pas\u00a0: ${e}`],
  [/^the server is stopping$/, () => "le serveur s'arrête"],
  // (v0.16) About › Page settings: the update check's switch (serve/update_check.py), as the page's own note says it
  [/^turned off on the server's command line or in its config file \(--no-update-check\): change it there$/,
   () => "éteint par la ligne de commande ou le fichier de config du serveur (--no-update-check)\u00a0: change-le là"],
  // (v0.16) About › Models: what the download refuses or where it stops (serve/models_install.py)
  [/^[Tt]he server is still checking its models: try again in a moment\.?$/, () => "Le serveur vérifie encore ses modèles\u00a0: réessaie dans un instant."],
  [/^The copy of (.+) stopped at ([\d.]+) GB\.$/s, (f, g) => `La copie de ${f} s'est arrêtée à ${g.replace(".", ",")}\u00a0Go.`],
  [/^the converter's working-set cap could not be set$/, () => "le plafond de mémoire du convertisseur n'a pas pu être posé"],
  [/^A download is running: stop it first\.$/, () => "Un téléchargement est en cours\u00a0: arrête-le d'abord."],
  [/^(.+): this model cannot be downloaded from the page\.?$/s, (m) => `Le modèle ${m} ne se télécharge pas depuis la page.`],
  [/^[Uu]nknown model: (.+?)\.?$/s, (m) => `modèle inconnu\u00a0: ${m}`],
  // (v0.16) Images: a creation that fails, and the install of a model (serve/images.py, serve/images_install.py)
  [/^prompt: (\d+) characters at most$/, (n) => `la description fait au plus ${Number(n).toLocaleString("fr-FR")}\u00a0caractères`],
  [/^the image server stopped at start \(exit code (-?\d+|None), log (.+)\)$/s,
   (c, f) => `le serveur d'images s'est arrêté au démarrage (code de sortie ${c}, journal ${f})`],
  [/^the image server did not answer within (\d+) s$/, (n) => `le serveur d'images n'a pas répondu en ${n}\u00a0s`],
  [/^Lapilli is for V100 cards only \(compute capability 7\.0\): card (\d+) reports (.+)$/s,
   (n, c) => `Lapilli n'est fait que pour les V100 (capacité de calcul 7.0)\u00a0: la carte ${n} annonce ${c}`],
  [/^the image server gave no AVI$/, () => "le serveur d'images n'a rendu aucun AVI"],
  [/^editing with reference images needs the vision projector \(mmproj\) in text_encoders\/$/,
   () => "pour modifier une image avec des images de référence, il faut le projecteur de vision (mmproj) dans text_encoders/"],
  [/^the (.+) files are not in (.+)$/s, (l, d) => `les fichiers de ${l} ne sont pas dans ${d}`],
  [/^the image server did not list its LoRAs$/, () => "le serveur d'images n'a pas donné la liste de ses LoRA"],
  [/^the image server does not list the LoRA (.+)$/s, (n) => `le serveur d'images ne connaît pas le LoRA ${n}`],
  [/^(.+) arrived damaged \(its checksum differs\): it was removed; Install downloads it again\.$/s,
   (n) => `Le fichier ${n} est arrivé abîmé (son empreinte diffère)\u00a0: il a été supprimé\u00a0; «\u00a0Installer\u00a0» le télécharge de nouveau.`],
  [/^(.+): the download failed \((.*)\); ([\d.]+) GB kept: Install goes on from there\.$/s,
   (n, e, g) => `Le téléchargement de ${n} a échoué (${e})\u00a0; ${g.replace(".", ",")}\u00a0Go gardés\u00a0: «\u00a0Installer\u00a0» reprend à partir de là.`],
  [/^(.+): sd-cli could not make it \(exit code (-?\d+); see (.+)\)\.$/s, (n, c, f) => `Le programme sd-cli n'a pas pu fabriquer ${n} (code de sortie ${c}\u00a0; voir ${f}).`],
  [/^ffmpeg\.exe was not in its archive\.$/, () => "Le fichier ffmpeg.exe n'était pas dans son archive."],
  [/^Another install is running: wait for it, or stop it\.?$/, () => "Une autre installation est en cours\u00a0: attends-la, ou arrête-la."],
  [/^(.+): this model cannot be installed from the page\.?$/s, (m) => `Le modèle ${m} ne s'installe pas depuis la page.`],
  [/^(.+) is already installed\.?$/s, (l) => `Le modèle ${l} est déjà installé.`],
  // (v0.16) Voice: its switch "Microphone of other devices", its files, a setting fixed at start (serve/voice.py, serve/voice_install.py)
  [/^this server cannot answer https$/, () => "ce serveur ne sait pas répondre en https"],
  [/^https could not be turned on: (.*)$/s, (e) => `Le https n'a pas pu être allumé\u00a0: ${e}`],
  [/^(\w+): set when the server was started \(the command line or its configuration file\)$/,
   (k) => `Le réglage ${k} a été fixé au démarrage du serveur (par la ligne de commande ou son fichier de configuration)`],
  [/^the files of «\s(.+)\s» are not here yet: download them in About > Voice$/s,
   (n) => `les fichiers de «\u00a0${n}\u00a0» ne sont pas encore là\u00a0: télécharge-les dans À propos › Voix`],
  [/^(\d+) other voices are speaking: ask again in a moment$/, (n) => `${n} autres voix parlent déjà\u00a0: redemande dans un instant`],
  [/^(\d+) voice conversations are open on this server already$/, (n) => `${n} conversations à voix haute sont déjà ouvertes sur ce serveur`],
  [/^These voice files cannot be downloaded from the page\.$/, () => "Ces fichiers de voix ne se téléchargent pas depuis la page."],
  [/^These files are already here\.$/, () => "Ces fichiers sont déjà là."],
  [/^The archive (.+) holds a file outside its folder \((.+)\): it was not opened\.?$/s, (a, b) => `L'archive ${a} contient un fichier hors de son dossier (${b})\u00a0: elle n'a pas été ouverte.`],
  [/^Python 3\.10\.12 or later is needed to open this archive\.$/, () => "Il faut Python 3.10.12 ou plus récent pour ouvrir cette archive."],
  [/^There are no such voice files\.$/, () => "Ces fichiers de voix n'existent pas."],
  [/^A download is running: wait for it, or stop it\.$/, () => "Un téléchargement est en cours\u00a0: attends-le, ou arrête-le."],
  [/^The folder (.+) is not this server's own: it was left as it is\.?$/s, (d) => `Le dossier ${d} n'appartient pas à ce serveur\u00a0: il a été laissé tel quel.`],
  // (v0.16) the chat: a request refused before its answer (serve/service.py)
  [/^the request's videos are larger than (\d+) MiB$/, (n) => `les vidéos de la requête dépassent ${n}\u00a0Mo`],
  [/^too many images are waiting to be encoded; try again shortly$/, () => "trop d'images attendent d'être lues\u00a0: réessaie dans un instant"],
];
const QUI_FR = {"the ear": "l'oreille", "the voice": "la voix", "the listening companion": "l'écoute", "pocket-tts": "la voix"};
// (v0.16) what a sampling default expects (serve/config.py SAMPLING_KEYS), for the keys the page sets; a number with a decimal comma
const ATTENDU_FR = {"a number >= 0 (0 = greedy)": "un nombre ≥ 0 (0\u00a0: toujours la même réponse)", "0 < top_p <= 1": "0 < top_p ≤ 1",
                    "0 <= min_p <= 1": "0 ≤ min_p ≤ 1", "an integer >= 0 (0 or -1 = off: every token)": "un nombre entier ≥ 0 (0 ou -1\u00a0: tous)",
                    "a number": "un nombre", "a number > 0 (1 = off)": "un nombre > 0 (1\u00a0: aucune)"};
const nombreFr = (v) => /^-?\d+(\.\d+)?$/.test(v) ? v.replace(".", ",") : v;
const SERVEUR_ZH = [
  [/^Fast\. Makes images, and edits them from reference images\.$/, () => "快速。创建图像，并根据参考图像进行修改。"],
  [/^Slower and finer, with guidance and a negative prompt\.$/, () => "速度较慢但更精细，支持引导和避免某些内容。"],
  [/^Edits your images in (\d+) steps, about four times faster\.$/, (n) => `分 ${n} 步修改你的图像，速度大约快四倍。`],
  [/^Edits your images and keeps faces, objects and text as they are\.$/, () => "修改图像时保留人脸、物体和文本不变。"],
  [/^Makes videos of up to (\d+) seconds from a prompt, or brings a start image to life\.$/, (n) => `根据描述创建最长 ${n} 秒的视频，或让起始图像动起来。`],
  [/^Makes videos with their sound, up to (\d+) seconds, from a prompt or a start image\.$/, (n) => `根据描述或起始图像创建最长 ${n} 秒的带声音视频。`],
  [/^FFmpeg, GPL \(for the videos\)$/, () => "FFmpeg，GPL（用于视频）"],
  [/^the image server stopped during the job$/, () => "图像服务器在生成过程中停止运行"],
  [/^It needs ([\d.]+) GB free on this disk; ([\d.]+) GB are free\.$/, (a, b) => `此磁盘需 ${a} GB 可用空间；当前可用 ${b} GB。`],
  [/^A dense model of 27 billion parameters, with thinking and tools; its drafter writes several tokens at a time\.$/, () => "270 亿参数的稠密模型，支持推理和工具；其草稿模型可一次性生成多个 token。"],
  [/^A mixture of experts: 35 billion parameters, 3 billion active, with thinking and tools, image input; its drafter writes several tokens at a time\.$/, () => "混合专家模型：350 亿参数，30 亿激活参数，支持推理、工具和图像理解；其草稿模型可一次性生成多个 token。"],
  [/^Qwen's mixture of experts: 35 billion parameters, 3 billion active, with thinking and tools, image input; its drafter writes several tokens at a time\. The pack as Basalt publishes it\.$/, () => "Qwen 的混合专家模型：350 亿参数，30 亿激活参数，支持推理、工具和图像理解；其草稿模型可一次性生成多个 token。采用 Basalt 发布的原始模型包。"],
  [/^The same model with its experts calibrated by GPTQ: answers closer to the full-precision model's \(21% less divergence, measured here\), at the same speed\. Built here from the Qwen4-35B-A3B pack and about 18 GB of Basalt's newer pack\.$/, () => "使用 GPTQ 校准专家的同一模型：在相同速度下，回答更接近全精度模型（此处测得误差降低 21%）。基于 Qwen4-35B-A3B 模型包和约 18 GB 的 Basalt 较新模型包构建。"],
  [/^The same model with RadixArk's block drafter, which it starts with: JSON is written much faster than with its own drafter, prose a little slower \(measured on a V100\)\. Made here from the Qwen4-35B-A3B pack, which stays the one advised\.$/, () => "使用 RadixArk 的块级草稿模型的同一模型，启动时即使用该草稿：JSON 生成速度远快于使用自身草稿，散文生成速度略慢（在 V100 上测得）。基于 Qwen4-35B-A3B 模型包构建，仍推荐使用该包。"],
  [/^Thinking Machines Lab's mixture of experts: 26\.2 billion parameters, 3\.4 billion active, image input\.$/, () => "Thinking Machines Lab 的混合专家模型：262 亿参数，34 亿激活参数，支持图像理解。"],
  [/^The same model with incoai's block drafter, which writes faster than its own on most texts; made here from the Inkling 2 Mini pack\.$/, () => "使用 incoai 的块级草稿模型的同一模型，在大多数文本上生成速度更快；基于 Inkling 2 Mini 模型包构建。"],
  [/^Google's mixture of experts: 26 billion parameters, 4 billion active, image input\.$/, () => "Google 的混合专家模型：260 亿参数，40 亿激活参数，支持图像理解。"],
  [/^RadixArk's fine-tune of the 27B for agent tasks, built here from its NVFP4 checkpoint with the 27B's drafter\.$/, () => "RadixArk 针对代理任务微调的 27B 模型，基于其 NVFP4 检查点和 27B 的草稿模型构建。"],
  [/^ISTA-DASLab's version of DeepSeek-V4\.1-Flash for code \(192 of its 384 experts in each layer\), built here from its GGUF files with Unsloth's drafter\.$/, () => "DeepSeek-V4.1-Flash 的 ISTA-DASLab 代码版（每层 384 位专家中的 192 位），使用 Unsloth 草稿模型，从 GGUF 文件构建。"],
  [/^A mixture of experts: 512 experts in each of its 48 layers, image input; the experts that do not fit on the cards are read from RAM\.$/, () => "专家混合模型：48 层中每层 512 位专家，支持图像读取；无法放入显卡的专家从 RAM 读取。"],
  [/^badtheorylabs' fine-tune of the Flash-Next for terminal work, built here from its GGUF files and the Flash-Next pack\.$/, () => "badtheorylabs 微调的 Flash-Next，用于终端工作，从 GGUF 文件和 Flash-Next 模型包构建。"],
  [/^Tencent's mixture of experts: 220 billion parameters, 12 billion active, image input\.$/, () => "腾讯的专家混合模型：2200 亿参数，120 亿激活参数，支持图像读取。"],
  [/^It was measured on (one|two) 32 GB V100s?; this server sees (no|one|two|\d+) such cards?\.$/, (a, b) => `已在${a === "two" ? "两块 V100" : "一块 V100"} 32\u00a0GB\u00a0上测量；此服务器${b === "no" ? "未检测到任何" : `检测到${{one: "一块", two: "两块"}[b] || b}`}`],
  [/^it was measured on (one|two|\d+) cards?; this server sees (none|one|two|\d+)$/, (a, b) => `已在${{one: "一块", two: "两块"}[a] || `${a}块`}显卡上测量；此服务器${b === "none" ? "未检测到任何" : `检测到${{one: "一块", two: "两块"}[b] || b}`}`],
  [/^It needs 96 GB of RAM; this machine has (\d+) GB\.$/, (n) => `需要 96GB RAM；此机器有 ${n}。`],
  [/^Another file named (.+) is in the model folder: move or rename it first\.$/, (n) => `模型文件夹中还有另一个名为 ${n} 的文件：请先移动或重命名它。`],
  [/^This copy of Lapilli has no converter \(tools\/convert\): build the pack by hand as the README says\.$/, () => "此版本的 Lapilli 没有转换器（tools/convert）：请按照 README 说明手动构建模型包。"],
  [/^Another download is running: wait for it, or stop it\.$/, () => "另一个下载正在进行中：请等待其完成，或停止它。"],
  [/^Accept the licenses first\.$/, () => "先接受许可协议。"],
  [/^(.+) is already in the model folder\.?$/s, (n) => `模型 ${n} 已在模型文件夹中。`],
  [/^(.+) is already on this server\.?$/s, (n) => `模型 ${n} 已在此服务器上。`],
  [/^The converter stopped \(exit code (-?\d+)\): (.*)$/, (c, t) => `转换器已停止（退出代码 ${c}）：${t}`],
  [/^The pack built here is not the one measured \(another converter\?\): it was removed; see (.+)\.$/, (f) => `此处构建的模型包与已测量的不一致（其他转换器？）：已被删除；见 ${f}。`],
  [/^The machine ran short of memory \(([\d.]+) GB available\): the build was stopped\.$/, (n) => `内存不足（可用 ${n} GB）：构建已中止。`],
  [/^(.+) arrived damaged \(its checksum differs\): it was removed; the next download fetches it again\.?$/s, (n) => `文件 ${n} 已损坏（校验和不匹配）：已被删除；下次下载将重新获取。`],
  [/^(.+): the download failed \((.*)\); ([\d.]+) GB kept: the next download goes on from there\.?$/s, (n, e, g) => `${n} 下载失败（${e}）；已保留 ${g} GB：下次下载将从此处继续。`],
  [/^(.+): the server refused it \(HTTP (\d+)\)\.?$/s, (n, c) => `服务器拒绝 ${n}（HTTP ${c}）。`],
  [/^(.+): the server sent the whole file, not the part asked for\.?$/s, (n) => `服务器发送了整个文件 ${n}，而非请求的分片。`],
  [/^a model of this server is already named (.+)$/, (n) => `一个来自该服务器的模型包已名为 ${n}`],
  [/^its settings were refused(?:: (.*))?$/, (e) => (e ? `其设置被拒绝\u00a0: ${e}` : "其设置被拒绝")],
  [/^[Aa] download is running: wait for it to end\.?$/, () => "正在下载中\u00a0: 请等待完成。"],
  [/^[Ii]t is not in the model folder\.?$/, () => "它不在模型文件夹中。"],
  [/^[Ii]ts file is a link out of the model folder: the page leaves it\.?$/, () => "其文件是模型文件夹外的链接\u00a0: 页面不会处理它。"],
  [/^[Tt]he server's config names it: remove it there\.?$/, () => "服务器配置文件已命名它\u00a0: 请从配置中移除它。"],
  [/^(.+) is the model in service: switch to another model, or unload it, first\.?$/s, (n) => `模型 ${n} 正在使用中：请先切换到其他模型，或卸载它。`],
  [/^(.+) is loading or a request waits for it: try again when it is idle\.?$/s, (n) => `模型 ${n} 正在加载，或有请求在等待：请等它空闲后再试。`],
  [/^(.+) is the server's first model, which holds the settings the models share\.?$/s, (n) => `模型 ${n} 是服务器上的首个模型，承载所有模型的通用设置。`],
  [/^(.+) is the server's only model\.?$/s, (n) => `模型 ${n} 是服务器上唯一的模型。`],
  [/^This server cannot take a model out of its list\.$/, () => "该服务器不支持从列表中移除模型。"],
  [/^Its file could not be deleted: (.*)\.$/, (e) => `无法删除其文件：${e}.`],
  [/^this server does not keep the page's conversations and images: each browser keeps its own \(About > Page settings\)$/, () => "该服务器不保存对话和页面图片：每个浏览器各自保存自己的数据（关于 › 页面设置）"],
  [/^this server does not keep a gallery$/, () => "该服务器不保存图库"],
  [/^this item has no (\w+) here$/, () => "该文件已不在服务器上"],
  [/^this item is no longer in the trash$/, () => "该元素已不在回收站中"],
  [/^an item holds at most (\d+) MB on the server$/, (n) => `单个元素在服务器上最多占用 ${n} Mo`],
  [/^the server keeps at most (\d+) images and videos: delete some first$/, (n) => `服务器最多保留 ${n} 张图片和视频：请先删除一些`],
  [/^the item could not be written: (.*)$/, (e) => `无法写入该元素：${e}`],
  [/^the item could not be deleted: (.*)$/, (e) => `无法删除该元素：${e}`],
  [/^the item could not come back from the trash: (.*)$/, (e) => `无法从回收站恢复元素：${e}`],
  [/^the gallery's state could not be written: (.*)$/, (e) => `无法写入画廊状态：${e}`],
  [/^this server does not keep conversations$/, () => "此服务器不保存对话"],
  [/^the server keeps at most (\d+) conversations: delete some first$/, (n) => `服务器最多保留 ${n} 条对话：请先删除部分对话`],
  [/^a conversation holds at most (\d+) MB on the server, its images included$/, (n) => `每条对话在服务器上最多占用 ${n} MB，包含其图片`],
  [/^the conversation could not be written: (.*)$/, (e) => `无法写入对话：${e}`],
  [/^the conversation could not be deleted: (.*)$/, (e) => `无法删除对话：${e}`],
  [/^the server's conversation state could not be written: (.*)$/, (e) => `无法写入服务器对话状态：${e}`],
  [/^(.+): sd-cli made another file than the one measured, and it was removed\. .*$/s, (f) => `sd-cli 程序为 ${f} 生成了与测量值不同的文件，该文件已被移除。这是另一个版本的 sd-cli：docs/images.md 提供了需编译的 stable-diffusion.cpp 的 commit 信息。`],
  [/^the microphone heard almost nothing$/, () => "麦克风几乎没听到声音：请大声点或靠近些"],
  [/^(\d+) s of speech were heard: (\d+) are needed$/, (a, b) => `${a}\u00a0s 的已听声音，至少需要 ${b}`],
  [/^(\d+) voices are recorded already: remove one first$/, (n) => `${n} 个声音已注册\u00a0: 请先删除一个`],
  [/^name: from 1 to (\d+) characters$/, (n) => `名称长度为 1 到 ${n} 个字符`],
  [/^there is no such voice here$/, () => "该声音已不在这里"],
  [/^who: no voice is recorded here yet$/, () => "这里尚未注册任何声音"],
  [/^the detectors stopped .*$/s, () => "监听多次连续中断\u00a0: 查看 监控 › 日志 了解原因"],
  [/^(the ear|the voice): its files are not here yet, download them in About > Voice$/, (q) => `${QUI_FR[q]}\u00a0: 其文件尚未就绪，请在 关于 › 声音 中下载`],
  [/^(the ear|the voice) stopped on card (\d+): .*$/s, (q, n) => `${QUI_FR[q]} 在显卡 ${n} 上停止\u00a0: 查看 监控 › 日志 了解原因`],
  [/^(the ear|the voice): not enough free memory on card (\d+)(?: \(([\d.]+) GB needed, ([\d.]+) free\))?$/, (q, n, a, b) => `${QUI_FR[q]}：显卡 ${n} 空间不足${a ? `（需 ${a} GB，当前 ${b} GB）` : ""}`],
  [/^(the ear|the voice): this machine has no card (\d+)$/, (q, n) => `${QUI_FR[q]}\u00a0: 该机器没有显卡 ${n}`],
  [/^(the ear|the voice): no card is free of the chat model, and this one needs a card$/, (q) => `${QUI_FR[q]}\u00a0: 没有显卡可用于该模型包，且它需要一张显卡`],
  [/^(the ear|the voice): this one needs a card, it does not run well on the processor$/, (q) => `${QUI_FR[q]}\u00a0: 它需要一张显卡，在 CPU 上运行太慢了`],
  [/^(the ear|the voice): not enough free memory in this machine(?: \(([\d.]+) GB needed, ([\d.]+) free\))?$/, (q, a, b) => `${QUI_FR[q]}\u00a0: 内存不足${a ? ` (需要 ${a} GB，当前 ${b} GB)` : ""}`],
  [/^(the ear|the voice|the listening companion|pocket-tts)[ :].*$/s, (q) => `${QUI_FR[q]} 失败\u00a0: 查看 监控 › 日志 了解原因`],
  [/^(\w+) is set on the server's command line or in its config file: change it there$/, (k) => `${k} 来自服务器命令行或配置文件\u00a0: 请在那里修改`],
  [/^(temperature|top_p|top_k|min_p|presence_penalty|frequency_penalty|repetition_penalty): expected (.+), not (.+)$/s, (k, att, v) => `${k}\u00a0: 需要 ${ATTENDU_FR[att] || att}，而不是 ${nombreFr(v)}`],
  [/^reasoning_budget_tokens: a whole number of tokens from 0 \(none\) to (\d+), not (.+)$/s, (n, v) => `reasoning_budget_tokens\u00a0: 整数 token 数，范围 0（无限制）到 ${Number(n).toLocaleString("zh-CN")}，不是 ${nombreFr(v)}`],
  [/^this server cannot keep answer defaults for this model$/, () => "该服务器无法为此模型保留默认回复"],
  [/^this server cannot change its engine settings$/, () => "此服务器无法更改其引擎设置"],
  [/^the context is set on the server's command line \(--max-context\): change it there$/, () => "上下文来自服务器命令行参数 (--max-context)：请在那里修改"],
  [/^several slots each hold the whole context \(--no-kv-pool\): set --max-context on the command line$/, () => "多个实例各自保留完整上下文 (--no-kv-pool)：在命令行中传入 --max-context"],
  [/^image input is set on the server's command line \(--vision\): change it there$/, () => "图像读取来自服务器命令行 (--vision)：在那里修改"],
  [/^this model file carries no image projector$/, () => "该模型包没有视觉投影器"],
  [/^the drafts are set on the server's command line or in its config file \(--spec\): change it there$/, () => "草稿模型来自服务器命令行或配置文件 (--spec)：在那里修改"],
  [/^this model has no drafter$/, () => "该模型没有草稿模型"],
  [/^(\w+): this model has no such setting$/, (k) => `${k}：该模型没有此设置`],
  [/^(\w+): set on the server's command line or in its config file \((--[\w-]+)\): change it there$/, (k, f) => `${k} 来自服务器命令行或配置文件 (${f})：在那里修改`],
  [/^the table takes up to (\d+) GB of RAM, and (\d+) GB are free$/, (a, b) => `模型表最多占用 ${a} GB 内存，剩余 ${b} GB 可用`],
  [/^context: at least (\d+) tokens$/, (n) => `context\u00a0: 至少 ${Number(n).toLocaleString("zh-CN")} tokens`],
  [/^context: this model reads at most (\d+) tokens$/, (n) => `context\u00a0: 该模型最多读取 ${Number(n).toLocaleString("zh-CN")} tokens`],
  [/^lora: this server cannot change its adapters from the page$/, () => "此服务器无法从页面更改其适配器"],
  [/^lora: the adapters are set on the server's command line or in its config file \(--lora\): change it there$/, () => "适配器来自服务器命令行或其配置文件（--lora）：请在那里修改"],
  [/^lora: the adapters of a model on several engines \(--gpu-mode pool\) are set on its command line$/, () => "多引擎模型（--gpu-mode pool）的适配器需在其命令行中指定"],
  [/^lora: what this model takes is known once it has loaded: load it first$/, () => "模型支持的适配器需待其加载后才能知晓：请先加载模型"],
  [/^lora: this model takes no adapters: Lapilli applies them to Gemma 4 for now$/, () => "此模型不支持适配器：Lapilli 目前仅对 Gemma 4 应用适配器"],
  [/^lora: this engine cannot apply adapters$/, () => "此引擎无法应用适配器"],
  [/^lora: the (adapter name|model name) (['"])(.*)\2 is not a name: letters, digits, '\.', '_' and '-', 64 at most$/s, (q, _, n) => `${q === "model name" ? "模型的另一个名称" : "适配器的名称"} «\u00a0${n}\u00a0» 无效\u00a0: 仅允许字母、数字、«\u00a0.\u00a0»、«\u00a0_\u00a0» 和 «\u00a0-\u00a0»，最多 64 个字符`],
  [/^lora: two adapters are named (.+): give each its own$/s, (n) => `存在两个名为 ${n} 的适配器：请为每个适配器指定不同的名称`],
  [/^lora: the scale of (.+) in the model name (.+) must be a number from -10 to 10$/s, (a, n) => `模型另一个名称 ${n} 中 ${a} 的缩放比例必须为 -10 到 10 之间的数字`],
  [/^lora: the scale of (.+) must be a number from -10 to 10$/s, (a) => `适配器 ${a} 的缩放比例必须为 -10 到 10 之间的数字`],
  [/^lora: (\d+) adapters, the most is (\d+)$/, (n, m) => `${n}\u00a0LoRA\u00a0: 最多 ${m} 个`],
  [/^lora: at most (\d+) adapters apply at once: give some a scale of 0, or keep the model alone for the requests that choose no adapter$/, (n) => `最多同时应用 ${n} 个 LoRA：将其中一些的比例设为 0，或在请求中选择「仅模型」`],
  [/^lora: the model name (.+) applies no adapter$/s, (n) => `模型 ${n} 的备用名称不应用任何 LoRA`],
  [/^lora: the model name (.+) applies (.+), which the list does not load$/s, (n, a) => `模型 ${n} 的备用名称应用了 ${a}，但列表未加载`],
  [/^lora: the model name (.+): at most (\d+) adapters in one mix$/s, (n, m) => `模型 ${n} 的备用名称：混合中最多 ${m} 个 LoRA`],
  [/^lora: the name (.+) is taken$/s, (n) => `名称 ${n} 已被占用`],
  [/^lora: (\d+) adapters with those the API loaded, the most is (\d+)$/, (n, m) => `${n} 个适配器与 API 已加载的适配器：最多 ${m} 个`],
  [/^lora: these adapters need (\d+) MiB of VRAM, --lora-vram-mib (\d+) keeps less: give --lora-vram-mib (\d+) or more on the command line$/, (a, b, c) => `这些 LoRA 需要 ${a}\u00a0MB VRAM，而 --lora-vram-mib ${b} 保留更少：请在命令行中设置 --lora-vram-mib ${c} 或更高`],
  [/^(?:lora: )?no such file: (.+) in (.+)$/s, (f, d) => `在 ${d} 中找不到 LoRA 文件 ${f}`],
  [/^(?:lora: )?this model has no adapters folder$/, () => "此模型没有 LoRA 文件夹"],
  [/^(?:lora: )?(.+) is not inside the adapters folder (.+)$/s, (f, d) => `${f} 不在适配器文件夹 ${d} 中`],
  [/^(?:lora: )?(.+): (.+) is a link out of the adapters folder (.+)$/s, (f, n, d) => `${f} : ${n} 是指向适配器文件夹 ${d} 之外的链接`],
  [/^(?:lora: )?(.+) is a pickle file, which can run code: use safetensors or GGUF$/s, (n) => `${n} 是一个 pickle 文件，可能会执行代码 : 请使用 safetensors 或 GGUF`],
  [/^(?:lora: )?(.+) is not an adapter: it has no general\.type$/s, (n) => `${n} 不是一个适配器 : 它缺少 general.type`],
  [/^(?:lora: )?(.+) is a (.+), not an adapter \(general\.type\)$/s, (n, t) => `${n} 是一个 ${t}，不是适配器 (general.type)`],
  [/^(?:lora: )?(.+) is not a LoRA adapter \(adapter\.type (.*)\)$/s, (n, k) => `${n} 不是一个 LoRA 适配器 (adapter.type ${k})`],
  [/^(?:lora: )?(.+) does not say which model it is made for \(general\.architecture\)$/s, (n) => `${n} 未指明它适用于哪个模型 (general.architecture)`],
  [/^(?:lora: )?(.+) is made for (.+), this model is (.+)$/s, (n, a, m) => `${n} 是为 ${a} 设计的，而当前模型是 ${m}`],
  [/^(?:lora: )?(.+) does not fit in the (\d+) MiB of VRAM kept for adapters \(with it they need (\d+)\): start the model with --lora-vram-mib (\d+)$/s, (n, k, b, c) => `${n} 无法放入为适配器保留的 ${k} MB VRAM 中（加上它需要 ${b} MB） : 请使用 --lora-vram-mib ${c} 启动模型`],
  [/^(?:lora: )?it applies (.+), which was left out$/s, (a) => `它应用了 ${a}，但该适配器已被忽略`],
  [/^(.+)\. mtp: the draft head does not fit\. (.*)$/s, (r, h) => `${trServeur(r)}. mtp\u00a0: 草稿头内存不足。${
    h === "Hint: free VRAM, or run without the drafter (--spec 0)" ? "建议\u00a0: 释放 VRAM，或禁用草稿模型运行 (--spec 0)" : h}`],
  [/^(.+); the next request restarts it$/s, (r) => `${trServeur(r)}\u00a0; 下次请求将重启引擎`],
  [/^the engine did not report READY within (\d+) s$/, (n) => `引擎在 ${n}\u00a0s 内未返回 READY`],
  [/^the engine exited before it was ready$/, () => "引擎在就绪前已停止"],
  [/^the engine could not be started: (.*)$/s, (e) => `引擎启动失败\u00a0: ${e}`],
  [/^the engine stopped unexpectedly \(exit code (-?\d+|None)\)$/, (c) => `引擎意外退出（退出码 ${c}）`],
  [/^the engine stopped while this request waited; it was not sent$/, () => "引擎在请求等待期间停止：该请求未发送"],
  [/^the engine is unavailable; this request was not sent$/, () => "引擎不可用：该请求未发送"],
  [/^the engine said nothing for (\d+) s during the request$/, (n) => `引擎在请求中途 ${n}\u00a0s 内无响应`],
  [/^the engine ended$/, () => "引擎已停止"],
  [/^the engine ended while the server waited for its reply$/, () => "引擎在服务器等待响应时已停止"],
  [/^the engine is not running$/, () => "引擎未运行"],
  [/^the engine is still releasing GPU\/RAM; retry (starting|unloading) after it exits$/, (q) => `引擎正在释放显卡和 RAM 内存\u00a0: ${q === "starting" ? "请尝试重新启动" : "请尝试重新卸载"}，待其完全停止后操作`],
  [/^the engine could not be ended; retry unloading after it exits$/, () => "引擎无法停止\u00a0: 待其停止后尝试卸载"],
  [/^the engine is starting \(a minute or two\); try again shortly$/, () => "引擎正在启动（需一两分钟）\u00a0: 稍后重试"],
  [/^not kept for the next start \((.*)\)$/s, (e) => `未保留以供下次启动 (${e})`],
  [/^a request is running or queued$/, () => "请求正在处理或等待中"],
  [/^model not found$/, () => "未找到模型"],
  [/^the GPU is in use by another program: (\d+) MiB of VRAM free, the model needs (\d+) \(min_free_vram_mib\)(?:; held by (.+?))? - it stays unloaded until that is free$/s, (a, b, h) => `显卡被其他程序占用\u00a0: 剩余 VRAM ${Number(a).toLocaleString("zh-CN")} MiB，模型需要 ${Number(b).toLocaleString("zh-CN")} MiB (min_free_vram_mib)${h ? `，当前由 ${h} 占用` : ""}\u00a0; 显卡未释放前模型将保持卸载状态`],
  [/^GPU control is held; POST \/wake before (loading a model|using the model)$/, (q) => `un autre outil tient les cartes\u00a0: réveille le serveur (POST /wake) avant ${q === "using the model" ? "de te servir du modèle" : "de charger un modèle"}`],
  [/^the model was put to sleep externally; POST \/wake before using it$/, () => "模型已被其他工具休眠：请先唤醒它（POST /wake）再使用"],
  [/^the model cannot wake: (.*)$/s, (e) => `模型无法唤醒：${e}`],
  [/^the server is stopping$/, () => "服务器正在停止"],
  [/^turned off on the server's command line or in its config file \(--no-update-check\): change it there$/, () => "由命令行或服务器配置文件（--no-update-check）关闭：请在此处修改"],
  [/^[Tt]he server is still checking its models: try again in a moment\.?$/, () => "服务器仍在检查模型：请稍后重试。"],
  [/^The copy of (.+) stopped at ([\d.]+) GB\.$/s, (f, g) => `La copie de ${f} s'est arrêtée à ${g.replace(".", ",")}\u00a0Go.`],
  [/^the converter's working-set cap could not be set$/, () => "无法设置转换器的内存上限"],
  [/^A download is running: stop it first\.$/, () => "正在下载中：请先停止下载。"],
  [/^(.+): this model cannot be downloaded from the page\.?$/s, (m) => `模型 ${m} 无法从页面下载。`],
  [/^[Uu]nknown model: (.+?)\.?$/s, (m) => `未知模型：${m}`],
  [/^prompt: (\d+) characters at most$/, (n) => `描述最多包含 ${Number(n).toLocaleString("fr-FR")} 个字符`],
  [/^the image server stopped at start \(exit code (-?\d+|None), log (.+)\)$/s, (c, f) => `图像服务器在启动时停止（退出代码 ${c}，日志 ${f}）`],
  [/^the image server did not answer within (\d+) s$/, (n) => `图像服务器未在 ${n} 秒内响应`],
  [/^Lapilli is for V100 cards only \(compute capability 7\.0\): card (\d+) reports (.+)$/s, (n, c) => `Lapilli 仅支持 V100（计算能力 7.0）：显卡 ${n} 报告 ${c}`],
  [/^the image server gave no AVI$/, () => `图像服务器未返回任何 AVI`],
  [/^editing with reference images needs the vision projector \(mmproj\) in text_encoders\/$/, () => `要使用参考图像修改图像，需要在 text_encoders/ 中包含视觉投影器 (mmproj)`],
  [/^the (.+) files are not in (.+)$/s, (l, d) => `${l} 的文件不在 ${d} 中`],
  [/^the image server did not list its LoRAs$/, () => `图像服务器未返回其 LoRA 列表`],
  [/^the image server does not list the LoRA (.+)$/s, (n) => `图像服务器不认识 LoRA ${n}`],
  [/^(.+) arrived damaged \(its checksum differs\): it was removed; Install downloads it again\.$/s, (n) => `文件 ${n} 已损坏（哈希值不符）：它已被删除；点击“安装”重新下载。`],
  [/^(.+): the download failed \((.*)\); ([\d.]+) GB kept: Install goes on from there\.$/s, (n, e, g) => `Le téléchargement de ${n} a échoué (${e})\u00a0; ${g.replace(".", ",")}\u00a0Go gardés\u00a0: «\u00a0Installer\u00a0» reprend à partir de là.`],
  [/^(.+): sd-cli could not make it \(exit code (-?\d+); see (.+)\)\.$/s, (n, c, f) => `sd-cli 无法生成 ${n}（退出码 ${c}\u00a0；参见 ${f}）。`],
  [/^ffmpeg\.exe was not in its archive\.$/, () => "ffmpeg.exe 文件不在其压缩包中。"],
  [/^Another install is running: wait for it, or stop it\.?$/, () => "另一个安装正在进行中：请等待或停止它。"],
  [/^(.+): this model cannot be installed from the page\.?$/s, (m) => `模型 ${m} 无法从页面安装。`],
  [/^(.+) is already installed\.?$/s, (l) => `模型 ${l} 已安装。`],
  [/^this server cannot answer https$/, () => "该服务器不支持 https 响应"],
  [/^https could not be turned on: (.*)$/s, (e) => `无法启用 https：${e}`],
  [/^(\w+): set when the server was started \(the command line or its configuration file\)$/, (k) => `设置 ${k} 已在服务器启动时固定（通过命令行或其配置文件）`],
  [/^the files of «\s(.+)\s» are not here yet: download them in About > Voice$/s, (n) => `“${n}”的文件尚未就绪：请在“关于 › 语音”中下载它们`],
  [/^(\d+) other voices are speaking: ask again in a moment$/, (n) => `${n} 个其他声音已在说话\u00a0: 请稍后再试`],
  [/^(\d+) voice conversations are open on this server already$/, (n) => `${n} 个语音对话已在该服务器上打开`],
  [/^These voice files cannot be downloaded from the page\.$/, () => "这些语音文件不会从页面下载。"],
  [/^These files are already here\.$/, () => "这些文件已经存在。"],
  [/^The archive (.+) holds a file outside its folder \((.+)\): it was not opened\.?$/s, (a, b) => `L'archive ${a} contient un fichier hors de son dossier (${b})\u00a0: elle n'a pas été ouverte.`],
  [/^Python 3\.10\.12 or later is needed to open this archive\.$/, () => "需要 Python 3.10.12 或更高版本才能打开此归档文件。"],
  [/^There are no such voice files\.$/, () => "这些语音文件不存在。"],
  [/^A download is running: wait for it, or stop it\.$/, () => "Un téléchargement est en cours\u00a0: attends-le, ou arrête-le."],
  [/^The folder (.+) is not this server's own: it was left as it is\.?$/s, (d) => `Le dossier ${d} n'appartient pas à ce serveur\u00a0: il a été laissé tel quel.`],
  [/^the request's videos are larger than (\d+) MiB$/, (n) => `les vidéos de la requête dépassent ${n}\u00a0Mo`],
  [/^too many images are waiting to be encoded; try again shortly$/, () => "太多图片等待读取\u00a0: 请稍后重试"],
];
function trServeur(t) {
  if (LANGUE === "zh" && t) {
    for (const [re, f] of SERVEUR_ZH) { const m = String(t).match(re); if (m) return f(...m.slice(1)); }
    return String(t);
  }
  if (LANGUE !== "fr" || !t) return t;
  const s = String(t);
  for (const [re, fr] of SERVEUR_FR) { const m = s.match(re); if (m) return fr(...m.slice(1)); }
  return s;
}

/** The language choice of About → Page settings (two buttons, English and Français): the one shown is checked, a click on
 *  the other reloads the page in it. (Not in the header: on a phone the header has no room left for it, measured.) */
function brancherLangue() {
  const g = document.getElementById("langue");
  if (!g) return;
  for (const b of g.querySelectorAll("[data-v]")) {
    b.setAttribute("aria-checked", String(b.dataset.v === LANGUE));
    b.addEventListener("click", () => {
      if (b.dataset.v === LANGUE) return;
      try { localStorage.setItem("lapilli-langue", b.dataset.v); } catch (_) { return; }
      location.reload();
    });
  }
}

traduirePage();
brancherLangue();
