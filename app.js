const destinations = [
  "Chiang Mai", "Chiang Rai", "Pattaya", "Phuket", "Bangkok", "Krabi", "Rayong", "Hua Hin", "Cha-am", "Kanchanaburi", "Koh Samui", "Nakhon Nayok", "Khao Kho", "Khao Yai", "Koh Phi Phi", "Koh Tao", "Koh Phangan", "Koh Lipe", "Koh Chang", "Koh Samet", "Ayutthaya", "Sukhothai", "Koh Larn"
];

const translations = {
  en: {
    "nav.destinations": "Destinations", "nav.packages": "Journeys", "nav.rentals": "Transport", "nav.why": "Why us", "nav.signin": "Sign in", "nav.plan": "Plan my trip",
    "hero.eyebrow": "PRIVATE JOURNEYS · BEAUTIFULLY ARRANGED", "hero.title": '<span class="hero-title-line"><span>Thailand,</span></span> <span class="hero-title-line"><em>tailored to you.</em></span>', "hero.copy": "Plan your hotel, activities, and local rides in Thailand. Choose your dates and see an estimate for your group.", "hero.cta": "Plan my trip", "hero.explore": "Explore travel styles",
    "hero.scenes": "Featured destinations",
    "hero.krabi.name": "Krabi", "hero.krabi.region": "Andaman Coast", "hero.krabi.action": "Plan a trip to Krabi",
    "hero.chiangMai.name": "Chiang Mai", "hero.chiangMai.region": "Northern Thailand", "hero.chiangMai.action": "Plan a trip to Chiang Mai",
    "hero.bangkok.name": "Bangkok", "hero.bangkok.region": "Thailand’s capital", "hero.bangkok.action": "Plan a trip to Bangkok",
    "suitcase.title": "Travel suitcase", "suitcase.storage": "Saved on this device", "suitcase.session": "Saved for this visit",
    "suitcase.packing": "Packing checklist", "suitcase.id": "Passport or ID", "suitcase.documents": "Travel documents", "suitcase.charger": "Phone charger", "suitcase.swimwear": "Swimwear",
    "finder.where": "Where would you like to go?", "finder.style": "Travel style", "finder.build": "Build this trip",
    "dates.title": "Trip dates", "dates.start": "Start date", "dates.end": "End date",
    "intro.eyebrow": "YOUR THAILAND, YOUR RHYTHM", "intro.title": "Thailand at<br>your own pace.", "intro.copy": "We begin when you arrive. Choose the places, pace, hotel, restaurants, and how you move—we arrange the details around you.",
    "benefit.one.title": "Made around you", "benefit.one.copy": "Adjust your days, destinations, dining, and stays before you confirm.", "benefit.two.title": "One seamless arrival", "benefit.two.copy": "From airport welcome to every local transfer, your route is handled.", "benefit.three.title": "Travel your way", "benefit.three.copy": "Choose a private driver or take the wheel with a car or motorcycle.", "benefit.four.title": "Book with confidence", "benefit.four.copy": "Free cancellation, less only any hotel fee that cannot be refunded.",
    "dest.eyebrow": "23 PLACES TO BEGIN", "dest.title": "Find your kind of Thailand.", "dest.all": "All", "dest.city": "Cities", "dest.nature": "Nature", "dest.island": "Islands", "dest.viewall": "View all destinations",
    "dest.search": "Search all 23 destinations",
    "planner.preferences": "Pickup, accessibility & requests", "planner.meals": "Meal planning", "planner.itinerary": "Preview or edit the itinerary", "planner.breakdown": "Price breakdown",
    "planner.itineraryDay": "Day-by-day itinerary", "planner.showDay": "Day to explore", "planner.resetDay": "Reset this day’s stops",
    "rooms.source": "See hotel room details ↗", "rooms.standard": "Standard view", "rooms.city": "City view", "rooms.landscape": "Landscape / garden view", "rooms.mountain": "Mountain view", "rooms.river": "River view", "rooms.sea": "Sea view",
    "confirmation.title": "Test booking complete", "confirmation.copy": "Your checkout preview is complete. No reservation was placed and no card was charged.", "confirmation.done": "Back to exploring",
    "planner.addStops": "Add a stop", "planner.customStop": "Custom place or activity", "planner.stopTime": "Time of day", "planner.addCustom": "Add custom stop",
    "journeys.eyebrow": "SIGNATURE STARTING POINTS", "journeys.title": "Stay for a day.<br>Remember it for years.", "journeys.copy": "Every journey is editable. Swap a place, extend a stay, choose a different table—nothing is fixed until you confirm.",
    "style.title": "Find your travel style", "style.intro": "Choose a destination and style to explore a sample route.",
    "style.slow.title": "Slow & serene", "style.social.title": "Social & vibrant", "style.family.title": "Family explorer", "style.island.title": "Island reset",
    "style.morning": "Morning", "style.afternoon": "Afternoon", "style.evening": "Late afternoon & evening", "style.cta": "Use this route in the planner",
    "style.extras": "Add optional stops", "style.routeNote": "Suggested stops are flexible. Allow time for transfers and check opening hours before traveling.",
    "rental.title": "Compare local transport", "rental.copy": "Choose a destination to compare local models, estimated daily rates, and passenger capacity.", "rental.destination": "Destination",
    "rental.mode": "Transport option", "rental.moto": "Motorcycle", "rental.car": "Self-drive car", "rental.driver": "Car with driver",
    "rental.vehicle": "Vehicle model", "rental.estimate": "Estimated daily rate", "rental.cta": "Use in trip planner",
    "rental.note": "Rates and models are planning examples. Availability and the final price are confirmed for your dates.",
    "promise.eyebrow": "A CLEAR CANCELLATION PROMISE", "promise.title": "Plans can change.<br>Peace of mind shouldn’t.", "promise.copy": "Cancel without a Twar Mal cancellation fee and receive a full refund. If your chosen hotel has a non-refundable policy, only that hotel charge is deducted.", "promise.note": "Your exact hotel conditions are shown before card payment.",
    "final.eyebrow": "YOUR JOURNEY STARTS HERE", "final.title": "Where will Thailand<br><em>take you?</em>", "final.cta": "Start planning"
  },
  th: {
    "nav.destinations": "จุดหมาย", "nav.packages": "แพ็กเกจ", "nav.rentals": "การเดินทาง", "nav.why": "ทำไมต้องเรา", "nav.signin": "เข้าสู่ระบบ", "nav.plan": "วางแผนทริป",
    "hero.eyebrow": "ทริปส่วนตัว · ออกแบบอย่างพิถีพิถัน", "hero.title": '<span class="hero-title-line"><span>เที่ยวเมืองไทย</span></span> <span class="hero-title-line"><em>ในแบบของคุณ</em></span>', "hero.copy": "วางแผนที่พัก กิจกรรม และการเดินทางในไทย เลือกวันที่แล้วดูค่าใช้จ่ายโดยประมาณสำหรับทั้งกลุ่ม", "hero.cta": "วางแผนทริปของฉัน", "hero.explore": "ดูสไตล์การเที่ยว",
    "hero.scenes": "จุดหมายแนะนำ",
    "hero.krabi.name": "กระบี่", "hero.krabi.region": "ชายฝั่งอันดามัน", "hero.krabi.action": "วางแผนทริปกระบี่",
    "hero.chiangMai.name": "เชียงใหม่", "hero.chiangMai.region": "ภาคเหนือของไทย", "hero.chiangMai.action": "วางแผนทริปเชียงใหม่",
    "hero.bangkok.name": "กรุงเทพฯ", "hero.bangkok.region": "เมืองหลวงของไทย", "hero.bangkok.action": "วางแผนทริปกรุงเทพฯ",
    "suitcase.title": "กระเป๋าเดินทาง", "suitcase.storage": "บันทึกในอุปกรณ์นี้", "suitcase.session": "บันทึกสำหรับการเข้าชมครั้งนี้",
    "suitcase.packing": "รายการจัดกระเป๋า", "suitcase.id": "หนังสือเดินทางหรือบัตรประจำตัว", "suitcase.documents": "เอกสารการเดินทาง", "suitcase.charger": "ที่ชาร์จโทรศัพท์", "suitcase.swimwear": "ชุดว่ายน้ำ",
    "finder.where": "อยากไปที่ไหน?", "finder.style": "สไตล์การเที่ยว", "finder.build": "สร้างทริปนี้",
    "dates.title": "วันที่เดินทาง", "dates.start": "วันเริ่มต้น", "dates.end": "วันสิ้นสุด",
    "intro.eyebrow": "เมืองไทยของคุณ จังหวะของคุณ", "intro.title": "เที่ยวเมืองไทย<br>ในจังหวะของคุณ", "intro.copy": "เราเริ่มดูแลตั้งแต่คุณมาถึง เลือกสถานที่ จังหวะ ที่พัก ร้านอาหาร และการเดินทาง แล้วเราจัดรายละเอียดทั้งหมดให้",
    "benefit.one.title": "ออกแบบรอบตัวคุณ", "benefit.one.copy": "ปรับวัน สถานที่ ร้านอาหาร และที่พักได้ก่อนยืนยัน", "benefit.two.title": "เดินทางราบรื่น", "benefit.two.copy": "ตั้งแต่รับที่สนามบินจนถึงทุกการเดินทางในพื้นที่", "benefit.three.title": "เที่ยวในแบบคุณ", "benefit.three.copy": "เลือกรถพร้อมคนขับ หรือขับรถยนต์และมอเตอร์ไซค์เอง", "benefit.four.title": "จองอย่างสบายใจ", "benefit.four.copy": "ยกเลิกฟรี หักเฉพาะค่าโรงแรมที่ไม่สามารถคืนได้",
    "dest.eyebrow": "23 จุดหมายให้เริ่มต้น", "dest.title": "พบเมืองไทยในแบบที่คุณชอบ", "dest.all": "ทั้งหมด", "dest.city": "เมือง", "dest.nature": "ธรรมชาติ", "dest.island": "เกาะ", "dest.viewall": "ดูจุดหมายทั้งหมด",
    "dest.search": "ค้นหาจากจุดหมายทั้ง 23 แห่ง",
    "planner.preferences": "จุดรับ การเข้าถึง และคำขอ", "planner.meals": "วางแผนมื้ออาหาร", "planner.itinerary": "ดูหรือแก้ไขแผนเที่ยว", "planner.breakdown": "รายละเอียดค่าใช้จ่าย",
    "planner.itineraryDay": "แผนเที่ยวรายวัน", "planner.showDay": "เลือกวันที่ต้องการดู", "planner.resetDay": "คืนจุดแวะของวันนี้เป็นค่าแนะนำ",
    "rooms.source": "ดูรายละเอียดห้องพักของโรงแรม ↗", "rooms.standard": "วิวมาตรฐาน", "rooms.city": "วิวเมือง", "rooms.landscape": "วิวทิวทัศน์หรือสวน", "rooms.mountain": "วิวภูเขา", "rooms.river": "วิวแม่น้ำ", "rooms.sea": "วิวทะเล",
    "confirmation.title": "เสร็จสิ้นการจองทดสอบ", "confirmation.copy": "เสร็จสิ้นขั้นตอนทดลองชำระเงินแล้ว ไม่มีการจองจริงหรือเรียกเก็บเงินจากบัตร", "confirmation.done": "กลับไปสำรวจ",
    "planner.addStops": "เพิ่มจุดแวะ", "planner.customStop": "สถานที่หรือกิจกรรมที่กำหนดเอง", "planner.stopTime": "ช่วงเวลา", "planner.addCustom": "เพิ่มจุดแวะที่กำหนดเอง",
    "journeys.eyebrow": "ทริปแนะนำสำหรับเริ่มต้น", "journeys.title": "อยู่เพียงหนึ่งวัน<br>จดจำไปอีกหลายปี", "journeys.copy": "ทุกทริปแก้ไขได้ เปลี่ยนสถานที่ เพิ่มวัน หรือเลือกร้านใหม่ ทุกอย่างยืดหยุ่นจนกว่าคุณจะยืนยัน",
    "style.title": "ค้นหาสไตล์เที่ยวของคุณ", "style.intro": "เลือกจุดหมายและสไตล์เพื่อดูตัวอย่างเส้นทาง",
    "style.slow.title": "สบายและสงบ", "style.social.title": "สนุกและมีสีสัน", "style.family.title": "ครอบครัวนักสำรวจ", "style.island.title": "พักใจบนเกาะ",
    "style.morning": "ช่วงเช้า", "style.afternoon": "ช่วงบ่าย", "style.evening": "ช่วงบ่ายแก่และช่วงเย็น", "style.cta": "ใช้เส้นทางนี้ในแพลนเนอร์",
    "style.extras": "เพิ่มจุดแวะตามต้องการ", "style.routeNote": "ปรับจุดแวะได้ตามสะดวก เผื่อเวลาเดินทางและตรวจสอบเวลาเปิดก่อนออกเดินทาง",
    "rental.title": "เปรียบเทียบการเดินทางในพื้นที่", "rental.copy": "เลือกจุดหมายเพื่อเปรียบเทียบรุ่นรถ ราคาโดยประมาณต่อวัน และจำนวนผู้โดยสาร", "rental.destination": "จุดหมาย",
    "rental.mode": "ตัวเลือกการเดินทาง", "rental.moto": "มอเตอร์ไซค์", "rental.car": "รถยนต์ขับเอง", "rental.driver": "รถพร้อมคนขับ",
    "rental.vehicle": "รุ่นรถ", "rental.estimate": "ราคาประมาณการต่อวัน", "rental.cta": "ใช้ในแพลนเนอร์",
    "rental.note": "ราคาและรุ่นรถเป็นตัวอย่างเพื่อวางแผน จะยืนยันรถว่างและราคาสุดท้ายตามวันที่เดินทาง",
    "promise.eyebrow": "คำสัญญาเรื่องการยกเลิก", "promise.title": "แผนเปลี่ยนได้<br>ความสบายใจไม่ควรเปลี่ยน", "promise.copy": "ยกเลิกได้โดยไม่มีค่าธรรมเนียมจาก Twar Mal และรับเงินคืนเต็มจำนวน หากโรงแรมที่เลือกไม่คืนเงิน จะหักเฉพาะค่าโรงแรมนั้น", "promise.note": "เงื่อนไขโรงแรมจะแสดงชัดเจนก่อนชำระด้วยบัตร",
    "final.eyebrow": "การเดินทางเริ่มที่นี่", "final.title": "เมืองไทยจะพาคุณ<br><em>ไปที่ไหน?</em>", "final.cta": "เริ่มวางแผน"
  }
};

Object.assign(translations.en, {
  "legal.eyebrow": "CLEAR BEFORE YOU CONFIRM",
  "legal.title": "Travel terms,<br><em>in plain language.</em>",
  "legal.intro": "These prototype policies explain what the website estimates, what Twar Mal arranges, and what must be confirmed before a real payment.",
  "legal.pricing.title": "Pricing & confirmation",
  "legal.pricing.copy": "All amounts are planning estimates in THB. A booking exists only after availability, taxes, activity tickets, hotel conditions, vehicle terms, and the final written quotation are confirmed. Restaurant and delivery bills are paid directly and are never part of the website payment.",
  "legal.cancel.title": "Cancellation & refunds",
  "legal.cancel.copy": "Twar Mal does not add a cancellation fee. Refundable amounts return to the original payment method. If a selected hotel, activity, or supplier is non-refundable, only that confirmed non-refundable amount is deducted. Processing time depends on the future payment provider and card issuer.",
  "legal.rental.title": "Vehicle rental terms",
  "legal.rental.copy": "Drivers must meet the confirmed age, licence, identity, deposit, and insurance requirements. Fuel, tolls, parking, ferries, overtime, traffic fines, damage, and late return charges are confirmed before payment. Koh Larn permits motorcycle rental only through this planner.",
  "legal.privacy.title": "Privacy & prototype data",
  "legal.privacy.copy": "This version is a frontend demonstration. Planner details stay in the current browser session and test account names may be stored on this device. Do not enter real passwords or card details. A production privacy notice and secure data controls are required before collecting customer information.",
  "legal.scope.title": "Service scope",
  "legal.scope.copy": "Twar Mal arranges the local itinerary, selected activity allowance, hotel, and local transportation after arrival. Flights and intercity bus or train tickets are not sold here. Travelers remain responsible for passports, visas, travel insurance, personal expenses, and following local laws.",
  "legal.draft": "Policy draft for demonstration and academic review · professional legal review is required before commercial launch."
});

Object.assign(translations.th, {
  "legal.eyebrow": "ชัดเจนก่อนยืนยัน",
  "legal.title": "เงื่อนไขการเดินทาง<br><em>อ่านง่ายและตรงไปตรงมา</em>",
  "legal.intro": "นโยบายต้นแบบนี้อธิบายว่ายอดใดเป็นเพียงประมาณการ Twar Mal จัดอะไรให้ และสิ่งใดต้องยืนยันก่อนชำระเงินจริง",
  "legal.pricing.title": "ราคาและการยืนยัน",
  "legal.pricing.copy": "ยอดทั้งหมดเป็นประมาณการเพื่อวางแผนในสกุลเงินบาท การจองจะเกิดขึ้นเมื่อยืนยันห้องว่าง ภาษี บัตรเข้ากิจกรรม เงื่อนไขโรงแรม เงื่อนไขรถ และใบเสนอราคาฉบับสุดท้ายแล้ว ค่าอาหารและเดลิเวอรีชำระโดยตรงและไม่รวมในการชำระบนเว็บไซต์",
  "legal.cancel.title": "การยกเลิกและคืนเงิน",
  "legal.cancel.copy": "Twar Mal ไม่คิดค่าธรรมเนียมยกเลิก เงินที่คืนได้จะคืนผ่านช่องทางเดิม หากโรงแรม กิจกรรม หรือผู้ให้บริการที่เลือกไม่คืนเงิน จะหักเฉพาะยอดที่ยืนยันว่าไม่สามารถคืนได้ ระยะเวลาคืนเงินขึ้นอยู่กับผู้ให้บริการชำระเงินและธนาคารผู้ออกบัตรในอนาคต",
  "legal.rental.title": "เงื่อนไขการเช่ารถ",
  "legal.rental.copy": "ผู้ขับต้องผ่านข้อกำหนดเรื่องอายุ ใบขับขี่ เอกสารยืนยันตัวตน เงินมัดจำ และประกันภัย ค่าเชื้อเพลิง ทางด่วน ที่จอดรถ เรือเฟอร์รี ล่วงเวลา ค่าปรับ ความเสียหาย และคืนรถล่าช้าจะยืนยันก่อนชำระเงิน สำหรับเกาะล้าน ระบบนี้ให้เช่าได้เฉพาะมอเตอร์ไซค์",
  "legal.privacy.title": "ความเป็นส่วนตัวและข้อมูลต้นแบบ",
  "legal.privacy.copy": "เวอร์ชันนี้เป็นตัวอย่างฝั่งหน้าเว็บ รายละเอียดในแพลนเนอร์อยู่ในเซสชันเบราว์เซอร์ และชื่อบัญชีทดลองอาจบันทึกไว้ในอุปกรณ์นี้ ห้ามใช้รหัสผ่านหรือข้อมูลบัตรจริง ก่อนเก็บข้อมูลลูกค้าต้องมีประกาศความเป็นส่วนตัวและระบบรักษาความปลอดภัยสำหรับใช้งานจริง",
  "legal.scope.title": "ขอบเขตบริการ",
  "legal.scope.copy": "Twar Mal จัดแผนเที่ยว งบกิจกรรมที่เลือก โรงแรม และการเดินทางในพื้นที่หลังลูกค้ามาถึง เราไม่ขายตั๋วเครื่องบิน รถโดยสารระหว่างเมือง หรือตั๋วรถไฟ ผู้เดินทางรับผิดชอบหนังสือเดินทาง วีซ่า ประกันการเดินทาง ค่าใช้จ่ายส่วนตัว และการปฏิบัติตามกฎหมายท้องถิ่น",
  "legal.draft": "ร่างนโยบายสำหรับการสาธิตและการประเมินทางวิชาการ · ต้องผ่านการตรวจสอบทางกฎหมายก่อนเปิดให้บริการเชิงพาณิชย์"
});


const hotelProfiles = {
  chiangMai: { budget: { range: "฿700–฿1,200", rates: [850, 1100] }, mid: { range: "฿1,300–฿2,500", rates: [1600, 2300] }, premium: { range: "From ฿2,500", rates: [3500, 6500] } },
  northern: { budget: { range: "฿700–฿1,300", rates: [800, 1150] }, mid: { range: "฿1,400–฿2,800", rates: [1700, 2400] }, premium: { range: "From ฿3,000", rates: [3800, 6000] } },
  bangkok: { budget: { range: "฿1,200–฿2,500", rates: [1400, 2100] }, mid: { range: "฿3,000–฿7,000", rates: [3400, 5200] }, premium: { range: "From ฿8,000", rates: [8500, 12000] } },
  pattaya: { budget: { range: "฿900–฿1,800", rates: [1000, 1500] }, mid: { range: "฿1,800–฿3,500", rates: [2100, 3000] }, premium: { range: "From ฿4,000", rates: [4800, 7500] } },
  phuket: { budget: { range: "฿1,200–฿2,500", rates: [1500, 2200] }, mid: { range: "฿2,800–฿6,000", rates: [3400, 5200] }, premium: { range: "From ฿6,500", rates: [7500, 12000] } },
  krabi: { budget: { range: "฿900–฿1,900", rates: [1100, 1650] }, mid: { range: "฿2,000–฿4,500", rates: [2400, 3800] }, premium: { range: "From ฿5,000", rates: [5800, 9000] } },
  coast: { budget: { range: "฿800–฿1,700", rates: [950, 1450] }, mid: { range: "฿1,800–฿3,800", rates: [2200, 3300] }, premium: { range: "From ฿4,500", rates: [5200, 8500] } },
  island: { budget: { range: "฿1,000–฿2,600", rates: [1300, 2200] }, mid: { range: "฿2,800–฿6,000", rates: [3300, 5200] }, premium: { range: "From ฿6,500", rates: [7200, 11000] } },
  nature: { budget: { range: "฿700–฿1,400", rates: [850, 1200] }, mid: { range: "฿1,400–฿3,000", rates: [1700, 2600] }, premium: { range: "From ฿3,200", rates: [3800, 6500] } },
  heritage: { budget: { range: "฿700–฿1,300", rates: [800, 1150] }, mid: { range: "฿1,400–฿2,800", rates: [1650, 2400] }, premium: { range: "From ฿3,000", rates: [3400, 5200] } },
  kohLarn: { budget: { range: "฿900–฿1,500", rates: [1000, 1350] }, mid: { range: "฿1,600–฿2,800", rates: [1900, 2500] }, premium: { range: "From ฿3,200", rates: [3800, 5200] } }
};

