// DetDev Smart Home-Harvest + Zero-407 Zero-Quota Ad-Shield PAC (v2.3.0-SMART-HARVEST)
// - At Home (192.168.1.x / 192.168.50.x): Unknown public Raw-IP literals -> ZTE Stick 10.53.53.201:8118 (2.7ms LAN, ZERO 407, ZERO VPS quota, auto-harvests new Ad IPs!)
// - Outside (4G/5G AIS/True/DTAC): Straight DIRECT (ZERO 407, ZERO timeout, ZERO VPS quota!)
// - YouTube, Video, Thai Banks & 99.99% normal traffic -> DIRECT everywhere!
// - Known Ad domains & known Raw Ad/HTTPDNS IPs -> local blackhole 127.0.0.1:1 (<0.1ms!)
var BH = "PROXY 127.0.0.1:1";
var HOME_HARVEST_PX = "PROXY 10.53.53.201:8118; DIRECT";
var ALLOW = {"adldigitalservice.com":1,"ais.co.th":1,"apple.com":1,"baac.or.th":1,"bangkokbank.com":1,"bitkub.com":1,"capcut.com":1,"capcutapi.com":1,"cimbthai.com":1,"cloudflare.com":1,"dtac.co.th":1,"facebook.com":1,"fbcdn.net":1,"fizzopic.org":1,"gecko31-normal-alisg.tiktokv.com":1,"ggpht.com":1,"github.com":1,"githubusercontent.com":1,"google.com":1,"googleapis.com":1,"googleusercontent.com":1,"googlevideo.com":1,"grab.com":1,"gsb.or.th":1,"gstatic.com":1,"gvt1.com":1,"icloud.com":1,"instagram.com":1,"kasikornbank.com":1,"kbank.com":1,"kkpfg.com":1,"krungsri.com":1,"krungthai.com":1,"lazada.co.th":1,"line-apps.com":1,"line-scdn.net":1,"line.me":1,"melolostatic.com":1,"paotang.co.th":1,"scb.co.th":1,"scbeasy.com":1,"shopee.co.th":1,"shopeemobile.com":1,"tmtreader.com":1,"true.th":1,"trueid.net":1,"ttbbank.com":1,"uob.co.th":1,"ws.in.th":1,"youtu.be":1,"youtube-nocookie.com":1,"youtube.com":1,"ytimg.com":1};
var BLOCK_IP = {"119.28.28.28":1,"119.29.29.29":1,"182.254.116.116":1,"182.254.116.120":1,"34.102.215.99":1,"34.95.98.176":1,"71.18.93.239":1,"71.18.93.248":1};
var BLOCK_DOM = {"2mdn.net":1,"ad.dramabox.com":1,"ad.video.qq.com":1,"adcolony.com":1,"adkwai.com":1,"admob.com":1,"adnxs.com":1,"adsmind.ugdtimg.com":1,"adsmoloco.com":1,"anythinktech.com":1,"app-measurement.com":1,"applovin.com":1,"applvn.com":1,"atm.youku.com":1,"bidmachine.io":1,"bigo-ads.com":1,"bigo.sg":1,"bigoad.com":1,"bigosg.com":1,"bigossp.com":1,"chartboost.com":1,"criteo.com":1,"criteo.net":1,"csjplatform.com":1,"cupid.iqiyi.com":1,"cupid.ptqy.gitv.tv":1,"da.mgtv.com":1,"doubleclick.net":1,"freewheel.tv":1,"fwmrm.net":1,"fyber.com":1,"gdt.qq.com":1,"googleadservices.com":1,"googlesyndication.com":1,"gromore-sdk.com":1,"httpdns.alicdn.com":1,"httpdns.meituan.com":1,"httpdns.push.oppomobile.com":1,"httpdns.qq.com":1,"hyprmx.com":1,"i18n-pglstatp.com":1,"imasdk.googleapis.com":1,"inmobi.com":1,"inmobicdn.net":1,"inner-active.mobi":1,"ironsrc.com":1,"kwai-ads.com":1,"l.qq.com":1,"liftoff-creatives.io":1,"liftoff.io":1,"log-va.tiktokv.com":1,"mbridge.com":1,"mintegral.com":1,"mintegral.net":1,"mobvista.com":1,"moloco.com":1,"mon-va.byteoversea.com":1,"mon.byteoversea.com":1,"mtgglobals.com":1,"officereaderpdfpptexcel.com":1,"ogury.com":1,"outbrain.com":1,"pangle-b.io":1,"pangle.io":1,"pangleglobal.com":1,"pangolin-sdk-toutiao.com":1,"pgdt.ugdtimg.com":1,"pglstatp-toutiao.com":1,"piojm.tech":1,"pubmatic.com":1,"pubnative.net":1,"rayjump.com":1,"safedk.com":1,"sigmob.cn":1,"sigmob.com":1,"smaato.net":1,"spotxchange.com":1,"springserve.com":1,"startappservice.com":1,"supersonicads.com":1,"taboola.com":1,"tapjoy.com":1,"tiktokpangle-b.us":1,"tiktokpangle-cdn.com":1,"tiktokpangle.com":1,"tiktokpangle.us":1,"tmdak.top":1,"toponad.com":1,"tradplusad.com":1,"ukyuh.tech":1,"unioneeu.com":1,"unityads.unity3d.com":1,"urioy.com":1,"vungle.com":1,"wburrowpu.link":1};

function matchMap(host, map) {
  if (map[host]) return true;
  var idx = host.indexOf(".");
  while (idx !== -1) {
    host = host.substring(idx + 1);
    if (map[host]) return true;
    idx = host.indexOf(".");
  }
  return false;
}

function isPrivateV4(ip) {
  return isInNet(ip, "10.0.0.0", "255.0.0.0") ||
         isInNet(ip, "172.16.0.0", "255.240.0.0") ||
         isInNet(ip, "192.168.0.0", "255.255.0.0") ||
         isInNet(ip, "127.0.0.0", "255.0.0.0") ||
         isInNet(ip, "169.254.0.0", "255.255.0.0");
}

function FindProxyForURL(url, host) {
  if (!host) return "DIRECT";
  host = host.toLowerCase();
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    if (BLOCK_IP[host]) return BH;
    if (isInNet(host, "203.107.1.0", "255.255.255.0")) return BH;
    if (isPrivateV4(host)) return "DIRECT";
    var myip = myIpAddress();
    if (isInNet(myip, "192.168.1.0", "255.255.255.0") || isInNet(myip, "192.168.50.0", "255.255.255.0")) return HOME_HARVEST_PX;
    return "DIRECT";
  }
  if (matchMap(host, ALLOW)) return "DIRECT";
  if (matchMap(host, BLOCK_DOM)) return BH;
  return "DIRECT";
}
