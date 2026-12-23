# Windows 一键启动 / 关闭

把整个 `launcher` 文件夹复制到解压后的 Lapilli 发布包目录里（与 `bin`、`serve` 同级），然后双击 `启动Lapilli.bat` 或 `关闭Lapilli.bat`。

- 需要 Python 3.10+、CUDA Toolkit 12.6–12.9，以及一张 V100（默认使用 `--gpu 0`，端口 8080）。
- 首次运行会安装 Python 依赖；`models` 里没有模型时会询问是否下载（约 22.6 GB）。
