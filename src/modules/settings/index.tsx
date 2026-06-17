/**
 * Decoupled Settings Module - Level 10 Separate Setup
 * High-fidelity business dashboard for store management and collaborators.
 */

import React, { useState } from 'react';
import { 
  Compass, CreditCard, Users, Shield, Sliders, MapPin, FileText, Database, Layout, Bell, Globe, RefreshCw 
} from 'lucide-react';
import { useShopStore } from '../../stores/shopStore';
import { useAuthStore } from '../../stores/authStore';

export default function SettingsView() {
  const { settings, updateSettings } = useShopStore();
  const { currentUser, collaborators, addCollaborator } = useAuthStore();
  const [activeCategory, setActiveCategory] = useState('general');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [collabName, setCollabName] = useState('');
  const [collabEmail, setCollabEmail] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const categories = [
    { id: 'general', label: '基本设置 (General)', desc: 'Store identity, address, metadata contacts', icon: Compass },
    { id: 'plan', label: '收费计划 (Subscription Plan)', desc: 'Current billing level, capabilities, limits', icon: CreditCard },
    { id: 'users', label: '用户与权限 (Staff Credentials)', desc: 'Back-office collaborators, roles, permissions', icon: Users },
    { id: 'payments', label: '支付核销 (Payment Providers)', desc: 'Stripe, PayPal, Multi-currency checkout', icon: Shield },
    { id: 'checkout', label: '结账定制 (Form Fields Rules)', desc: 'Customer signup schemas, guest checkout', icon: Sliders },
    { id: 'shipping', label: '发货直邮 (Shipping Zones)', desc: 'Rates, regions, automated customs VAT', icon: MapPin },
    { id: 'taxes', label: '欧盟增值税 (Taxes VAT)', desc: 'Standard VAT rates, exemptions rules', icon: FileText },
    { id: 'locations', label: '海外仓库 (Locations Hub)', desc: 'Stock allocation split across endpoints', icon: Database },
    { id: 'brand', label: '品牌资产 (Brand assets)', desc: 'Logos, primary color schemes, typography', icon: Layout },
    { id: 'notifications', label: '系统通知 (System Mailers)', desc: 'Dispatch emails, abandoned hooks, newsletters', icon: Bell },
    { id: 'languages', label: '多国语 (Languages)', desc: 'English, Italian translations indices', icon: Globe },
    { id: 'policies', label: '服务免责 (Store Policies)', desc: 'Returns, refunds, GDPR compliance forms', icon: FileText },
  ];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast('系统配置修改已成功固化保存至浏览器！');
  };

  const handleAddCollab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabName || !collabEmail) return;
    addCollaborator({
      name: collabName,
      email: collabEmail,
      role: 'staff',
      permissions: ['inventory_read'],
    });
    setCollabName('');
    setCollabEmail('');
    triggerToast('新协作者已成功受邀加入！');
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Settings Title */}
      <div className="flex items-center justify-between border-b border-black/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#888]">Atelier Operating System settings</span>
          <h2 className="text-sm font-bold tracking-tight text-[#111] font-mono uppercase">系统高级管理控制台 (Admin Settings OS)</h2>
        </div>
        {toastMessage && (
          <span className="bg-[#e3f9e5] border border-emerald-300 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded animate-fadeIn">
            {toastMessage}
          </span>
        )}
      </div>

      {/* Double Column Inner Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-start">
        {/* Category Side-rail */}
        <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden shadow-sm select-none p-1.5 space-y-0.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  triggerToast(`正在查阅 "${cat.label}" 系统面板...`);
                }}
                className={`flex items-center space-x-2.5 px-3 py-2 rounded text-[11px] font-mono font-medium transition-colors text-left ${
                  active
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
                }`}
              >
                <IconComp className={`w-3.5 h-3.5 ${active ? 'text-indigo-200' : 'text-neutral-400'}`} />
                <span className="truncate">{cat.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Setting Content Center Grid */}
        <div className="lg:col-span-3 bg-white border border-neutral-200 rounded-lg p-5 shadow-sm min-h-[500px]">
          {activeCategory === 'general' && (
            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs font-sans">
              <h3 className="text-xs font-mono font-extrabold uppercase border-b border-[#eee] pb-2 text-neutral-900 mb-4 flex items-center space-x-1.5">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <span>基本店面配置 (General Settings)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-mono text-neutral-400 mb-1">店面注册注册名称 (Store Name)</label>
                  <input
                    type="text"
                    value={settings.shopName}
                    onChange={(e) => updateSettings({ shopName: e.target.value })}
                    className="w-full bg-neutral-50 p-2.5 border border-neutral-300 rounded focus:ring-1 focus:ring-black focus:outline-none text-neutral-900 font-semibold text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-mono text-neutral-400 mb-1">发件电子邮箱联络人 (Sender Email)</label>
                  <input
                    type="email"
                    value={settings.shopEmail}
                    onChange={(e) => updateSettings({ shopEmail: e.target.value })}
                    className="w-full bg-neutral-50 p-2.5 border border-neutral-300 rounded focus:ring-1 focus:ring-black focus:outline-none text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-mono text-neutral-400 mb-1">商贸结算币种 (Currency)</label>
                  <select
                    value={settings.currency}
                    onChange={(e) => {
                      const cur = e.target.value as any;
                      const symb = cur === 'EUR' ? '€' : cur === 'USD' ? '$' : cur === 'GBP' ? '£' : '¥';
                      updateSettings({ currency: cur, currencySymbol: symb });
                    }}
                    className="w-full bg-neutral-50 p-2 border border-neutral-300 rounded text-xs"
                  >
                    <option value="EUR">Euro (EUR - €)</option>
                    <option value="USD">US Dollar (USD - $)</option>
                    <option value="CNY">Renminbi (CNY - ¥)</option>
                    <option value="GBP">British Pound (GBP - £)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-mono text-neutral-400 mb-1">系统时区规划 (Timezone)</label>
                  <input
                    type="text"
                    value={settings.timezone}
                    onChange={(e) => updateSettings({ timezone: e.target.value })}
                    className="w-full bg-neutral-50 p-2 border border-neutral-300 rounded text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-mono text-neutral-400 mb-1">邮路基本运费 (€)</label>
                  <input
                    type="number"
                    value={settings.shippingStandardRate}
                    onChange={(e) => updateSettings({ shippingStandardRate: Number(e.target.value) })}
                    className="w-full bg-neutral-50 p-2 border border-neutral-300 rounded text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-150 flex justify-end">
                <button
                  type="submit"
                  className="bg-neutral-900 hover:bg-black font-bold uppercase tracking-widest text-[10px] font-mono text-white p-2.5 px-6 rounded shadow-md cursor-pointer"
                >
                  保存配置基本资产
                </button>
              </div>
            </form>
          )}

          {activeCategory === 'plan' && (
            <div className="space-y-4 text-xs font-sans">
              <h3 className="text-xs font-mono font-extrabold uppercase border-b border-[#eee] pb-2 text-neutral-900 mb-4 flex items-center space-x-1.5">
                <CreditCard className="w-4 h-4 text-indigo-600" />
                <span>店面订阅服务计划 (Atelier Service Plan)</span>
              </h3>
              <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
                <p className="text-[10px] font-mono text-neutral-400 uppercase">当前启用版本 (Active version)</p>
                <h4 className="text-lg font-bold text-neutral-900 font-mono tracking-tight mt-1">{settings.plan.toUpperCase()}</h4>
                <p className="text-neutral-500 mt-2 leading-relaxed text-xs">
                  尊贵的特约合作企业旗舰版本。提供 24/7 主动分析服务支持，不限存储节点及商品数，欧盟税务自动合规对账。
                </p>
              </div>
              <div className="flex space-x-2.5 pt-4">
                <button onClick={() => triggerToast('已经是最高级企业专属服务')} className="bg-neutral-900 text-white p-2 px-4 rounded font-bold font-mono tracking-wider text-[11px] uppercase cursor-pointer">
                  升级订阅
                </button>
                <button onClick={() => triggerToast('对账发票已发送至 ' + settings.shopEmail)} className="border border-neutral-300 hover:bg-neutral-100 p-2 px-4 rounded text-neutral-600 font-mono font-bold text-[11px] uppercase cursor-pointer">
                  查看历史流水账单
                </button>
              </div>
            </div>
          )}

          {activeCategory === 'users' && (
            <div className="space-y-5 text-xs font-sans">
              <h3 className="text-xs font-mono font-extrabold uppercase border-b border-[#eee] pb-2 text-neutral-900 mb-2 flex items-center space-x-1.5">
                <Users className="w-4 h-4 text-indigo-600" />
                <span>协作者及员工许可管理 (Back-Office Permissions)</span>
              </h3>

              <form onSubmit={handleAddCollab} className="space-y-2 border-b border-[#eee] pb-4 mb-4">
                <p className="text-[10px] font-mono text-neutral-400 uppercase">邀请新的管理协作者 (Invite staff)</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="协作者姓名"
                    value={collabName}
                    onChange={(e) => setCollabName(e.target.value)}
                    className="bg-neutral-50 p-2 border border-neutral-300 rounded text-xs"
                  />
                  <input
                    type="email"
                    required
                    placeholder="电子邮箱"
                    value={collabEmail}
                    onChange={(e) => setCollabEmail(e.target.value)}
                    className="bg-neutral-50 p-2 border border-neutral-300 rounded text-xs"
                  />
                  <button type="submit" className="bg-neutral-900 hover:bg-black text-white rounded font-mono font-bold uppercase tracking-wider text-[10px] p-2 cursor-pointer">
                    受邀加入
                  </button>
                </div>
              </form>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 bg-neutral-900 text-white rounded-md border border-neutral-800">
                  <div>
                    <strong className="text-xs font-mono">{currentUser.name} (您)</strong>
                    <p className="text-[10px] text-indigo-200 mt-0.5 font-mono">{currentUser.email}</p>
                  </div>
                  <span className="bg-indigo-600 px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-widest uppercase">
                    {currentUser.role}
                  </span>
                </div>

                {collaborators.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-neutral-50 rounded-md border border-neutral-200">
                    <div>
                      <strong className="text-xs text-neutral-800">{c.name}</strong>
                      <p className="text-[10px] text-neutral-400 mt-0.5 font-mono">{c.email}</p>
                    </div>
                    <span className="bg-neutral-200 text-neutral-700 px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider">
                      {c.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === 'languages' && (
            <div className="space-y-5 text-xs font-sans">
              <h3 className="text-xs font-mono font-extrabold uppercase border-b border-[#eee] pb-2 text-neutral-900 mb-4 flex items-center space-x-1.5">
                <Globe className="w-4 h-4 text-indigo-600" />
                <span>国际化语言设置 (Languages & Localizations)</span>
              </h3>

              <div className="p-4 bg-neutral-950 text-neutral-350 border border-neutral-800 rounded-lg text-neutral-300 leading-relaxed mb-4">
                <span className="bg-indigo-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded tracking-wide uppercase inline-block mb-2">PREMIUM ADVANCED</span>
                <p className="text-xs font-mono leading-relaxed font-normal">
                  自适应多国语言引擎已启用。支持一键根据访客浏览器 Locale 自动渲染中英文，或手动强制锁定店面菜单及目录的文本语言。
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-mono text-neutral-400 mb-2">
                    系统显示语言策略 (Display Preference)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        value: 'auto',
                        title: '随浏览器 (Auto-Match)',
                        desc: '智能识别浏览器主语言环境',
                      },
                      {
                        value: 'zh',
                        title: '简体中文 (ZH)',
                        desc: '强制全站目录及菜单为中文',
                      },
                      {
                        value: 'en',
                        title: 'English (EN)',
                        desc: 'Force English menu labels',
                      },
                    ].map((opt) => {
                      const active = (settings.language || 'auto') === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            updateSettings({ language: opt.value as any });
                            triggerToast(`系统语言已变更为 [${opt.title}]！界面已重绘。`);
                          }}
                          className={`p-3.5 border rounded-lg text-left transition-all cursor-pointer relative ${
                            active
                              ? 'border-indigo-600 bg-indigo-50/20 shadow-sm'
                              : 'border-neutral-200 bg-white hover:bg-neutral-50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-xs font-bold ${active ? 'text-indigo-900' : 'text-neutral-800'}`}>
                              {opt.title}
                            </span>
                            {active && (
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                            )}
                          </div>
                          <span className="text-[10px] text-neutral-400 block leading-tight">
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 font-mono text-[10px] space-y-2 text-neutral-600">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-neutral-400 block">诊断运行探针 (Environment Telemetry)</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 max-w-lg">
                    <span className="text-neutral-400">● 浏览器标识 (Browser Locale):</span>
                    <span className="font-semibold text-neutral-700">{(typeof navigator !== 'undefined' && navigator.language) || 'zh-CN'}</span>

                    <span className="text-neutral-400">● 主语言策略 (Active Mode):</span>
                    <span className="font-semibold text-neutral-700">
                      {settings.language === 'en' ? 'Strict EN' : settings.language === 'zh' ? 'Strict ZH' : 'Auto (Browser-matched)'}
                    </span>

                    <span className="text-neutral-400">&gt;&gt; 生效标识 (Effective Locale):</span>
                    <span className="text-indigo-600 font-bold">
                      {((settings.language || 'auto') === 'auto'
                        ? ((typeof navigator !== 'undefined' && navigator.language) || 'zh').toLowerCase().startsWith('zh') ? 'Chinese (中文)' : 'English (EN)'
                        : settings.language === 'zh' ? 'Chinese (中文)' : 'English (EN)'
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {['payments', 'checkout', 'shipping', 'taxes', 'locations', 'brand', 'notifications', 'policies'].includes(activeCategory) && (
            <div className="space-y-4 text-xs font-sans text-left py-4">
              <div className="flex items-center space-x-1 font-mono text-neutral-400">
                <span>SYSTEM CORE DETECTOR</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <h2 className="text-xs font-bold text-neutral-900 font-mono uppercase">
                {categories.find(c => c.id === activeCategory)?.label}
              </h2>
              <p className="text-neutral-500 leading-relaxed text-xs">
                {categories.find(c => c.id === activeCategory)?.desc}
              </p>
              <div className="p-4 bg-neutral-50 border border-neutral-200 border-dashed rounded font-mono text-[10px] text-neutral-450 space-y-1">
                <p>⚙️ STATUS: STANDBY_READY</p>
                <p>🔌 ENDPOINT_PROXY: WS://LOCALHOST:3000/API/V3/SETTINGS/{activeCategory.toUpperCase()}</p>
                <p>🔒 ENCRYPTION: SECURE_TLS1.3_SHA256</p>
              </div>
              <button 
                onClick={() => triggerToast(`正在执行模块 [${activeCategory.toUpperCase()}] 自主对账握手...`)}
                className="bg-neutral-900 hover:bg-neutral-800 text-white font-mono font-bold text-[10px] uppercase tracking-wider py-1.5 px-3.5 rounded flex items-center space-x-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>立即轮询对账 (Sync)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