const hotelCatalog = {
  "Chiang Mai": { profile: "chiangMai", budget: ["Hop Inn Chiang Mai Airport", "B2 Chiang Mai Boutique"], mid: ["Sabai Sabai Chiang Mai Hotel", "De Lanna Hotel"], premium: ["Raya Heritage", "Anantara Chiang Mai Resort"] },
  "Chiang Rai": { profile: "northern", budget: ["Hop Inn Chiang Rai", "B2 Chiang Rai Boutique & Budget"], mid: ["The Heritage Chiang Rai Hotel", "Laluna Hotel & Resort"], premium: ["Le Méridien Chiang Rai Resort", "The Riverie by Katathani"] },
  Pattaya: { profile: "pattaya", budget: ["Red Planet Pattaya", "ibis Pattaya"], mid: ["Hotel Amber Pattaya", "Centara Life Avenue Hotel Pattaya"], premium: ["Andaz Pattaya Jomtien Beach", "MASON Pattaya"] },
  Phuket: { profile: "phuket", budget: ["Lub d Phuket Patong", "The Crib Patong"], mid: ["Deevana Plaza Phuket Patong", "Sugar Marina Resort"], premium: ["The Nai Harn Phuket", "The Slate"] },
  Bangkok: { profile: "bangkok", budget: ["ibis Bangkok Siam", "Rambuttri Village Inn & Plaza"], mid: ["The Quarter Ari by UHG", "Centara Watergate Pavilion Hotel"], premium: ["The Okura Prestige Bangkok", "Mandarin Oriental Bangkok"] },
  Krabi: { profile: "krabi", budget: ["ibis Styles Krabi Ao Nang", "Wake Up Aonang Hotel"], mid: ["Holiday Inn Resort Krabi Ao Nang Beach", "Aonang Villa Resort"], premium: ["Rayavadee", "Banyan Tree Krabi"] },
  Rayong: { profile: "coast", budget: ["Hop Inn Rayong", "PLAAI Plus Hotel Rayong"], mid: ["Holiday Inn & Suites Rayong City Centre", "Novotel Rayong Star Convention Centre"], premium: ["Rayong Marriott Resort & Spa", "Le Vimarn Cottages & Spa"] },
  "Hua Hin": { profile: "coast", budget: ["ibis Hua Hin", "Hua Hin Terminal"], mid: ["Amari Hua Hin", "G Hua Hin Resort & Mall"], premium: ["Anantara Hua Hin Resort", "Chiva-Som Hua Hin"] },
  "Cha-am": { profile: "coast", budget: ["Cha Am My House", "The Beach Cha Am Guest House"], mid: ["Centara Life Cha-Am Beach Resort", "FuramaXclusive Sandara Hua Hin"], premium: ["SO/ Sofitel Hua Hin", "Dusit Thani Hua Hin"] },
  Kanchanaburi: { profile: "nature", budget: ["Hop Inn Kanchanaburi", "Pongphen Guesthouse"], mid: ["Natee The Riverfront Hotel", "U Inchantree Kanchanaburi"], premium: ["The FloatHouse River Kwai", "Dheva Mantra Resort"] },
  "Koh Samui": { profile: "island", budget: ["Lub d Koh Samui Chaweng Beach", "Samui Verticolor"], mid: ["Outrigger Koh Samui Beach Resort", "Chaweng Regent Beach Resort"], premium: ["SALA Samui Choengmon Beach Resort", "Cape Fahn Hotel"] },
  "Nakhon Nayok": { profile: "nature", budget: ["Field Town Apartment", "Baan Suan Khun Yaiy"], mid: ["At Rice Resort", "Villa Panalai"], premium: ["The Forest Home Resort", "Royal Hills Golf Resort & Spa"] },
  "Khao Kho": { profile: "nature", budget: ["Khao Kho Overview Resort", "Phukaew Resort"], mid: ["Pino Latte Resort & Hotel", "Krin Resort"], premium: ["The Blue Sky Resort Khao Kho", "Sirinati Khao Kho"] },
  "Khao Yai": { profile: "nature", budget: ["Pakchong Phubade Hotel", "Khao Yai Garden Lodge"], mid: ["dusitD2 Khao Yai", "Botanica Khao Yai"], premium: ["InterContinental Khao Yai Resort", "Mövenpick Resort Khao Yai"] },
  "Koh Phi Phi": { profile: "island", budget: ["Ibiza House Phi Phi", "Coco's Guesthouse"], mid: ["Phi Phi CoCo Beach Resort", "Phi Phi Cliff Beach Resort"], premium: ["SAii Phi Phi Island Village", "Zeavola Resort"] },
  "Koh Tao": { profile: "island", budget: ["Sairee Cottage Resort", "Good Dream Hotel"], mid: ["Ban's Diving Resort", "Koh Tao Cabana"], premium: ["Cape Shark Villas", "Jamahkiri Dive Resort & Spa"] },
  "Koh Phangan": { profile: "island", budget: ["Shiralea Backpackers Resort", "Phanganist Hostel"], mid: ["Phangan Bayshore Resort", "Summer Luxury Beach Resort"], premium: ["Anantara Rasananda Koh Phangan Villas", "Santhiya Koh Phangan Resort & Spa"] },
  "Koh Lipe": { profile: "island", budget: ["The Reef Hotel", "Bloom Cafe & Hostel"], mid: ["Akira Lipe Resort", "Idyllic Concept Resort"], premium: ["Irene Pool Villa Resort", "Serendipity Beach Resort"] },
  "Koh Chang": { profile: "island", budget: ["Pajamas Koh Chang", "Nature Beach Resort"], mid: ["KC Grande Resort Koh Chang", "Awa Resort Koh Chang"], premium: ["The Retreat Koh Chang", "GajaPuri Resort Koh Chang"] },
  "Koh Samet": { profile: "island", budget: ["Samed Green Inn", "Runa Runa Best Guesthouse"], mid: ["Sai Kaew Beach Resort", "Ao Prao Resort"], premium: ["Paradee", "Le Vimarn Cottages & Spa"] },
  Ayutthaya: { profile: "heritage", budget: ["Hop Inn Ayutthaya", "Baan Luang Harn"], mid: ["Sala Ayutthaya", "Centara Ayutthaya"], premium: ["Baan Pomphet", "Kantary Hotel Ayutthaya"] },
  Sukhothai: { profile: "heritage", budget: ["TR Guesthouse", "OldTown Boutique House"], mid: ["Legendha Sukhothai", "Thai Thai Sukhothai Resort"], premium: ["Sriwilai Sukhothai", "Sukhothai Treasure Resort & Spa"] },
  "Koh Larn": { profile: "kohLarn", budget: ["Lareena Resort Koh Larn Pattaya", "Chill Days @ Koh Larn"], mid: ["Suntosa Resort", "Samanta by the Sea"], premium: ["Myth Koh Larn Resort", "Rocco Villa Koh Larn"] }
};

const hotelCatalogAdditions = {
  "Chiang Mai": { budget: "The51Hometel", mid: "U Nimman Chiang Mai", premium: "137 Pillars House Chiang Mai" },
  "Chiang Rai": { budget: "Work Den Chiangrai", mid: "Mora Boutique Hotel", premium: "Anantara Golden Triangle Elephant Camp & Resort" },
  Pattaya: { budget: "Travelodge Pattaya", mid: "OZO North Pattaya", premium: "Cape Dara Resort" },
  Phuket: { budget: "The Memory at On On Hotel", mid: "Courtyard by Marriott Phuket Patong Beach Resort", premium: "Rosewood Phuket" },
  Bangkok: { budget: "The Yard Bangkok", mid: "Amara Bangkok", premium: "Capella Bangkok" },
  Krabi: { budget: "Aonang Buri Resort", mid: "Panan Krabi Resort", premium: "Phulay Bay, a Ritz-Carlton Reserve" },
  Rayong: { budget: "Golden City Rayong Hotel", mid: "Kantary Bay Hotel Rayong", premium: "Aksorn Rayong, The Vitality Collection" },
  "Hua Hin": { budget: "Hop Inn Hua Hin", mid: "The Standard, Hua Hin", premium: "V Villas Hua Hin" },
  "Cha-am": { budget: "I Calm Resort Cha Am", mid: "Veranda Resort & Villas Hua Hin Cha Am", premium: "Baba Beach Club Hua Hin" },
  Kanchanaburi: { budget: "River Kwai Hotel", mid: "Princess River Kwai Hotel", premium: "Cross River Kwai" },
  "Koh Samui": { budget: "Chaweng Budget Hotel", mid: "Karma Resort", premium: "Four Seasons Resort Koh Samui" },
  "Nakhon Nayok": { budget: "Loft Village Nakhon Nayok", mid: "Rabiangprai Valley", premium: "Reindeer Park Resort" },
  "Khao Kho": { budget: "Imperial Phukaew Hill Resort", mid: "Mossview Resort", premium: "The Sense Resort Khao Kho" },
  "Khao Yai": { budget: "The One House Resort Pak Chong", mid: "Thames Valley Khao Yai", premium: "Kirimaya Golf Resort Spa" },
  "Koh Phi Phi": { budget: "PP Insula", mid: "Phi Phi Holiday Resort", premium: "Villa 360 Resort & Spa" },
  "Koh Tao": { budget: "Sunrise Koh Tao", mid: "Simple Life Cliff View Resort", premium: "The Tarna Align Resort" },
  "Koh Phangan": { budget: "First and Frang Hotel", mid: "Buri Rasa Village Phangan", premium: "Kupu Kupu Phangan Beach Villas & Spa" },
  "Koh Lipe": { budget: "Family Song Koh Lipe", mid: "Mali Resort Pattaya Beach", premium: "Ten Moons Lipe Resort" },
  "Koh Chang": { budget: "TP Hut Bungalows", mid: "The Dewa Koh Chang", premium: "Santhiya Tree Koh Chang Resort" },
  "Koh Samet": { budget: "Sky Cottage", mid: "Samed Villa Resort", premium: "Samed Tamarind Beach Resort" },
  Ayutthaya: { budget: "Niwas Ayutthaya", mid: "Classic Kameo Hotel Ayutthaya", premium: "Sala Bang Pa-In" },
  Sukhothai: { budget: "Blue House Sukhothai", mid: "Le Charme Sukhothai Historical Park", premium: "Ananda Museum Gallery Hotel" },
  "Koh Larn": { budget: "Baan I Taley On Sea", mid: "The Castello Resort", premium: "Tawaen Beach Resort" }
};

Object.entries(hotelCatalogAdditions).forEach(([destination, tiers]) => {
  Object.entries(tiers).forEach(([tier, name]) => hotelCatalog[destination][tier].push(name));
});

Object.values(hotelProfiles).forEach((profile) => {
  Object.values(profile).forEach((tier) => {
    const [low, high] = tier.rates;
    tier.rates.push(Math.round(((low + high) / 2) / 50) * 50);
  });
});

hotelCatalog.Phuket.budget.push("ibis Styles Phuket Bangtao");
hotelProfiles.phuket.budget.rates.push(2050);

// Special views are planning options based on published hotel room descriptions.
const hotelRoomViews = {
  "The Okura Prestige Bangkok": { views: ["city"], source: "https://www.okurabangkok.com/accommodation/deluxe" },
  "Mandarin Oriental Bangkok": { views: ["city", "river"], source: "https://www.mandarinoriental.com/en/bangkok/chao-phraya-river/stay/deluxe-premier-room" },
  "ibis Bangkok Siam": { views: ["city"], source: "https://all.accor.com/hotel/8016/index.en.shtml" },
  "Raya Heritage": { views: ["landscape", "river"], source: "https://www.rayaheritage.com/en/pdf/Raya%20Heritage%20Brochure%202018_CHI.pdf" },
  "Anantara Chiang Mai Resort": { views: ["river"], source: "https://www.anantara.com/en/chiang-mai/rooms/lanna-riverfront-suite" },
  "Le Méridien Chiang Rai Resort": { views: ["landscape", "river"], source: "https://www.marriott.com/en-us/hotels/ceimd-le-meridien-chiang-rai-resort-thailand/rooms/" },
  "Anantara Golden Triangle Elephant Camp & Resort": { views: ["landscape"], source: "https://www.anantara.com/en/golden-triangle-chiang-rai/rooms/deluxe-three-country-view-room" },
  "Andaz Pattaya Jomtien Beach": { views: ["landscape", "sea"], source: "https://www.hyatt.com/andaz/en-US/utpaz-hyatt-andaz-pattaya-jomtien-beach/rooms" },
  "Cape Dara Resort": { views: ["sea"], source: "https://capedarapattaya.com/accommodation/dara-deluxe-room/" },
  "ibis Styles Phuket Bangtao": { views: ["city", "landscape"], source: "https://all.accor.com/hotel/C2H9/index.en.shtml" },
  "The Nai Harn Phuket": { views: ["mountain", "sea"], source: "https://www.thenaiharn.com/accommodation/" },
  "Rosewood Phuket": { views: ["sea"], source: "https://www.rosewoodhotels.com/en/phuket/accommodation" },
  "Banyan Tree Krabi": { views: ["landscape", "sea"], source: "https://www.banyantree.com/thailand/krabi/accommodation" },
  "Rayong Marriott Resort & Spa": { views: ["mountain", "sea"], source: "https://www.marriott.com/en-us/hotels/bkkrr-rayong-marriott-resort-and-spa/photos/" },
  "Anantara Hua Hin Resort": { views: ["landscape", "sea"], source: "https://www.anantara.com/en/hua-hin/rooms" },
  "The Standard, Hua Hin": { views: ["landscape"], source: "https://www.hyatt.com/the-standard/en-US/huash-the-standard-hua-hin/rooms" },
  "Veranda Resort & Villas Hua Hin Cha Am": { views: ["sea"], source: "https://www.verandaresort.com/huahin-chaam/accommodation/veranda-at-sea-view-hotel/" },
  "The FloatHouse River Kwai": { views: ["river"], source: "https://www.thefloathouseriverkwai.com/accommodation/panoramic-floating-villa/" },
  "Four Seasons Resort Koh Samui": { views: ["sea"], source: "https://www.fourseasons.com/kohsamui/accommodations/" },
  "Royal Hills Golf Resort & Spa": { views: ["landscape", "mountain"], source: "https://www.royalhillsresort.com/en/stay.html" },
  "Pino Latte Resort & Hotel": { views: ["mountain"], source: "https://www.pinolatte.com/" },
  "The Blue Sky Resort Khao Kho": { views: ["landscape"], source: "https://www.theblueskyresort.com/khaokho/en/room/" },
  "InterContinental Khao Yai Resort": { views: ["landscape"], source: "https://www.ihg.com/intercontinental/hotels/us/en/khao-yai/bkksw/hoteldetail/rooms" },
  "SAii Phi Phi Island Village": { views: ["landscape", "sea"], source: "https://www.saiihotels.com/phiphiisland-village/accommodation/deluxe-garden-bungalow/" },
  "Anantara Rasananda Koh Phangan Villas": { views: ["sea"], source: "https://www.anantara.com/en/rasananda-koh-phangan/rooms/ocean-pool-suite" },
  "KC Grande Resort Koh Chang": { views: ["sea"], source: "https://www.kckohchang.com/accommodations" },
  "Cape Shark Villas": { views: ["sea"], source: "https://www.capesharkvillas.com/pool-villas" },
  "Ten Moons Lipe Resort": { views: ["sea"], source: "https://www.tenmoonsliperesort.com/accommodation/beachfront-bungalow/" },
  "Ao Prao Resort": { views: ["sea"], source: "https://www.aopraoresort.com/stay/" },
  "Sala Ayutthaya": { views: ["river"], source: "https://www.salahospitality.com/ayutthaya/rooms/deluxe-river-view/" },
  "Sriwilai Sukhothai": { views: ["landscape"], source: "https://new.sriwilaisukhothai.com/rooms/deluxe" },
  "Suntosa Resort": { views: ["sea"], source: "https://www.suntosaresort.com/" }
};

function roomViewsFor(hotelName) {
  return ["standard", ...(hotelRoomViews[hotelName]?.views || [])];
}

const vehicleCatalog = {
  moto: [
    { type: "Scooter", brand: "Honda", model: "Scoopy", year: 2023, rate: 200, capacity: 2 },
    { type: "Scooter", brand: "Honda", model: "Click 125", year: 2025, rate: 250, capacity: 2 },
    { type: "Scooter", brand: "Yamaha", model: "Fazzio", year: 2024, rate: 250, capacity: 2 },
    { type: "Sport scooter", brand: "Honda", model: "Click 160", year: 2025, rate: 350, capacity: 2 },
    { type: "Sport scooter", brand: "Honda", model: "PCX 160", year: 2025, rate: 450, capacity: 2 },
    { type: "Touring scooter", brand: "Yamaha", model: "NMAX 155", year: 2024, rate: 450, capacity: 2 },
    { type: "Touring scooter", brand: "Honda", model: "ADV 160", year: 2025, rate: 500, capacity: 2 },
    { type: "Touring", brand: "Yamaha", model: "XMAX 300", year: 2025, rate: 800, capacity: 2 },
    { type: "Touring", brand: "Honda", model: "Forza 350", year: 2025, rate: 800, capacity: 2 },
    { type: "Touring", brand: "Honda", model: "ADV 350", year: 2025, rate: 900, capacity: 2 }
  ],
  car: [
    { type: "Sedan", brand: "Toyota", model: "Yaris Ativ", year: 2022, rate: 800, capacity: 4 },
    { type: "Sedan", brand: "Honda", model: "City", year: 2023, rate: 1000, capacity: 4 },
    { type: "Sedan", brand: "Toyota", model: "Corolla Altis", year: 2024, rate: 1100, capacity: 4 },
    { type: "Sedan", brand: "Honda", model: "Civic", year: 2024, rate: 1300, capacity: 4 },
    { type: "7-seater", brand: "Mitsubishi", model: "Xpander", year: 2024, rate: 1500, capacity: 7 },
    { type: "7-seater", brand: "Toyota", model: "Fortuner", year: 2024, rate: 1900, capacity: 7 },
    { type: "Van", brand: "Toyota", model: "Commuter", year: 2023, rate: 2200, capacity: 10 },
    { type: "Van", brand: "Hyundai", model: "H-1", year: 2023, rate: 2400, capacity: 10 },
    { type: "Pickup", brand: "Isuzu", model: "D-Max", year: 2023, rate: 1300, capacity: 5 },
    { type: "Pickup", brand: "Toyota", model: "Hilux Revo", year: 2024, rate: 1400, capacity: 5 },
    { type: "Premium", brand: "BMW", model: "X1", year: 2024, rate: 2600, capacity: 4 },
    { type: "Premium", brand: "BMW", model: "5 Series", year: 2023, rate: 3500, capacity: 4 },
    { type: "Premium", brand: "Mercedes-Benz", model: "E-Class", year: 2024, rate: 3800, capacity: 4 }
  ],
  driver: [
    { type: "Sedan", brand: "Toyota", model: "Yaris Ativ + driver", year: 2022, rate: 1700, capacity: 4 },
    { type: "Sedan", brand: "Honda", model: "City + driver", year: 2023, rate: 1900, capacity: 4 },
    { type: "Sedan", brand: "Toyota", model: "Camry + driver", year: 2023, rate: 2200, capacity: 4 },
    { type: "7-seater", brand: "Toyota", model: "Fortuner + driver", year: 2022, rate: 2500, capacity: 7 },
    { type: "7-seater", brand: "Mitsubishi", model: "Pajero Sport + driver", year: 2024, rate: 2700, capacity: 7 },
    { type: "Van", brand: "Toyota", model: "Commuter + driver", year: 2023, rate: 2800, capacity: 10 },
    { type: "Van", brand: "Hyundai", model: "H-1 + driver", year: 2023, rate: 3000, capacity: 10 },
    { type: "Premium", brand: "Mercedes-Benz", model: "E-Class + driver", year: 2023, rate: 4500, capacity: 4 },
    { type: "Premium", brand: "Toyota", model: "Alphard + driver", year: 2024, rate: 5500, capacity: 7 }
  ]
};

const transportFleets = {
  metro: {
    moto: ["Scoopy", "Click 125", "Fazzio", "PCX 160", "NMAX 155", "Forza 350"],
    car: ["Yaris Ativ", "City", "Corolla Altis", "Civic", "Xpander", "Commuter", "X1", "5 Series", "E-Class"],
    driver: ["Yaris Ativ + driver", "City + driver", "Camry + driver", "Commuter + driver", "H-1 + driver", "E-Class + driver", "Alphard + driver"]
  },
  northern: {
    moto: ["Fazzio", "Click 125", "Click 160", "NMAX 155", "ADV 160", "XMAX 300"],
    car: ["Yaris Ativ", "City", "Corolla Altis", "Xpander", "Fortuner", "Commuter", "D-Max", "Hilux Revo"],
    driver: ["Yaris Ativ + driver", "City + driver", "Fortuner + driver", "Pajero Sport + driver", "Commuter + driver"]
  },
  highlands: {
    moto: ["Click 125", "Click 160", "ADV 160", "NMAX 155", "ADV 350"],
    car: ["City", "Xpander", "Fortuner", "D-Max", "Hilux Revo", "Commuter"],
    driver: ["City + driver", "Fortuner + driver", "Pajero Sport + driver", "Commuter + driver", "H-1 + driver"]
  },
  coast: {
    moto: ["Scoopy", "Fazzio", "Click 160", "PCX 160", "NMAX 155", "ADV 160"],
    car: ["Yaris Ativ", "City", "Civic", "Xpander", "Fortuner", "H-1", "X1"],
    driver: ["Yaris Ativ + driver", "Camry + driver", "Fortuner + driver", "H-1 + driver", "Alphard + driver"]
  },
  resort: {
    moto: ["Click 125", "Fazzio", "Click 160", "PCX 160", "ADV 160", "Forza 350"],
    car: ["Yaris Ativ", "Corolla Altis", "Xpander", "Fortuner", "Commuter", "H-1", "E-Class"],
    driver: ["Yaris Ativ + driver", "Camry + driver", "Pajero Sport + driver", "Commuter + driver", "Alphard + driver"]
  },
  heritage: {
    moto: ["Scoopy", "Click 125", "Fazzio", "Click 160", "PCX 160"],
    car: ["Yaris Ativ", "City", "Corolla Altis", "Xpander", "Commuter", "D-Max"],
    driver: ["Yaris Ativ + driver", "City + driver", "Camry + driver", "Commuter + driver"]
  },
  islandRoads: {
    moto: ["Click 125", "Click 160", "NMAX 155", "ADV 160", "XMAX 300"],
    car: ["Yaris Ativ", "Xpander", "Fortuner", "D-Max", "Hilux Revo"],
    driver: ["Yaris Ativ + driver", "Fortuner + driver", "Pajero Sport + driver", "H-1 + driver"]
  },
  scooters: {
    moto: ["Scoopy", "Click 125", "Click 160", "PCX 160", "ADV 160"]
  },
  noRentals: {}
};

// Daily adjustments to model base rates in THB. Missing fleet modes are not offered.
const destinationTransport = {
  Bangkok: { fleet: "metro", dailyAdjustment: { moto: 0, car: 0, driver: 0 } },
  "Chiang Mai": { fleet: "northern", dailyAdjustment: { moto: -20, car: 50, driver: 100 } },
  "Chiang Rai": { fleet: "heritage", dailyAdjustment: { moto: 10, car: 75, driver: 150 }, extra: { moto: "NMAX 155", car: "Fortuner", driver: "Fortuner + driver" } },
  Pattaya: { fleet: "coast", dailyAdjustment: { moto: 40, car: 100, driver: 200 } },
  Phuket: { fleet: "resort", dailyAdjustment: { moto: 60, car: 300, driver: 450 } },
  Krabi: { fleet: "coast", dailyAdjustment: { moto: 60, car: 225, driver: 325 }, extra: { moto: "Click 125", car: "Commuter", driver: "Commuter + driver" } },
  Rayong: { fleet: "heritage", dailyAdjustment: { moto: 30, car: 125, driver: 175 }, extra: { moto: "ADV 160", car: "Hilux Revo", driver: "Pajero Sport + driver" } },
  "Hua Hin": { fleet: "coast", dailyAdjustment: { moto: 20, car: 150, driver: 225 }, extra: { moto: "Forza 350", car: "Corolla Altis", driver: "City + driver" } },
  "Cha-am": { fleet: "heritage", dailyAdjustment: { moto: 0, car: 100, driver: 125 }, extra: { moto: "PCX 160", car: "H-1", driver: "H-1 + driver" } },
  Kanchanaburi: { fleet: "northern", dailyAdjustment: { moto: -30, car: 100, driver: 175 }, extra: { moto: "PCX 160", car: "H-1", driver: "H-1 + driver" } },
  "Koh Samui": { fleet: "resort", dailyAdjustment: { moto: 100, car: 375, driver: 550 }, extra: { moto: "NMAX 155", car: "Civic", driver: "H-1 + driver" } },
  "Nakhon Nayok": { fleet: "highlands", dailyAdjustment: { moto: 0, car: 25, driver: 75 }, extra: { moto: "Scoopy", car: "Yaris Ativ", driver: "Camry + driver" } },
  "Khao Kho": { fleet: "highlands", dailyAdjustment: { moto: 45, car: 140, driver: 280 }, extra: { moto: "XMAX 300", car: "H-1", driver: "Alphard + driver" } },
  "Khao Yai": { fleet: "highlands", dailyAdjustment: { moto: 60, car: 175, driver: 300 } },
  "Koh Phi Phi": { fleet: "noRentals", dailyAdjustment: {} },
  "Koh Tao": { fleet: "scooters", dailyAdjustment: { moto: 80 }, extra: { moto: "NMAX 155" } },
  "Koh Phangan": { fleet: "islandRoads", dailyAdjustment: { moto: 40, car: 325, driver: 400 } },
  "Koh Lipe": { fleet: "noRentals", dailyAdjustment: {} },
  "Koh Chang": { fleet: "islandRoads", dailyAdjustment: { moto: 20, car: 275, driver: 350 }, extra: { moto: "PCX 160", car: "Commuter", driver: "Commuter + driver" } },
  "Koh Samet": { fleet: "scooters", dailyAdjustment: { moto: 50 }, extra: { moto: "Forza 350" } },
  Ayutthaya: { fleet: "heritage", dailyAdjustment: { moto: 15, car: 40, driver: 50 }, extra: { moto: "XMAX 300", car: "Civic", driver: "E-Class + driver" } },
  Sukhothai: { fleet: "heritage", dailyAdjustment: { moto: 5, car: 90, driver: 110 }, extra: { moto: "Forza 350", car: "X1", driver: "Alphard + driver" } },
  "Koh Larn": { fleet: "scooters", dailyAdjustment: { moto: 0 } }
};

