// 商品资料：新增商品时，在这里补充一条数据即可。
const products = [
  { id: 'tumbler', name: '轻行随行保温杯', category: 'drink', categoryName: '杯壶水具', price: 89, image: 0, tag: '人气好物', short: '一杯温暖，陪你从容出门', description: '清新的苔绿色杯身，握感轻巧。装上喜欢的饮品，陪你去上课、工作，或是走一段不赶时间的路。', material: '不锈钢', size: '约 450 ml', color: '苔绿色' },
  { id: 'basket', name: '柔软棉绳收纳篮', category: 'storage', categoryName: '居家收纳', price: 59, image: 1, tag: '精选', short: '把零碎小物，温柔收好', description: '柔和的棉绳质感，自然地融入房间。杂志、毛线或常用的小东西，都可以在这里找到自己的位置。', material: '棉绳', size: '约 25 × 20 cm', color: '原棉色' },
  { id: 'lamp', name: '蘑菇柔光小台灯', category: 'daily', categoryName: '生活杂货', price: 129, image: 2, tag: '人气好物', short: '为夜晚留一盏柔和的光', description: '圆润的小灯罩和柔和的色调，适合放在床边或书桌上。夜色渐深时，给自己留一处安静的角落。', material: '金属、塑料', size: '约 25 cm 高', color: '暖灰色' },
  { id: 'mug', name: '日常陶瓷马克杯', category: 'drink', categoryName: '杯壶水具', price: 48, image: 3, tag: '精选', short: '清晨的第一杯，慢慢喝', description: '温润的奶白色与简洁的轮廓，让一杯咖啡或热茶都有了舒服的容器。日复一日，都是顺手的好杯子。', material: '陶瓷', size: '约 350 ml', color: '奶白色' },
  { id: 'candle', name: '琥珀香氛蜡烛', category: 'daily', categoryName: '生活杂货', price: 69, image: 4, tag: '生活提案', short: '给一个安静的晚上留香', description: '温暖的琥珀色玻璃，安放一段属于自己的放松时间。点一支蜡烛，读书、听歌，或什么也不做。', material: '玻璃、蜡', size: '约 160 g', color: '琥珀色' },
  { id: 'towel', name: '细条纹棉质毛巾', category: 'daily', categoryName: '生活杂货', price: 39, image: 5, tag: '精选', short: '柔软触感，照顾每一天', description: '干净的浅色调配上细细的绿条纹，简单又耐看。把这份柔软留给每天忙碌之后的自己。', material: '棉', size: '约 35 × 75 cm', color: '米白色' }
];
