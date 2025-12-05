
import React, { useState } from 'react';
import { Shield, Smartphone, Globe, Lock, AlertTriangle, ArrowRight, Copy, Check, ExternalLink, Network, Plane, ZapOff, Signal } from 'lucide-react';

const DnsConfig: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const srConfigSnippet = `[General]
# 核心：由印尼住宅IP发起DNS请求，而不是本地或中转节点
dns-server = 1.1.1.1, 8.8.8.8
ipv6 = false
prefer-ipv6 = false
# 开启总是远程解析，防止 DNS 抢答
always-remote-resolve = true
# 关键：禁用 QUIC 以防止住宅 IP UDP 丢包导致转圈
udp-policy-not-supported-behaviour = REJECT

[Rule]
# TikTok 必须走代理，并强制远程解析 DNS
DOMAIN-SUFFIX,tiktok.com,PROXY,force-remote-dns
DOMAIN-SUFFIX,tiktokv.com,PROXY,force-remote-dns
DOMAIN-SUFFIX,byteoversea.com,PROXY,force-remote-dns
DOMAIN-SUFFIX,ibytedtos.com,PROXY,force-remote-dns

# 兜底规则
FINAL,PROXY,dns-conf=https://dns.google/dns-query`;

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto text-slate-200 pb-20">
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-cyan-400 flex items-center gap-2">
          <Shield className="w-6 h-6" />
          TikTok 专用防污染策略
        </h2>
        <p className="text-slate-400 mt-2 text-sm md:text-base">
          针对 <strong>中转节点 &rarr; 住宅 IP</strong> 架构，防止 DNS 在中转处被截获或污染。
        </p>
      </div>

      {/* Troubleshooting Section (New) */}
      <div className="bg-orange-950/30 border border-orange-500/30 rounded-xl p-6 mb-8 shadow-lg">
        <h3 className="text-lg font-bold text-orange-400 mb-4 flex items-center gap-2">
          <ZapOff />
          紧急救援：TikTok 一直转圈圈？
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-slate-900/50 p-4 rounded-lg">
              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                 <span className="bg-orange-500 text-black text-xs px-2 py-0.5 rounded font-bold">原因 1</span>
                 协议冲突 (UDP/QUIC)
              </h4>
              <p className="text-sm text-slate-400 mb-3">
                 TikTok 默认使用 QUIC (UDP) 协议加载视频，但住宅 IP (SOCKS5) 对 UDP 支持极差，导致数据包丢失。
              </p>
              <div className="text-sm bg-black/30 p-2 rounded text-orange-200 border border-orange-500/20">
                 <strong>解决方法：</strong><br/>
                 在 Shadowrocket 设置中，找到 <strong>UDP</strong> 相关选项并关闭，或者在配置文件中添加 <code>udp-policy-not-supported-behaviour = REJECT</code>。
              </div>
           </div>

           <div className="bg-slate-900/50 p-4 rounded-lg">
              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                 <span className="bg-orange-500 text-black text-xs px-2 py-0.5 rounded font-bold">原因 2</span>
                 网速过慢 / SIM 卡
              </h4>
              <p className="text-sm text-slate-400 mb-3">
                 住宅 IP 也是有带宽限制的。如果连 Google 都打不开，说明线路不通。
              </p>
              <div className="text-sm bg-black/30 p-2 rounded text-orange-200 border border-orange-500/20">
                 <strong>检查步骤：</strong><br/>
                 1. 必须拔掉国内 SIM 卡。<br/>
                 2. 尝试更换机场的中转节点（如从新加坡换到香港）。<br/>
                 3. 用浏览器访问 speedtest.net 测速。
              </div>
           </div>
        </div>
      </div>

      {/* Topology Explanation */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <Network size={120} />
        </div>
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <Smartphone className="text-pink-500" />
          TikTok 流量净化原理
        </h3>
        
        <div className="flex flex-col gap-6">
          
          {/* Architecture Visual */}
          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
             <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm relative">
                
                {/* Step 1 */}
                <div className="flex flex-col items-center gap-2 z-10">
                   <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center">
                      <Smartphone className="text-slate-300" />
                   </div>
                   <span className="font-bold text-slate-300">您的手机</span>
                </div>

                <ArrowRight className="hidden md:block text-slate-600" />
                <div className="md:hidden text-slate-600">⬇️</div>

                {/* Step 2 (Airport) */}
                <div className="flex flex-col items-center gap-2 z-10">
                   <div className="w-12 h-12 rounded-full bg-blue-900/30 border border-blue-500 flex items-center justify-center relative">
                      <Plane className="text-blue-400" />
                      <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">必须</div>
                   </div>
                   <div className="text-center">
                      <span className="font-bold text-blue-400 block">机场节点 (中转)</span>
                      <span className="text-[10px] text-slate-500">推荐新加坡 SG 🇸🇬</span>
                   </div>
                </div>

                <ArrowRight className="hidden md:block text-slate-600" />
                <div className="md:hidden text-slate-600">⬇️</div>

                {/* Step 3 (Residential) */}
                <div className="flex flex-col items-center gap-2 z-10">
                   <div className="w-12 h-12 rounded-full bg-emerald-900/30 border border-emerald-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                      <Globe className="text-emerald-400" />
                   </div>
                   <div className="text-center">
                      <span className="font-bold text-emerald-400 block">印尼住宅 IP</span>
                      <span className="text-[10px] text-slate-500">110.44.x.x</span>
                   </div>
                </div>

                <ArrowRight className="hidden md:block text-slate-600" />
                <div className="md:hidden text-slate-600">⬇️</div>

                {/* Step 4 (TikTok) */}
                <div className="flex flex-col items-center gap-2 z-10">
                   <div className="w-12 h-12 rounded-full bg-black border border-pink-500 flex items-center justify-center">
                      <span className="font-bold text-pink-500">TK</span>
                   </div>
                   <span className="font-bold text-pink-500">TikTok 印尼</span>
                </div>

             </div>
          </div>

          <div className="bg-yellow-900/20 p-4 rounded-lg text-sm text-yellow-200/80 leading-relaxed border border-yellow-500/20 flex gap-3">
             <AlertTriangle className="shrink-0 text-yellow-500" />
             <div>
                <strong>为什么必须要机场节点？</strong><br/>
                您的印尼住宅 IP 是家宽网络，在国内直接连接会被墙或极其卡顿。您必须在 Shadowrocket 中使用机场节点（推荐新加坡）作为前置代理来加速连接。
             </div>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Warning about Pollution */}
        <div className="bg-red-900/10 p-6 rounded-xl border border-red-500/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="font-bold text-white">DNS 污染的后果</h3>
          </div>
          <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
            <li>TikTok 判定你的 IP 和 DNS 地区不一致。</li>
            <li>视频发布后 0 播放量。</li>
            <li>账号被标记为“搬运”或“营销号”。</li>
            <li>无法刷到印尼本地的视频流。</li>
          </ul>
        </div>

        {/* The Solution */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
              <Lock className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="font-bold text-white">如何配置 Shadowrocket</h3>
          </div>
          <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
            <li>在通用设置中，将 DNS 设置为 1.1.1.1。</li>
            <li><strong>最重要：</strong> 使用下方配置开启“远程解析”。</li>
            <li>禁用 QUIC (UDP) 协议。</li>
          </ul>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-4">Shadowrocket 强效防污染配置</h3>
      <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden mb-8">
        <div className="px-4 py-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
          <span className="font-mono text-sm text-yellow-400">conf (复制到底部)</span>
          <button 
            onClick={() => handleCopy(srConfigSnippet, 'sr-conf')}
            className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-xs transition-colors"
          >
            {copied === 'sr-conf' ? <Check size={14} className="text-green-500"/> : <Copy size={14} className="text-slate-300"/>}
            <span>{copied === 'sr-conf' ? '已复制' : '复制配置'}</span>
          </button>
        </div>
        <div className="p-4 bg-black/30 overflow-x-auto">
          <pre className="text-xs md:text-sm text-slate-300 font-mono whitespace-pre">{srConfigSnippet}</pre>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-white mb-4">检测手段</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a 
          href="https://browserleaks.com/dns" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors group"
        >
          <div>
            <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">BrowserLeaks DNS</div>
            <div className="text-xs text-slate-500">必须显示: 印尼国旗 (ID)</div>
          </div>
          <ExternalLink size={18} className="text-slate-500 group-hover:text-cyan-400" />
        </a>

        <a 
          href="https://whoer.net/" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors group"
        >
          <div>
            <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">Whoer 伪装度</div>
            <div className="text-xs text-slate-500">目标: 100% (DNS与IP一致)</div>
          </div>
          <ExternalLink size={18} className="text-slate-500 group-hover:text-cyan-400" />
        </a>
      </div>
    </div>
  );
};

export default DnsConfig;
