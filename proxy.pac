
function FindProxyForURL(url, host) {
    // 本地地址直连
    if (isPlainHostName(host) ||
        shExpMatch(host, "*.local")) {
        return "DIRECT";
    }

    // 中国大陆常用域名直连
    var directDomains = [
        "cn",
        "中国",
        "baidu.com",
        "qq.com",
        "wechat.com",
        "weixin.qq.com",
        "taobao.com",
        "tmall.com",
        "jd.com",
        "1688.com",
        "alipay.com",
        "aliyun.com",
        "alibabacloud.com",
        "bilibili.com",
        "zhihu.com",
        "douyin.com",
        "bytedance.com",
        "toutiao.com",
        "163.com",
        "126.com",
        "sina.com.cn",
        "weibo.com",
        "xiaohongshu.com",
        "meituan.com",
        "dianping.com",
        "pinduoduo.com",
        "gov.cn",
        "edu.cn",
        "csdn.net",
        "cnblogs.com"
    ];

    for (var i = 0; i < directDomains.length; i++) {
        if (host === directDomains[i] ||
            dnsDomainIs(host, "." + directDomains[i])) {
            return "DIRECT";
        }
    }

    // 其他网站默认通过手机代理
    return "PROXY 172.20.10.1:1082";
}
