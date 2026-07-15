/** 套餐购买 / 商品页地址，按需替换为正式链接 */
const PACKAGE_PURCHASE_URL = "https://www.kalodata.com/pricing";

const i18n = {
  zh: {
    sidebarTitle: "skill",
    sidebarSubtitle: "商业机会探查能力展示",
    openCenter: "开放中心",
    tabHome: "首页",
    tabDocs: "API 文档",
    tabSkillList: "skill列表",
    topUp: "充值",
    pricingNote: "说明：1 积分约等于 0.1 USD，实际结算以积分购买规则为准。",
    sectionIntro: "功能介绍",
    sectionCapability: "能力支持范围",
    capabilityNote:
      "TikTok 支持全部分析能力；Amazon 当前仅支持商品分析能力；Shopee 支持全部分析能力。",
    sectionIntegration: "对接方式",
    sectionPricing: "计费规则",
    copyToken: "复制 Key",
    copied: "已复制",
    copyFail: "复制失败",
    login: "登录",
    logout: "退出",
    maskedTokenLoggedOut: "xxxxx",
    maskedTokenLoggedIn: "xxxxxx",
    unsupported: "暂不支持",
    placeholder: "-",
    capabilityHeaders: ["商品", "店铺", "达人", "视频", "直播", "类目"],
    capabilityRows: [
      ["爆款/潜力款挖掘", "店铺排名", "达人推荐", "爆款带货视频", "直播销售", "市场规模"],
      ["销售趋势", "营收表现", "达人诊断", "互动数据", "观看数据", "增长趋势"],
      ["价格分析", "商品结构（product mix）", "粉丝分析", "转化表现分析", "直播商品表现", "竞争格局"],
      ["商品诊断", "增长指标", "商单/合作数据", "", "", "跨平台市场分析"],
      ["商品推荐", "店铺诊断", "跨平台达人分析", "", "", ""],
      ["跨平台商品分析", "", "", "", "", ""]
    ],
    skillName: "电商数据分析 skill",
    skillSubtitle: "支持商品/店铺/达人/视频/直播/类目分析",
    skillIntro:
      "kalopilot 的定位是用于探查商业机会。报告会提供商品、达人、视频等维度的重要信息，例如销量、销售额、增长率和佣金等，但不会展示全部详情。",
    integrationSteps: [
      "注册 Kalodata 账号；",
      `前往【<a class="inline-link" href="${PACKAGE_PURCHASE_URL}" target="_blank" rel="noopener noreferrer">套餐购买</a>】页面，购买目标国家的数据；`,
      "安装 skill：skill 地址：xxx，并在下方获取对应密钥。"
    ],
    pricingSteps: [
      "通过该 skill 查询或者分析数据时，首先需要购买对应国家的数据；",
      "每次对话会基于 token 消耗的数量扣减积分，复杂对话一次约 10~15 积分，简单对话一次约 2~5 积分；",
      "积分消耗完毕后，可点击顶部【充值】按钮充值积分。"
    ]
  },
  en: {
    sidebarTitle: "skill",
    sidebarSubtitle: "Business Opportunity Discovery Dashboard",
    openCenter: "Open Center",
    tabHome: "Home",
    tabDocs: "API Docs",
    tabSkillList: "Skill List",
    topUp: "Top Up",
    pricingNote:
      "Note: 1 point is approximately equivalent to 0.1 USD, and final billing follows point purchase rules.",
    sectionIntro: "Feature Overview",
    sectionCapability: "Capability Matrix",
    capabilityNote:
      "TikTok supports all capabilities; Amazon currently supports product analysis only; Shopee supports all capabilities.",
    sectionIntegration: "Integration",
    sectionPricing: "Billing Rules",
    copyToken: "Copy Key",
    copied: "Copied",
    copyFail: "Copy Failed",
    login: "Log In",
    logout: "Log Out",
    maskedTokenLoggedOut: "xxxxx",
    maskedTokenLoggedIn: "xxxxxx",
    unsupported: "Not Supported",
    placeholder: "-",
    capabilityHeaders: ["Product", "Shop", "Creator", "Video", "Livestream", "Category"],
    capabilityRows: [
      ["Hot/Potential Product Mining", "Shop Ranking", "Creator Recommendation", "Top Converting Videos", "Livestream Sales", "Market Size"],
      ["Sales Trend", "Revenue Performance", "Creator Diagnosis", "Engagement Metrics", "View Metrics", "Growth Trend"],
      ["Price Analysis", "Product Mix", "Follower Analysis", "Conversion Analysis", "Livestream Product Performance", "Competitive Landscape"],
      ["Product Diagnosis", "Growth Indicators", "Collaboration Data", "", "", "Cross-platform Market Analysis"],
      ["Product Recommendation", "Shop Diagnosis", "Cross-platform Creator Analysis", "", "", ""],
      ["Cross-platform Product Analysis", "", "", "", "", ""]
    ],
    skillName: "E-commerce Data Analysis Skill",
    skillSubtitle: "Covers product/shop/creator/video/livestream/category analytics",
    skillIntro:
      "kalopilot is designed to discover business opportunities. Its reports include key metrics across products, creators and videos, such as sales volume, GMV, growth rate and commission, while not exposing every raw detail.",
    integrationSteps: [
      "Register a Kalodata account.",
      `Go to the [<a class="inline-link" href="${PACKAGE_PURCHASE_URL}" target="_blank" rel="noopener noreferrer">Package Purchase</a>] page and buy data for your target country.`,
      "Install the skill at xxx and retrieve the corresponding key below."
    ],
    pricingSteps: [
      "To query or analyze data with this skill, you first need to purchase data for the corresponding country.",
      "Each conversation deducts points based on token usage. Complex conversations usually cost about 10–15 points, while simple ones cost about 2–5 points.",
      "When points run out, click the [Top Up] button at the top to recharge."
    ]
  }
};