const vehiclesByDestination = Object.fromEntries(destinations.map((destination) => {
  const { fleet, dailyAdjustment, extra = {} } = destinationTransport[destination];
  const regionalVehicles = Object.entries(vehicleCatalog).map(([mode, vehicles]) => {
    const models = transportFleets[fleet][mode] || [];
    const available = vehicles
      .filter((vehicle) => models.includes(vehicle.model) || vehicle.model === extra[mode])
      .map((vehicle) => ({ ...vehicle, rate: vehicle.rate + dailyAdjustment[mode] }))
      .sort((first, second) => first.rate - second.rate);
    return [mode, available];
  });
  return [destination, Object.fromEntries(regionalVehicles)];
}));

function vehiclesFor(destination, mode) {
  return vehiclesByDestination[destination]?.[mode] || [];
}

const pricing = {
  tiers: {
    budget: { label: "Budget Friendly", perGuestDay: 900, activityPerGuestDay: 250 },
    mid: { label: "Mid-range", perGuestDay: 1450, activityPerGuestDay: 450 },
    premium: { label: "Premium", perGuestDay: 2650, activityPerGuestDay: 850 }
  },
  roomCategoryMultipliers: { normal: 1, family: 1.6, presidential: 4 },
  roomViewMultipliers: { standard: 1, city: 1.05, landscape: 1.1, mountain: 1.15, river: 1.15, sea: 1.25 }
};

const budgetProfiles = {
  budget: {
    label: "Budget-smart match",
    tier: "budget",
    mealPerGuestDay: 450,
    mealTitle: "Hotel breakfast + local favorites",
    mealPreference: "Local favorites & hidden gems",
    mealOptions: "Hotel breakfast, local favorites, halal-friendly, or vegetarian-friendly places"
  },
  mid: {
    label: "Balanced match",
    tier: "mid",
    mealPerGuestDay: 800,
    mealTitle: "Local favorites + one special meal",
    mealPreference: "Surprise me",
    mealOptions: "Hotel breakfast, local favorites, surprise-me picks, or one special restaurant"
  },
  premium: {
    label: "Premium match",
    tier: "premium",
    mealPerGuestDay: 1500,
    mealTitle: "Curated and high-end dining",
    mealPreference: "High-end restaurant",
    mealOptions: "Hotel breakfast, curated local dining, high-end restaurants, or chef-led experiences"
  }
};

function chargedHotelNights(days) {
  return Math.max(1, days - 1);
}

function roundedHundred(amount) {
  return Math.round(amount / 100) * 100;
}

function roomCapacity(category) {
  return category === "family" || category === "presidential" ? 4 : 2;
}

function requiredRoomCount(category, travelers) {
  return Math.max(1, Math.ceil(travelers / roomCapacity(category)));
}

function requiredVehicleCount(vehicle, travelers) {
  return vehicle ? Math.max(1, Math.ceil(travelers / vehicle.capacity)) : 0;
}

function allowedBudgetOverage(maximum) {
  return Math.min(2500, Math.max(100, roundedHundred(maximum * 0.06)));
}

function travelerPartyTotal(adults, children, seniors) {
  return Math.max(1, Math.round(Number(adults || 1)))
    + Math.max(0, Math.round(Number(children || 0)))
    + Math.max(0, Math.round(Number(seniors || 0)));
}

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const plannerModal = qs("#planner-modal");
const accountModal = qs("#account-modal");
const plannerForm = qs("#planner-form");
const bookingReview = qs(".booking-review");
const destinationSelect = qs("#planner-destination");
const plannerStyle = qs("#planner-style");
const itineraryDayPicker = qs("#itinerary-day-picker");
const quickDestinationSelect = qs("#quick-destination");
const quickDates = { start: qs("#quick-start-date"), end: qs("#quick-end-date"), status: qs("#quick-date-status") };
const plannerDates = { start: qs("#start-date"), end: qs("#end-date"), status: qs("#planner-date-status") };
const travelerInput = qs("#traveler-count");
const adultInput = qs("#adult-count");
const childInput = qs("#child-count");
const seniorInput = qs("#senior-count");
const accessibilityLevelSelect = qs("#accessibility-level");
const accessibilityNotesInput = qs("#accessibility-notes");
const hotelSelect = qs("#hotel-choice");
const roomCategorySelect = qs("#room-category");
const roomViewSelect = qs("#room-view");
const bedTypeSelect = qs("#bed-type");
const roomCountInput = qs("#room-count");
const transportSelect = qs("#transport-choice");
const vehicleTypeSelect = qs("#vehicle-type");
const vehicleModelSelect = qs("#vehicle-model");
const vehicleCountInput = qs("#vehicle-count");
const tripBudgetMinInput = qs("#trip-budget-min");
const tripBudgetMaxInput = qs("#trip-budget-max");
const mealBudgetMinInput = qs("#meal-budget-min");
const mealBudgetMaxInput = qs("#meal-budget-max");
const fineDiningInput = qs("#meal-fine-dining");
const tierInputs = qsa('[name="plan-tier"]');
let currentLanguage = "en";
let toastTimer;
let mealPlans = [];
let itineraryPlans = [];
const itineraryEdits = new Map();
let roomCountAutomatic = true;
let vehicleCountAutomatic = true;
let lastBudgetRecommendation = null;
let lastBudgetMatches = [];
let appliedMealAllowance = null;
let appliedBestFitOverage = false;
let budgetTierRecalculation = false;
let plannerReturnFocus = null;
let accountReturnFocus = null;

const l = (english, thai) => currentLanguage === "th" ? thai : english;

const plannerStaticCopy = [
  ["#planner-title", "Plan your trip", "วางแผนทริปของคุณ"],
  ["label:has(#planner-destination) > span", "Destination", "จุดหมาย"],
  ["#traveler-composition-title", "Who is traveling?", "มีใครร่วมเดินทางบ้าง?"],
  [".traveler-composition-head > span", "Maximum 12 guests · the same package estimate is used per traveler until the final quote.", "สูงสุด 12 คน · ใช้อัตราแพ็กเกจประมาณการเดียวกันต่อคนจนกว่าจะมีใบเสนอราคาสุดท้าย"],
  ["label:has(#adult-count) > span", "Adults", "ผู้ใหญ่"],
  ["label:has(#child-count) > span", "Children", "เด็ก"],
  ["label:has(#senior-count) > span", "Seniors", "ผู้สูงอายุ"],
  ["label:has(#planner-style) > span", "Travel style", "สไตล์การเดินทาง"],
  ["#planner-style option:nth-child(1)", "Slow & serene", "สบายและสงบ"],
  ["#planner-style option:nth-child(2)", "Social & vibrant", "สนุกและมีสีสัน"],
  ["#planner-style option:nth-child(3)", "Family explorer", "ครอบครัวนักสำรวจ"],
  ["#planner-style option:nth-child(4)", "Island reset", "พักใจบนเกาะ"],
  ["label:has(#pickup-point) > span", "Arrival or pickup point", "จุดรับเมื่อเดินทางถึง"],
  ["#pickup-point option:nth-child(1)", "Airport or station", "สนามบินหรือสถานี"],
  ["#pickup-point option:nth-child(2)", "Hotel", "โรงแรม"],
  ["#pickup-point option:nth-child(3)", "Meet in the city", "พบกันในเมือง"],
  ["#pickup-point option:nth-child(4)", "No pickup needed", "ไม่ต้องการรถรับ"],
  ["label:has(#arrival-details) > span", "Arrival details · optional", "รายละเอียดการเดินทางถึง · ไม่บังคับ"],
  ["label:has(#must-see) > span", "Must-see places & activities · optional", "สถานที่และกิจกรรมที่ต้องไป · ไม่บังคับ"],
  ["label:has(#accessibility-level) > span", "Accessibility preference", "ความต้องการด้านการเข้าถึง"],
  ["#accessibility-level option[value='none']", "No special requirement", "ไม่มีความต้องการพิเศษ"],
  ["#accessibility-level option[value='step-free']", "Step-free routes", "เส้นทางไม่มีขั้นบันได"],
  ["#accessibility-level option[value='wheelchair']", "Wheelchair-friendly planning", "แผนที่รองรับรถเข็น"],
  ["#accessibility-level option[value='reduced-walking']", "Reduced walking and more rest", "เดินน้อยลงและพักมากขึ้น"],
  ["#accessibility-level option[value='sensory']", "Visual, hearing, or sensory support", "การช่วยเหลือด้านการมองเห็น การได้ยิน หรือประสาทสัมผัส"],
  ["#accessibility-level option[value='other']", "Other requirement", "ความต้องการอื่น"],
  ["label:has(#accessibility-notes) > span", "Accessibility notes · optional", "รายละเอียดการเข้าถึง · ไม่บังคับ"],
  ["#budget-title", "Find options within your budget", "ค้นหาตัวเลือกตามงบของคุณ"],
  ["#trip-budget-instructions", "Optional. Enter both amounts for the whole group to get suggestions for your package, hotel, activities, transport, and meals.", "ไม่บังคับ ระบุงบทั้งสองยอดสำหรับทั้งกลุ่มเพื่อรับคำแนะนำเรื่องแพ็กเกจ โรงแรม กิจกรรม การเดินทาง และอาหาร"],
  ["label[for='trip-budget-min'] > span", "Minimum budget · THB", "งบขั้นต่ำ · บาท"],
  ["label[for='trip-budget-max'] > span", "Maximum budget · THB", "งบสูงสุด · บาท"],
  ["#apply-budget", "Use best-fit suggestions", "ใช้คำแนะนำที่เหมาะที่สุด"],
  ["#budget-recommendations article:nth-child(1) > span", "01 · TRAVEL PACKAGE", "01 · แพ็กเกจท่องเที่ยว"],
  ["#budget-recommendations article:nth-child(2) > span", "02 · HOTEL ROOM", "02 · ห้องพัก"],
  ["#budget-recommendations article:nth-child(3) > span", "03 · ATTRACTIONS & ACTIVITIES", "03 · สถานที่และกิจกรรม"],
  ["#budget-recommendations article:nth-child(4) > span", "04 · TRANSPORTATION", "04 · การเดินทาง"],
  ["#budget-recommendations article:nth-child(5) > span", "05 · MEALS", "05 · มื้ออาหาร"],
  [".tier-picker > legend", "Comfort level", "ระดับความสะดวกสบาย"],
  [".tier-picker-grid label:nth-child(1) strong", "Budget Friendly", "ประหยัด"],
  [".tier-picker-grid label:nth-child(2) strong", "Mid-range", "ระดับกลาง"],
  [".tier-picker-grid label:nth-child(3) strong", "Premium", "พรีเมียม"],
  ["label:has(#hotel-choice) > span", "Hotel", "โรงแรม"],
  ["label:has(#room-category) > span", "Room category", "ประเภทห้อง"],
  ["#room-category option[value='normal']", "Normal room · base rate", "ห้องปกติ · ราคาพื้นฐาน"],
  ["#room-category option[value='family']", "Family room · +60%", "ห้องครอบครัว · +60%"],
  ["#room-category option[value='presidential']", "Presidential room · ×4", "ห้องเพรสซิเดนเชียล · ×4"],
  ['label[for="room-view"]', "Room view", "วิวห้องพัก"],
  ["label:has(#bed-type) > span", "Bed type · no price change", "ประเภทเตียง · ราคาไม่เปลี่ยน"],
  ["#bed-type option[value='single']", "Single bed", "เตียงเดี่ยว"],
  ["#bed-type option[value='twin']", "Twin beds", "เตียงคู่แยก"],
  ["#bed-type option[value='king']", "King-size bed", "เตียงคิงไซส์"],
  ["label:has(#bed-type) > small", "Bed choice does not change the room price.", "การเลือกเตียงไม่เปลี่ยนราคาห้อง"],
  ["label:has(#room-count) > span", "Number of rooms", "จำนวนห้อง"],
  ["label:has(#transport-choice) > span", "Getting around", "การเดินทางในพื้นที่"],
  ["#transport-choice option[value='none']", "No Twar Mal transportation · ฿0", "ไม่ใช้รถของ Twar Mal · ฿0"],
  ["label:has(#vehicle-type) > span", "Vehicle type", "ประเภทรถ"],
  ["label:has(#vehicle-model) > span", "Brand, model & year", "ยี่ห้อ รุ่น และปี"],
  [".meal-planner > legend", "Meal planner · restaurant bills are not added", "วางแผนมื้ออาหาร · ไม่รวมค่าอาหารจากร้าน"],
  [".meal-planner > p", "Set a meal budget for the whole trip, then plan breakfast, lunch, or dinner for any day. Customers pay restaurants directly. You can still reserve part of a modest meal budget for one fine-dining experience.", "กำหนดงบอาหารทั้งทริป แล้ววางแผนอาหารเช้า กลางวัน หรือเย็นในแต่ละวัน ลูกค้าชำระกับร้านโดยตรง และสามารถกันงบสำหรับมื้อไฟน์ไดนิ่งหนึ่งมื้อได้"],
  ["label[for='meal-budget-min'] > span", "Meal budget minimum · THB", "งบอาหารขั้นต่ำ · บาท"],
  ["label[for='meal-budget-min'] > small", "Total restaurant allowance for the whole trip.", "งบค่าอาหารรวมตลอดทริป"],
  ["label[for='meal-budget-max'] > span", "Meal budget maximum · THB", "งบอาหารสูงสุด · บาท"],
  ["label[for='meal-budget-max'] > small", "This remains outside the website card payment.", "ยอดนี้ไม่รวมในการชำระผ่านเว็บไซต์"],
  [".fine-dining-toggle strong", "Keep room for one fine-dining meal", "กันงบสำหรับไฟน์ไดนิ่งหนึ่งมื้อ"],
  [".fine-dining-toggle small", "Assign it to breakfast, lunch, or dinner below. The planner protects a sensible allowance for that one special meal.", "กำหนดเป็นมื้อเช้า กลางวัน หรือเย็นด้านล่าง ระบบจะกันงบที่เหมาะสมสำหรับมื้อพิเศษนี้"],
  ["label:has(#meal-day) > span", "Day", "วัน"],
  ["label:has(#meal-type) > span", "Meal", "มื้ออาหาร"],
  ["#meal-type option[value='Breakfast']", "Breakfast", "อาหารเช้า"],
  ["#meal-type option[value='Lunch']", "Lunch", "อาหารกลางวัน"],
  ["#meal-type option[value='Dinner']", "Dinner", "อาหารเย็น"],
  ["label:has(#meal-preference) > span", "Preference", "ความต้องการ"],
  ["#meal-preference option[value='Breakfast at hotel']", "Breakfast at hotel", "อาหารเช้าที่โรงแรม"],
  ["#meal-preference option[value='Local favorites & hidden gems']", "Local favorites & hidden gems", "ร้านท้องถิ่นและร้านลับ"],
  ["#meal-preference option[value='Halal-friendly']", "Halal-friendly", "อาหารฮาลาล"],
  ["#meal-preference option[value='Vegetarian-friendly']", "Vegetarian-friendly", "อาหารมังสวิรัติ"],
  ["#meal-preference option[value='High-end restaurant']", "High-end restaurant", "ร้านอาหารระดับสูง"],
  ["#meal-preference option[value='Surprise me']", "Surprise me", "ให้เราเลือกให้"],
  ["label:has(#restaurant-name) > span", "Restaurant", "ร้านอาหาร"],
  ["#add-meal", "Add this meal <span>＋</span>", "เพิ่มมื้อนี้ <span>＋</span>", "html"],
  [".itinerary-note", "Suggested stops are not reservations. Exact opening hours, tickets, travel times, accessibility, and availability are confirmed in the final quotation.", "สถานที่ที่แนะนำยังไม่ใช่การจอง เวลาเปิด บัตรเข้าชม เวลาเดินทาง การเข้าถึง และห้องว่างจะยืนยันในใบเสนอราคาสุดท้าย"],
  ["label:has(#special-request) > span", "Anything you want to add or change?", "ต้องการเพิ่มหรือเปลี่ยนอะไรไหม?"],
  [".estimate-status", "Estimate only · final written quote before any real payment", "เป็นเพียงประมาณการ · ต้องมีใบเสนอราคาสุดท้ายก่อนชำระเงินจริง"],
  ["#review-trip-button", "Review estimate <span aria-hidden='true'>→</span>", "ดูสรุปราคา <span aria-hidden='true'>→</span>", "html"],
  [".estimate-disclaimer", "Hotel estimates are added to this total and confirmed for your dates before payment. Restaurant bills are never included. Seasonal rates, availability, taxes, fuel, parking, ferries, overtime, and deposits may change the final confirmed quote.", "รวมราคาโรงแรมโดยประมาณในยอดนี้และจะยืนยันตามวันที่ก่อนชำระ ไม่รวมค่าอาหารจากร้าน ราคาตามฤดูกาล ห้องว่าง ภาษี เชื้อเพลิง ที่จอดรถ เรือเฟอร์รี ล่วงเวลา และเงินมัดจำอาจทำให้ใบเสนอราคาสุดท้ายเปลี่ยนแปลง"],
  [".review-card .eyebrow", "YOUR JOURNEY", "การเดินทางของคุณ"],
  [".review-total span", "Estimated website payment", "ยอดชำระผ่านเว็บไซต์โดยประมาณ"],
  [".review-confirmation-note", "Not a confirmed booking · availability and the final written quotation must be accepted first.", "ยังไม่ใช่การจองที่ยืนยันแล้ว · ต้องยืนยันห้องว่างและยอมรับใบเสนอราคาสุดท้ายก่อน"],
  [".secure-row strong", "Card payment", "ชำระด้วยบัตร"],
  [".secure-row small", "Prototype checkout · no charge will be made", "ระบบชำระเงินต้นแบบ · ไม่มีการเรียกเก็บเงินจริง"],
  [".checkout-card .demo-warning", "<strong>Demonstration only.</strong> Never enter a real card number. Use the safe test details below.", "<strong>สำหรับสาธิตเท่านั้น</strong> ห้ามใส่เลขบัตรจริง โปรดใช้ข้อมูลทดสอบที่ปลอดภัยด้านล่าง", "html"],
  ["#fill-test-card", "Fill safe test card", "กรอกบัตรทดสอบที่ปลอดภัย"],
  ["label:has(#card-name) > span", "Name on card", "ชื่อบนบัตร"],
  ["label:has(#card-number) > span", "Card number", "หมายเลขบัตร"],
  ["label:has(#card-expiry) > span", "Expiry", "วันหมดอายุ"],
  ["label:has(#card-cvc) > span", "CVC", "รหัส CVC"],
  ["#demo-payment", "Complete test booking", "เสร็จสิ้นการจองทดสอบ"],
  [".checkout-card > p:last-child", "Nothing is submitted or stored. Live card processing requires a certified payment provider and secure backend before launch.", "ไม่มีข้อมูลถูกส่งหรือจัดเก็บ การรับชำระเงินจริงต้องใช้ผู้ให้บริการที่ได้รับการรับรองและระบบหลังบ้านที่ปลอดภัยก่อนเปิดบริการ"],
  [".back-to-plan", "← Edit journey", "← แก้ไขแผนเที่ยว"]
];

const plannerPlaceholderCopy = [
  ["#arrival-details", "Flight or train number, arrival time, hotel, or meeting point", "หมายเลขเที่ยวบินหรือรถไฟ เวลาถึง โรงแรม หรือจุดนัดพบ"],
  ["#must-see", "Temples, beaches, markets, nightlife, accessible activities, or exact places you want included…", "วัด ชายหาด ตลาด ชีวิตกลางคืน กิจกรรมที่เข้าถึงได้ หรือสถานที่ที่ต้องการ…"],
  ["#accessibility-notes", "Mobility equipment, pace, assistance, or room access", "อุปกรณ์ช่วยเคลื่อนไหว จังหวะ การช่วยเหลือ หรือการเข้าห้อง"],
  ["#restaurant-name", "Hotel, restaurant name, or leave for us", "ชื่อโรงแรม ร้านอาหาร หรือให้เราเลือก"],
  ["#special-request", "Places you love, mobility needs, hotel preference, celebrations…", "สถานที่ที่ชอบ ความต้องการด้านการเคลื่อนไหว โรงแรม งานฉลอง…"]
];

function applyPlannerStaticLanguage() {
  plannerStaticCopy.forEach(([selector, english, thai, mode]) => qsa(selector).forEach((element) => {
    if (mode === "html") element.innerHTML = l(english, thai);
    else element.textContent = l(english, thai);
  }));
  plannerPlaceholderCopy.forEach(([selector, english, thai]) => qsa(selector).forEach((element) => {
    element.placeholder = l(english, thai);
  }));
  qs("button.modal-close[data-close-modal]").setAttribute("aria-label", l("Close planner", "ปิดหน้าวางแผน"));
}

function travelerComposition() {
  const adults = Math.max(1, Math.round(Number(adultInput.value || 1)));
  const children = Math.max(0, Math.round(Number(childInput.value || 0)));
  const seniors = Math.max(0, Math.round(Number(seniorInput.value || 0)));
  const total = travelerPartyTotal(adults, children, seniors);
  return { adults, children, seniors, total, invalid: total > 12 };
}

function syncTravelerComposition(showNotice = false) {
  const composition = travelerComposition();
  travelerInput.value = String(composition.total);
  const message = composition.invalid
    ? l("Maximum 12 travelers. Reduce one or more groups.", "รองรับผู้เดินทางสูงสุด 12 คน กรุณาลดจำนวนในหนึ่งกลุ่มขึ้นไป")
    : currentLanguage === "th"
      ? `ผู้ใหญ่ ${composition.adults} คน · เด็ก ${composition.children} คน · ผู้สูงอายุ ${composition.seniors} คน · รวม ${composition.total} คน`
      : `${composition.adults} adult${composition.adults === 1 ? "" : "s"} · ${composition.children} child${composition.children === 1 ? "" : "ren"} · ${composition.seniors} senior${composition.seniors === 1 ? "" : "s"} · ${composition.total} total`;
  [adultInput, childInput, seniorInput].forEach((input) => {
    input.setCustomValidity(composition.invalid ? l("The traveler total cannot exceed 12.", "จำนวนผู้เดินทางรวมต้องไม่เกิน 12 คน") : "");
    input.toggleAttribute("aria-invalid", composition.invalid);
  });
  const status = qs("#traveler-status");
  status.textContent = message;
  status.classList.toggle("invalid", composition.invalid);
  if (showNotice && composition.invalid) showToast(message);
  return composition;
}

