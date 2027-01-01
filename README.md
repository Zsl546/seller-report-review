# Seller Report Review 公开站点

本目录是 Seller Report Review 的公开静态站点源文件，使用 GitHub Pages 托管。

## 公开地址

- 主页：<https://zsl546.github.io/seller-report-review/>
- 隐私政策：<https://zsl546.github.io/seller-report-review/privacy/>
- 支持：<https://zsl546.github.io/seller-report-review/support/>
- 定价与功能边界：<https://zsl546.github.io/seller-report-review/pricing/>
- 服务条款：<https://zsl546.github.io/seller-report-review/terms/>
- 退款政策：<https://zsl546.github.io/seller-report-review/refund/>
- 公开 Beta 说明：<https://zsl546.github.io/seller-report-review/beta/>
- Fee Change Audit Pack（费用变更审计）专题页：<https://zsl546.github.io/seller-report-review/2027-fee-audit/>
- Chrome Web Store 商品页：<https://chromewebstore.google.com/detail/ckiamkacaknkoaeenndbcadgcfomnmdj>

## Fee Change Audit Pack 专题素材

- `2027-fee-audit/index.html`：围绕 Fee Preview 周期对比、Settlement V2、证据链和行动清单的静态落地页；
- `assets/2027-fee-audit-hero-1280x800.png`：真实扩展费用审计首图；
- `assets/quick-review-hero-1280x800.png`：真实扩展快速复核首图；
- `assets/spapi-sku-choice-hero-1280x800.png`：本机 Mock SP-API 下的真实商品自选界面截图；
- `assets/seller-report-review-60s-demo.webm`：约 62 秒合成数据演示视频；SP-API 片段只连接本机 Mock 后端，无真实卖家、订单或买家数据，也不代表真实 Amazon 店铺写入已验证。

## 分发与支持边界

- 公开 Beta：Chrome Web Store（Chrome 网上应用店）；
- 支持与反馈：`ZhuShiLongWork@outlook.com`；
- GitHub：只用于源码与版本管理，不接收等待名单、支持请求或报表样本。

公开站点只提供产品说明、FAQ 和隐私政策，不建立账号、邮箱数据库或 GitHub Issue 报名流程。

## 收费页面与许可证入口

- `pricing/index.html`：Free 每自然月 3 次、主卖 Pro Monthly 早鸟 `$19/月`、普通 `$29/月`、高级 `$49/月`、取消/续费/退款边界及未来方案；
- `terms/index.html`：一个卖家业务主体授权、税费、交付、退款和第三方 API 责任；
- `refund/index.html`：7 日退款、原路退回和离线许可证无法实时远程失活的说明；
- `support/index.html#license-recovery`：订单号 + 购买邮箱找回表单与换机/退款流程；
- `assets/billing-config.js`：公开结账 URL 与许可证服务基址；默认均为 `null`，未配置时按钮禁用，不伪造付款或找回入口；
- `assets/license-recovery.js`：仅在配置 HTTPS 许可证服务基址后向 `/api/licenses/recover` 提交最小字段，不写 Cookie 或浏览器存储。

真实收费前，维护者必须完成 Merchant of Record（MoR，记录商户）审核，并把真实 HTTPS 结账 URL 写入 `billing-config.js`；未完成前页面不会收集付款。

## 本地预览

在站点目录运行：

```powershell
python -m http.server 8080
```

然后访问 <http://127.0.0.1:8080/>。

## 数据与安全边界

- 不加载远程字体、分析脚本、广告或 Cookie；
- 不在静态文件中保存 GitHub Token 或表单服务密钥；
- `billing-config.js` 与 `license-recovery.js` 只包含公开配置和找回逻辑，不含私钥、webhook secret、管理员 token 或追踪能力；
- 公开站点不收集报表、账号、Cookie 或买家数据；找回表单未配置服务地址时不会发送任何请求，配置后只向许可证服务提交支付收据订单号与购买邮箱；
- CSV/XLSX 解析与规则判断在用户浏览器本地完成；只有用户主动点击自有模型按钮或已配置的 SP-API 后端时，对应数据才会发往用户指定的目标。