const skills = [
  {
    id: "ecommerce-analysis",
    supportMode: "all",
    realKey: "sk_live_8f3k2m9x7p4q1w6e5r0t"
  }
];

const skillListEl = document.getElementById("skill-list");
const titleEl = document.getElementById("skill-title");
const subtitleEl = document.getElementById("skill-subtitle");
const introEl = document.getElementById("skill-intro");
const integrationEl = document.getElementById("skill-integration");
const urlEl = document.getElementById("skill-url");
const pricingEl = document.getElementById("skill-pricing");
const tableEl = document.getElementById("capability-table");
const copyBtn = document.getElementById("copy-token");
const langToggleEl = document.getElementById("lang-toggle");
const loginToggleEl = document.getElementById("login-toggle");
const loggedInAreaEl = document.getElementById("logged-in-area");

let activeSkillId = skills[0].id;
let currentLang = "zh";
let isLoggedIn = false;

function createSidebar() {
  const langPack = i18n[currentLang];
  skillListEl.innerHTML = "";
  skills.forEach((skill) => {
    const btn = document.createElement("button");
    btn.className = "skill-item";
    btn.type = "button";
    btn.dataset.skillId = skill.id;
    btn.innerHTML = `<strong>${langPack.skillName}</strong><br /><small>${langPack.skillSubtitle}</small>`;
    btn.addEventListener("click", () => {
      activeSkillId = skill.id;
      render();
    });
    skillListEl.appendChild(btn);
  });
}

function buildTable(skill) {
  const langPack = i18n[currentLang];
  const headHtml =
    "<thead><tr>" + langPack.capabilityHeaders.map((h) => `<th>${h}</th>`).join("") + "</tr></thead>";

  const bodyHtml = langPack.capabilityRows
    .map((row) => {
      const cells = row
        .map((cell, index) => {
          if (!cell) {
            return `<td class='unsupported'>${langPack.placeholder}</td>`;
          }

          if (skill.supportMode === "product-only" && index !== 0) {
            return `<td class='unsupported'>${langPack.unsupported}</td>`;
          }

          return `<td>${cell}</td>`;
        })
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");

  tableEl.innerHTML = `${headHtml}<tbody>${bodyHtml}</tbody>`;
}

function render() {
  const langPack = i18n[currentLang];
  const skill = skills.find((item) => item.id === activeSkillId);
  if (!skill) return;

  titleEl.textContent = langPack.skillName;
  subtitleEl.textContent = langPack.skillSubtitle;
  introEl.textContent = langPack.skillIntro;
  integrationEl.innerHTML = langPack.integrationSteps.map((step) => `<li>${step}</li>`).join("");
  urlEl.textContent = isLoggedIn ? langPack.maskedTokenLoggedIn : langPack.maskedTokenLoggedOut;
  pricingEl.innerHTML = langPack.pricingSteps.map((step) => `<li>${step}</li>`).join("");
  buildTable(skill);
  updateTokenCopyState(skill);

  document.querySelectorAll(".skill-item").forEach((node) => {
    node.classList.toggle("active", node.dataset.skillId === skill.id);
  });
}

function renderStaticText() {
  const langPack = i18n[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (key && langPack[key]) {
      node.textContent = langPack[key];
    }
  });
  langToggleEl.textContent = currentLang === "zh" ? "English" : "中文";
  updateLoginUI();
}

function updateLoginUI() {
  const langPack = i18n[currentLang];
  loggedInAreaEl.hidden = !isLoggedIn;
  loginToggleEl.textContent = isLoggedIn ? langPack.logout : langPack.login;
}

function updateTokenCopyState(skill) {
  copyBtn.disabled = !isLoggedIn;
  copyBtn.dataset.realKey = skill.realKey;
}

copyBtn.addEventListener("click", async () => {
  if (!isLoggedIn) return;

  const langPack = i18n[currentLang];
  const realKey = copyBtn.dataset.realKey;
  try {
    await navigator.clipboard.writeText(realKey);
    copyBtn.classList.add("copied");
    copyBtn.textContent = langPack.copied;
    setTimeout(() => {
      copyBtn.classList.remove("copied");
      copyBtn.textContent = i18n[currentLang].copyToken;
    }, 1200);
  } catch (error) {
    copyBtn.textContent = langPack.copyFail;
    setTimeout(() => {
      copyBtn.textContent = i18n[currentLang].copyToken;
    }, 1200);
  }
});

loginToggleEl.addEventListener("click", () => {
  isLoggedIn = !isLoggedIn;
  updateLoginUI();
  render();
});

langToggleEl.addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  renderStaticText();
  createSidebar();
  render();
});

renderStaticText();
createSidebar();
render();