const itineraryPeriods = ["morning", "afternoon", "evening"];
const styleRoutePatterns = {
  "Slow & serene": [[0, 1], [4, 5], [6, 7]],
  "Social & vibrant": [[2, 5], [1, 4], [7, 6]],
  "Family explorer": [[3, 0], [2, 4], [7, 6]],
  "Island reset": [[1, 4], [3, 5], [6, 7]]
};
const localRoutePatterns = {
  Krabi: {
    "Slow & serene": [[5, 2], [4, 0], [6, 7]],
    "Social & vibrant": [[2, 5], [0, 4], [7, 6]],
    "Family explorer": [[0, 4], [1, 3], [6, 7]],
    "Island reset": [[1, 3], [0, 4], [6, 7]]
  },
  Phuket: {
    "Slow & serene": [[0, 1], [4, 5], [6, 7]],
    "Social & vibrant": [[1, 2], [3, 4], [6, 7]],
    "Family explorer": [[2, 1], [0, 3], [6, 7]],
    "Island reset": [[3, 4], [5, 0], [6, 7]]
  }
};

function travelRoute(destination, style, day = 1) {
  const stops = travelStops[destination];
  const pattern = localRoutePatterns[destination]?.[style] || styleRoutePatterns[style];
  // Rotate the daytime stops on longer trips and keep late-day stops at the end.
  const shift = (day - 1) % 6;
  return pattern.map((period, index) => period.map((stopIndex) =>
    stops[index < 2 ? (stopIndex + shift) % 6 : stopIndex]));
}

function itineraryFromRoute(day, route) {
  return {
    day,
    stops: Object.fromEntries(itineraryPeriods.map((period, index) => [period, [...route[index]]]))
  };
}

function itineraryEditKey(day) {
  return `${plannerStyle.value}:${day}`;
}

function itineraryStopName(stop) {
  return Array.isArray(stop) ? l(stop[0], stop[1]) : stop;
}

function itineraryPlanningNotes(day) {
  const notes = [];
  if (day === 1) {
    const pickup = qs("#pickup-point").value;
    if (pickup !== "No pickup needed") notes.push(l(`Pickup: ${pickup}`, `จุดรับ: ${localizedPickup(pickup)}`));
    const mustSee = qs("#must-see").value.trim();
    if (mustSee) notes.push(l(`Must-see request: ${mustSee}`, `สถานที่ที่ต้องการไป: ${mustSee}`));
  }
  if (travelerComposition().seniors > 0 || accessibilityLevelSelect.value !== "none") {
    notes.push(l("Allow extra rest and check step-free access for each stop.", "เผื่อเวลาพักและตรวจสอบเส้นทางไร้ขั้นบันไดในแต่ละจุด"));
  }
  return notes;
}

function syncItineraryDays() {
  const days = durationDays();
  qs(".itinerary-builder").hidden = !days;
  itineraryPlans = Array.from({ length: days }, (_, index) => {
    const day = index + 1;
    return itineraryEdits.get(itineraryEditKey(day))
      || itineraryFromRoute(day, travelRoute(destinationSelect.value, plannerStyle.value, day));
  });
  if (!days) return;
  const previousDay = Number(itineraryDayPicker.value) || 1;
  itineraryDayPicker.replaceChildren(...itineraryPlans.map(({ day }) =>
    new Option(l(`Day ${day}`, `วันที่ ${day}`), String(day))));
  itineraryDayPicker.value = String(Math.min(previousDay, days));
  renderItineraryPlans();
}

function saveItineraryDay(item) {
  itineraryEdits.set(itineraryEditKey(item.day), item);
  renderItineraryPlans();
}

function renderItineraryPlans() {
  const item = itineraryPlans[Number(itineraryDayPicker.value) - 1];
  if (!item) return;
  const destination = destinationSelect.value;
  const count = Object.values(item.stops).flat().length;
  qs("#itinerary-stop-status").textContent = l(
    `Day ${item.day} · ${count} ${count === 1 ? "stop" : "stops"} in ${destination}`,
    `วันที่ ${item.day} · ${count} จุดแวะใน ${destination}`
  );
  const route = itineraryPeriods.map((period) => item.stops[period]);
  renderStopGroups(qs("#itinerary-stop-list"), destination, route, (stop, period, index) => {
    const remove = document.createElement("button");
    remove.className = "itinerary-remove";
    remove.type = "button";
    remove.textContent = l("Remove", "นำออก");
    remove.setAttribute("aria-label", l(`Remove ${itineraryStopName(stop)}`, `นำ${itineraryStopName(stop)}ออก`));
    remove.addEventListener("click", () => {
      item.stops[period].splice(index, 1);
      saveItineraryDay(item);
      itineraryDayPicker.focus({ preventScroll: true });
    });
    return remove;
  });

  const notes = itineraryPlanningNotes(item.day);
  const vehicle = selectedVehicle();
  if (vehicle) notes.push(l(`Transport: ${vehicle.brand} ${vehicle.model}`, `การเดินทาง: ${vehicle.brand} ${vehicle.model}`));
  const dayMeals = mealPlans.filter((meal) => meal.day === item.day);
  if (dayMeals.length) {
    notes.push(`${l("Meals", "มื้ออาหาร")}: ${dayMeals.map((meal) => `${localizedMealName(meal.meal)} · ${meal.restaurant}`).join(" | ")}`);
  }
  qs("#itinerary-list").replaceChildren(...notes.map((note) => {
    const text = document.createElement("p");
    text.className = "itinerary-day-note";
    text.textContent = note;
    return text;
  }));
  renderItineraryStopOptions(item);
}

function clearAppliedBestFit() {
  appliedMealAllowance = null;
  appliedBestFitOverage = false;
}

destinations.forEach((name) => {
  const option = document.createElement("option");
  option.value = option.textContent = name;
  destinationSelect.append(option);
});
destinationSelect.value = "Bangkok";
quickDestinationSelect.innerHTML = destinations.map((name) => `<option value="${name}">${name}</option>`).join("");
quickDestinationSelect.value = "Bangkok";

function localDateInputValue(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().split("T")[0];
}

const calendarDayMs = 86400000;
const maxTripDays = 30;

const latestDate = "9999-12-31";

function calendarDateTimestamp(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
}

function addCalendarDays(value, days) {
  const timestamp = Math.min(calendarDateTimestamp(value) + days * calendarDayMs, calendarDateTimestamp(latestDate));
  return new Date(timestamp).toISOString().slice(0, 10);
}

function inclusiveTripDays(start, end) {
  if (!start || !end) return 0;
  return (calendarDateTimestamp(end) - calendarDateTimestamp(start)) / calendarDayMs + 1;
}

function formatTripDateRange(startValue, endValue) {
  const formatter = new Intl.DateTimeFormat(currentLanguage === "th" ? "th-TH" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  });
  const start = formatter.format(new Date(`${startValue}T00:00:00Z`));
  if (startValue === endValue) return start;
  return `${start} – ${formatter.format(new Date(`${endValue}T00:00:00Z`))}`;
}

const earliestDate = addCalendarDays(localDateInputValue(new Date()), 1);
const suggestedStartDate = addCalendarDays(earliestDate, 20);

function tripDayLabel(days) {
  return l(`${days} ${days === 1 ? "day" : "days"}`, `${days} วัน`);
}

function syncDateRange({ start, end, status }) {
  const days = inclusiveTripDays(start.value, end.value);
  const startAllowed = Number.isFinite(calendarDateTimestamp(start.value)) && start.value >= earliestDate;
  end.min = startAllowed ? start.value : earliestDate;
  end.max = startAllowed ? addCalendarDays(start.value, maxTripDays - 1) : latestDate;
  let error = "";
  if ((start.value && !Number.isFinite(calendarDateTimestamp(start.value))) || (end.value && !Number.isFinite(calendarDateTimestamp(end.value)))) {
    error = l("Enter dates with a four-digit year.", "ระบุวันที่โดยใช้ปีสี่หลัก");
  } else if (start.value && !startAllowed) error = l("Choose a start date from tomorrow onward.", "เลือกวันเริ่มเดินทางตั้งแต่วันพรุ่งนี้เป็นต้นไป");
  else if (start.value && end.value && days < 1) error = l("End date must be on or after the start date.", "วันสิ้นสุดต้องตรงกับหรืออยู่หลังวันเริ่มต้น");
  else if (days > maxTripDays) error = l(`Choose a trip of ${maxTripDays} days or fewer.`, `เลือกทริปไม่เกิน ${maxTripDays} วัน`);
  const valid = startAllowed && Boolean(end.value) && !error;
  status.toggleAttribute("data-invalid", Boolean(error));
  status.textContent = error || (valid ? l(`${tripDayLabel(days)} · both dates included`, `${tripDayLabel(days)} · นับรวมวันเริ่มและวันสิ้นสุด`) : l("Choose a start and end date.", "เลือกวันเริ่มต้นและวันสิ้นสุด"));
  (startAllowed ? end : start).setCustomValidity(error);
  (startAllowed ? start : end).setCustomValidity("");
  return valid ? days : 0;
}

for (const dates of [quickDates, plannerDates]) {
  dates.start.min = earliestDate;
  dates.start.max = latestDate;
  dates.start.value = suggestedStartDate;
  dates.end.value = addCalendarDays(suggestedStartDate, 2);
  syncDateRange(dates);
}

function formatTHB(amount) {
  return new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(amount);
}

function durationDays() {
  if (!plannerDates.start.validity.valid || !plannerDates.end.validity.valid) return 0;
  return inclusiveTripDays(plannerDates.start.value, plannerDates.end.value);
}

function travelerCount() {
  return Math.max(1, travelerComposition().total);
}

function setRangeValidity(minInput, maxInput, label, minimumAllowed = 0) {
  const minimum = Number(minInput.value || 0);
  const maximum = Number(maxInput.value || 0);
  const hasMinimum = minInput.value !== "";
  const hasMaximum = maxInput.value !== "";
  const minimumTooLow = hasMinimum && minimum < minimumAllowed;
  const maximumTooLow = hasMaximum && maximum < minimumAllowed;
  const invalidOrder = hasMinimum && hasMaximum && minimum > maximum;
  const invalid = minimumTooLow || maximumTooLow || invalidOrder
    || minInput.validity.stepMismatch || maxInput.validity.stepMismatch
    || minInput.validity.badInput || maxInput.validity.badInput;
  minInput.setCustomValidity(minimumTooLow
    ? currentLanguage === "th" ? `งบขั้นต่ำต้องไม่น้อยกว่า ${formatTHB(minimumAllowed)}` : `${label} minimum must be at least ${formatTHB(minimumAllowed)}.`
    : invalidOrder ? l(`${label} minimum cannot be higher than the maximum.`, "งบขั้นต่ำต้องไม่สูงกว่างบสูงสุด") : "");
  maxInput.setCustomValidity(maximumTooLow
    ? currentLanguage === "th" ? `งบสูงสุดต้องไม่น้อยกว่า ${formatTHB(minimumAllowed)}` : `${label} maximum must be at least ${formatTHB(minimumAllowed)}.`
    : invalidOrder ? l(`${label} maximum cannot be lower than the minimum.`, "งบสูงสุดต้องไม่ต่ำกว่างบขั้นต่ำ") : "");
  minInput.toggleAttribute("aria-invalid", invalid);
  maxInput.toggleAttribute("aria-invalid", invalid);
  maxInput.min = String(hasMinimum ? Math.max(minimumAllowed, minimum) : minimumAllowed);
  minInput.max = hasMaximum ? String(maximum) : "";
  return { minimum, maximum, hasMinimum, hasMaximum, invalid, minimumTooLow, maximumTooLow, invalidOrder };
}

function tripBudgetRange() {
  const range = setRangeValidity(tripBudgetMinInput, tripBudgetMaxInput, "Trip budget", 1000);
  const incomplete = range.hasMinimum !== range.hasMaximum;
  tripBudgetMinInput.required = range.hasMaximum;
  tripBudgetMaxInput.required = range.hasMinimum;
  return { ...range, incomplete };
}

function mealBudgetRange(profileKey = selectedTier()) {
  const range = setRangeValidity(mealBudgetMinInput, mealBudgetMaxInput, "Meal budget", 0);
  const days = Math.max(1, durationDays());
  const travelers = Math.max(1, Number(travelerInput.value || 1));
  const hasBudget = range.hasMinimum && range.hasMaximum;
  const base = budgetProfiles[profileKey].mealPerGuestDay * travelers * days;
  const fineDiningSupplement = fineDiningInput.checked ? 1400 * travelers : 0;
  const suggested = hasBudget ? roundedHundred(base + fineDiningSupplement) : 0;
  const minimum = hasBudget ? range.minimum : 0;
  const maximum = hasBudget ? range.maximum : 0;
  mealBudgetMinInput.required = range.hasMaximum;
  mealBudgetMaxInput.required = range.hasMinimum;
  return { ...range, hasBudget, minimum, maximum, suggested, fineDiningSupplement };
}

function selectedTier() {
  return qs('[name="plan-tier"]:checked').value;
}

function chooseTier(tier) {
  const input = qs(`[name="plan-tier"][value="${tier}"]`);
  if (input) input.checked = true;
}

function syncHotels(preserveSelection = false) {
  const catalog = hotelCatalog[destinationSelect.value];
  const tier = selectedTier();
  const profile = hotelProfiles[catalog.profile][tier];
  const previous = preserveSelection ? hotelSelect.value : "";
  hotelSelect.innerHTML = "";
  catalog[tier].forEach((name, index) => {
    const option = document.createElement("option");
    option.value = `${tier}-${index}`;
    option.dataset.rate = String(profile.rates[index] || profile.rates[0]);
    option.dataset.hotelName = name;
    option.textContent = currentLanguage === "th"
      ? `${name} · ประมาณ ${formatTHB(Number(option.dataset.rate))} / ห้อง / คืน`
      : `${name} · est. ${formatTHB(Number(option.dataset.rate))} / room / night`;
    hotelSelect.append(option);
  });
  const recommend = document.createElement("option");
  recommend.value = "recommend";
  recommend.dataset.rate = String(profile.rates[0]);
  recommend.textContent = currentLanguage === "th"
    ? `ให้ Twar Mal แนะนำโรงแรม${localizedTierLabel(tier)}แห่งอื่น`
    : `Let Twar Mal recommend another ${pricing.tiers[tier].label.toLowerCase()} hotel`;
  hotelSelect.append(recommend);
  const own = document.createElement("option");
  own.value = "own";
  own.dataset.rate = "0";
  own.textContent = l("I’ll book my own hotel · ฿0", "ฉันจะจองโรงแรมเอง · ฿0");
  hotelSelect.append(own);
  if (previous && qsa("option", hotelSelect).some((option) => option.value === previous)) hotelSelect.value = previous;
  qs("#hotel-range-note").textContent = currentLanguage === "th"
    ? `${destinationSelect.value} · ช่วงราคา${localizedTierLabel(tier)} ${profile.range} ต่อห้อง/คืน ตัวอย่างเป็นราคาประมาณการเพื่อวางแผน วันที่จริงจะยืนยันก่อนชำระเงิน`
    : `${destinationSelect.value} · ${pricing.tiers[tier].label} range ${profile.range} per room/night. Examples are researched planning estimates; live dates are confirmed before payment.`;
  syncHotelFields(!preserveSelection);
  syncRoomRequirement();
}

function syncHotelFields(resetView = false) {
  const hotelBookedSeparately = hotelSelect.value === "own";
  [roomCategorySelect, roomViewSelect, bedTypeSelect, roomCountInput].forEach((input) => {
    input.disabled = hotelBookedSeparately;
  });
  const previouslySelected = resetView ? "standard" : roomViewSelect.value;
  const hotelName = hotelSelect.selectedOptions[0]?.dataset.hotelName;
  const views = roomViewsFor(hotelName);
  const selected = views.includes(previouslySelected) ? previouslySelected : "standard";
  roomViewSelect.replaceChildren(...views.map((view) => {
    const extra = Math.round((pricing.roomViewMultipliers[view] - 1) * 100);
    const price = extra ? `+${extra}%` : l("included", "รวมแล้ว");
    return new Option(`${roomViewLabel(view)} · ${price}`, view, false, view === selected);
  }));
  const note = qs("#room-view-note");
  note.textContent = hotelBookedSeparately
    ? l("Choose a view directly with your hotel.", "เลือกวิวห้องพักกับโรงแรมโดยตรง")
    : views.length > 1
      ? l("View premiums are estimates. Your room category and view are confirmed with the hotel for your dates.", "ส่วนเพิ่มค่าวิวเป็นราคาประมาณการ โรงแรมจะยืนยันประเภทห้องและวิวตามวันที่เข้าพัก")
      : l("Standard is estimated here. Ask about other views in your special requests.", "ใช้ราคาวิวมาตรฐานในประมาณการนี้ หากต้องการวิวอื่นให้ระบุในคำขอพิเศษ");
  const source = qs("#room-view-source");
  source.hidden = views.length === 1;
  if (source.hidden) source.removeAttribute("href");
  else source.href = hotelRoomViews[hotelName].source;
  qs("#hotel-range-note").hidden = hotelBookedSeparately;
}

function roomViewLabel(view) {
  return translations[currentLanguage][`rooms.${view}`];
}

function selectedHotelRate() {
  return Number(hotelSelect.selectedOptions[0]?.dataset.rate || 0);
}

function vehicleKey(vehicle) {
  return `${vehicle.brand}-${vehicle.model}-${vehicle.year}`;
}

function transportRateLabel(vehicles) {
  return vehicles.length
    ? l(`From ${formatTHB(vehicles[0].rate)} / day`, `เริ่ม ${formatTHB(vehicles[0].rate)} / วัน`)
    : l("Unavailable", "ไม่มีบริการ");
}

function transportLocationNote(destination) {
  if (!vehiclesFor(destination, "moto").length) {
    return l(`Twar Mal does not offer vehicle rentals or private drivers on ${destination}.`, `Twar Mal ไม่มีบริการเช่ารถหรือรถพร้อมคนขับที่ ${destination}`);
  }
  if (!vehiclesFor(destination, "car").length) {
    return l(`Twar Mal offers motorcycle rentals only on ${destination}.`, `Twar Mal มีบริการเฉพาะมอเตอร์ไซค์ให้เช่าที่ ${destination}`);
  }
  return "";
}

function selectedVehicle() {
  return vehiclesFor(destinationSelect.value, transportSelect.value)
    .find((vehicle) => vehicleModelSelect.value === vehicleKey(vehicle)) || null;
}

function syncRoomRequirement(showNotice = false) {
  if (hotelSelect.value === "own") {
    roomCountInput.min = "1";
    qs("#room-capacity-note").textContent = l("No room quantity is charged because the hotel is booked separately.", "ไม่คิดจำนวนห้องเพราะจองโรงแรมแยกเอง");
    return;
  }
  const required = requiredRoomCount(roomCategorySelect.value, travelerCount());
  const entered = Math.max(1, Math.round(Number(roomCountInput.value || 1)));
  roomCountInput.min = String(required);
  if (roomCountAutomatic || entered < required) {
    roomCountInput.value = String(required);
    if (showNotice && entered < required) showToast(currentLanguage === "th" ? `เพิ่มจำนวนห้องเป็น ${required} ห้องสำหรับผู้เดินทาง ${travelerCount()} คน` : `Room quantity increased to ${required} for ${travelerCount()} travelers.`);
  }
  qs("#room-capacity-note").textContent = currentLanguage === "th"
    ? `วางแผน ${roomCapacity(roomCategorySelect.value)} คนต่อห้อง · ขั้นต่ำ ${required} ห้อง`
    : `${roomCapacity(roomCategorySelect.value)} guests per room for planning · minimum ${required} room${required > 1 ? "s" : ""}.`;
}

function syncVehicleRequirement(showNotice = false) {
  const vehicle = selectedVehicle();
  if (!vehicle) {
    vehicleCountInput.min = "1";
    qs("#vehicle-capacity-note").textContent = l("Minimum quantity is calculated when a vehicle is selected.", "ระบบจะคำนวณจำนวนขั้นต่ำเมื่อเลือกรถ");
    return;
  }
  const required = requiredVehicleCount(vehicle, travelerCount());
  const entered = Math.max(1, Math.round(Number(vehicleCountInput.value || 1)));
  vehicleCountInput.min = String(required);
  if (vehicleCountAutomatic || entered < required) {
    vehicleCountInput.value = String(required);
    if (showNotice && entered < required) showToast(currentLanguage === "th" ? `เพิ่มจำนวนรถเป็น ${required} คันสำหรับผู้เดินทาง ${travelerCount()} คน` : `Vehicle quantity increased to ${required} for ${travelerCount()} travelers.`);
  }
  qs("#vehicle-capacity-note").textContent = currentLanguage === "th"
    ? `${vehicle.capacity} คนต่อคัน · ขั้นต่ำ ${required} คัน`
    : `${vehicle.capacity} guests per vehicle · minimum ${required} vehicle${required > 1 ? "s" : ""}.`;
}

function syncVehicleModels() {
  const mode = transportSelect.value;
  if (mode === "none") return;
  const previous = vehicleModelSelect.value;
  vehicleModelSelect.innerHTML = "";
  vehiclesFor(destinationSelect.value, mode).filter((vehicle) => vehicle.type === vehicleTypeSelect.value).forEach((vehicle) => {
    const option = document.createElement("option");
    option.value = vehicleKey(vehicle);
    option.textContent = `${vehicle.brand} ${vehicle.model} · ${vehicle.year} · ${formatTHB(vehicle.rate)} / ${l("day", "วัน")}`;
    vehicleModelSelect.append(option);
  });
  if (qsa("option", vehicleModelSelect).some((option) => option.value === previous)) vehicleModelSelect.value = previous;
}

function syncTransportFields(showNotice = false) {
  const destination = destinationSelect.value;
  const locationNote = transportLocationNote(destination);
  for (const option of transportSelect.options) {
    if (option.value === "none") continue;
    const vehicles = vehiclesFor(destination, option.value);
    const label = translations[currentLanguage][`rental.${option.value}`];
    option.disabled = !vehicles.length;
    option.textContent = `${label} · ${transportRateLabel(vehicles)}`;
  }

  if (transportSelect.selectedOptions[0]?.disabled) {
    transportSelect.value = "none";
    if (showNotice) showToast(l("That transport option is unavailable at this destination. Choose a local option.", "ตัวเลือกนี้ไม่มีให้บริการที่จุดหมายนี้ โปรดเลือกการเดินทางในพื้นที่"));
  }

  const hasVehicle = transportSelect.value !== "none";
  qsa(".vehicle-detail-field").forEach((field) => { field.hidden = !hasVehicle; });
  qs(".vehicle-count-field").hidden = !hasVehicle;
  if (!hasVehicle) {
    qs("#transport-policy").textContent = locationNote || l("Choose a vehicle type and model to see its daily rate.", "เลือกประเภทรถและรุ่นเพื่อดูราคาต่อวัน");
    syncVehicleRequirement();
    return;
  }

  const mode = transportSelect.value;
  const previousType = vehicleTypeSelect.value;
  const types = [...new Set(vehiclesFor(destination, mode).map((vehicle) => vehicle.type))];
  vehicleTypeSelect.innerHTML = types.map((type) => `<option value="${type}">${localizedVehicleType(type)}</option>`).join("");
  if (types.includes(previousType)) vehicleTypeSelect.value = previousType;
  syncVehicleModels();
  qs("#vehicle-count-label").textContent = mode === "moto" ? l("Motorcycles", "มอเตอร์ไซค์") : mode === "driver" ? l("Driver vehicles", "รถพร้อมคนขับ") : l("Cars", "รถยนต์");
  renderTransportPolicy();
  syncVehicleRequirement();
}

