/**
 * 文件：公开定价页的结账配置与按钮状态脚本。
 * 语言与运行环境：原生 JavaScript，运行于 GitHub Pages 静态页面。
 * 命名格式：全局常量使用 UPPER_SNAKE_CASE，配置字段使用 camelCase，DOM 锚点使用 data-* 属性。
 * 功能目的：在真实 Merchant of Record（MoR，记录商户）结账页可用后，由维护者只修改本文件
 * 即可启用 Pro Monthly 早鸟 $19/月、普通 $29/月与高级 $49/月订阅按钮；未配置 URL 时按钮不可点击。
 * 实现逻辑：声明公开结账 URL（不是密钥）→ 页面加载后查找 data-checkout 按钮 →
 * 仅接受 https:// 地址 → 已配置时写入 href；未配置时移除 href 并显示明确提示。
 * 设计取舍：不调用远程接口、不加载第三方脚本、不写 Cookie，也不读取用户或报表数据；
 * 把平台结账 URL 留在静态配置中，支付卡和税费仍完全由第三方托管页面处理。
 * 数据与安全边界：本文件不包含 webhook secret、许可证私钥、管理员 token 或任何用户数据。
 */

/*
 * 维护者完成 MoR 商户审核后，把真实 https 结账链接写入下面配置；null 表示暂未开放。
 * checkoutMonthlyEarlyUrl 是前 20 个订阅的 $19/月循环结账页；
 * checkoutMonthlyStandardUrl 是普通 $29/月循环结账页；
 * checkoutMonthlyAdvancedUrl 是高级 $49/月循环结账页。
 */
window.SELLER_REPORT_REVIEW_BILLING = {
  checkoutMonthlyEarlyUrl: null,
  checkoutMonthlyStandardUrl: null,
  checkoutMonthlyAdvancedUrl: null,
  /* 许可证服务公网 HTTPS 基址；为空表示找回表单不发送网络请求，只展示邮箱支持入口。 */
  licenseServiceBaseUrl: null,
  supportUrl:
    "https://zsl546.github.io/seller-report-review/support/#license-recovery"
};

(function applyCheckoutState() {
  const config = window.SELLER_REPORT_REVIEW_BILLING || {};
  const urls = {
    "monthly-early": config.checkoutMonthlyEarlyUrl,
    "monthly-standard": config.checkoutMonthlyStandardUrl,
    "monthly-advanced": config.checkoutMonthlyAdvancedUrl
  };
  const buttons = document.querySelectorAll("[data-checkout]");
  let configuredCount = 0;

  buttons.forEach((button) => {
    const key = button.getAttribute("data-checkout");
    const candidate = key ? urls[key] : null;
    let safeUrl = null;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "https:") safeUrl = parsed.href;
    } catch {
      safeUrl = null;
    }
    if (safeUrl) {
      configuredCount += 1;
      button.setAttribute("href", safeUrl);
      button.removeAttribute("aria-disabled");
      button.classList.remove("is-disabled");
      button.target = "_blank";
      button.rel = "noopener noreferrer";
    } else {
      button.removeAttribute("href");
      button.setAttribute("aria-disabled", "true");
      button.classList.add("is-disabled");
      button.title =
        "Checkout is not configured yet. No payment can be taken from this page.";
    }
  });

  const status = document.querySelector("[data-checkout-status]");
  if (!status) return;
  if (configuredCount === 0) {
    status.textContent =
      "Live checkout is not configured in this static copy yet. No payment can be taken here. The public Beta remains free.";
    status.classList.add("is-pending");
  } else {
    status.textContent =
      "Secure checkout opens on the third-party Merchant of Record page, where applicable taxes and the final total are shown before payment.";
    status.classList.remove("is-pending");
  }
})();
