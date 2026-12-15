const $=id=>document.getElementById(id);
const T="TP. Hồ Chí Minh:105.75,TP. Hà Nội:105,TP. Đà Nẵng:107.75,TP. Hải Phòng:105.75,TP. Cần Thơ:105,TP. Huế:107,An Giang:104.75,Bắc Ninh:107,Cà Mau:104.5,Cao Bằng:105.75,Đắk Lắk:108.5,Điện Biên:103,Đồng Nai:107.75,Đồng Tháp:105,Gia Lai:108.25,Hà Tĩnh:105.5,Hưng Yên:105.5,Khánh Hòa:108.25,Lai Châu:104.75,Lạng Sơn:107.25,Lào Cai:104.75,Lâm Đồng:107.75,Nghệ An:104.75,Ninh Bình:105,Phú Thọ:104.75,Quảng Ngãi:108,Quảng Ninh:107.75,Quảng Trị:106,Sơn La:104,Tây Ninh:105.75,Thái Nguyên:106.5,Thanh Hóa:105,Tuyên Quang:106,Vĩnh Long:105.5".split(",").map(s=>s.split(":"));
function vnProj(){
  const k=+$("ktt").value.replace(",",".");
  if(!(k>=100&&k<=118))return null;
  return `+proj=tmerc +lat_0=0 +lon_0=${k} +k=${$("mui").value} +x_0=500000 +y_0=0 +ellps=WGS84 +towgs84=-191.90441429,-39.30318279,-111.45032835,0.00928836,-0.01975479,0.00427372,0.252906278 +units=m +no_defs`;
}
function initSettings(onChange){
  $("settings").innerHTML='<label for="tinh">Tỉnh, thành (sau sáp nhập)</label><select id="tinh"></select><div class="row"><div><label for="ktt">Kinh tuyến trục (độ)</label><input id="ktt" inputmode="decimal"></div><div><label for="mui">Múi chiếu</label><select id="mui"><option value="0.9999">3°</option><option value="0.9996">6°</option></select></div></div>';
  T.forEach(([n,k])=>$("tinh").add(new Option(n,k)));
  $("tinh").onchange=()=>{$("mui").value="0.9999";$("ktt").value=$("tinh").value;onChange()};
  $("mui").onchange=()=>{const v=+$("ktt").value;$("ktt").value=$("mui").value==="0.9996"?(v<108?105:111):$("tinh").value;onChange()};
  $("ktt").oninput=onChange;
  $("ktt").value=$("tinh").value;
}
