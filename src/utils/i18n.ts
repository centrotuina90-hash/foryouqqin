import { StoreSettings } from '../types';

export function getLanguage(settings: StoreSettings): 'zh' | 'en' {
  const lang = settings.language || 'auto';
  if (lang === 'auto') {
    const browserLang = (typeof navigator !== 'undefined' && navigator.language) || 'zh';
    return browserLang.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }
  return lang;
}

export const translations = {
  zh: {
    // Channels, status and panels
    "store_node": "当前分店节点",
    "switch_outlet": "切换至其他分店",
    "create_outlet": "申请开设新分店",
    "merchant_suffix": "商户后端系统",
    "menu_options": "更多功能菜单",
    "system_core": "系统诊断审计核心",
    "system_title": "系统高级管理控制台",
    "general_desc": "店铺主名义、电子邮件、本金币种、首选时区...",
    // Sidebar Main Menus
    "home": "管理首页",
    "orders": "销售订单",
    "products": "商品模块",
    "customers": "顾客分群",
    "marketing": "营销渠道",
    "discounts": "促销核销",
    "content": "内容资产",
    "markets": "跨境市场",
    "financials": "财务审计",
    "analytics": "经营分析",
    "settings": "系统设置",
    // Sidebar Sub Menus
    "all_orders": "全部定账单",
    "draft_orders": "草拟合同单",
    "abandoned": "意向丢失单",
    "product_catalog": "货品主名校",
    "inventory": "实物及配额",
    "collections": "名师概念类",
    "customers_list": "档案列表卡",
    "segments": "高净值划分",
    "campaigns": "主推专区",
    "automations": "自动化通知",
    "asset_files": "图片包资源",
    "static_pages": "独立自定义单页",
    "overview_stats": "流动财务看板",
    "atelier_capital": "商盟结算通卡",
    "trends": "主核对趋势图",
    "reports_list": "审计对账单报",
    // Channels & Embeds Sec title
    "sales_channels": "销售及交付网关",
    "online_store": "展示型网店",
    "pos_sales": "线下自提 (POS)",
    "agentico_ai": "灵动 Sidekick AI",
    "embedded_apps": "系统插件扩展",
    "app_integrations": "三方套件集成",
    // Settings Categories
    "cat_general": "一般基本设置 Theme",
    "cat_plan": "店面收费套餐等级",
    "cat_users": "后勤及多用户协作者许可",
    "cat_payments": "全币种清算汇率",
    "cat_checkout": "前端结算表单约束",
    "cat_shipping": "保价寄送空运海运服务",
    "cat_taxes": "国别税率与增值税对账",
    "cat_locations": "实体仓库分仓调度",
    "cat_brand": "企业主视觉视觉配色",
    "cat_notifications": "定制邮件发送中心",
    "cat_languages": "本地化语言国际选项 (Premium)",
    "cat_policies": "买手合规退款GDPR制度",
    // Actions & misc
    "sync": "立即对账 (Sync)",
    "more": "更多",
  },
  en: {
    // Channels, status and panels
    "store_node": "Current Store Node",
    "switch_outlet": "Switch to Outlet",
    "create_outlet": "Create New Outlet",
    "merchant_suffix": "merchant-noir.pwa",
    "menu_options": "More Menu Options",
    "system_core": "SYSTEM DIAGNOSTIC CORE",
    "system_title": "Admin Settings Console",
    "general_desc": "Store identity, email contact, transaction currency, timezone...",
    // Sidebar Main Menus
    "home": "Home Overview",
    "orders": "Orders Log",
    "products": "Products Hub",
    "customers": "Customers CRM",
    "marketing": "Marketing Campaigns",
    "discounts": "Discounts Promo",
    "content": "Content Asset",
    "markets": "Markets global",
    "financials": "Financials",
    "analytics": "KPI Reports",
    "settings": "Settings Hub",
    // Sidebar Sub Menus
    "all_orders": "All Orders Ledger",
    "draft_orders": "Draft Orders",
    "abandoned": "Abandoned Deals",
    "product_catalog": "Catalog Details",
    "inventory": "Inventory Stock",
    "collections": "Collections List",
    "customers_list": "Profiles Registry",
    "segments": "Customer Segments",
    "campaigns": "Campaign Channels",
    "automations": "Automations Flows",
    "asset_files": "Static CDN Files",
    "static_pages": "Stand-alone Pages",
    "overview_stats": "Overview Stats",
    "atelier_capital": "Atelier Capital Cards",
    "trends": "Analytical Trends",
    "reports_list": "Reports Inventory",
    // Channels & Embeds Sec title
    "sales_channels": "Sales Channels Grid",
    "online_store": "Premium Online Shop",
    "pos_sales": "Offline Point-of-Sale",
    "agentico_ai": "Agentico AI Sidekick",
    "embedded_apps": "Embedded Plug-ins",
    "app_integrations": "App Integrations",
    // Settings Categories
    "cat_general": "General Identity Setup",
    "cat_plan": "Active Plan and Billing",
    "cat_users": "Staff users & Credentials",
    "cat_payments": "Payment processors & API",
    "cat_checkout": "Checkout layouts field",
    "cat_shipping": "Logistics & Global regions",
    "cat_taxes": "Taxes EU custom VAT standard",
    "cat_locations": "Multiple Warehouse locations",
    "cat_brand": "Logo Assets and Primary Hex",
    "cat_notifications": "E-commerce Transact Mailers",
    "cat_languages": "International languages (Premium)",
    "cat_policies": "Consignments agreements & GDPR",
    // Actions & misc
    "sync": "Sync",
    "more": "More",
  }
};

export function translate(key: keyof typeof translations.zh, settings: StoreSettings): string {
  const lang = getLanguage(settings);
  return translations[lang][key] || translations.en[key] || String(key);
}