function renderTransportPolicy() {
  const vehicle = selectedVehicle();
  if (!vehicle) return;
  const note = transportLocationNote(destinationSelect.value);
  const dailyRate = l(`${formatTHB(vehicle.rate)} per vehicle per day.`, `${formatTHB(vehicle.rate)} ต่อคันต่อวัน`);
  const extras = l("Fuel, tolls, parking, ferries, overtime, and deposits are confirmed separately.", "ค่าเชื้อเพลิง ทางด่วน ที่จอดรถ เรือเฟอร์รี ค่าล่วงเวลา และเงินมัดจำจะยืนยันแยกต่างหาก");
  qs("#transport-policy").textContent = [dailyRate, note || extras].join(" ");
}

function syncMealDayOptions() {
  const days = durationDays();
  qs(".meal-builder").hidden = !days;
  if (!days) return;
  const previous = Number(qs("#meal-day").value || 1);
  qs("#meal-day").innerHTML = Array.from({ length: days }, (_, index) => `<option value="${index + 1}">${currentLanguage === "th" ? "วันที่" : "Day"} ${index + 1}</option>`).join("");
  qs("#meal-day").value = String(Math.min(previous, days));
  mealPlans = mealPlans.filter((meal) => meal.day <= days);
  renderMealPlans();
}

function localizedMealName(value) {
  const names = { Breakfast: "อาหารเช้า", Lunch: "อาหารกลางวัน", Dinner: "อาหารเย็น" };
  return currentLanguage === "th" ? names[value] || value : value;
}

function localizedMealPreference(value) {
  const names = {
    "Breakfast at hotel": "อาหารเช้าที่โรงแรม",
    "Local favorites & hidden gems": "ร้านท้องถิ่นและร้านลับ",
    "Halal-friendly": "อาหารฮาลาล",
    "Vegetarian-friendly": "อาหารมังสวิรัติ",
    "High-end restaurant": "ร้านอาหารระดับสูง",
    "Surprise me": "ให้เราเลือกให้"
  };
  return currentLanguage === "th" ? names[value] || value : value;
}

function localizedTierLabel(value) {
  const names = { budget: "ประหยัด", mid: "ระดับกลาง", premium: "พรีเมียม" };
  return currentLanguage === "th" ? names[value] || value : pricing.tiers[value]?.label || value;
}

function localizedBudgetProfile(profileKey) {
  if (currentLanguage !== "th") return budgetProfiles[profileKey];
  const thai = {
    budget: { label: "ตัวเลือกประหยัด", mealTitle: "อาหารท้องถิ่นคุ้มค่า", mealOptions: "อาหารเช้าที่โรงแรม ร้านท้องถิ่น ฮาลาล มังสวิรัติ หรือเดลิเวอรี" },
    mid: { label: "ตัวเลือกระดับกลาง", mealTitle: "อาหารท้องถิ่นและร้านยอดนิยม", mealOptions: "อาหารเช้าที่โรงแรม ร้านท้องถิ่น ร้านยอดนิยม ฮาลาล หรือมังสวิรัติ" },
    premium: { label: "ตัวเลือกพรีเมียม", mealTitle: "อาหารคัดสรรและระดับสูง", mealOptions: "อาหารเช้าที่โรงแรม ร้านท้องถิ่นที่คัดสรร ร้านระดับสูง หรือประสบการณ์กับเชฟ" }
  };
  return { ...budgetProfiles[profileKey], ...thai[profileKey] };
}

function localizedStyle(value) {
  const names = { "Slow & serene": "สบายและสงบ", "Social & vibrant": "สนุกและมีสีสัน", "Family explorer": "ครอบครัวนักสำรวจ", "Island reset": "พักใจบนเกาะ" };
  return currentLanguage === "th" ? names[value] || value : value;
}

function localizedPickup(value) {
  const names = { "Airport or station": "สนามบินหรือสถานี", Hotel: "โรงแรม", "Meet in the city": "พบกันในเมือง", "No pickup needed": "ไม่ต้องการรถรับ" };
  return currentLanguage === "th" ? names[value] || value : value;
}

function localizedAccessibility(value) {
  const names = { none: "ไม่มีความต้องการพิเศษ", "step-free": "เส้นทางไม่มีขั้นบันได", wheelchair: "แผนที่รองรับรถเข็น", "reduced-walking": "เดินน้อยลงและพักมากขึ้น", sensory: "การช่วยเหลือด้านการมองเห็น การได้ยิน หรือประสาทสัมผัส", other: "ความต้องการอื่น" };
  return currentLanguage === "th" ? names[value] || value : accessibilityLevelSelect.options[accessibilityLevelSelect.selectedIndex].text;
}

function localizedVehicleType(value) {
  const names = { Scooter: "สกู๊ตเตอร์", "Sport scooter": "สปอร์ตสกู๊ตเตอร์", "Touring scooter": "ทัวริ่งสกู๊ตเตอร์", Touring: "ทัวริ่ง", Sedan: "รถเก๋ง", "7-seater": "รถ 7 ที่นั่ง", Van: "รถตู้", Pickup: "รถกระบะ", Premium: "รถพรีเมียม" };
  return currentLanguage === "th" ? names[value] || value : value;
}

function renderMealPlans() {
  const list = qs("#meal-plan-list");
  list.innerHTML = "";
  if (!mealPlans.length) {
    const empty = document.createElement("span");
    empty.className = "meal-empty";
    empty.textContent = l("No meals planned yet. Restaurant costs stay outside this total.", "ยังไม่ได้วางแผนมื้ออาหาร ค่าอาหารไม่รวมในยอดนี้");
    list.append(empty);
    renderItineraryPlans();
    return;
  }
  mealPlans.sort((a, b) => a.day - b.day || ["Breakfast", "Lunch", "Dinner"].indexOf(a.meal) - ["Breakfast", "Lunch", "Dinner"].indexOf(b.meal));
  mealPlans.forEach((item) => {
    const row = document.createElement("div");
    row.className = "meal-plan-item";
    const copy = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = `${currentLanguage === "th" ? "วันที่" : "Day"} ${item.day} · ${localizedMealName(item.meal)}`;
    const small = document.createElement("small");
    small.textContent = `${item.restaurant} · ${localizedMealPreference(item.preference)} · ${l("pay directly at venue", "ชำระโดยตรงที่ร้าน")}`;
    copy.append(strong, small);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.dataset.removeMeal = item.id;
    remove.setAttribute("aria-label", `Remove Day ${item.day} ${item.meal}`);
    remove.textContent = "×";
    row.append(copy, remove);
    list.append(row);
  });
  renderItineraryPlans();
}

function destinationExperienceType() {
  const profile = hotelCatalog[destinationSelect.value].profile;
  if (["island", "coast", "phuket", "krabi", "pattaya", "kohLarn"].includes(profile)) return "coast";
  if (["chiangMai", "northern", "nature"].includes(profile)) return "nature";
  if (profile === "heritage") return "heritage";
  return "city";
}

function activitySuggestion(profileKey) {
  const type = destinationExperienceType();
  const suggestions = {
    city: {
      budget: ["Essential city highlights", "Choose temples, markets, public viewpoints, or one paid highlight."],
      mid: ["Culture plus a signature experience", "Choose a guided culture half-day, river experience, or evening attraction."],
      premium: ["Privately curated city days", "Choose private guiding, a priority experience, premium wellness, or a signature evening."]
    },
    coast: {
      budget: ["Beaches and local discoveries", "Choose beach time, viewpoints, walking streets, or one shared activity."],
      mid: ["Island or water highlights", "Choose a shared boat, snorkeling trip, or island day with relaxed local stops."],
      premium: ["Private coastal experiences", "Choose a private boat, premium water activity, spa time, or sunset experience."]
    },
    nature: {
      budget: ["Scenic essentials", "Choose temples, trails, waterfalls, viewpoints, or a local market."],
      mid: ["Guided nature and culture", "Choose a guided nature day, temple route, local craft, or food experience."],
      premium: ["Private nature and wellness", "Choose private guiding, a signature landscape experience, or premium wellness time."]
    },
    heritage: {
      budget: ["Historic essentials", "Choose historic parks, temples, local markets, or self-paced cultural stops."],
      mid: ["Guided heritage journey", "Choose a guided heritage route, museum stop, or local cultural experience."],
      premium: ["Private heritage immersion", "Choose a private expert-led route, premium transfers, or an exclusive cultural experience."]
    }
  };
  const [title, copy] = suggestions[type][profileKey];
  if (currentLanguage === "th") {
    const thaiSuggestions = {
      city: { budget: ["ไฮไลต์สำคัญในเมือง", "เลือกวัด ตลาด จุดชมวิวสาธารณะ หรือกิจกรรมมีค่าเข้าหนึ่งแห่ง"], mid: ["วัฒนธรรมและประสบการณ์เด่น", "เลือกทัวร์วัฒนธรรมครึ่งวัน กิจกรรมริมแม่น้ำ หรือสถานที่ยามค่ำ"], premium: ["วันเที่ยวเมืองแบบส่วนตัว", "เลือกไกด์ส่วนตัว กิจกรรมพิเศษ เวลเนสระดับสูง หรือค่ำคืนซิกเนเจอร์"] },
      coast: { budget: ["ชายหาดและการค้นพบท้องถิ่น", "เลือกเวลาริมหาด จุดชมวิว ถนนคนเดิน หรือกิจกรรมร่วมหนึ่งอย่าง"], mid: ["ไฮไลต์เกาะและกิจกรรมทางน้ำ", "เลือกทริปเรือ ดำน้ำตื้น หรือเที่ยวเกาะพร้อมจุดแวะสบาย ๆ"], premium: ["ประสบการณ์ชายฝั่งแบบส่วนตัว", "เลือกเรือส่วนตัว กิจกรรมทางน้ำระดับสูง สปา หรือกิจกรรมชมพระอาทิตย์ตก"] },
      nature: { budget: ["ธรรมชาติสำคัญ", "เลือกวัด เส้นทางธรรมชาติ น้ำตก จุดชมวิว หรือตลาดท้องถิ่น"], mid: ["ธรรมชาติและวัฒนธรรมพร้อมไกด์", "เลือกวันเที่ยวธรรมชาติพร้อมไกด์ เส้นทางวัด งานคราฟต์ หรืออาหาร"], premium: ["ธรรมชาติและเวลเนสแบบส่วนตัว", "เลือกไกด์ส่วนตัว ประสบการณ์ทิวทัศน์พิเศษ หรือเวลเนสระดับสูง"] },
      heritage: { budget: ["สถานที่ประวัติศาสตร์สำคัญ", "เลือกอุทยานประวัติศาสตร์ วัด ตลาด หรือจุดวัฒนธรรมแบบเที่ยวเอง"], mid: ["เส้นทางมรดกพร้อมไกด์", "เลือกเส้นทางประวัติศาสตร์พร้อมไกด์ พิพิธภัณฑ์ หรือกิจกรรมวัฒนธรรม"], premium: ["สัมผัสมรดกแบบส่วนตัว", "เลือกผู้เชี่ยวชาญส่วนตัว การเดินทางระดับสูง หรือประสบการณ์วัฒนธรรมพิเศษ"] }
    };
    const [thaiTitle, thaiCopy] = thaiSuggestions[type][profileKey];
    return { title: thaiTitle, copy: thaiCopy };
  }
  return { title, copy };
}

function candidateTransportOptions(profileKey, travelers) {
  const destination = destinationSelect.value;
  const modesByTier = {
    budget: ["none", "moto", "car"],
    mid: ["moto", "car", "driver"],
    premium: ["car", "driver"]
  };
  const modes = !vehiclesFor(destination, "moto").length
    ? ["none"]
    : !vehiclesFor(destination, "car").length ? ["none", "moto"] : modesByTier[profileKey];
  return modes.flatMap((mode) => {
    if (mode === "none") return { mode, vehicle: null, count: 0 };
    return vehiclesFor(destination, mode).map((vehicle) => ({ mode, vehicle, count: requiredVehicleCount(vehicle, travelers) }));
  });
}

function buildBudgetCandidates(profileKey) {
  const profile = budgetProfiles[profileKey];
  const days = Math.max(1, durationDays());
  const nights = chargedHotelNights(days);
  const travelers = travelerCount();
  const catalog = hotelCatalog[destinationSelect.value];
  const hotelProfile = hotelProfiles[catalog.profile][profile.tier];
  const roomCategory = "normal";
  const rooms = Math.max(requiredRoomCount(roomCategory, travelers), Math.round(Number(roomCountInput.value || 1)));
  const planSubtotal = pricing.tiers[profile.tier].perGuestDay * travelers * days;
  const activitySubtotal = pricing.tiers[profile.tier].activityPerGuestDay * travelers * days;
  const mealRange = mealBudgetRange(profileKey);
  if (mealRange.invalid || mealRange.maximum < mealRange.minimum) return [];
  const targetMeal = Math.min(mealRange.maximum, Math.max(mealRange.minimum, mealRange.suggested));
  const mealChoices = [...new Set([mealRange.minimum, targetMeal, mealRange.maximum].map(roundedHundred))];
  const transportOptions = candidateTransportOptions(profileKey, travelers);
  const candidates = [];
  const activity = activitySuggestion(profileKey);

  catalog[profile.tier].forEach((hotelName, hotelIndex) => {
    const hotelRate = hotelProfile.rates[hotelIndex] || hotelProfile.rates[0];
    const views = profileKey === "budget" ? ["standard"] : roomViewsFor(hotelName);
    for (const roomView of views) {
      const hotelSubtotal = Math.round(hotelRate * pricing.roomCategoryMultipliers[roomCategory] * pricing.roomViewMultipliers[roomView] * rooms * nights);
      transportOptions.forEach((transport) => {
        const transportSubtotal = transport.vehicle ? transport.vehicle.rate * days * transport.count : 0;
        mealChoices.forEach((mealSubtotal) => {
          const websiteSubtotal = planSubtotal + hotelSubtotal + transportSubtotal;
          candidates.push({
            id: `${profileKey}-${hotelIndex}-${roomView}-${transport.mode}-${transport.vehicle?.brand || "none"}-${transport.vehicle?.model || "none"}-${mealSubtotal}`,
            profileKey,
            profile,
            days,
            travelers,
            rooms,
            hotelIndex,
            hotelName,
            hotelOptions: catalog[profile.tier],
            hotelRate,
            roomCategory,
            roomView,
            planSubtotal,
            activitySubtotal,
            hotelSubtotal,
            transport,
            transportSubtotal,
            mealSubtotal,
            mealRange,
            websiteSubtotal,
            suggestedSpend: websiteSubtotal + mealSubtotal,
            activity
          });
        });
      });
    }
  });
  return candidates;
}

function formatTHBRange(values) {
  const low = Math.min(...values);
  const high = Math.max(...values);
  return low === high ? formatTHB(low) : `${formatTHB(low)}–${formatTHB(high)}`;
}

