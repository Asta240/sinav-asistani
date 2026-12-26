// Kurul 3 – Ürogenital ve Endokrin Sistemler. Her ders ayrı dosya: k3/*.js (biçim: k3/ortak.js). Çıkmışlar: k3/cikmis.json
const {topla}=require('./k3/ortak.js');
module.exports={...topla(['tiroit','pankreas','uriner','tani','enterobacterales','ecoli','enterobacter','campylobacter'].map(x=>require('./k3/'+x+'.js'))),CK:require('./k3/cikmis.json')};
