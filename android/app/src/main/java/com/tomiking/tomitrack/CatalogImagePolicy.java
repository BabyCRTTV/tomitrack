package com.tomiking.tomitrack;

import java.net.URI;
/** Source-only image access for the packaged app. No general browsing/network bridge. */
public final class CatalogImagePolicy {
    private CatalogImagePolicy() {}
    public static boolean allows(String value) {
        try {
            URI u=new URI(value);
            if(!"https".equals(u.getScheme())||u.getUserInfo()!=null||u.getPort()!=-1||u.getFragment()!=null)return false;
            String p=u.getRawPath(),host=u.getHost();
            if(p==null||p.matches("(?i).*%(2f|5c|2e).*"))return false;
            if("static.wikia.nocookie.net".equals(host))return p.matches("/hotwheels/images/[a-f0-9]/[a-f0-9]{2}/[^/]+(?:/revision/latest(?:/scale-to-width-down/[0-9]+)?)?");
            if("creations.mattel.com".equals(host))return p.matches("/cdn/shop/files/[A-Za-z0-9_-]+_1024x[.]jpg")&&u.getRawQuery()!=null&&u.getRawQuery().matches("v=[0-9]{10}");
            if("www.matchboyz.com".equals(host))return u.getRawQuery()==null&&p.matches("/images/photos/2026/(?:thumbnail/)?(?:(?:basic|collectors|moving-parts|working-rigs|jurassic-world|european-series|candy-series|rally-series|super-cars-series|japan-series|truck-series|bmw-series|skybusters)-[a-z0-9-]+_[0-9]+_3_[0-9]+|moving-parts-laborghini-hurac%C3%A1n-sterrato_10408_3_10729)\\.jpg");
            if("takaratomymall.jp".equals(host))return u.getRawQuery()==null&&p.matches("/img/goods/L/[0-9]{13}_[a-f0-9]{32}\\.jpg");
            if("minigt.tsm-models.com".equals(host))return u.getRawQuery()==null&&p.matches("(?i)/upload/(?:picfile_list/[A-Za-z0-9_-]+\\.(?:jpe?g|png|webp)|mini_gt/products_gif/product_pic_big/[0-9]+_[0-9]+\\.(?:jpe?g|png|webp)|picfile/[0-9]{4}/[0-9]{2}/[0-9]{17}\\.jpe?g)");
            if("www.bamca.org".equals(host))return u.getRawQuery()==null&&p.matches("(?i)/pic/(?:man(?:/var)?|prod/[a-z]+)/[\\w.-]+\\.(?:jpe?g|png|webp)");
            if("www.takaratomy.co.jp".equals(host))return u.getRawQuery()==null&&p.matches("(?i)/products/tomica/new/images/[\\w/-]+\\.(?:jpe?g|png|gif|webp)");
            if("minicar.tomytec.co.jp".equals(host)&&"/common/api/image.php".equals(p))return u.getRawQuery()!=null&&u.getRawQuery().matches("(?:jancode=[0-9]{13}&num=[0-9]{1,2}|num=[0-9]{1,2}&jancode=[0-9]{13})");
        } catch(Exception ignored) {}
        return false;
    }
}