function refreshBudgetSuggestions() {
  const tripRange = tripBudgetRange();
  const minimum = tripRange.minimum;
  const maximum = tripRange.maximum;
  const rawMealRange = setRangeValidity(mealBudgetMinInput, mealBudgetMaxInput, "Meal budget", 0);
  const recommendations = qs("#budget-recommendations");
  const applyButton = qs("#apply-budget");
  const mealStatus = qs("#meal-budget-status");
  const fineDiningMinimum = 1400 * Math.max(1, Number(travelerInput.value || 1));
  const fineDiningBudgetTooLow = fineDiningInput.checked && rawMealRange.hasMaximum && rawMealRange.maximum < fineDiningMinimum;
  const unlockComfortLevels = () => tierInputs.forEach((input) => { input.disabled = false; });
  const resetSuggestions = (status, detail) => {
    lastBudgetRecommendation = null;
    lastBudgetMatches = [];
    recommendations.hidden = true;
    applyButton.disabled = true;
    qs("#budget-status").textContent = status;
    qs("#budget-spend").textContent = detail;
    qs("#budget-note").textContent = rawMealRange.hasMinimum
      ? l("Restaurant spending is a planning allowance only and will not be added to the website payment total.", "งบร้านอาหารใช้เพื่อวางแผนเท่านั้นและไม่เพิ่มในยอดชำระผ่านเว็บไซต์")
      : l("No meal cost is added unless you enter both meal-budget fields.", "จะไม่เพิ่มค่าอาหาร เว้นแต่คุณกรอกงบอาหารทั้งขั้นต่ำและสูงสุด");
    unlockComfortLevels();
    qs("#tier-budget-note").textContent = l("Enter a valid total budget range to see which comfort levels are affordable.", "กรอกช่วงงบรวมที่ถูกต้องเพื่อดูระดับความสะดวกสบายที่จ่ายได้");
  };

  if (rawMealRange.invalid || rawMealRange.hasMinimum !== rawMealRange.hasMaximum || fineDiningBudgetTooLow) {
    if (fineDiningBudgetTooLow) {
      mealBudgetMaxInput.setCustomValidity(currentLanguage === "th" ? `ควรกันงบอย่างน้อย ${formatTHB(fineDiningMinimum)} สำหรับไฟน์ไดนิ่งหนึ่งมื้อของกลุ่มนี้` : `Allow at least ${formatTHB(fineDiningMinimum)} for one fine-dining meal for this group.`);
      mealBudgetMaxInput.setAttribute("aria-invalid", "true");
    }
    mealStatus.classList.add("invalid");
    mealStatus.textContent = fineDiningBudgetTooLow
      ? currentLanguage === "th" ? `ควรกันงบอย่างน้อย ${formatTHB(fineDiningMinimum)} สำหรับไฟน์ไดนิ่งหนึ่งมื้อของผู้เดินทาง ${Math.max(1, Number(travelerInput.value || 1))} คน` : `Allow at least ${formatTHB(fineDiningMinimum)} for one fine-dining meal for ${Math.max(1, Number(travelerInput.value || 1))} guest${Number(travelerInput.value || 1) > 1 ? "s" : ""}.`
      : rawMealRange.invalidOrder
      ? l("Meal budget minimum cannot be higher than the maximum.", "งบอาหารขั้นต่ำต้องไม่สูงกว่างบสูงสุด")
      : rawMealRange.invalid
        ? l("Enter whole baht amounts of ฿0 or more.", "กรอกจำนวนเต็มตั้งแต่ 0 บาทขึ้นไป")
        : l("Enter both the meal budget minimum and maximum, or leave both blank.", "กรอกงบอาหารทั้งขั้นต่ำและสูงสุด หรือเว้นว่างทั้งสองช่อง");
    resetSuggestions(
      l("Check your meal budget range.", "ตรวจสอบช่วงงบอาหาร"),
      fineDiningBudgetTooLow
        ? currentLanguage === "th" ? `เพิ่มงบอาหารสูงสุดเป็นอย่างน้อย ${formatTHB(fineDiningMinimum)} เพื่อกันงบไฟน์ไดนิ่งหนึ่งมื้อ` : `Increase the meal maximum to at least ${formatTHB(fineDiningMinimum)} to protect one fine-dining meal.`
        : l("Both meal amounts must form a valid range before we can match the full trip.", "งบอาหารทั้งสองค่าต้องเป็นช่วงที่ถูกต้องก่อนจับคู่ทริปทั้งหมด")
    );
    return false;
  }

  mealStatus.classList.remove("invalid");
  if (rawMealRange.hasMinimum) {
    mealStatus.textContent = currentLanguage === "th"
      ? `กันงบ ${formatTHB(rawMealRange.minimum)}–${formatTHB(rawMealRange.maximum)} สำหรับค่าอาหาร${fineDiningInput.checked ? " รวมไฟน์ไดนิ่งหนึ่งมื้อ" : ""}`
      : `${formatTHB(rawMealRange.minimum)}–${formatTHB(rawMealRange.maximum)} reserved for restaurant bills${fineDiningInput.checked ? ", including one fine-dining meal" : ""}.`;
  } else {
    mealStatus.textContent = currentLanguage === "th"
      ? `ไม่เพิ่มงบอาหาร ${fineDiningInput.checked ? "บันทึกความต้องการไฟน์ไดนิ่งแล้ว แต่ค่าใช้จ่ายยังอยู่นอกประมาณการนี้" : "ค่าอาหารจากร้าน โรงแรม และเดลิเวอรีไม่รวมในประมาณการนี้"}`
      : `No meal budget added. ${fineDiningInput.checked ? "Your fine-dining preference is saved, but its cost remains outside this estimate." : "Restaurant, hotel dining, and delivery costs stay outside this estimate."}`;
  }

  if (tripRange.incomplete || !tripRange.hasMinimum) {
    resetSuggestions(
      tripRange.incomplete ? l("Enter both budget amounts or clear the range.", "กรอกงบทั้งสองยอด หรือล้างช่วงงบ") : l("Add a budget range for suggestions.", "ระบุช่วงงบเพื่อรับคำแนะนำ"),
      ""
    );
    return false;
  }
  if (tripRange.invalid || maximum < minimum) {
    resetSuggestions(tripRange.invalidOrder
      ? l("Maximum budget must be equal to or higher than the minimum.", "งบสูงสุดต้องเท่ากับหรือสูงกว่างบขั้นต่ำ")
      : l("Enter whole baht amounts of ฿1,000 or more.", "กรอกจำนวนเต็มตั้งแต่ 1,000 บาทขึ้นไปในแต่ละช่อง"), "");
    return false;
  }

  const candidates = ["budget", "mid", "premium"].flatMap(buildBudgetCandidates);
  const matches = candidates.filter((candidate) => candidate.suggestedSpend >= minimum && candidate.suggestedSpend <= maximum);
  const tierRank = { budget: 1, mid: 2, premium: 3 };
  const midpoint = (minimum + maximum) / 2;
  matches.sort((a, b) => tierRank[b.profileKey] - tierRank[a.profileKey]
    || Math.abs(a.suggestedSpend - midpoint) - Math.abs(b.suggestedSpend - midpoint)
    || b.suggestedSpend - a.suggestedSpend);
  const closestAbove = candidates
    .filter((candidate) => candidate.suggestedSpend > maximum)
    .sort((a, b) => a.suggestedSpend - b.suggestedSpend || tierRank[b.profileKey] - tierRank[a.profileKey])[0];
  const overage = closestAbove ? closestAbove.suggestedSpend - maximum : Infinity;
  const slightlyOver = !matches.length && closestAbove && overage <= allowedBudgetOverage(maximum);
  const recommendation = matches[0] || (slightlyOver ? closestAbove : null);
  const optionSet = matches.length ? matches : recommendation ? [recommendation] : [];
  const representativeMatches = ["budget", "mid", "premium"]
    .map((tier) => optionSet.filter((candidate) => candidate.profileKey === tier).sort((a, b) => b.suggestedSpend - a.suggestedSpend)[0])
    .filter(Boolean);
  lastBudgetRecommendation = recommendation;
  lastBudgetMatches = representativeMatches;

  const affordableTiers = new Set(candidates.filter((candidate) => candidate.suggestedSpend <= maximum).map((candidate) => candidate.profileKey));
  if (slightlyOver && recommendation) affordableTiers.add(recommendation.profileKey);
  tierInputs.forEach((input) => { input.disabled = !affordableTiers.has(input.value); });
  const tierChanged = qs('[name="plan-tier"]:checked')?.disabled && recommendation;
  if (tierChanged) chooseTier(recommendation.profileKey);
  const availableLabels = ["budget", "mid", "premium"].filter((tier) => affordableTiers.has(tier)).map(localizedTierLabel);
  qs("#tier-budget-note").textContent = availableLabels.length
    ? currentLanguage === "th" ? `ใช้ได้กับงบนี้: ${availableLabels.join(" · ")} ระดับที่สูงกว่าถูกล็อกเพื่อรักษางบสูงสุด` : `Available for this budget: ${availableLabels.join(" · ")}. Higher comfort levels are locked to protect your maximum.`
    : l("No comfort level fits this maximum yet. Increase the maximum or shorten the trip.", "ยังไม่มีระดับความสะดวกสบายที่ตรงกับงบสูงสุดนี้ โปรดเพิ่มงบหรือลดจำนวนวัน");

  if (!recommendation) {
    recommendations.hidden = true;
    applyButton.disabled = true;
    const cheapestAbove = candidates.filter((candidate) => candidate.suggestedSpend > maximum).sort((a, b) => a.suggestedSpend - b.suggestedSpend)[0];
    qs("#budget-status").textContent = l("No complete combination fits this range yet.", "ยังไม่มีชุดตัวเลือกครบถ้วนที่อยู่ในช่วงงบนี้");
    qs("#budget-spend").textContent = cheapestAbove
      ? currentLanguage === "th" ? `ทริปครบชุดที่ใกล้ที่สุดสูงกว่างบสูงสุด ${formatTHB(cheapestAbove.suggestedSpend - maximum)} โปรดเพิ่มงบ ลดจำนวนวัน${rawMealRange.hasMinimum ? " หรือลดงบอาหาร" : ""}` : `The closest complete trip is ${formatTHB(cheapestAbove.suggestedSpend - maximum)} above your maximum. Increase the maximum, shorten the trip${rawMealRange.hasMinimum ? ", or reduce the meal range" : ""}.`
      : l("Adjust the range or trip details to continue.", "ปรับช่วงงบหรือรายละเอียดทริปเพื่อดำเนินการต่อ");
    qs("#budget-note").textContent = l("Best fit is disabled until the complete estimated trip is inside the range or only slightly above it.", "จะใช้ตัวเลือกที่เหมาะที่สุดได้เมื่อประมาณการทั้งทริปอยู่ในช่วงงบหรือสูงกว่าเพียงเล็กน้อย");
    return Boolean(tierChanged);
  }

  recommendations.hidden = false;
  applyButton.disabled = false;
  const recommendationProfile = localizedBudgetProfile(recommendation.profileKey);

  if (matches.length > 1) {
    qs("#budget-status").textContent = currentLanguage === "th" ? `มี ${matches.length} ชุดตัวเลือกครบถ้วน · ${recommendationProfile.label} เหมาะที่สุด` : `${matches.length} complete combinations fit · ${recommendation.profile.label} is the best fit`;
  } else if (matches.length === 1) {
    qs("#budget-status").textContent = currentLanguage === "th" ? `${recommendationProfile.label} อยู่ในช่วงงบของคุณ` : `${recommendation.profile.label} fits inside your budget range`;
  } else {
    qs("#budget-status").textContent = currentLanguage === "th" ? `ตัวเลือกที่ใกล้เคียงที่สุดสูงกว่าเล็กน้อย ${formatTHB(overage)}` : `Closest best fit is slightly higher by ${formatTHB(overage)}`;
  }
  qs("#budget-spend").textContent = currentLanguage === "th"
    ? `ช่วงงบ ${formatTHB(minimum)}–${formatTHB(maximum)} · ค่าใช้จ่ายทริปที่เหมาะที่สุด ${formatTHB(recommendation.suggestedSpend)} · ชำระผ่านเว็บไซต์ ${formatTHB(recommendation.websiteSubtotal)}`
    : `Your range ${formatTHB(minimum)}–${formatTHB(maximum)} · best-fit trip spend ${formatTHB(recommendation.suggestedSpend)} · website card payment ${formatTHB(recommendation.websiteSubtotal)}`;

  const packageOptions = representativeMatches.map((candidate) => `${localizedTierLabel(candidate.profile.tier)} ${formatTHB(candidate.planSubtotal)}`);
  qs("#budget-package-title").textContent = representativeMatches.length > 1
    ? currentLanguage === "th" ? `เหมาะ ${representativeMatches.length} ระดับ · ${recommendation.days} วัน` : `${representativeMatches.length} comfort levels fit · ${recommendation.days} days`
    : currentLanguage === "th" ? `${localizedTierLabel(recommendation.profile.tier)} · แพ็กเกจ ${recommendation.days} วัน` : `${pricing.tiers[recommendation.profile.tier].label} · ${recommendation.days}-day travel package`;
  qs("#budget-package-copy").textContent = currentLanguage === "th" ? `ระดับที่จ่ายได้: ${packageOptions.join(" · ")} ตัวเลือกเหมาะที่สุด: ${recommendationProfile.label} สำหรับ ${recommendation.travelers} คน` : `Affordable levels: ${packageOptions.join(" · ")}. Best fit: ${recommendation.profile.label} for ${recommendation.travelers} guest${recommendation.travelers > 1 ? "s" : ""}.`;

  const hotelNames = [...new Set(optionSet.map((candidate) => candidate.hotelName))];
  qs("#budget-hotel-title").textContent = currentLanguage === "th" ? `มีโรงแรม ${hotelNames.length} ตัวเลือก · ${formatTHBRange(optionSet.map((candidate) => candidate.hotelSubtotal))}` : `${hotelNames.length} hotel options fit · ${formatTHBRange(optionSet.map((candidate) => candidate.hotelSubtotal))}`;
  qs("#budget-hotel-copy").textContent = currentLanguage === "th" ? `${hotelNames.slice(0, 6).join(" · ")}${hotelNames.length > 6 ? ` · และอีก ${hotelNames.length - 6} แห่ง` : ""} ตัวเลือกเหมาะที่สุด: ห้องปกติ ${roomViewLabel(recommendation.roomView)} ที่ ${recommendation.hotelName}` : `${hotelNames.slice(0, 6).join(" · ")}${hotelNames.length > 6 ? ` · plus ${hotelNames.length - 6} more` : ""}. Best fit: normal room with ${roomViewLabel(recommendation.roomView)} at ${recommendation.hotelName}.`;

  const activityTitles = [...new Set(optionSet.map((candidate) => candidate.activity.title))];
  qs("#budget-activity-title").textContent = currentLanguage === "th" ? `${activityTitles.join(" · ")} · รวมงบ ${formatTHB(recommendation.activitySubtotal)}` : `${activityTitles.join(" · ")} · ${formatTHB(recommendation.activitySubtotal)} included allowance`;
  qs("#budget-activity-copy").textContent = currentLanguage === "th" ? `${recommendation.activity.copy} งบนี้รวมอยู่ในราคาแพ็กเกจแล้ว รายการบัตรเข้าชมที่แน่นอนจะยืนยันก่อนชำระเงิน` : `${recommendation.activity.copy} This allowance is already inside the travel-package price; exact ticket inclusions are confirmed before payment.`;

  const transportLabels = optionSet.map((candidate) => {
    const label = candidate.transport.mode === "driver" ? l("Private driver", "รถพร้อมคนขับ") : candidate.transport.mode === "moto" ? l("Motorcycle", "มอเตอร์ไซค์") : candidate.transport.mode === "car" ? l("Self-drive car", "รถยนต์ขับเอง") : l("No agency transportation", "ไม่ใช้รถของบริษัท");
    return `${label} ${formatTHB(candidate.transportSubtotal)}`;
  });
  const distinctTransportLabels = [...new Set(transportLabels)];
  qs("#budget-transport-title").textContent = currentLanguage === "th" ? `มีการเดินทาง ${distinctTransportLabels.length} ตัวเลือก · ${formatTHBRange(optionSet.map((candidate) => candidate.transportSubtotal))}` : `${distinctTransportLabels.length} transportation option${distinctTransportLabels.length > 1 ? "s" : ""} · ${formatTHBRange(optionSet.map((candidate) => candidate.transportSubtotal))}`;
  qs("#budget-transport-copy").textContent = currentLanguage === "th" ? `${distinctTransportLabels.slice(0, 5).join(" · ")} ตัวเลือกเหมาะที่สุด: ${recommendation.transport.vehicle ? `${recommendation.transport.vehicle.brand} ${recommendation.transport.vehicle.model} × ${recommendation.transport.count}` : "ไม่ใช้รถของบริษัท"}` : `${distinctTransportLabels.slice(0, 5).join(" · ")}. Best fit: ${recommendation.transport.vehicle ? `${recommendation.transport.vehicle.brand} ${recommendation.transport.vehicle.model} × ${recommendation.transport.count}` : "no agency transportation"}.`;

  if (recommendation.mealRange.hasBudget) {
    const mealLabels = optionSet.map((candidate) => `${localizedBudgetProfile(candidate.profileKey).mealTitle} ${formatTHB(candidate.mealSubtotal)}`);
    const distinctMealLabels = [...new Set(mealLabels)];
    qs("#budget-meal-title").textContent = currentLanguage === "th" ? `มีงบอาหาร ${distinctMealLabels.length} ตัวเลือก · ${formatTHBRange(optionSet.map((candidate) => candidate.mealSubtotal))}` : `${distinctMealLabels.length} meal allowance option${distinctMealLabels.length > 1 ? "s" : ""} · ${formatTHBRange(optionSet.map((candidate) => candidate.mealSubtotal))}`;
    qs("#budget-meal-copy").textContent = currentLanguage === "th" ? `${distinctMealLabels.slice(0, 5).join(" · ")} ตัวเลือกเหมาะที่สุด: ${recommendationProfile.mealOptions}${fineDiningInput.checked ? " พร้อมกันงบไฟน์ไดนิ่งหนึ่งมื้อ" : ""} ชำระกับร้านโดยตรง` : `${distinctMealLabels.slice(0, 5).join(" · ")}. Best-fit choices: ${recommendation.profile.mealOptions}${fineDiningInput.checked ? ", with one fine-dining meal protected" : ""}. Pay restaurants directly.`;
    qs("#budget-note").textContent = currentLanguage === "th" ? `${slightlyOver ? `ตัวเลือกนี้สูงกว่างบสูงสุด ${formatTHB(overage)} ` : ""}ชำระผ่านเว็บไซต์ ${formatTHB(recommendation.websiteSubtotal)} และกัน ${formatTHB(recommendation.mealSubtotal)} ไว้ชำระค่าอาหารโดยตรง` : `${slightlyOver ? `This best fit is ${formatTHB(overage)} above your maximum. ` : ""}Website card payment: ${formatTHB(recommendation.websiteSubtotal)}. Keep ${formatTHB(recommendation.mealSubtotal)} outside the website for restaurant bills.`;
  } else {
    qs("#budget-meal-title").textContent = l("No meal budget added · ฿0", "ไม่เพิ่มงบอาหาร · ฿0");
    qs("#budget-meal-copy").textContent = currentLanguage === "th" ? `เลือกร้าน อาหารโรงแรม หรือเดลิเวอรีได้อย่างอิสระ${fineDiningInput.checked ? " รวมความต้องการไฟน์ไดนิ่ง" : ""} ชำระกับร้านหรือผู้ให้บริการโดยตรง` : `Choose restaurants, hotel dining, or delivery freely${fineDiningInput.checked ? ", including your fine-dining preference" : ""}. Pay the restaurant or delivery provider directly.`;
    qs("#budget-note").textContent = currentLanguage === "th" ? `${slightlyOver ? `ตัวเลือกนี้สูงกว่างบสูงสุด ${formatTHB(overage)} ` : ""}ชำระผ่านเว็บไซต์ ${formatTHB(recommendation.websiteSubtotal)} ไม่ประมาณการหรือเรียกเก็บค่าอาหาร` : `${slightlyOver ? `This best fit is ${formatTHB(overage)} above your maximum. ` : ""}Website card payment: ${formatTHB(recommendation.websiteSubtotal)}. Meal costs are not estimated or charged.`;
  }
  return Boolean(tierChanged);
}

function applyBudgetSuggestion() {
  if (!lastBudgetRecommendation) return;
  const recommendation = lastBudgetRecommendation;
  chooseTier(recommendation.profile.tier);
  syncHotels();
  hotelSelect.value = `${recommendation.profile.tier}-${recommendation.hotelIndex}`;
  roomCategorySelect.value = recommendation.roomCategory;
  syncHotelFields();
  roomViewSelect.value = recommendation.roomView;
  roomCountAutomatic = true;
  syncRoomRequirement();
  transportSelect.value = recommendation.transport.mode;
  syncTransportFields();
  if (recommendation.transport.vehicle) {
    vehicleTypeSelect.value = recommendation.transport.vehicle.type;
    syncVehicleModels();
    vehicleModelSelect.value = vehicleKey(recommendation.transport.vehicle);
    vehicleCountAutomatic = true;
    vehicleCountInput.value = String(recommendation.transport.count);
  }
  appliedMealAllowance = recommendation.mealSubtotal;
  appliedBestFitOverage = recommendation.suggestedSpend > Number(tripBudgetMaxInput.value || 0);
  qs("#meal-preference").value = recommendation.profile.mealPreference;
  calculateEstimate();
  const maximum = Number(tripBudgetMaxInput.value || 0);
  const overage = recommendation.suggestedSpend - maximum;
  showToast(currentLanguage === "th"
    ? `ใช้${localizedBudgetProfile(recommendation.profileKey).label}แล้ว${overage > 0 ? ` · สูงกว่างบสูงสุดเล็กน้อย ${formatTHB(overage)}` : " · อยู่ในช่วงงบของคุณ"}`
    : `${recommendation.profile.label} applied${overage > 0 ? ` · ${formatTHB(overage)} slightly above the maximum` : " inside your budget range"}.`);
}

function calculateEstimate() {
  const days = durationDays();
  if (!days) {
    const message = l("Choose valid trip dates to calculate your estimate.", "เลือกวันที่เดินทางที่ถูกต้องเพื่อคำนวณราคา");
    qs("#estimate-total").textContent = "—";
    qs("#estimate-note").textContent = message;
    qs("#estimate-breakdown").textContent = "";
    qs("#estimate-budget-alert").textContent = "";
    qs("#budget-status").textContent = message;
    qs("#budget-spend").textContent = "";
    qs("#budget-recommendations").hidden = true;
    qs("#apply-budget").disabled = true;
    qs("#review-trip-button").disabled = true;
    return null;
  }
  const composition = travelerComposition();
  const travelers = travelerCount();
  const nights = hotelSelect.value === "own" ? 0 : chargedHotelNights(days);
  const tier = selectedTier();
  const rooms = hotelSelect.value === "own"
    ? 0
    : Math.max(requiredRoomCount(roomCategorySelect.value, travelers), Math.round(Number(roomCountInput.value || 1)));
  const planSubtotal = pricing.tiers[tier].perGuestDay * travelers * days;
  const activitySubtotal = pricing.tiers[tier].activityPerGuestDay * travelers * days;
  const serviceSubtotal = planSubtotal - activitySubtotal;
  const roomCategoryMultiplier = pricing.roomCategoryMultipliers[roomCategorySelect.value];
  const roomViewMultiplier = pricing.roomViewMultipliers[roomViewSelect.value];
  const hotelRate = selectedHotelRate();
  const hotelSubtotal = Math.round(hotelRate * roomCategoryMultiplier * roomViewMultiplier * rooms * nights);
  const vehicle = selectedVehicle();
  const vehicleCount = vehicle
    ? Math.max(requiredVehicleCount(vehicle, travelers), Math.round(Number(vehicleCountInput.value || 1)))
    : 0;
  const transportSubtotal = vehicle ? vehicle.rate * days * vehicleCount : 0;
  const websiteTotal = planSubtotal + hotelSubtotal + transportSubtotal;
  const meals = mealBudgetRange(tier);
  const recommendedMealAllowance = Math.min(meals.maximum, Math.max(meals.minimum, meals.suggested));
  const mealAllowance = appliedMealAllowance === null ? recommendedMealAllowance : appliedMealAllowance;
  const total = websiteTotal + mealAllowance;
  qs("#estimate-label").textContent = meals.hasBudget ? l("Estimated total trip spend", "ค่าใช้จ่ายทริปรวมโดยประมาณ") : l("Website estimate · meals excluded", "ประมาณการเว็บไซต์ · ไม่รวมอาหาร");
  qs("#estimate-total").textContent = formatTHB(total);
  const roomNote = hotelSelect.value === "own" ? l("hotel not included", "ไม่รวมโรงแรม") : currentLanguage === "th" ? `${rooms} ห้อง` : `${rooms} room${rooms > 1 ? "s" : ""}`;
  const nightNote = nights ? currentLanguage === "th" ? `พักโรงแรม ${nights} คืน` : `${nights} hotel night${nights > 1 ? "s" : ""}` : l("hotel booked separately", "จองโรงแรมแยกเอง");
  qs("#estimate-note").textContent = currentLanguage === "th" ? `สำหรับ ${travelers} คน · ${days} วัน · ${roomNote} · ${nightNote}` : `for ${travelers} guest${travelers > 1 ? "s" : ""} · ${days} day${days > 1 ? "s" : ""} · ${roomNote} · ${nightNote}`;
  qs("#estimate-breakdown").textContent = meals.hasBudget
    ? currentLanguage === "th" ? `แพ็กเกจ ${formatTHB(planSubtotal)} (กิจกรรม ${formatTHB(activitySubtotal)}) + โรงแรม ${formatTHB(hotelSubtotal)} + การเดินทาง ${formatTHB(transportSubtotal)} + งบอาหารชำระตรง ${formatTHB(mealAllowance)} · บัตร ${formatTHB(websiteTotal)}` : `Package ${formatTHB(planSubtotal)} (activities ${formatTHB(activitySubtotal)}) + hotel ${formatTHB(hotelSubtotal)} + transport ${formatTHB(transportSubtotal)} + meal budget ${formatTHB(mealAllowance)} paid direct · card ${formatTHB(websiteTotal)}`
    : currentLanguage === "th" ? `แพ็กเกจ ${formatTHB(planSubtotal)} (กิจกรรม ${formatTHB(activitySubtotal)}) + โรงแรม ${formatTHB(hotelSubtotal)} + การเดินทาง ${formatTHB(transportSubtotal)} · ไม่รวมอาหาร · บัตร ${formatTHB(websiteTotal)}` : `Package ${formatTHB(planSubtotal)} (activities ${formatTHB(activitySubtotal)}) + hotel ${formatTHB(hotelSubtotal)} + transport ${formatTHB(transportSubtotal)} · meals excluded · card ${formatTHB(websiteTotal)}`;

  const tierChanged = refreshBudgetSuggestions();
  if (tierChanged && !budgetTierRecalculation) {
    budgetTierRecalculation = true;
    syncHotels();
    const recalculated = calculateEstimate();
    budgetTierRecalculation = false;
    return recalculated;
  }

  const tripRange = tripBudgetRange();
  const allowedMaximum = tripRange.maximum + (appliedBestFitOverage ? allowedBudgetOverage(tripRange.maximum) : 0);
  const overBudget = tripRange.hasMinimum && tripRange.hasMaximum && !tripRange.invalid && total > allowedMaximum;
  const belowRange = tripRange.hasMinimum && tripRange.hasMaximum && !tripRange.invalid && total < tripRange.minimum;
  const reviewButton = qs("#review-trip-button");
  const invalidBudget = !tripBudgetMinInput.validity.valid || !tripBudgetMaxInput.validity.valid;
  const invalidMealBudget = !mealBudgetMinInput.validity.valid || !mealBudgetMaxInput.validity.valid;
  reviewButton.disabled = composition.invalid || overBudget || invalidBudget || invalidMealBudget;
  const alert = qs("#estimate-budget-alert");
  if (overBudget) {
    alert.textContent = currentLanguage === "th" ? `ตัวเลือกนี้สูงกว่างบสูงสุด ${formatTHB(total - tripRange.maximum)} ใช้คำแนะนำที่เหมาะที่สุดหรือเลือกตัวเลือกที่ถูกลงก่อนดำเนินการต่อ` : `This selection is ${formatTHB(total - tripRange.maximum)} above your maximum. Use Best Fit or choose lower-cost options before continuing.`;
  } else if (invalidBudget) {
    alert.textContent = l("Check the trip budget range.", "ตรวจสอบช่วงงบทริป");
  } else if (invalidMealBudget) {
    alert.textContent = l("Check the range under Meal planning.", "ตรวจสอบช่วงงบในส่วนวางแผนมื้ออาหาร");
  } else if (composition.invalid) {
    alert.textContent = l("Check your traveler counts.", "ตรวจสอบจำนวนผู้เดินทาง");
  } else if (belowRange) {
    alert.textContent = l(`${formatTHB(tripRange.minimum - total)} below your budget minimum.`, `ต่ำกว่างบขั้นต่ำ ${formatTHB(tripRange.minimum - total)}`);
  } else if (appliedBestFitOverage && total > tripRange.maximum) {
    alert.textContent = currentLanguage === "th" ? `ตัวเลือกที่เหมาะที่สุดสูงกว่างบสูงสุดเล็กน้อย ${formatTHB(total - tripRange.maximum)}` : `Best Fit is slightly above your maximum by ${formatTHB(total - tripRange.maximum)}.`;
  } else {
    alert.textContent = "";
  }
  return { days, nights, travelers, rooms, tier, vehicle, vehicleCount, planSubtotal, serviceSubtotal, activitySubtotal, hotelSubtotal, transportSubtotal, mealAllowance, hasMealBudget: meals.hasBudget, websiteTotal, total };
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const entranceAnimations = new WeakMap();
const hero = qs(".hero");
const heroStage = qs(".hero-stage");
const heroSceneControls = qs(".hero-scene-controls");
const heroSceneButtons = qsa("[data-hero-scene-choice]", heroSceneControls);
const heroSceneImages = qsa("[data-hero-image]", heroStage);
const heroSceneCaption = qs("#hero-scene-caption");
const heroSceneAction = qs("[data-hero-destination]");
const heroSceneMessage = qs(".hero-scene-message");
const heroSceneKeys = { Krabi: "krabi", "Chiang Mai": "chiangMai", Bangkok: "bangkok" };
let heroSceneRequest = 0;
let heroImageTransition = null;
const suitcase = qs("#travel-suitcase");
const suitcaseSave = qs("#suitcase-save");
const suitcaseList = qs("#suitcase-destinations");
const suitcaseCount = qs("#suitcase-count");
const suitcaseStatus = qs("#suitcase-status");
const packingInputs = qsa("[data-packing-item]", suitcase);
const suitcaseStorageKey = "twarMalSuitcase";
let suitcaseCanStore = true;
let storedSuitcase;
try {
  storedSuitcase = JSON.parse(localStorage.getItem(suitcaseStorageKey));
} catch {
  suitcaseCanStore = false;
}
const suitcaseDestinations = new Set((Array.isArray(storedSuitcase?.destinations) ? storedSuitcase.destinations : [])
  .filter((scene) => Object.hasOwn(heroSceneKeys, scene)));
const packedItems = new Set(Array.isArray(storedSuitcase?.packed) ? storedSuitcase.packed : []);

function saveSuitcase() {
  try {
    localStorage.setItem(suitcaseStorageKey, JSON.stringify({ destinations: [...suitcaseDestinations], packed: [...packedItems] }));
    suitcaseCanStore = true;
  } catch {
    suitcaseCanStore = false;
  }
}

function renderSuitcase() {
  const scene = hero.dataset.heroScene;
  const copy = translations[currentLanguage];
  const sceneName = copy[`hero.${heroSceneKeys[scene]}.name`];
  const saved = suitcaseDestinations.has(scene);
  suitcaseSave.textContent = l(`Save ${sceneName}`, `บันทึก${sceneName}`);
  suitcaseSave.setAttribute("aria-pressed", String(saved));
  suitcaseCount.hidden = !suitcaseDestinations.size;
  suitcaseCount.textContent = suitcaseDestinations.size;
  qs(".suitcase-actions small").textContent = copy[suitcaseCanStore ? "suitcase.storage" : "suitcase.session"];
  suitcaseList.hidden = !suitcaseDestinations.size;
  suitcaseList.replaceChildren(...Array.from(suitcaseDestinations, (destination) => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = copy[`hero.${heroSceneKeys[destination]}.action`];
    button.addEventListener("click", () => openPlanner({ destination }));
    row.append(button);
    return row;
  }));
  packingInputs.forEach((input) => { input.checked = packedItems.has(input.dataset.packingItem); });
}

