# Seller Report Review 公开站点

本目录是 Seller Report Review 的公开静态站点源文件，使用 GitHub Pages 托管。

## 公开地址

- 主页：<https://zsl546.github.io/seller-report-review/>
- 隐私政策：<https://zsl546.github.io/seller-report-review/privacy/>
- 支持：<https://zsl546.github.io/seller-report-review/support/>
- 等待名单说明：<https://zsl546.github.io/seller-report-review/waitlist/>

## 当前接收端

- 支持：GitHub Issue Form `support.yml`；
- 等待名单：GitHub Issue Form `beta-waitlist.yml`；
- 两类 Issue 均为公开页面，禁止提交报表、账号、Cookie、订单和买家数据。

这是一套不依赖私有后端或前端令牌的临时接收方案。正式公开发布前，如有专用支持邮箱和私有表单服务，应替换公开 Issue 接收端，并同步更新隐私政策与 Chrome Web Store 声明。

## 本地预览

在站点目录运行：

```powershell
python -m http.server 8080
```

然后访问 <http://127.0.0.1:8080/>。

## 数据与安全边界

- 不加载远程字体、分析脚本、广告或 Cookie；
- 不在静态文件中保存 GitHub Token 或表单服务密钥；
- 公开站点只处理站点内容和 GitHub Issue 提交；
- 扩展的报表处理仍完全在用户浏览器本地完成。
