/**
 * 文件：公开支持页许可证找回表单脚本。
 * 语言与运行环境：原生 JavaScript + Fetch API，运行于 GitHub Pages 静态页面。
 * 命名格式：全局配置保持 camelCase，DOM 锚点使用 data-license-recovery-* 属性。
 * 功能目的：在收费构建部署许可证服务后，让用户用支付收据订单号和购买邮箱找回离线许可证；
 * 未配置服务地址时禁用提交并显示邮箱支持路径，避免页面假装已提交。
 * 实现逻辑：读取 billing-config.js 的 licenseServiceBaseUrl → 校验 HTTPS origin →
 * 用户提交后只向 `/api/licenses/recover` 发送订单号与邮箱 → 成功后仅在当前页面显示许可证文本；
 * 不写 cookie、localStorage、sessionStorage，也不加载任何分析或跟踪脚本。
 * 设计取舍：许可证文本不自动写入扩展存储，必须由用户回到扩展许可证卡手动验证，
 * 保留“扩展只在用户操作时处理输入”的边界。
 * 数据与安全边界：表单只允许订单号、购买邮箱和返回的许可证；不得加入报表、API Key、
 * Cookie 或银行卡字段。服务地址未配置时不发出请求。
 */

(function setupLicenseRecovery() {
  const form = document.querySelector("[data-license-recovery-form]");
  if (!form) return;
  const config = window.SELLER_REPORT_REVIEW_BILLING || {};
  const submit = form.querySelector("[data-license-recovery-submit]");
  const status = form.querySelector("[data-license-recovery-status]");
  const result = form.querySelector("[data-license-recovery-result]");
  const resultWrap = form.querySelector("[data-license-recovery-result-wrap]");
  const orderInput = form.querySelector("[name='orderId']");
  const emailInput = form.querySelector("[name='email']");

  let serviceBase = null;
  try {
    const parsed = new URL(config.licenseServiceBaseUrl);
    if (parsed.protocol === "https:") serviceBase = parsed.origin;
  } catch {
    serviceBase = null;
  }

  if (!serviceBase) {
    if (submit) submit.disabled = true;
    if (status) {
      status.textContent =
        "Online license recovery is not configured yet. Email ZhuShiLongWork@outlook.com with the order number from your receipt and the purchase email; do not send reports or payment-card details.";
    }
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (
      !submit ||
      !status ||
      !result ||
      !resultWrap ||
      !orderInput ||
      !emailInput
    ) {
      return;
    }
    const orderId = String(orderInput.value || "").trim();
    const email = String(emailInput.value || "").trim();
    if (!orderId || !email) {
      status.textContent = "Enter both the receipt order number and the purchase email.";
      return;
    }
    submit.disabled = true;
    status.textContent = "Requesting your license…";
    result.hidden = true;
    resultWrap.hidden = true;
    result.value = "";
    try {
      const response = await fetch(`${serviceBase}/api/licenses/recover`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ orderId, email })
      });
      if (!response.ok) {
        status.textContent =
          response.status === 409
            ? "This order was refunded and the license can no longer be reissued."
            : "License could not be recovered. Check the receipt order number and purchase email, or contact support. Do not send report data.";
        return;
      }
      const payload = await response.json();
      if (typeof payload.licenseToken !== "string") {
        status.textContent = "The license service returned an incomplete response. Contact support.";
        return;
      }
      result.value = payload.licenseToken;
      result.hidden = false;
      resultWrap.hidden = false;
      status.textContent =
        "License recovered. Copy it, return to the extension's License and plan card, then click Verify and import license.";
    } catch {
      status.textContent =
        "The license service could not be reached. Try again later or contact support. No payment or report data was sent.";
    } finally {
      submit.disabled = false;
    }
  });
})();