suitcaseSave.addEventListener("click", () => {
  const scene = hero.dataset.heroScene;
  const wasSaved = suitcaseDestinations.delete(scene);
  if (!wasSaved) suitcaseDestinations.add(scene);
  saveSuitcase();
  renderSuitcase();
  const name = translations[currentLanguage][`hero.${heroSceneKeys[scene]}.name`];
  suitcaseStatus.textContent = wasSaved
    ? l(`Removed ${name} from the suitcase.`, `นำ${name}ออกจากกระเป๋าเดินทางแล้ว`)
    : l(`Saved ${name} in the suitcase.`, `บันทึก${name}ในกระเป๋าเดินทางแล้ว`);
  animateEntrance(suitcaseCount, { distance: 3, duration: 250 });
});
packingInputs.forEach((input) => input.addEventListener("change", () => {
  const item = input.dataset.packingItem;
  if (input.checked) packedItems.add(item);
  else packedItems.delete(item);
  saveSuitcase();
  const storageMessage = suitcaseCanStore ? "suitcase.storage" : "suitcase.session";
  qs(".suitcase-actions small").textContent = translations[currentLanguage][storageMessage];
}));
suitcase.hidden = false;
renderSuitcase();
const heroTiltMotion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
let heroTiltFrame = 0;

function resetHeroTilt() {
  cancelAnimationFrame(heroTiltFrame);
  heroStage.style.removeProperty("--hero-tilt-x");
  heroStage.style.removeProperty("--hero-tilt-y");
  heroStage.style.removeProperty("--hero-reflection-x");
  heroStage.style.removeProperty("--hero-reflection-y");
}

heroStage.addEventListener("pointermove", (event) => {
  if (!heroTiltMotion.matches || event.pointerType === "touch") return;
  cancelAnimationFrame(heroTiltFrame);
  heroTiltFrame = requestAnimationFrame(() => {
    const bounds = heroStage.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)) - 0.5;
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)) - 0.5;
    heroStage.style.setProperty("--hero-tilt-x", `${-y * 11}deg`);
    heroStage.style.setProperty("--hero-tilt-y", `${x * 13}deg`);
    heroStage.style.setProperty("--hero-reflection-x", `${x * 65}%`);
    heroStage.style.setProperty("--hero-reflection-y", `${y * 55}%`);
  });
});
heroStage.addEventListener("pointerleave", resetHeroTilt);
heroStage.addEventListener("pointercancel", resetHeroTilt);
heroTiltMotion.addEventListener("change", resetHeroTilt);

function renderHeroSceneCopy() {
  const key = `hero.${heroSceneKeys[hero.dataset.heroScene]}`;
  const copy = translations[currentLanguage];
  qs("strong", heroSceneCaption).textContent = copy[`${key}.name`];
  qs("span", heroSceneCaption).textContent = copy[`${key}.region`];
  qs("span", heroSceneAction).textContent = copy[`${key}.action`];
  heroSceneControls.setAttribute("aria-label", copy["hero.scenes"]);
}

function commitHeroScene(button, image) {
  const scene = button.dataset.heroSceneChoice;
  heroSceneImages.forEach((item) => item.classList.toggle("active", item === image));
  hero.dataset.heroScene = scene;
  heroSceneAction.dataset.heroDestination = scene;
  heroSceneButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  renderHeroSceneCopy();
  renderSuitcase();
  animateEntrance(heroSceneCaption, { distance: 5, duration: 350 });
}

function revealHeroScene(button, image) {
  if (reducedMotion.matches || typeof image.animate !== "function") {
    commitHeroScene(button, image);
    return Promise.resolve();
  }

  // Keep the outgoing photo opaque below the incoming one for the entire fade.
  image.classList.add("is-entering");
  const animation = image.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 360,
    easing: "ease-in-out",
    fill: "both"
  });
  entranceAnimations.set(image, animation);
  const finish = () => {
    commitHeroScene(button, image);
    image.classList.remove("is-entering");
    animation.cancel();
    heroImageTransition = null;
  };
  heroImageTransition = animation.finished.then(finish, finish);
  return heroImageTransition;
}

heroSceneControls.hidden = false;
heroSceneButtons.forEach((button) => button.addEventListener("click", async () => {
  const scene = button.dataset.heroSceneChoice;
  const request = ++heroSceneRequest;
  heroSceneMessage.hidden = true;
  heroSceneControls.setAttribute("aria-busy", "true");
  try {
    const image = heroSceneImages.find((item) => item.dataset.heroImage === scene);
    await image.decode();
    if (heroImageTransition) await heroImageTransition;
    if (request === heroSceneRequest && hero.dataset.heroScene !== scene) {
      await revealHeroScene(button, image);
    }
  } catch {
    if (request !== heroSceneRequest) return;
    heroSceneMessage.textContent = l("The image couldn’t load. Try this destination again.", "โหลดภาพไม่สำเร็จ ลองเลือกจุดหมายนี้อีกครั้ง");
    heroSceneMessage.hidden = false;
  } finally {
    if (request === heroSceneRequest) heroSceneControls.removeAttribute("aria-busy");
  }
}));

function animateEntrance(element, { distance = 8, opacity = 0.55, duration = 300, delay = 0 } = {}) {
  entranceAnimations.get(element)?.cancel();
  if (reducedMotion.matches || typeof element.animate !== "function") return;
  const animation = element.animate(
    [{ opacity, translate: `0 ${distance}px` }, { opacity: 1, translate: "0 0" }],
    { duration, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" }
  );
  entranceAnimations.set(element, animation);
}

reducedMotion.addEventListener("change", () => {
  if (!reducedMotion.matches) return;
  for (const animation of document.getAnimations()) {
    if (entranceAnimations.get(animation.effect?.target) === animation) animation.cancel();
  }
});

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      sectionObserver.unobserve(target);
      animateEntrance(target, { distance: 12, opacity: 0.78, duration: 460 });
    }
  });
  qsa(".intro-copy, .section-heading-row, .trip-tool, .tier-card, .package-card, .final-cta-content")
    .forEach((element) => sectionObserver.observe(element));
}

const travelTransition = qs(".travel-transition");

function playTravelTransition() {
  if (reducedMotion.matches || typeof travelTransition.animate !== "function") return;
  entranceAnimations.get(travelTransition)?.cancel();
  const transition = travelTransition.animate([
    { transform: "translateX(-110%)", opacity: 0 },
    { transform: "translateX(-40%)", opacity: .72, offset: .36 },
    { transform: "translateX(108%)", opacity: 0 }
  ], { duration: 640, easing: "cubic-bezier(.3, .02, .6, 1)" });
  entranceAnimations.set(travelTransition, transition);
}

qsa(".nav-links a, .hero .play-link").forEach((link) => link.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  playTravelTransition();
}));

const plannerDialog = qs(".planner-modal");
const bookingConfirmation = qs("#booking-confirmation");
let planScrollTop = 0;
let planReviewOpener;

function showPlannerStep(step) {
  plannerForm.hidden = step !== 0;
  bookingReview.hidden = step !== 1;
  bookingConfirmation.hidden = step !== 2;
  qsa(".step-indicator span").forEach((indicator, index) => indicator.classList.toggle("active", index === step));
}

function openPlanner(options = {}) {
  if (!plannerModal.classList.contains("open")) plannerReturnFocus = document.activeElement;
  const previousDestination = destinationSelect.value;
  if (options.destination && destinations.includes(options.destination)) destinationSelect.value = options.destination;
  const destinationChanged = previousDestination !== destinationSelect.value;
  if (destinationChanged) {
    mealPlans = [];
    itineraryPlans = [];
    itineraryEdits.clear();
    itineraryDayPicker.value = "1";
  }
  if (destinationChanged || options.startDate || options.duration || options.tier || options.transport) clearAppliedBestFit();
  if (options.startDate && options.endDate) {
    plannerDates.start.value = options.startDate;
    plannerDates.end.value = options.endDate;
  } else if (options.duration) {
    if (!plannerDates.start.validity.valid) plannerDates.start.value = suggestedStartDate;
    plannerDates.end.value = addCalendarDays(plannerDates.start.value, Number(options.duration) - 1);
  }
  syncDateRange(plannerDates);
  if (options.style) {
    plannerStyle.value = options.style;
    qs("#planner-itinerary").open = true;
  }
  if (options.tier) chooseTier(options.tier);
  if (options.transport) {
    transportSelect.value = options.transport;
    vehicleCountAutomatic = true;
    syncTransportFields();
    if (options.vehicle && transportSelect.value === options.transport) {
      vehicleTypeSelect.value = options.vehicle.type;
      syncVehicleModels();
      vehicleModelSelect.value = vehicleKey(options.vehicle);
    }
  }
  syncHotels(!destinationChanged && !options.tier);
  syncTransportFields();
  syncMealDayOptions();
  syncTravelerComposition();
  if (options.route) {
    itineraryEdits.set(itineraryEditKey(1), itineraryFromRoute(1, options.route));
    itineraryDayPicker.value = "1";
    showToast(l("Sample route added to Day 1.", "เพิ่มเส้นทางตัวอย่างในวันที่ 1 แล้ว"));
  }
  syncItineraryDays();
  showPlannerStep(0);
  calculateEstimate();
  plannerModal.classList.add("open");
  plannerModal.inert = false;
  plannerModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  plannerDialog.scrollTop = 0;
  destinationSelect.focus({ preventScroll: true });
  playTravelTransition();
}

function clearPreviewCard() {
  qsa(".checkout-card input").forEach((input) => {
    input.value = "";
    input.setCustomValidity("");
  });
}

function closeModal(modal) {
  modal.classList.remove("open");
  if (modal === plannerModal) clearPreviewCard();
  if (modal === accountModal) qsa('input[type="password"]', accountModal).forEach((input) => { input.value = ""; });
  if (!qsa(".modal-shell.open").length) document.body.classList.remove("modal-open");
  const returnFocus = modal === plannerModal ? plannerReturnFocus : accountReturnFocus;
  if (returnFocus?.isConnected) returnFocus.focus();
  modal.inert = true;
  modal.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  const toast = qs("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3800);
}

qsa(".open-planner").forEach((button) => button.addEventListener("click", () => openPlanner()));
qs("[data-hero-destination]").addEventListener("click", (event) => {
  openPlanner({ destination: event.currentTarget.dataset.heroDestination });
});
qsa("[data-close-modal]").forEach((button) => button.addEventListener("click", () => closeModal(plannerModal)));
qsa("[data-close-account]").forEach((button) => button.addEventListener("click", () => closeModal(accountModal)));

qs("#trip-finder").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!syncDateRange(quickDates)) return;
  openPlanner({
    destination: quickDestinationSelect.value,
    startDate: quickDates.start.value,
    endDate: quickDates.end.value,
    style: qs("#quick-style").value
  });
});

qsa(".destination-card").forEach((card) => card.addEventListener("click", () => {
  qs("button", card).focus({ preventScroll: true });
  openPlanner({ destination: card.dataset.destination });
}));

qsa(".destination-list button").forEach((button) => button.addEventListener("click", () => openPlanner({ destination: button.textContent })));
qsa(".package-card button").forEach((button) => button.addEventListener("click", () => openPlanner({ duration: button.closest(".package-card").dataset.duration })));
qsa(".tier-card").forEach((button) => button.addEventListener("click", () => openPlanner({ tier: button.dataset.tier })));
const selectedStyle = () => qs('input[name="style-preview"]:checked');
const styleDestination = qs("#style-destination");
const sampleDay = qs("#sample-day");
const sampleExtraStops = qs("#sample-extra-stops");
const optionalStops = new Set();

function selectedSampleRoute() {
  const route = travelRoute(styleDestination.value, selectedStyle().value);
  route[1].push(...optionalStops);
  return route;
}

function stopDetails(stop, destination) {
  const [english, thai, description, descriptionThai] = Array.isArray(stop) ? stop : [stop, stop];
  const title = document.createElement("strong");
  title.textContent = l(english, thai);
  const note = document.createElement("p");
  note.textContent = l(description, descriptionThai);
  const map = document.createElement("a");
  map.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l(english, thai)}, ${destination}, Thailand`)}`;
  map.target = "_blank";
  map.rel = "noopener noreferrer";
  map.textContent = l("Map ↗", "แผนที่ ↗");
  map.setAttribute("aria-label", l(`Open map for ${english} in a new tab`, `เปิดแผนที่ ${thai} ในแท็บใหม่`));
  const detail = document.createElement("div");
  detail.className = "sample-stop-detail";
  detail.append(title);
  if (note.textContent) detail.append(note);
  detail.append(map);
  return detail;
}

function renderStopGroups(container, destination, route, actionForStop) {
  container.replaceChildren(...itineraryPeriods.map((period, groupIndex) => {
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = translations[currentLanguage][`style.${period}`];
    const list = document.createElement("ul");
    route[groupIndex].forEach((stop, index) => {
      const row = document.createElement("li");
      row.append(stopDetails(stop, destination));
      if (actionForStop) row.append(actionForStop(stop, period, index));
      list.append(row);
    });
    section.append(heading, list);
    if (!list.childElementCount) {
      const empty = document.createElement("p");
      empty.className = "sample-note";
      empty.textContent = l("No stops planned.", "ยังไม่มีจุดแวะ");
      section.append(empty);
    }
    return section;
  }));
}

function itineraryTimeOptions(selectedPeriod) {
  return itineraryPeriods.map((period) =>
    new Option(translations[currentLanguage][`style.${period}`], period, false, period === selectedPeriod));
}

function renderItineraryStopOptions(item) {
  const destination = destinationSelect.value;
  const chosen = Object.values(item.stops).flat();
  const catalog = travelStops[destination].filter((stop) =>
    !chosen.some((current) => current === stop || (!Array.isArray(current) &&
      stop.slice(0, 2).some((name) => name.toLowerCase() === current.toLowerCase()))));
  const container = qs("#itinerary-catalog");
  container.replaceChildren(...catalog.map((stop) => {
    const row = document.createElement("div");
    row.className = "itinerary-catalog-stop";
    const time = document.createElement("select");
    time.setAttribute("aria-label", l(`Time for ${stop[0]}`, `ช่วงเวลาสำหรับ${stop[1]}`));
    const initialTime = travelStops[destination].indexOf(stop) >= 6 ? "evening" : "afternoon";
    time.replaceChildren(...itineraryTimeOptions(initialTime));
    const add = document.createElement("button");
    add.type = "button";
    add.className = "itinerary-add";
    add.textContent = l("Add", "เพิ่ม");
    add.setAttribute("aria-label", l(`Add ${stop[0]}`, `เพิ่ม${stop[1]}`));
    add.addEventListener("click", () => {
      item.stops[time.value].push(stop);
      saveItineraryDay(item);
      qs("#itinerary-add-stops summary").focus({ preventScroll: true });
    });
    const controls = document.createElement("div");
    controls.className = "itinerary-add-controls";
    controls.append(time, add);
    row.append(stopDetails(stop, destination), controls);
    return row;
  }));
  if (!catalog.length) {
    const empty = document.createElement("p");
    empty.className = "sample-note";
    empty.textContent = l("All suggested places are on this day. You can still add a custom stop.", "เพิ่มสถานที่แนะนำครบแล้ว ยังเพิ่มจุดแวะที่กำหนดเองได้");
    container.append(empty);
  }
}

function renderStylePreview() {
  const destination = styleDestination.value;
  const route = selectedSampleRoute();
  qs(".style-art").dataset.styleArt = selectedStyle().dataset.sample;
  renderStopGroups(sampleDay, destination, route);
  const primary = new Set(travelRoute(destination, selectedStyle().value).flat());
  const extras = travelStops[destination].filter((stop) => !primary.has(stop));
  sampleExtraStops.replaceChildren(...extras.map((stop) => {
    const row = document.createElement("div");
    row.className = "sample-extra";
    const option = document.createElement("input");
    option.type = "checkbox";
    option.checked = optionalStops.has(stop);
    option.setAttribute("aria-label", l(`Add ${stop[0]} to the route`, `เพิ่ม${stop[1]}ในเส้นทาง`));
    option.addEventListener("change", () => {
      if (option.checked) optionalStops.add(stop);
      else optionalStops.delete(stop);
      const focusIndex = extras.indexOf(stop);
      renderStylePreview();
      qsa("input", sampleExtraStops)[focusIndex].focus({ preventScroll: true });
    });
    row.append(option, stopDetails(stop, destination));
    return row;
  }));
  const count = route.flat().length;
  const status = l(`${count} stops · ${destination}`, `${count} จุดแวะ · ${destination}`);
  qs("#sample-stop-count").textContent = status;
}

function updateSampleRoute() {
  optionalStops.clear();
  renderStylePreview();
  qsa("section", sampleDay).forEach((group, index) => {
    animateEntrance(group, { delay: index * 32 });
  });
}

const rideDestination = qs("#ride-destination");
const rideModel = qs("#ride-model");
const rideModes = qsa('input[name="ride-mode"]');
const selectedRideMode = () => rideModes.find((option) => option.checked)?.value || "none";
let preferredRideMode = selectedRideMode();

function selectedRideVehicle() {
  return vehiclesFor(rideDestination.value, selectedRideMode()).find((vehicle) => vehicleKey(vehicle) === rideModel.value);
}

function renderRidePrice() {
  const vehicle = selectedRideVehicle();
  qs("#ride-price").textContent = vehicle ? formatTHB(vehicle.rate) : "—";
  qs("#ride-capacity").textContent = vehicle ? l(`Capacity: ${vehicle.capacity} people`, `รองรับ ${vehicle.capacity} คน`) : "";
}

function syncRideChoices() {
  const destination = rideDestination.value;
  for (const option of rideModes) {
    const vehicles = vehiclesFor(destination, option.value);
    option.disabled = !vehicles.length;
    qs(`[data-ride-rate="${option.value}"]`).textContent = transportRateLabel(vehicles);
  }
  const availableMode = rideModes.find((option) => option.value === preferredRideMode && !option.disabled)
    || rideModes.find((option) => !option.disabled);
  rideModes.forEach((option) => { option.checked = option === availableMode; });
  const restriction = qs("#ride-restriction");
  restriction.textContent = transportLocationNote(destination);
  restriction.hidden = !restriction.textContent;
  const previousModel = rideModel.value;
  const vehicles = vehiclesFor(destination, selectedRideMode());
  rideModel.disabled = !vehicles.length;
  qs("#use-transport").disabled = !vehicles.length;
  rideModel.replaceChildren(...vehicles.map((vehicle) =>
    new Option(`${vehicle.brand} ${vehicle.model} · ${vehicle.year} · ${formatTHB(vehicle.rate)}`, vehicleKey(vehicle))
  ));
  if (!vehicles.length) rideModel.add(new Option(l("No vehicles available", "ไม่มีรถให้บริการ"), ""));
  if (vehicles.some((vehicle) => vehicleKey(vehicle) === previousModel)) rideModel.value = previousModel;
  renderRidePrice();
}

styleDestination.replaceChildren(...destinations.map((name) => new Option(name, name)));
styleDestination.value = quickDestinationSelect.value;
styleDestination.addEventListener("change", updateSampleRoute);
qs(".style-choices").addEventListener("change", updateSampleRoute);
qs("#use-style").addEventListener("click", () => {
  openPlanner({ destination: styleDestination.value, style: selectedStyle().value, route: selectedSampleRoute() });
});
rideDestination.replaceChildren(...destinations.map((name) => new Option(name, name)));
rideDestination.value = quickDestinationSelect.value;
const rideModeOptions = qs(".ride-choices");
for (const control of [rideDestination, rideModeOptions, rideModel]) {
  control.addEventListener("change", () => {
    if (control === rideModeOptions) preferredRideMode = selectedRideMode();
    if (control === rideModel) renderRidePrice();
    else syncRideChoices();
    animateEntrance(qs(".ride-result"));
  });
}
qs("#use-transport").addEventListener("click", () => openPlanner({
  destination: rideDestination.value,
  transport: selectedRideMode(),
  vehicle: selectedRideVehicle()
}));

qsa(".filter-tabs button").forEach((button) => button.addEventListener("click", () => {
  qsa(".filter-tabs button").forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  const filter = button.dataset.filter;
  qs(".destination-grid").classList.toggle("is-filtered", filter !== "all");
  const cards = qsa(".destination-card");
  cards.forEach((card) => {
    card.hidden = filter !== "all" && !card.dataset.category.split(" ").includes(filter);
  });
  cards.filter((card) => !card.hidden)
    .forEach((card, index) => animateEntrance(card, { opacity: 0.72, delay: index * 32 }));
}));

const directory = qs("#destination-directory");
const destinationSearch = qs("#destination-search");
const destinationNameAliases = {
  "Chiang Mai": "เชียงใหม่", "Chiang Rai": "เชียงราย", Pattaya: "พัทยา", Phuket: "ภูเก็ต",
  Bangkok: "กรุงเทพ กรุงเทพมหานคร BKK", Krabi: "กระบี่", Rayong: "ระยอง Ra Yong",
  "Hua Hin": "หัวหิน", "Cha-am": "ชะอำ Cha Am", Kanchanaburi: "กาญจนบุรี", "Koh Samui": "เกาะสมุย",
  "Nakhon Nayok": "นครนายก", "Khao Kho": "เขาค้อ Khaoko", "Khao Yai": "เขาใหญ่",
  "Koh Phi Phi": "เกาะพีพี", "Koh Tao": "เกาะเต่า", "Koh Phangan": "เกาะพะงัน",
  "Koh Lipe": "เกาะหลีเป๊ะ", "Koh Chang": "เกาะช้าง", "Koh Samet": "เกาะเสม็ด",
  Ayutthaya: "อยุธยา", Sukhothai: "สุโขทัย", "Koh Larn": "เกาะล้าน Koh Lan Ko Lan"
};

function filterDestinationDirectory() {
  const query = destinationSearch.value.trim().toLowerCase().split(/\s+/);
  let matches = 0;
  qsa("#destination-list button").forEach((button) => {
    const name = button.textContent.trim();
    const searchText = `${name} ${destinationNameAliases[name] || ""}`.toLowerCase();
    button.hidden = !query.every((term) => searchText.includes(term));
    if (!button.hidden) matches += 1;
  });
  qs("#destination-search-status").textContent = matches
    ? l(`${matches} destination${matches === 1 ? "" : "s"}`, `${matches} จุดหมาย`)
    : l("No destinations match your search.", "ไม่พบจุดหมายที่ตรงกับการค้นหา");
}

destinationSearch.addEventListener("input", filterDestinationDirectory);
qs(".all-destinations-toggle").addEventListener("click", (event) => {
  directory.hidden = !directory.hidden;
  event.currentTarget.setAttribute("aria-expanded", String(!directory.hidden));
  if (!directory.hidden) {
    filterDestinationDirectory();
    animateEntrance(directory);
  }
});

for (const input of [quickDates.start, quickDates.end]) {
  input.addEventListener("input", () => syncDateRange(quickDates));
}

[plannerDates.start, plannerDates.end].forEach((input) => input.addEventListener("input", () => {
  clearAppliedBestFit();
  syncDateRange(plannerDates);
  syncMealDayOptions();
  syncItineraryDays();
  calculateEstimate();
}));

[adultInput, childInput, seniorInput].forEach((input) => input.addEventListener("input", () => {
  clearAppliedBestFit();
  syncTravelerComposition(true);
  syncRoomRequirement(true);
  syncVehicleRequirement(true);
  renderItineraryPlans();
  calculateEstimate();
}));

