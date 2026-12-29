# 提交前检查

本地需要 Python 3 和 Gitleaks 8.30.1。请从 https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1 获取适合本机的版本并加入 PATH。

每次新克隆后，在本仓库根目录运行 git config --local core.hooksPath .githooks 启用检查。如已有其他 Git 钩子，请保留它们并从原有 pre-commit 调用 python3 .githooks/pre-commit。

运行 python3 .githooks/pre-commit 可以检查暂存区。遇到疑似泄漏时，请将真实值移到忽略的配置文件，并用空值填写模板。禁止在工单和日志中粘贴密钥。如果密钥已外泄，请先撤销或轮换。

GitHub Actions 会在推送和合并请求后复查提交。远端检查发生在上传之后，无法撤回已上传的内容。
