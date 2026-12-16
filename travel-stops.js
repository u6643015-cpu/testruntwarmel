// Ordered as four daytime stops, two flexible stops, and two late-day stops.
// Each stop has an English and Thai name and a short activity description.
const travelStops = {
  Bangkok: [
    ["Wat Pho", "วัดโพธิ์", "See the reclining Buddha and the temple’s tiled courtyards.", "ชมพระนอนและลานวัดที่ประดับด้วยกระเบื้อง"],
    ["Pak Khlong Talat", "ปากคลองตลาด", "Walk through the flower stalls and look for jasmine garlands.", "เดินชมแผงดอกไม้และพวงมาลัยมะลิ"],
    ["Talat Noi", "ตลาดน้อย", "Explore murals, old shophouses, and small cafés along the lanes.", "เดินชมภาพวาดฝาผนัง ตึกแถวเก่า และคาเฟ่ในตรอก"],
    ["Museum Siam", "มิวเซียมสยาม", "Explore hands-on exhibits about Thai identity and everyday life.", "ชมนิทรรศการแบบมีส่วนร่วมเรื่องอัตลักษณ์และชีวิตประจำวันของไทย"],
    ["Wat Arun", "วัดอรุณ", "Take in the riverfront temple and its porcelain-covered spires.", "ชมวัดริมแม่น้ำและพระปรางค์ประดับเครื่องกระเบื้อง"],
    ["Song Wat Road", "ถนนทรงวาด", "Stop for coffee or a snack among the historic warehouses.", "แวะจิบกาแฟหรือชิมของว่างในย่านโกดังเก่า"],
    ["Yaowarat Road", "ถนนเยาวราช", "Browse the evening food stalls and choose a street-food dinner.", "เดินชมแผงอาหารยามค่ำและเลือกมื้อเย็นแบบสตรีตฟู้ด"],
    ["ICONSIAM riverfront", "ริมแม่น้ำไอคอนสยาม", "Walk along the riverside and take in the skyline after dark.", "เดินเล่นริมแม่น้ำและชมวิวเมืองเมื่อฟ้ามืด"]
  ],
  "Chiang Mai": [
    ["Wat Phra Singh", "วัดพระสิงห์", "See the carved Lanna halls in the old city.", "ชมวิหารล้านนาแกะสลักในเขตเมืองเก่า"],
    ["Wat Chedi Luang", "วัดเจดีย์หลวง", "Walk around the brick chedi and nearby temple courtyards.", "เดินชมเจดีย์อิฐและลานวัดโดยรอบ"],
    ["Warorot Market", "ตลาดวโรรส", "Browse northern Thai snacks and local produce at Kad Luang.", "เลือกชมขนมแบบภาคเหนือและของท้องถิ่นที่กาดหลวง"],
    ["Lanna Folklife Museum", "พิพิธภัณฑ์พื้นถิ่นล้านนา", "Explore traditional crafts and objects from everyday Lanna life.", "ชมงานฝีมือและข้าวของในวิถีชีวิตล้านนา"],
    ["Baan Kang Wat", "บ้านข้างวัด", "Browse small makers’ studios or take a café break.", "เดินชมสตูดิโองานคราฟต์และแวะพักที่คาเฟ่"],
    ["Nimmanhaemin Road", "ถนนนิมมานเหมินท์", "Choose a coffee shop or browse independent design stores.", "เลือกคาเฟ่หรือลองเดินชมร้านดีไซน์ท้องถิ่น"],
    ["Chiang Mai Night Bazaar", "เชียงใหม่ไนท์บาซาร์", "Browse souvenir stalls and choose something for dinner.", "เดินชมแผงของฝากและเลือกอาหารมื้อเย็น"],
    ["Ping River waterfront", "ริมแม่น้ำปิง", "Wind down with a riverside stroll or a quiet dinner.", "ปิดท้ายด้วยการเดินเล่นหรือมื้อเย็นริมแม่น้ำ"]
  ],
  "Chiang Rai": [
    ["Wat Rong Khun", "วัดร่องขุ่น", "See the white temple’s mirrored details and sculpted entrance.", "ชมรายละเอียดกระจกและประติมากรรมทางเข้าวัดสีขาว"],
    ["Wat Rong Suea Ten", "วัดร่องเสือเต้น", "Look for the deep blue murals and white Buddha statue.", "ชมจิตรกรรมสีน้ำเงินเข้มและพระพุทธรูปสีขาว"],
    ["Baan Dam Museum", "พิพิธภัณฑ์บ้านดำ", "Walk among dark timber buildings and art displays.", "เดินชมอาคารไม้สีเข้มและงานศิลปะ"],
    ["Mae Fah Luang Art and Cultural Park", "อุทยานศิลปวัฒนธรรมแม่ฟ้าหลวง", "Explore Lanna buildings and landscaped gardens.", "ชมอาคารล้านนาและสวนที่จัดภูมิทัศน์"],
    ["Singha Park", "สิงห์ปาร์ค", "Pause for views of rolling tea fields and open grounds.", "พักชมไร่ชาและพื้นที่โล่งบนเนินเขา"],
    ["Wat Phra Kaew Chiang Rai", "วัดพระแก้ว เชียงราย", "Visit the quiet temple associated with the Emerald Buddha.", "ชมวัดอันสงบที่เกี่ยวข้องกับประวัติพระแก้วมรกต"],
    ["Chiang Rai Clock Tower", "หอนาฬิกาเชียงราย", "See the gold tower from the surrounding streets after dusk.", "ชมหอนาฬิกาสีทองจากถนนโดยรอบยามค่ำ"],
    ["Chiang Rai Night Bazaar", "เชียงรายไนท์บาซาร์", "Browse crafts and pick a northern Thai dinner.", "เดินชมงานหัตถกรรมและเลือกอาหารเหนือมื้อเย็น"]
  ],
  Pattaya: [
    ["Sanctuary of Truth", "ปราสาทสัจธรรม", "See the elaborate carved timber halls by the sea.", "ชมอาคารไม้แกะสลักริมทะเล"],
    ["Jomtien Beach", "หาดจอมเทียน", "Take an easy stroll or find shade along the seafront.", "เดินเล่นสบาย ๆ หรือหาที่นั่งร่มริมทะเล"],
    ["Art in Paradise", "อาร์ตอินพาราไดซ์", "Try perspective art and pose for playful group photos.", "สนุกกับภาพสามมิติและถ่ายรูปเป็นกลุ่ม"],
    ["Nong Nooch Tropical Garden", "สวนนงนุช", "Choose a short route through the landscaped gardens.", "เลือกเส้นทางเดินสั้น ๆ ผ่านสวนจัดภูมิทัศน์"],
    ["Pratumnak Viewpoint", "จุดชมวิวเขาพระตำหนัก", "Look out over the curve of Pattaya Bay.", "ชมแนวโค้งของอ่าวพัทยาจากจุดชมวิว"],
    ["Wong Amat Beach", "หาดวงศ์อมาตย์", "Take a beach break away from the main promenade.", "แวะพักริมหาดนอกแนวทางเดินหลัก"],
    ["Pattaya Beach promenade", "ทางเดินริมหาดพัทยา", "Walk by the bay and watch the city lights come on.", "เดินเลียบอ่าวและชมแสงไฟเมืองเมื่อฟ้ามืด"],
    ["Jomtien Night Market", "ตลาดกลางคืนจอมเทียน", "Finish the day with food stalls and a casual dinner.", "ปิดท้ายด้วยแผงอาหารและมื้อเย็นแบบสบาย ๆ"]
  ],
  Phuket: [
    ["Wat Chalong", "วัดฉลอง", "See the ornate pagoda and its painted interiors.", "ชมเจดีย์ประดับประดาและภาพเขียนภายใน"],
    ["Phuket Thai Hua Museum", "พิพิธภัณฑ์ภูเก็ตไทยหัว", "Learn how Chinese migration shaped Phuket’s old town.", "เรียนรู้บทบาทของชุมชนชาวจีนต่อเมืองเก่าภูเก็ต"],
    ["Thalang Road", "ถนนถลาง", "Look for Sino-Portuguese shopfronts and local cafés.", "ชมตึกแถวชิโนโปรตุกีสและแวะคาเฟ่"],
    ["Kata Beach", "หาดกะตะ", "Walk the sandy bay and take a break by the water.", "เดินเล่นบนหาดทรายในอ่าวและแวะพักริมทะเล"],
    ["Karon Viewpoint", "จุดชมวิวกะรน", "Look across the three bays of Kata Noi, Kata, and Karon.", "ชมแนวอ่าวกะตะน้อย กะตะ และกะรน"],
    ["Nai Harn Beach", "หาดในหาน", "Unwind by the bay or take a gentle shoreline walk.", "พักผ่อนริมอ่าวหรือเดินเล่นตามชายหาด"],
    ["Promthep Cape", "แหลมพรหมเทพ", "Finish the day with a headland view before dusk.", "ชมวิวจากปลายแหลมก่อนฟ้ามืด"],
    ["Rawai seafront", "ริมทะเลราไวย์", "Watch boats along the waterfront and choose a seafood dinner.", "ชมเรือริมทะเลและเลือกมื้อเย็นอาหารทะเล"]
  ],
  Krabi: [
    ["Noppharat Thara Beach", "หาดนพรัตน์ธารา", "Start on the shaded shore and look across the tidal flats.", "เริ่มที่ชายหาดร่มรื่นและชมแนวหาดช่วงน้ำลง"],
    ["Railay West Beach", "หาดไร่เลย์ตะวันตก", "See the limestone cliffs from the sand. Reached by boat.", "ชมหน้าผาหินปูนจากชายหาด เดินทางเข้าถึงด้วยเรือ"],
    ["Krabi riverside and Pu Dam", "ริมแม่น้ำกระบี่และลานปูดำ", "Walk by the river and look out toward Khao Khanab Nam.", "เดินเล่นริมแม่น้ำและชมเขาขนาบน้ำ"],
    ["Phra Nang Beach", "หาดพระนาง", "Walk from Railay to the beach below steep limestone cliffs.", "เดินจากไร่เลย์ไปยังชายหาดใต้หน้าผาหินปูน"],
    ["Klong Muang Beach", "หาดคลองม่วง", "Take a quiet beach break with views of offshore islands.", "พักที่ชายหาดเงียบสงบพร้อมชมเกาะนอกฝั่ง"],
    ["Wat Kaew Korawaram", "วัดแก้วโกรวาราม", "See the white temple above central Krabi Town.", "ชมวัดสีขาวบนเนินเหนือใจกลางเมืองกระบี่"],
    ["Ao Nang waterfront", "ริมทะเลอ่าวนาง", "Walk the beachfront at dusk and choose a local dinner.", "เดินเล่นริมหาดยามเย็นและเลือกมื้อค่ำ"],
    ["Ao Nang Landmark Night Market", "ตลาดกลางคืนอ่าวนางแลนด์มาร์ค", "Browse food stalls and pick a casual stop for the evening.", "เดินชมแผงอาหารและเลือกจุดพักช่วงค่ำ"]
  ],
  Rayong: [
    ["Rayong Botanical Garden", "สวนพฤกษศาสตร์ระยอง", "See wetland plants and paperbark trees.", "ชมพืชพื้นที่ชุ่มน้ำและต้นเสม็ดขาว"],
    ["Phra Chedi Klang Nam", "พระเจดีย์กลางน้ำ", "See the river-island pagoda and nearby walking paths.", "ชมเจดีย์บนเกาะกลางแม่น้ำและทางเดินใกล้เคียง"],
    ["Yomjinda Road", "ถนนยมจินดา", "Explore the old town’s shophouses and small cafés.", "เดินชมตึกแถวเก่าและคาเฟ่ในย่านเมืองเก่า"],
    ["Rayong Aquarium", "สถานแสดงพันธุ์สัตว์น้ำระยอง", "Explore displays of Gulf of Thailand marine life.", "ชมสัตว์ทะเลและระบบนิเวศอ่าวไทย"],
    ["Khao Laem Ya", "เขาแหลมหญ้า", "See the rocky headland and views toward Koh Samet.", "ชมแหลมหินและวิวไปทางเกาะเสม็ด"],
    ["Ban Phe Market", "ตลาดบ้านเพ", "Browse dried seafood and local snacks.", "เลือกชมอาหารทะเลแห้งและขนมท้องถิ่น"],
    ["Mae Ramphueng Beach", "หาดแม่รำพึง", "Take a stroll along the broad shoreline before dusk.", "เดินเล่นริมชายหาดกว้างก่อนฟ้ามืด"],
    ["Saeng Chan Beach", "หาดแสงจันทร์", "Walk beside the curved breakwaters and pause for dinner nearby.", "เดินเล่นเลียบแนวกันคลื่นโค้งและแวะรับประทานอาหารใกล้ ๆ"]
  ],
  "Hua Hin": [
    ["Hua Hin Railway Station", "สถานีรถไฟหัวหิน", "See the historic station architecture and royal pavilion.", "ชมสถาปัตยกรรมสถานีเก่าและพลับพลาพระมงกุฎเกล้าฯ"],
    ["Khao Takiab", "เขาตะเกียบ", "Look out over the coast from the temple hill. Expect steps.", "ชมชายฝั่งจากเนินวัด มีช่วงที่ต้องขึ้นบันได"],
    ["Baan Sillapin Artists Village", "หมู่บ้านศิลปินหัวหิน", "Browse small galleries and workshops.", "เดินชมแกลเลอรีขนาดเล็กและพื้นที่ทำงานศิลปะ"],
    ["Hua Hin Beach", "หาดหัวหิน", "Walk along the shoreline or rest under a beach umbrella.", "เดินเล่นตามชายหาดหรือพักใต้ร่มริมหาด"],
    ["Khao Tao Reservoir", "อ่างเก็บน้ำเขาเต่า", "Enjoy an easy lakeside pause with hill views.", "พักสบาย ๆ ริมอ่างเก็บน้ำพร้อมชมวิวเนินเขา"],
    ["Suan Son Pradipat Beach", "หาดสวนสนประดิพัทธ์", "Find a quieter stretch of coast shaded by casuarina trees.", "พักในแนวชายฝั่งเงียบสงบร่มรื่นด้วยต้นสน"],
    ["Hua Hin Night Market", "ตลาดโต้รุ่งหัวหิน", "Browse stalls and choose a seafood or street-food dinner.", "เดินชมแผงขายของและเลือกมื้อเย็นอาหารทะเลหรือสตรีตฟู้ด"],
    ["Hua Hin fishing pier", "สะพานปลาหัวหิน", "Take in the seafront atmosphere around the pier at dusk.", "สัมผัสบรรยากาศริมทะเลแถวสะพานปลายามเย็น"]
  ],
  "Cha-am": [
    ["Mrigadayavan Palace", "พระราชนิเวศน์มฤคทายวัน", "See the seaside royal residence’s raised teak buildings.", "ชมอาคารไม้สักยกพื้นของพระราชนิเวศน์ริมทะเล"],
    ["Cha-am Forest Park", "วนอุทยานชะอำ", "Take a short shaded walk among coastal trees.", "เดินเล่นสั้น ๆ ใต้ร่มไม้ในป่าชายฝั่ง"],
    ["Khao Nang Phanthurat Forest Park", "วนอุทยานเขานางพันธุรัต", "Look up at limestone ridges from the park grounds.", "ชมแนวเขาหินปูนจากพื้นที่วนอุทยาน"],
    ["Sirindhorn International Environmental Park", "อุทยานสิ่งแวดล้อมนานาชาติสิรินธร", "Explore the coastal conservation and mangrove area.", "เที่ยวชมพื้นที่อนุรักษ์ชายฝั่งและป่าชายเลน"],
    ["Hup Kaphong", "หุบกะพง", "Visit the farming community for a quieter inland stop.", "แวะชุมชนเกษตรเพื่อพักจากบรรยากาศชายทะเล"],
    ["Cha-am Beach", "หาดชะอำ", "Rent a shaded seat or stroll the sandy beachfront.", "นั่งพักใต้ร่มหรือเดินเล่นตามชายหาดทราย"],
    ["Saphan Hin Cha-am", "สะพานหินชะอำ", "Watch the fishing boats and explore nearby seafood spots.", "ชมเรือประมงและเลือกร้านอาหารทะเลใกล้ ๆ"],
    ["Cha-am coastal promenade", "ทางเดินเลียบหาดชะอำ", "Finish the day with an evening seafront walk.", "ปิดท้ายวันด้วยการเดินเล่นริมทะเลยามเย็น"]
  ],
  Kanchanaburi: [
    ["Bridge over the River Kwai", "สะพานข้ามแม่น้ำแคว", "See the historic railway bridge from the riverbank.", "ชมสะพานรถไฟประวัติศาสตร์จากริมแม่น้ำ"],
    ["Thailand–Burma Railway Centre", "ศูนย์ประวัติศาสตร์ทางรถไฟไทย–พม่า", "Learn about the railway and the people forced to build it.", "เรียนรู้เรื่องทางรถไฟและผู้ที่ถูกบังคับให้ก่อสร้าง"],
    ["Kanchanaburi War Cemetery", "สุสานทหารสัมพันธมิตรดอนรัก", "Make a quiet, respectful stop at the memorial grounds.", "แวะรำลึกอย่างสงบและให้เกียรติในพื้นที่อนุสรณ์"],
    ["JEATH War Museum", "พิพิธภัณฑ์สงครามอักษะและเชลยศึก", "Explore local accounts of the wartime railway.", "เรียนรู้เรื่องทางรถไฟช่วงสงครามจากบันทึกในพื้นที่"],
    ["Wat Tham Suea", "วัดถ้ำเสือ กาญจนบุรี", "Look for the large Buddha and rice-field views from the hill.", "ชมพระพุทธรูปองค์ใหญ่และวิวทุ่งนาจากเนินวัด"],
    ["Wat Ban Tham", "วัดบ้านถ้ำ", "See the dragon staircase. The upper route requires climbing.", "ชมบันไดมังกร เส้นทางด้านบนต้องเดินขึ้นบันได"],
    ["Song Kwae riverside", "ริมแม่น้ำสองแคว", "Pause along the waterfront where the rivers meet.", "พักริมแม่น้ำบริเวณจุดบรรจบของสองแคว"],
    ["Pak Prak Road", "ถนนปากแพรก", "Walk past historic façades before dinner in town.", "เดินชมอาคารเก่าก่อนรับประทานมื้อเย็นในเมือง"]
  ],
  "Koh Samui": [
    ["Big Buddha Temple", "วัดพระใหญ่", "See the gold Buddha statue and look across the bay.", "ชมพระพุทธรูปสีทองและวิวอ่าว"],
    ["Wat Plai Laem", "วัดปลายแหลม", "Walk around the lakeside temple and its large statues.", "เดินชมวัดริมบึงและประติมากรรมขนาดใหญ่"],
    ["Chaweng Beach", "หาดเฉวง", "Walk along the main beach or take a café break nearby.", "เดินเล่นริมหาดหลักหรือพักที่คาเฟ่ใกล้ ๆ"],
    ["Na Muang Waterfall", "น้ำตกหน้าเมือง", "Visit the lower viewpoint and watch for slippery rocks.", "แวะจุดชมวิวด้านล่างและระวังหินลื่น"],
    ["Silver Beach", "ซิลเวอร์บีช", "Pause at the small bay framed by rounded rocks.", "พักในอ่าวเล็กที่ล้อมด้วยโขดหินมน"],
    ["Lamai Beach", "หาดละไม", "Take an unhurried walk along the bay.", "เดินเล่นไม่เร่งรีบตามแนวอ่าว"],
    ["Fisherman’s Village", "หมู่บ้านชาวประมง บ่อผุด", "Browse restored shophouses and choose a waterfront dinner.", "เดินชมตึกแถวเก่าและเลือกร้านอาหารริมทะเล"],
    ["Bophut Beach", "หาดบ่อผุด", "Stay by the shore as the village lights come on.", "พักริมชายหาดขณะไฟในหมู่บ้านเริ่มสว่าง"]
  ],
  "Nakhon Nayok": [
    ["Khun Dan Prakan Chon Dam", "เขื่อนขุนด่านปราการชล", "Take in the wide reservoir and mountain views.", "ชมวิวอ่างเก็บน้ำกว้างและแนวภูเขา"],
    ["Wang Takhrai", "วังตะไคร้", "Walk shaded paths near the stream and gardens.", "เดินตามทางร่มรื่นใกล้ลำธารและสวน"],
    ["Wat Mani Wong", "วัดมณีวงศ์", "See the temple’s naga-themed sculpture and decorative halls.", "ชมประติมากรรมพญานาคและอาคารประดับภายในวัด"],
    ["Sarika Waterfall", "น้ำตกสาริกา", "Visit an accessible-to-you viewpoint. Water flow varies by season.", "เลือกจุดชมวิวที่เดินถึงได้ตามความสะดวก ปริมาณน้ำขึ้นกับฤดู"],
    ["Nang Rong Waterfall", "น้ำตกนางรอง", "Pause at the stream below the falls. Surfaces can be slippery.", "พักชมลำธารใต้น้ำตก พื้นบางช่วงอาจลื่น"],
    ["Wat Phrammani", "วัดพราหมณี", "Visit the local temple known for Luang Pho Pak Daeng.", "แวะวัดที่คนในพื้นที่รู้จักจากหลวงพ่อปากแดง"],
    ["Nakhon Nayok town market", "ตลาดเมืองนครนายก", "Choose local snacks or a casual dinner in town.", "เลือกขนมท้องถิ่นหรือมื้อเย็นแบบเรียบง่ายในเมือง"],
    ["Nakhon Nayok River", "แม่น้ำนครนายก", "Wind down beside the river near your accommodation.", "พักผ่อนริมแม่น้ำใกล้ที่พัก"]
  ],
  "Khao Kho": [
    ["Khao Kho Viewpoint", "จุดชมวิวเขาค้อ", "Look across the valley. Mist depends on the weather.", "ชมวิวหุบเขา ทะเลหมอกขึ้นอยู่กับสภาพอากาศ"],
    ["Wat Pha Sorn Kaew", "วัดพระธาตุผาซ่อนแก้ว", "See the mosaic decoration and white seated Buddhas.", "ชมงานโมเสกและพระพุทธรูปสีขาว"],
    ["Khao Kho Wind Farm", "ทุ่งกังหันลมเขาค้อ", "Take in the ridge views and large wind turbines.", "ชมวิวตามสันเขาและกังหันลมขนาดใหญ่"],
    ["Khao Kho Royal Palace grounds", "บริเวณพระตำหนักเขาค้อ", "Choose a gentle outdoor stop when public access is available.", "แวะชมพื้นที่กลางแจ้งตามความสะดวกเมื่อเปิดให้เข้าชม"],
    ["Khao Kho Memorial", "อนุสรณ์สถานผู้เสียสละเขาค้อ", "Visit the hilltop memorial and its open views.", "ชมอนุสรณ์บนเนินเขาและวิวโดยรอบ"],
    ["Pino Latte viewpoint", "จุดชมวิวพิโน่ ลาเต้", "Take a café break with a view of the temple and hills.", "พักที่คาเฟ่พร้อมวิววัดและภูเขา"],
    ["Khao Kho Post Office viewpoint", "จุดชมวิวไปรษณีย์เขาค้อ", "Take one last valley look before dark.", "ชมวิวหุบเขาเป็นจุดสุดท้ายก่อนฟ้ามืด"],
    ["Khao Kho village centre", "ชุมชนเขาค้อ", "Choose a quiet local dinner before the mountain roads get dark.", "เลือกมื้อเย็นในชุมชนก่อนถนนบนเขามืด"]
  ],
  "Khao Yai": [
    ["Khao Yai Visitor Centre", "ศูนย์บริการนักท่องเที่ยวเขาใหญ่", "Start with park exhibits and check the open routes.", "เริ่มจากนิทรรศการและตรวจสอบเส้นทางที่เปิด"],
    ["Haew Suwat Waterfall", "น้ำตกเหวสุวัต", "See the falls from the path or viewpoint. Expect steps.", "ชมน้ำตกจากทางเดินหรือจุดชมวิว มีช่วงที่ต้องขึ้นลงบันได"],
    ["Khao Yai Art Museum", "พิพิธภัณฑ์ศิลปะเขาใหญ่", "See contemporary art and the outdoor sculpture garden.", "ชมศิลปะร่วมสมัยและสวนประติมากรรมกลางแจ้ง"],
    ["Nong Pak Chi", "หนองผักชี", "Look across the grassland from the observation area.", "ชมทุ่งหญ้าจากบริเวณสังเกตสัตว์"],
    ["Ban Tha Chang spring", "น้ำผุดธรรมชาติบ้านท่าช้าง", "Visit the shaded pools fed by a natural spring.", "ชมแอ่งน้ำร่มรื่นที่เกิดจากน้ำผุดธรรมชาติ"],
    ["PB Valley Khao Yai Winery", "พีบี วัลเล่ย์ เขาใหญ่", "Take in vineyard scenery and check tour availability.", "ชมทิวทัศน์ไร่องุ่นและตรวจสอบรอบเข้าชม"],
    ["Mu Si village", "ชุมชนหมูสี", "Take a short late-day village stop before dinner.", "แวะชุมชนช่วงเย็นก่อนมื้อค่ำ"],
    ["Pak Chong Night Market", "ตลาดกลางคืนปากช่อง", "Browse local food stalls for a casual evening meal.", "เดินชมแผงอาหารท้องถิ่นและเลือกมื้อเย็น"]
  ],
  "Koh Phi Phi": [
    ["Phi Phi Viewpoint", "จุดชมวิวพีพี", "Climb to the lookout for a view of both bays. Expect stairs.", "ขึ้นจุดชมวิวเพื่อชมอ่าวทั้งสองด้าน มีบันได"],
    ["Long Beach", "หาดลองบีช", "Find a quieter stretch of sand and see Phi Phi Leh offshore.", "พักบนชายหาดที่เงียบกว่าและชมเกาะพีพีเลนอกฝั่ง"],
    ["Ton Sai Village", "หมู่บ้านต้นไทร", "Browse shops and pause for coffee in the pedestrian lanes.", "เดินชมร้านและพักจิบกาแฟในตรอกคนเดิน"],
    ["Loh Moo Dee Beach", "หาดโละมูดี", "Take a quieter beach break. Confirm the walking or boat route.", "พักริมหาดเงียบสงบ ตรวจสอบเส้นทางเดินหรือทางเรือก่อน"],
    ["Viking Beach", "หาดไวกิ้ง", "Pause on the coast south of Ton Sai Village.", "แวะริมชายฝั่งทางใต้ของหมู่บ้านต้นไทร"],
    ["Laem Hin Beach", "หาดแหลมหิน", "Take a short shoreline stop on the way back toward town.", "แวะชายหาดสั้น ๆ ระหว่างทางกลับเข้าชุมชน"],
    ["Loh Dalum Bay", "อ่าวโละดาลัม", "Watch the light change over the shallow bay at dusk.", "ชมแสงยามเย็นที่เปลี่ยนไปเหนืออ่าวน้ำตื้น"],
    ["Ton Sai Bay waterfront", "ริมอ่าวต้นไทร", "Choose an evening meal close to the village and pier.", "เลือกร้านอาหารมื้อเย็นใกล้หมู่บ้านและท่าเรือ"]
  ],
  "Koh Tao": [
    ["Ao Leuk", "อ่าวลึก", "Take in a sheltered bay with a sandy shoreline.", "ชมอ่าวกำบังลมและแนวชายหาดทราย"],
    ["John-Suwan Viewpoint", "จุดชมวิวจอห์น-สุวรรณ", "See both sides of the island from a steep rocky route.", "ชมวิวทั้งสองฝั่งเกาะจากเส้นทางหินลาดชัน"],
    ["Chalok Baan Kao", "โฉลกบ้านเก่า", "Explore the quiet bay and nearby cafés.", "เที่ยวชมอ่าวเงียบสงบและคาเฟ่ใกล้เคียง"],
    ["Tanote Bay", "อ่าวโตนด", "Visit the beach and look for the large offshore boulder.", "แวะชายหาดและชมโขดหินใหญ่กลางอ่าว"],
    ["Shark Bay", "อ่าวฉลาม", "Pause by the bay. Ask locally before entering the water.", "พักริมอ่าวและสอบถามคนในพื้นที่ก่อนลงน้ำ"],
    ["Sai Nuan Beach", "หาดทรายนวล", "Take a short, quiet beach break when the path is suitable.", "แวะพักริมหาดเงียบ ๆ เมื่อสภาพทางเดินเหมาะสม"],
    ["Sairee Beach", "หาดทรายรี", "Watch sunset from the west-facing shore.", "ชมพระอาทิตย์ตกจากชายหาดฝั่งตะวันตก"],
    ["Mae Haad village", "หมู่บ้านแม่หาด", "Browse shops by the pier and pick a casual dinner.", "เดินชมร้านค้าใกล้ท่าเรือและเลือกมื้อเย็น"]
  ],
  "Koh Phangan": [
    ["Wat Phu Khao Noi", "วัดภูเขาน้อย", "Visit the quiet hilltop temple near Thong Sala.", "แวะวัดบนเนินเงียบสงบใกล้ท้องศาลา"],
    ["Than Sadet Waterfall", "น้ำตกธารเสด็จ", "See the cascades when the season and trail conditions allow.", "ชมน้ำตกเมื่อสภาพฤดูและเส้นทางเอื้ออำนวย"],
    ["Haad Rin", "หาดริ้น", "Walk the beach and browse its small cafés and shops.", "เดินเล่นริมหาดและชมคาเฟ่กับร้านเล็ก ๆ"],
    ["Mae Haad Beach", "หาดแม่หาด", "Look toward Koh Ma and check the tide before walking farther.", "ชมวิวเกาะม้าและตรวจสอบน้ำขึ้นลงก่อนเดินต่อ"],
    ["Thong Nai Pan Beach", "หาดท้องนายปาน", "Rest on a broad sheltered beach on the east coast.", "พักบนชายหาดกว้างในอ่าวฝั่งตะวันออก"],
    ["Haad Yao", "หาดยาว", "Spend a relaxed afternoon by the west-coast water.", "พักผ่อนช่วงบ่ายริมทะเลฝั่งตะวันตก"],
    ["Sri Thanu Beach", "หาดศรีธนู", "Take in the evening light on the west coast.", "ชมแสงยามเย็นบนชายฝั่งตะวันตก"],
    ["Thong Sala food market", "ตลาดอาหารท้องศาลา", "Choose dinner from local market stalls.", "เลือกมื้อเย็นจากแผงอาหารในตลาดท้องถิ่น"]
  ],
  "Koh Lipe": [
    ["Sunrise Beach", "หาดซันไรซ์", "Start on the east coast with morning light and long-tail boats.", "เริ่มที่ชายหาดฝั่งตะวันออกท่ามกลางแสงเช้าและเรือหางยาว"],
    ["Pattaya Beach", "หาดพัทยา เกาะหลีเป๊ะ", "Walk the curved sandy bay and find a place to rest.", "เดินเล่นตามอ่าวทรายโค้งและหาที่นั่งพัก"],
    ["Bila Beach", "หาดบิลา", "Take a quiet break on this small stretch of coast.", "พักสบาย ๆ บนชายหาดเล็ก ๆ"],
    ["Bulow Beach sandbar", "สันทรายหาดบูโลว์", "Look toward Koh Adang. Sandbar access depends on the tide.", "ชมวิวเกาะอาดัง การเดินบนสันทรายขึ้นอยู่กับระดับน้ำ"],
    ["Sanom Beach", "หาดสะนอม", "Take a beach break. Check the local access path.", "พักริมหาดและตรวจสอบทางเข้าในพื้นที่"],
    ["Karma Beach", "หาดคาร์มา", "Spend time by the water near the island’s northern tip.", "พักริมทะเลใกล้ปลายเกาะด้านเหนือ"],
    ["Sunset Beach", "หาดซันเซ็ต", "Watch the evening light from the west-facing shore.", "ชมแสงยามเย็นจากชายหาดฝั่งตะวันตก"],
    ["Lipe Walking Street", "ถนนคนเดินหลีเป๊ะ", "Walk the island’s main lane and stop for roti or dinner.", "เดินถนนสายหลักของเกาะและแวะกินโรตีหรือมื้อเย็น"]
  ],
  "Koh Chang": [
    ["Klong Plu Waterfall", "น้ำตกคลองพลู", "Follow the forest route to the falls when it is open.", "เดินตามเส้นทางป่าไปชมน้ำตกเมื่อเปิดให้เข้า"],
    ["Salak Khok mangroves", "ป่าชายเลนสลักคอก", "Take in the mangrove landscape near the fishing community.", "ชมภูมิทัศน์ป่าชายเลนใกล้ชุมชนประมง"],
    ["Kai Bae Viewpoint", "จุดชมวิวไก่แบ้", "Look over smaller offshore islands from the hillside.", "ชมเกาะเล็กนอกฝั่งจากเนินเขา"],
    ["Klong Prao Beach", "หาดคลองพร้าว", "Walk a long quieter shoreline or rest at a beach café.", "เดินตามหาดยาวที่ค่อนข้างเงียบหรือพักที่คาเฟ่ริมหาด"],
    ["Bang Bao Pier", "ท่าเรือบางเบ้า", "Walk the pier past stilted shops and fishing boats.", "เดินชมร้านบนเสาและเรือประมงตามแนวท่าเรือ"],
    ["Lonely Beach", "หาดท่าน้ำ", "Pause by the sand and browse the nearby cafés.", "พักริมหาดและแวะคาเฟ่ใกล้เคียง"],
    ["White Sand Beach", "หาดทรายขาว", "Take a sunset stroll on the island’s west coast.", "เดินเล่นชมพระอาทิตย์ตกทางฝั่งตะวันตกของเกาะ"],
    ["Kai Bae village", "ชุมชนไก่แบ้", "Pick a local restaurant for a relaxed evening meal.", "เลือกร้านอาหารท้องถิ่นสำหรับมื้อเย็นสบาย ๆ"]
  ],
  "Koh Samet": [
    ["Sai Kaew Beach", "หาดทรายแก้ว", "Start on the wide white beach near the main village.", "เริ่มที่หาดทรายขาวกว้างใกล้ชุมชนหลัก"],
    ["Ao Phai", "อ่าวไผ่", "Pause at a smaller bay just south of Sai Kaew.", "พักที่อ่าวเล็กทางใต้ของหาดทรายแก้ว"],
    ["Ao Wong Duean", "อ่าววงเดือน", "Follow the crescent shoreline and take a café break.", "เดินเล่นตามชายหาดรูปพระจันทร์เสี้ยวและพักที่คาเฟ่"],
    ["Ao Tubtim", "อ่าวทับทิม", "Find a calm cove for a short beach stop.", "แวะพักที่เวิ้งอ่าวบรรยากาศสงบ"],
    ["Ao Wai", "อ่าวหวาย", "Spend time on a quieter stretch of the eastern coast.", "พักผ่อนที่ชายหาดเงียบสงบทางฝั่งตะวันออก"],
    ["Ao Cho", "อ่าวช่อ", "Stop by the sheltered bay and small pier.", "แวะชมอ่าวกำบังลมและสะพานเล็ก"],
    ["Ao Prao", "อ่าวพร้าว", "Watch the late-day light from a west-facing beach.", "ชมแสงยามเย็นจากชายหาดฝั่งตะวันตก"],
    ["Na Dan village", "ชุมชนหน้าด่าน", "Browse cafés and dinner spots close to the pier.", "เลือกร้านกาแฟและร้านอาหารใกล้ท่าเรือ"]
  ],
  Ayutthaya: [
    ["Wat Mahathat", "วัดมหาธาตุ", "See the temple ruins and the Buddha head in tree roots.", "ชมโบราณสถานและเศียรพระในรากไม้"],
    ["Wat Ratchaburana", "วัดราชบูรณะ", "Look up at the central prang and explore the ruins.", "ชมปรางค์ประธานและเดินชมโบราณสถาน"],
    ["Chao Sam Phraya National Museum", "พิพิธภัณฑสถานแห่งชาติเจ้าสามพระยา", "See artefacts recovered from the old capital’s temples.", "ชมโบราณวัตถุจากวัดในราชธานีเก่า"],
    ["Wat Phra Si Sanphet", "วัดพระศรีสรรเพชญ์", "Walk past the three royal chedis beside the old palace site.", "เดินชมเจดีย์หลวงสามองค์ข้างเขตพระราชวังเก่า"],
    ["Wat Lokaya Sutharam", "วัดโลกยสุธาราม", "See the large open-air reclining Buddha.", "ชมพระพุทธไสยาสน์องค์ใหญ่กลางแจ้ง"],
    ["Wat Phanan Choeng", "วัดพนัญเชิง", "Visit the hall that houses the large seated Buddha.", "เข้าชมวิหารที่ประดิษฐานหลวงพ่อโต"],
    ["Wat Chaiwatthanaram", "วัดไชยวัฒนาราม", "See the riverside towers in late-afternoon light.", "ชมปรางค์ริมแม่น้ำในแสงช่วงบ่ายแก่"],
    ["Ayutthaya riverside", "ริมแม่น้ำอยุธยา", "Choose a riverside dinner after the temple visits.", "เลือกมื้อเย็นริมแม่น้ำหลังเที่ยวชมวัด"]
  ],
  Sukhothai: [
    ["Wat Mahathat", "วัดมหาธาตุ สุโขทัย", "See the lotus-bud chedi in the central historical park.", "ชมเจดีย์ทรงพุ่มข้าวบิณฑ์ในเขตกลางอุทยาน"],
    ["Wat Si Chum", "วัดศรีชุม", "See the large seated Buddha framed by the mondop walls.", "ชมพระอจนะองค์ใหญ่ที่ประดิษฐานในมณฑป"],
    ["Ramkhamhaeng National Museum", "พิพิธภัณฑสถานแห่งชาติรามคำแหง", "See sculptures and artefacts from the Sukhothai period.", "ชมประติมากรรมและโบราณวัตถุสมัยสุโขทัย"],
    ["Wat Si Sawai", "วัดศรีสวาย", "Look for the three Khmer-style towers within the walls.", "ชมปรางค์แบบเขมรสามองค์ภายในกำแพง"],
    ["Wat Traphang Ngoen", "วัดตระพังเงิน", "Walk beside the pond and see the temple ruins.", "เดินริมสระและชมโบราณสถาน"],
    ["Wat Trapang Thong", "วัดตระพังทอง", "Cross the footbridge to the island temple.", "เดินข้ามสะพานไปยังวัดบนเกาะกลางน้ำ"],
    ["Wat Sa Si", "วัดสระศรี", "Catch late light around the temple pond before closing.", "ชมแสงช่วงเย็นรอบสระก่อนเวลาปิด"],
    ["Mueang Kao village", "ชุมชนเมืองเก่า สุโขทัย", "Finish with a local meal near the historical park.", "ปิดท้ายด้วยอาหารท้องถิ่นใกล้อุทยานประวัติศาสตร์"]
  ],
  "Koh Larn": [
    ["Tawaen Beach", "หาดตาแหวน", "Start on the wide bay and browse the beachfront stalls.", "เริ่มที่อ่าวกว้างและเดินชมแผงค้าริมหาด"],
    ["Tien Beach", "หาดเทียน", "Take a quieter beach break along the western shore.", "พักริมหาดฝั่งตะวันตกที่มีบรรยากาศเงียบกว่า"],
    ["Na Baan village", "ชุมชนหน้าบ้าน", "Browse shops or take a café break near the ferry pier.", "เดินชมร้านค้าหรือแวะคาเฟ่ใกล้ท่าเรือ"],
    ["Ta Yai Beach", "หาดตายาย", "See a small sandy cove on the island’s north coast.", "ชมเวิ้งหาดทรายเล็กทางเหนือของเกาะ"],
    ["Thong Lang Beach", "หาดทองหลาง", "Pause at the bay next to Tawaen Beach.", "พักริมอ่าวที่อยู่ติดกับหาดตาแหวน"],
    ["Nual Beach", "หาดนวล", "Spend time on the quieter southern coast.", "พักผ่อนบนชายหาดฝั่งใต้ที่เงียบสงบ"],
    ["Samae Beach", "หาดแสม", "Watch the late light from the west coast before returning.", "ชมแสงช่วงเย็นจากฝั่งตะวันตกก่อนเดินทางกลับ"],
    ["Na Baan Pier waterfront", "ริมท่าหน้าบ้าน", "Finish with a waterfront stroll near the ferry departure area.", "ปิดท้ายด้วยการเดินเล่นริมน้ำใกล้จุดขึ้นเรือ"]
  ]
};