[hotelSelect, roomCategorySelect, roomViewSelect, bedTypeSelect, roomCountInput, vehicleCountInput].forEach((input) => input.addEventListener("input", () => {
  clearAppliedBestFit();
  if (input === roomCountInput) roomCountAutomatic = false;
  if (input === vehicleCountInput) vehicleCountAutomatic = false;
  if (input === hotelSelect) {
    syncHotelFields();
    syncRoomRequirement();
  }
  if (input === roomCategorySelect || input === roomCountInput) syncRoomRequirement(input === roomCategorySelect);
  if (input === vehicleCountInput) syncVehicleRequirement();
  calculateEstimate();
  if (input === hotelSelect || input === roomViewSelect) {
    animateEntrance(qs(".estimate-dock-price"), { distance: 4, opacity: .65, duration: 230 });
  }
}));

[tripBudgetMinInput, tripBudgetMaxInput, mealBudgetMinInput, mealBudgetMaxInput].forEach((input) => input.addEventListener("input", () => {
  clearAppliedBestFit();
  calculateEstimate();
}));
fineDiningInput.addEventListener("input", () => {
  clearAppliedBestFit();
  calculateEstimate();
});
qs("#apply-budget").addEventListener("click", applyBudgetSuggestion);

transportSelect.addEventListener("input", () => {
  clearAppliedBestFit();
  vehicleCountAutomatic = true;
  vehicleTypeSelect.value = "";
  syncTransportFields(true);
  syncVehicleRequirement(true);
  renderItineraryPlans();
  calculateEstimate();
});

vehicleTypeSelect.addEventListener("input", () => {
  clearAppliedBestFit();
  syncVehicleModels();
  syncTransportFields();
  syncVehicleRequirement(true);
  calculateEstimate();
});

vehicleModelSelect.addEventListener("input", () => {
  clearAppliedBestFit();
  renderTransportPolicy();
  syncVehicleRequirement(true);
  renderItineraryPlans();
  calculateEstimate();
});

destinationSelect.addEventListener("change", () => {
  clearAppliedBestFit();
  if (mealPlans.length) showToast(l("Meal plans cleared because the destination changed.", "ล้างแผนมื้ออาหารแล้วเนื่องจากเปลี่ยนจุดหมาย"));
  mealPlans = [];
  renderMealPlans();
  syncHotels();
  syncTransportFields(true);
  itineraryEdits.clear();
  itineraryDayPicker.value = "1";
  syncItineraryDays();
  calculateEstimate();
});

tierInputs.forEach((input) => input.addEventListener("change", () => {
  clearAppliedBestFit();
  syncHotels();
  calculateEstimate();
}));

plannerStyle.addEventListener("change", () => {
  qs("#planner-itinerary").open = true;
  syncItineraryDays();
});

itineraryDayPicker.addEventListener("change", renderItineraryPlans);

[qs("#pickup-point"), accessibilityLevelSelect, qs("#must-see")].forEach((input) =>
  input.addEventListener("input", renderItineraryPlans));

qs("#regenerate-itinerary").addEventListener("click", () => {
  const day = Number(itineraryDayPicker.value);
  itineraryEdits.delete(itineraryEditKey(day));
  syncItineraryDays();
  showToast(l(`Day ${day} reset to the suggested stops.`, `คืนจุดแวะที่แนะนำสำหรับวันที่ ${day} แล้ว`));
});

const customItineraryStop = qs("#custom-itinerary-stop");
const customItineraryStatus = qs("#custom-itinerary-status");
customItineraryStop.addEventListener("input", () => { customItineraryStatus.textContent = ""; });
qs("#add-custom-itinerary-stop").addEventListener("click", () => {
  const item = itineraryPlans[Number(itineraryDayPicker.value) - 1];
  if (!item) return;
  const name = customItineraryStop.value.trim();
  if (!name) {
    customItineraryStatus.textContent = l("Enter a place or activity.", "กรอกชื่อสถานที่หรือกิจกรรม");
    customItineraryStop.focus();
    return;
  }
  const normalized = name.toLowerCase();
  const match = travelStops[destinationSelect.value].find((stop) =>
    stop.slice(0, 2).some((title) => title.toLowerCase() === normalized));
  if (Object.values(item.stops).flat().some((stop) => stop === match || itineraryStopName(stop).toLowerCase() === normalized)) {
    customItineraryStatus.textContent = l("That stop is already on this day.", "มีจุดแวะนี้ในวันนี้แล้ว");
    return;
  }
  item.stops[qs("#custom-itinerary-time").value].push(match || name);
  customItineraryStop.value = "";
  saveItineraryDay(item);
  customItineraryStatus.textContent = l("Stop added.", "เพิ่มจุดแวะแล้ว");
});
customItineraryStop.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing) return;
  event.preventDefault();
  qs("#add-custom-itinerary-stop").click();
});

qs("#meal-type").addEventListener("input", () => {
  if (qs("#meal-type").value !== "Breakfast" && qs("#meal-preference").value === "Breakfast at hotel") {
    qs("#meal-preference").value = "Local favorites & hidden gems";
  }
});

qs("#meal-preference").addEventListener("input", () => {
  if (qs("#meal-preference").value === "Breakfast at hotel") qs("#meal-type").value = "Breakfast";
  if (qs("#meal-preference").value === "High-end restaurant") fineDiningInput.checked = true;
  clearAppliedBestFit();
  calculateEstimate();
});

qs("#add-meal").addEventListener("click", () => {
  const preference = qs("#meal-preference").value;
  if (preference === "High-end restaurant") fineDiningInput.checked = true;
  const hotelName = hotelSelect.value === "own" ? l("Customer's hotel", "โรงแรมที่ลูกค้าจอง") : hotelSelect.options[hotelSelect.selectedIndex].text.split(" · ")[0];
  const typedRestaurant = qs("#restaurant-name").value.trim();
  const restaurant = typedRestaurant || (preference === "Breakfast at hotel" ? hotelName : l("Twar Mal to recommend", "ให้ Twar Mal แนะนำ"));
  const day = Number(qs("#meal-day").value);
  const meal = qs("#meal-type").value;
  const existing = mealPlans.find((item) => item.day === day && item.meal === meal);
  const nextMeal = { id: existing?.id || String(Date.now()), day, meal, preference, restaurant };
  mealPlans = existing
    ? mealPlans.map((item) => item.id === existing.id ? nextMeal : item)
    : [...mealPlans, nextMeal];
  qs("#restaurant-name").value = "";
  renderMealPlans();
  clearAppliedBestFit();
  calculateEstimate();
  showToast(existing
    ? l("Meal updated. Its restaurant bill is not included in the total.", "อัปเดตมื้ออาหารแล้ว ค่าอาหารจากร้านไม่รวมในยอดทั้งหมด")
    : l("Meal added. Its restaurant bill is not included in the total.", "เพิ่มมื้ออาหารแล้ว ค่าอาหารจากร้านไม่รวมในยอดทั้งหมด"));
});

qs("#meal-plan-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-meal]");
  if (!button) return;
  mealPlans = mealPlans.filter((meal) => meal.id !== button.dataset.removeMeal);
  renderMealPlans();
  clearAppliedBestFit();
  calculateEstimate();
});

plannerForm.addEventListener("invalid", (event) => {
  const details = event.target.closest(".planner-options");
  if (details) details.open = true;
}, true);

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const composition = syncTravelerComposition();
  if (composition.invalid) {
    adultInput.reportValidity();
    return;
  }
  const estimate = calculateEstimate();
  if (!estimate || qs("#review-trip-button").disabled) return;
  const tripBudgetMinimum = Number(tripBudgetMinInput.value || 0);
  const tripBudgetMaximum = Number(tripBudgetMaxInput.value || 0);
  const roomCategory = roomCategorySelect.options[roomCategorySelect.selectedIndex].text;
  const roomView = roomViewSelect.options[roomViewSelect.selectedIndex].text;
  const bedType = bedTypeSelect.options[bedTypeSelect.selectedIndex].text;
  const vehicleDescription = estimate.vehicle
    ? `${localizedVehicleType(estimate.vehicle.type)} · ${estimate.vehicle.brand} ${estimate.vehicle.model} ${estimate.vehicle.year} × ${estimate.vehicleCount}`
    : l("No Twar Mal transportation", "ไม่ใช้รถของ Twar Mal");
  const startDateLabel = formatTripDateRange(plannerDates.start.value, plannerDates.end.value);
  const rows = [
    [l("Destination", "จุดหมาย"), destinationSelect.value],
    [l("Travel dates", "วันที่เดินทาง"), startDateLabel],
    [l("Travelers", "ผู้เดินทาง"), currentLanguage === "th" ? `รวม ${estimate.travelers} คน · ผู้ใหญ่ ${composition.adults} · เด็ก ${composition.children} · ผู้สูงอายุ ${composition.seniors}` : `${estimate.travelers} total · ${composition.adults} adult${composition.adults === 1 ? "" : "s"} · ${composition.children} child${composition.children === 1 ? "" : "ren"} · ${composition.seniors} senior${composition.seniors === 1 ? "" : "s"}`],
    [l("Comfort level", "ระดับความสะดวกสบาย"), localizedTierLabel(estimate.tier)],
    [l("Travel style", "สไตล์การเดินทาง"), localizedStyle(qs("#planner-style").value)],
    [l("Arrival / pickup", "การเดินทางถึง / จุดรับ"), localizedPickup(qs("#pickup-point").value)],
    [l("Journey design & support", "การออกแบบและดูแลทริป"), formatTHB(estimate.serviceSubtotal)],
    [l("Attractions & activities allowance", "งบสถานที่และกิจกรรม"), `${formatTHB(estimate.activitySubtotal)} · ${l("included in package", "รวมในแพ็กเกจ")}`]
  ];
  const accessibilityLevel = localizedAccessibility(accessibilityLevelSelect.value);
  const accessibilityNotes = accessibilityNotesInput.value.trim();
  if (accessibilityLevelSelect.value !== "none" || accessibilityNotes) rows.push([l("Accessibility", "การเข้าถึง"), `${accessibilityLevel}${accessibilityNotes ? ` · ${accessibilityNotes}` : ""}`]);
  const arrivalDetails = qs("#arrival-details").value.trim();
  if (arrivalDetails) rows.push([l("Arrival details", "รายละเอียดการเดินทางถึง"), arrivalDetails]);
  const mustSee = qs("#must-see").value.trim();
  if (mustSee) rows.push([l("Must-see places & activities", "สถานที่และกิจกรรมที่ต้องไป"), mustSee]);
  if (hotelSelect.value === "own") {
    rows.push([l("Hotel", "โรงแรม"), l("Booked separately · ฿0", "จองแยกเอง · ฿0")]);
  } else {
    rows.push(
      [l("Hotel", "โรงแรม"), `${hotelSelect.options[hotelSelect.selectedIndex].text} · ${formatTHB(estimate.hotelSubtotal)}`],
      [l("Hotel stay", "จำนวนคืนโรงแรม"), currentLanguage === "th" ? `${estimate.nights} คืน` : `${estimate.nights} night${estimate.nights > 1 ? "s" : ""}`],
      [l("Rooms", "ห้องพัก"), `${estimate.rooms} × ${roomCategory}`],
      [l("View", "วิว"), roomView],
      [l("Bed", "เตียง"), `${bedType} · ${l("no price change", "ราคาไม่เปลี่ยน")}`]
    );
  }
  rows.push([l("Transport", "การเดินทาง"), `${vehicleDescription} · ${formatTHB(estimate.transportSubtotal)}`]);
  rows.push(mealBudgetMinInput.value !== "" && mealBudgetMaxInput.value !== ""
    ? [l("Meal budget", "งบอาหาร"), `${formatTHB(estimate.mealAllowance)} · ${l("paid directly to restaurants or delivery providers", "ชำระกับร้านหรือผู้ให้บริการเดลิเวอรีโดยตรง")}`]
    : [l("Meal cost", "ค่าอาหาร"), l("Not added · pay restaurants, hotels, or delivery providers directly", "ไม่เพิ่มในยอด · ชำระกับร้าน โรงแรม หรือเดลิเวอรีโดยตรง")]);
  rows.push([estimate.hasMealBudget ? l("Estimated total trip spend", "ค่าใช้จ่ายทริปรวมโดยประมาณ") : l("Website booking estimate", "ประมาณการจองผ่านเว็บไซต์"), formatTHB(estimate.total)]);
  if (tripBudgetMinimum >= 1000 && tripBudgetMaximum >= tripBudgetMinimum) {
    rows.splice(2, 0, [l("Trip budget range", "ช่วงงบทริป"), `${formatTHB(tripBudgetMinimum)}–${formatTHB(tripBudgetMaximum)}`]);
    if (lastBudgetRecommendation) {
      const recommendationIsInRange = lastBudgetRecommendation.suggestedSpend >= tripBudgetMinimum && lastBudgetRecommendation.suggestedSpend <= tripBudgetMaximum;
      const matchLabel = recommendationIsInRange
        ? currentLanguage === "th" ? `มี ${lastBudgetMatches.length} ระดับในช่วงงบ` : `${lastBudgetMatches.length} comfort option${lastBudgetMatches.length > 1 ? "s" : ""} in range`
        : currentLanguage === "th" ? `ตัวเลือกเหมาะที่สุดสูงกว่างบ ${formatTHB(lastBudgetRecommendation.suggestedSpend - tripBudgetMaximum)}` : `Best fit ${formatTHB(lastBudgetRecommendation.suggestedSpend - tripBudgetMaximum)} above maximum`;
      rows.splice(3, 0, [l("Budget guidance", "คำแนะนำงบ"), `${matchLabel} · ${l("best-fit spend", "ค่าใช้จ่ายที่เหมาะที่สุด")} ${formatTHB(lastBudgetRecommendation.suggestedSpend)}`]);
    }
  }
  const mealBudgetMinimum = Number(mealBudgetMinInput.value || 0);
  const mealBudgetMaximum = Number(mealBudgetMaxInput.value || 0);
  if (mealBudgetMinInput.value !== "" && mealBudgetMaxInput.value !== "" && mealBudgetMaximum >= mealBudgetMinimum) {
    rows.push([l("Meal budget range", "ช่วงงบอาหาร"), `${formatTHB(mealBudgetMinimum)}–${formatTHB(mealBudgetMaximum)}${fineDiningInput.checked ? l(" · includes one fine-dining meal", " · รวมไฟน์ไดนิ่งหนึ่งมื้อ") : ""}`]);
  }
  if (!mealPlans.length) rows.push([l("Meals", "มื้ออาหาร"), l("Not planned · restaurant bills excluded", "ยังไม่วางแผน · ไม่รวมค่าอาหารจากร้าน")]);
  mealPlans.forEach((meal) => rows.push([`${currentLanguage === "th" ? "วันที่" : "Day"} ${meal.day} · ${localizedMealName(meal.meal)}`, `${meal.restaurant} · ${localizedMealPreference(meal.preference)} · ${l("pay directly", "ชำระโดยตรง")}`]));
  itineraryPlans.forEach((day) => rows.push([
    l(`Day ${day.day} itinerary`, `แผนวันที่ ${day.day}`),
    itineraryPeriods.map((period) =>
      `${translations[currentLanguage][`style.${period}`]}: ${day.stops[period].map(itineraryStopName).join(" · ") || l("Flexible", "ยืดหยุ่น")}`
    ).concat(itineraryPlanningNotes(day.day)).join("\n")
  ]));
  rows.push([l("Quote status", "สถานะราคา"), l("Planning estimate only · availability and final written quotation must be confirmed before real payment", "เป็นเพียงประมาณการเพื่อวางแผน · ต้องยืนยันห้องว่างและใบเสนอราคาสุดท้ายก่อนชำระเงินจริง")]);
  const specialRequest = qs("#special-request").value.trim();
  if (specialRequest) rows.push([l("Special requests", "คำขอพิเศษ"), specialRequest]);
  qs("#review-title").textContent = currentLanguage === "th" ? `${estimate.days} วันใน ${destinationSelect.value}` : `${estimate.days} day${estimate.days > 1 ? "s" : ""} in ${destinationSelect.value}`;
  const reviewLines = qs("#review-lines");
  reviewLines.innerHTML = "";
  rows.forEach(([key, value]) => {
    const row = document.createElement("div");
    const label = document.createElement("span");
    const detail = document.createElement("strong");
    label.textContent = key;
    detail.textContent = value;
    row.append(label, detail);
    reviewLines.append(row);
  });
  qs("#review-total").textContent = formatTHB(estimate.websiteTotal);
  if (bookingReview.hidden) {
    planScrollTop = plannerDialog.scrollTop;
    planReviewOpener = event.submitter || document.activeElement;
  }
  showPlannerStep(1);
  plannerDialog.scrollTop = 0;
  qs("#review-title").focus({ preventScroll: true });
  animateEntrance(bookingReview);
  if (event.submitter) playTravelTransition();
});

qs(".back-to-plan").addEventListener("click", () => {
  showPlannerStep(0);
  plannerDialog.scrollTop = planScrollTop;
  (planReviewOpener || qs("#review-trip-button")).focus({ preventScroll: true });
  animateEntrance(plannerForm);
  playTravelTransition();
});

qsa(".checkout-card input").forEach((input) => input.addEventListener("input", () => input.setCustomValidity("")));
qs("#card-number").addEventListener("input", (event) => {
  event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
});
qs("#card-expiry").addEventListener("input", (event) => {
  const digits = event.currentTarget.value.replace(/\D/g, "").slice(0, 4);
  event.currentTarget.value = digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
});

function passesLuhn(number) {
  let sum = 0;
  let shouldDouble = false;
  for (let index = number.length - 1; index >= 0; index -= 1) {
    let digit = Number(number[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function validatePreviewCard() {
  const name = qs("#card-name");
  const number = qs("#card-number");
  const expiry = qs("#card-expiry");
  const cvc = qs("#card-cvc");
  const digits = number.value.replace(/\D/g, "");
  name.setCustomValidity(name.value.trim().length >= 2 ? "" : l("Enter the cardholder name.", "กรอกชื่อผู้ถือบัตร"));
  number.setCustomValidity(digits.length >= 13 && digits.length <= 19 && passesLuhn(digits) ? "" : l("Enter a valid card number.", "กรอกหมายเลขบัตรที่ถูกต้อง"));
  const expiryMatch = expiry.value.trim().match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/);
  let expiryValid = false;
  if (expiryMatch) {
    const expiryMonth = Number(expiryMatch[1]);
    const expiryYear = 2000 + Number(expiryMatch[2]);
    const expiryDate = new Date(expiryYear, expiryMonth, 0, 23, 59, 59);
    expiryValid = expiryDate >= new Date();
  }
  expiry.setCustomValidity(expiryValid ? "" : l("Enter a valid future expiry date in MM / YY format.", "กรอกวันหมดอายุในอนาคตที่ถูกต้องในรูปแบบ MM / YY"));
  cvc.setCustomValidity(/^\d{3,4}$/.test(cvc.value.trim()) ? "" : l("Enter a valid 3 or 4 digit CVC.", "กรอกรหัส CVC ที่ถูกต้อง 3 หรือ 4 หลัก"));
  const invalid = [name, number, expiry, cvc].find((input) => !input.checkValidity());
  if (invalid) {
    invalid.reportValidity();
    return false;
  }
  return true;
}

qs("#demo-payment").addEventListener("click", () => {
  if (!validatePreviewCard()) return;
  clearPreviewCard();
  qs("#toast").classList.remove("show");
  qs("#confirmation-destination").textContent = destinationSelect.value;
  qs("#confirmation-dates").textContent = formatTripDateRange(plannerDates.start.value, plannerDates.end.value);
  showPlannerStep(2);
  plannerDialog.scrollTop = 0;
  qs("#booking-confirmation-title").focus({ preventScroll: true });
});

qs("#fill-test-card").addEventListener("click", () => {
  const nextYear = String((new Date().getFullYear() + 1) % 100).padStart(2, "0");
  qs("#card-name").value = "Test Traveler";
  qs("#card-number").value = "4242 4242 4242 4242";
  qs("#card-expiry").value = `12 / ${nextYear}`;
  qs("#card-cvc").value = "123";
  qsa(".checkout-card input").forEach((input) => input.setCustomValidity(""));
  showToast(l("Safe test card filled. No real payment details are used.", "กรอกบัตรทดสอบที่ปลอดภัยแล้ว ไม่มีการใช้ข้อมูลชำระเงินจริง"));
});

qsa(".account-trigger").forEach((button) => button.addEventListener("click", () => {
  accountReturnFocus = document.activeElement;
  accountModal.classList.add("open");
  accountModal.inert = false;
  accountModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  qs("[data-account-tab].active", accountModal).focus({ preventScroll: true });
}));

qsa("[data-account-tab]").forEach((button) => button.addEventListener("click", () => {
  qsa("[data-account-tab]").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  qs("#signin-form").hidden = button.dataset.accountTab !== "signin";
  qs("#signup-form").hidden = button.dataset.accountTab !== "signup";
  animateEntrance(qs(".account-form:not([hidden])", accountModal));
}));

function setAccountName(name) {
  qsa(".account-trigger").forEach((button) => { button.textContent = `Hi, ${name.split(" ")[0]}`; });
  localStorage.setItem("twarMalGuest", name);
}

qs("#signin-form").addEventListener("submit", (event) => {
  event.preventDefault();
  setAccountName("Traveler");
  closeModal(accountModal);
  showToast("Welcome back. Your preview account is ready.");
});

qs("#signup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = qs("#signup-name").value.trim();
  setAccountName(name || "Traveler");
  closeModal(accountModal);
  showToast("Preview account created on this device.");
});

const savedGuest = localStorage.getItem("twarMalGuest");
if (savedGuest) setAccountName(savedGuest);

function applyCurrentLanguage() {
  document.documentElement.lang = currentLanguage;
  qsa(".lang-toggle").forEach((toggle) => qsa("span", toggle).forEach((span, index) => span.classList.toggle("active", (currentLanguage === "en" && index === 0) || (currentLanguage === "th" && index === 1))));
  qsa("[data-i18n]").forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  applyPlannerStaticLanguage();
  renderHeroSceneCopy();
  renderSuitcase();
  if (!directory.hidden) filterDestinationDirectory();
  syncDateRange(quickDates);
  syncDateRange(plannerDates);
  renderStylePreview();
  syncRideChoices();
  syncTravelerComposition();
  syncHotels(true);
  syncTransportFields();
  syncMealDayOptions();
  syncItineraryDays();
  calculateEstimate();
  if (!bookingReview.hidden) plannerForm.requestSubmit();
  const guest = localStorage.getItem("twarMalGuest");
  if (guest) setAccountName(guest);
}

qsa(".lang-toggle").forEach((button) => button.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "th" : "en";
  applyCurrentLanguage();
}));

qs(".menu-toggle").addEventListener("click", (event) => {
  const menu = qs("#nav-links");
  menu.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(menu.classList.contains("open")));
});
qsa("#nav-links a").forEach((link) => link.addEventListener("click", () => {
  qs("#nav-links").classList.remove("open");
  qs(".menu-toggle").setAttribute("aria-expanded", "false");
}));

window.addEventListener("scroll", () => qs(".site-header").classList.toggle("scrolled", window.scrollY > 70), { passive: true });
document.addEventListener("keydown", (event) => {
  const activeModal = qs(".modal-shell.open");
  if (event.key === "Escape") qsa(".modal-shell.open").forEach(closeModal);
  if (event.key === "Tab" && activeModal) {
    const focusable = qsa('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])', activeModal)
      .filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

qsa(".filter-tabs button").forEach((button) => button.setAttribute("aria-pressed", String(button.classList.contains("active"))));
applyPlannerStaticLanguage();
renderStylePreview();
syncRideChoices();
syncTravelerComposition();
syncHotels();
syncTransportFields();
syncMealDayOptions();
syncItineraryDays();
calculateEstimate();
