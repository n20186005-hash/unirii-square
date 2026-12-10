import type { Locale } from '@/i18n/routing';
import images from './nearby-images.json';
import verified from './nearby-verified.json';

type Copy = [
  name: string,
  description: string,
  approach: string,
  lookout: string,
  onward: string,
  question: string,
  answer: string,
];

type Kind = 'architecture' | 'church' | 'museum' | 'garden' | 'park' | 'outdoor' | 'venue';

type Place = {
  slug: keyof typeof images;
  localName: string;
  address: string;
  kind: Kind;
  source: string;
  operator?: Record<Locale, string>;
  copy: Record<Locale, Copy>;
};

const visitCluj = 'https://visitcluj.ro';
const palaceSource = visitCluj + '/palatele-clujului/';
const spot = (path: string) => visitCluj + '/tourist_spot/' + path + '/';

function palace(
  slug: Place['slug'],
  localName: string,
  address: string,
  en: Copy,
  zh: Copy,
): Place {
  return { slug, localName, address, kind: 'architecture', source: palaceSource, copy: { en, zh } };
}

const candidates: Place[] = [
  palace('wass', 'Palatul Wass', 'Piața Unirii 11',
    ['Wass Palace', 'This small townhouse on Unirii Square mixes Renaissance, classical and Rococo details. Countess Otilia Wass held literary salons here, and the Dunky brothers later rented the ground floor for photography.', 'Start beside the Matthias Corvinus monument and cross to number 11 on the southwest side of the square.', 'Include the narrow façade and the grander Jósika Palace in one frame to show their difference in scale.', 'Continue along the same frontage to numbers 10 and 9 for Jósika and Rhédey palaces.', 'What connects the house to the history of photography?', 'The Dunky brothers, early press photographers in Transylvania, rented premises in the building from 1886.'],
    ['瓦什宫', '联合广场上这座尺度较小的宅邸兼具文艺复兴、古典主义和洛可可细节。奥蒂莉娅·瓦什伯爵夫人曾在此举办文学沙龙，敦基兄弟后来租用底层经营摄影。', '从马加什·科尔维努斯纪念像出发，经行人过街处走到广场西南侧的 11 号。', '把窄立面和旁边更高大的约希卡宫一起入镜，体量差异最容易看清。', '沿同一排建筑走到 10 号和 9 号，可接着看约希卡宫和雷代伊宫。', '这里与摄影史有什么关系？', '特兰西瓦尼亚早期新闻摄影师敦基兄弟从 1886 年起在楼内租用场地。']),
  palace('josika', 'Palatul Jósika', 'Piața Unirii 10',
    ['Jósika Palace', 'The building is known locally as the House with Legs for the columns supporting its projecting frontage. A remodeling under János Jósika in 1828 gave it much of its present form.', 'Use the square-side sidewalk along numbers 9–11, between Rhédey and Wass palaces.', 'Look from the open square toward the raised façade so you can see both its supports and the line of windows above.', 'Turn west onto Strada Memorandumului for the Reduta building and the Ethnographic Museum.', 'Why is it called the House with Legs?', 'The columns at street level look like legs holding up the front of the building.'],
    ['约希卡宫', '约希卡宫在当地有「长腿屋」之称，名字来自支撑外挑立面的立柱。亚诺什·约希卡于 1828 年改建宅邸，奠定了今天看到的大部分外观。', '沿联合广场 9 至 11 号一侧的人行道走，入口立面在雷代伊宫与瓦什宫之间。', '在广场开阔处朝建筑正面看，把下方立柱和上层窗列放进同一画面。', '转向西边的纪念书街（Strada Memorandumului），可接上雷杜塔宫和民族志博物馆。', '为什么这里又叫「长腿屋」？', '沿街立柱像一双双腿，把外挑的正立面托在上方。']),
  palace('rhedey', 'Palatul Rhédey', 'Piața Unirii 9',
    ['Rhédey Palace', 'This corner palace is part of Cluj’s Hungarian theatre history. The plaque on the building records the establishment of an early permanent Hungarian theatre institution in 1792.', 'Find number 9 at the corner where Piața Unirii meets Strada Napoca.', 'Follow the corner frontage to look for the theatre plaque, then step back to see how the two façades meet.', 'Take Strada Napoca toward the University district, or stay on the square for Jósika Palace next door.', 'Which year should I look for on the theatre plaque?', 'Look for 1792, the year associated with the theatre institution that took root in the former ballroom.'],
    ['雷代伊宫', '这座转角宫邸见证了克卢日匈牙利语戏剧的发展。墙上的纪念牌记录了 1792 年早期常设匈牙利语剧团机构在此落脚。', '到联合广场和纳波卡街交会处，找广场 9 号。', '沿转角找戏剧纪念牌，再退到开阔位置，看两面立面如何衔接。', '沿纳波卡街往大学区走，或留在广场顺看隔壁的约希卡宫。', '戏剧纪念牌上要找哪一年？', '找 1792 年，当年早期常设戏剧机构在原宴会厅发展起来。']),
  palace('mikes', 'Palatul Mikes', 'Piața Muzeului 4',
    ['Mikes Palace', 'This 18th-century Baroque townhouse stands on the north edge of Museum Square. Visit Cluj traces its design to Bánffy Palace and records a period when rooms were rented for maternity care.', 'From Unirii Square, take Strada Matei Corvin toward Museum Square and find number 4 along the north frontage.', 'Use the Carolina Obelisk to orient yourself. From the open square, look past it toward the palace’s window rhythm.', 'Continue to Constantin Daicoviciu Street for the National Museum of Transylvanian History.', 'Where is the palace in relation to the obelisk?', 'Look to the north frontage of Piața Muzeului, across from the Carolina Obelisk.'],
    ['米凯什宫', '这座十八世纪巴洛克宅邸位于博物馆广场北侧。克卢日旅游局指出，宅邸参考了班菲宫的设计，过去曾有部分房间出租给附近医院作产科用途。', '从联合广场沿马泰·科尔温街走到博物馆广场，找广场北侧 4 号。', '用卡罗琳娜方尖碑辨方向，从开阔地越过方尖碑看米凯什宫窗列。', '继续到康斯坦丁·戴科维丘街，可参观特兰西瓦尼亚国家历史博物馆。', '宫邸在方尖碑的哪边？', '看向广场北侧，与卡罗琳娜方尖碑相对的那排房屋。']),
  palace('toldalagi', 'Palatul Toldalagi-Korda', 'Strada I. C. Brătianu, corner of Strada Hermann Oberth',
    ['Toldalagi–Korda Palace', 'Carlo Justi designed this early 19th-century palace at the transition from Baroque to Classicism. A plaque identifies it as a former home of composer Gheorghe Dima. Babeș-Bolyai University uses it for administration.', 'From Unirii Square, follow Strada Iuliu Maniu east and turn south toward Strada I. C. Brătianu at Hermann Oberth.', 'At the street corner, compare the curved decorative details with the orderly placement of the windows.', 'Follow Hermann Oberth south toward Strada Mihail Kogălniceanu and the Reformed Church.', 'Can I visit the university offices?', 'Plan the stop as an exterior visit from the sidewalk. Use the university’s visitor arrangements for any official appointment.'],
    ['托尔达洛吉–科尔达宫', '卡洛·尤斯蒂设计了这座十九世纪初的宫邸，能看到巴洛克走向古典主义的过渡。纪念牌标示这里曾是作曲家格奥尔基·迪马的寓所，如今是巴贝什–博尧伊大学行政办公地点。', '从联合广场沿尤利乌·马纽街向东，再经赫尔曼·奥伯特街向南走到布勒蒂亚努街。', '站在路口的人行道上，比较曲线装饰和排列整齐的窗列。', '沿赫尔曼·奥伯特街向南，可接到米哈伊尔·科格尔尼恰努街和归正教堂。', '能参观大学的行政办公区吗？', '普通游览可在人行道欣赏外观。办理事务时，请按大学的访客安排进入。']),
  palace('urania', 'Palatul Urania', 'Strada Horea 4',
    ['Urania Palace', 'Built in 1910 to a design by Géza Kappeter, Urania Palace brought Viennese Secession architecture and cinema to Horea Street. Its cinema operated under several names over the following century.', 'Walk north from Unirii Square on Regele Ferdinand, cross the Someșul Mic and continue to Horea number 4.', 'Look up at the upper façade after crossing at the junction. The corner perspective makes the building’s horizontal bands easier to see.', 'Compare the Horea Street façade with Berde and Elian palaces nearer the bridge.', 'Is there a film screening during my visit?', 'Treat the façade as the dependable stop. Check the venue’s own programming before planning to enter for an event.'],
    ['乌拉尼亚宫', '这座建筑依盖佐·卡佩特尔的设计于 1910 年建成，将维也纳分离派建筑和电影院带到霍雷亚街。后来的一个世纪，影院曾数次更名。', '从联合广场沿费迪南德国王街向北，过小索梅什河，继续走到霍雷亚街 4 号。', '从路口过街后抬头看上层，转角视角更容易看清横向线条。', '回桥头时可以比较贝尔德宫和埃利安宫的沿街立面。', '到访时一定有电影放映吗？', '可把建筑外观作为固定行程。若要入内看活动，先查场馆发布的节目。']),
  palace('babos', 'Palatul Babos', 'Strada Regele Ferdinand 38',
    ['Babos Palace', 'This Belle Époque building marks one corner of the river crossing. The city’s tourism guide pairs it with neighboring Széki Palace, another late-19th-century commission at the bridge.', 'Head north along Regele Ferdinand from Unirii Square and stop before the crossing at number 38.', 'Take an oblique view from the public pavement so both faces of the corner palace are visible.', 'Follow the bridge approach to compare the building with its Gothic Revival neighbor, Széki Palace.', 'Are Babos and Széki two names for the same palace?', 'They are separate corner buildings, numbered 38 and 37 respectively. Compare them from the marked crossings near the bridge.'],
    ['巴博什宫', '这座美好年代的转角建筑立在过河通道旁。克卢日旅游局把它与桥头另一座十九世纪末的宅邸塞基宫并列介绍。', '从联合广场沿费迪南德国王街一路向北，过桥前到 38 号停下。', '从人行道斜看转角，让建筑的两面同时入镜。', '沿桥头走到对侧，与哥特复兴风格的塞基宫作比较。', '巴博什宫和塞基宫是同一座楼吗？', '这是两座独立的转角楼，分别是 38 号和 37 号。可利用桥头斑马线依次看。']),
  palace('szeki', 'Palatul Széki', 'Strada Regele Ferdinand 37',
    ['Széki Palace', 'This Gothic Revival riverside palace was built in 1893 for pharmacist and university professor Miklós Széki. Its corner turns from Regele Ferdinand onto George Barițiu Street.', 'Walk north to the south end of the bridge and locate number 37 at the George Barițiu junction.', 'From the pavement on Regele Ferdinand, look for pointed forms and compare the corner silhouette with Babos across the street.', 'Walk west along George Barițiu toward the Hungarian theatre and Central Park.', 'What makes the façade different from neighboring palaces?', 'Its pointed Gothic Revival details are the easiest clue. Use the corner of George Barițiu Street to see both frontages.'],
    ['塞基宫', '这座河边的哥特复兴宅邸建于 1893 年，业主米克洛什·塞基是药剂师兼大学教授。建筑拐角由费迪南德国王街折向乔治·巴里齐乌街。', '沿国王街北上到桥南端，在乔治·巴里齐乌街口找 37 号。', '从人行道找尖拱造型，再和对街巴博什宫的转角轮廓对比。', '沿乔治·巴里齐乌街往西，可以接上匈牙利剧院和中央公园。', '有什么特征能把这里和邻近宫邸区分开？', '尖拱等哥特复兴细节最好认。到巴里齐乌街口可以同时观察两面立面。']),
  palace('berde', 'Palatul Berde', 'Strada Horea 1',
    ['Berde Palace', 'Berde Palace belongs to the architectural group at the Someșul Mic crossing. It dates from the redevelopment of the former main street, today Strada Horea, at the end of the 19th century.', 'Cross the river from Regele Ferdinand to Horea Street and look for number 1 immediately beyond the bridge.', 'Use the bridge-side sidewalk to relate the first Horea building to the river and the palaces opposite.', 'Cross at the marked junction to number 2, Elian Palace, or continue north to Urania.', 'How do I distinguish Berde from Elian?', 'The map and door numbers are the quickest guides: Berde is Horea 1 and Elian is Horea 2.'],
    ['贝尔德宫', '贝尔德宫是小索梅什河桥头建筑群的一部分。十九世纪末，这条原来的大街改造，随后成为今天的霍雷亚街。', '由费迪南德国王街过河，到霍雷亚街一端，在桥后找 1 号。', '从桥侧人行道观察这座沿街首栋建筑、河道与对岸宫邸的位置关系。', '从标记路口到 2 号看埃利安宫，或向北继续到乌拉尼亚宫。', '怎样区分贝尔德宫和埃利安宫？', '直接看门牌最快，贝尔德宫在霍雷亚街 1 号，埃利安宫在 2 号。']),
  palace('elian', 'Palatul Elian', 'Strada Horea 2',
    ['Elian Palace', 'Elian Palace is a protected historic building on the north side of the Someșul Mic. Together with Berde, Babos and Széki, it shows how late-19th-century architecture framed the crossing.', 'After crossing from Regele Ferdinand, use the marked crossing to reach the even-numbered side of Horea Street.', 'Photograph the front at number 2 from the opposite pavement, where the street façade fits without a steep tilt.', 'Continue to Horea 4 for Urania Palace or turn back to photograph the south-bank corners.', 'Can I fit this into a short riverside walk?', 'Yes. Pair Horea 2 with Horea 1 and the two palaces on Regele Ferdinand using the bridge and marked crossings.'],
    ['埃利安宫', '埃利安宫是小索梅什河北岸受保护的历史建筑。它与贝尔德宫、巴博什宫和塞基宫一起，让人看出十九世纪末的沿街楼宇如何围合桥头。', '从费迪南德国王街过桥后，经标记过街处走到霍雷亚街的双号一侧。', '在对面人行道拍摄 2 号，可纳入正立面而不必大幅仰拍。', '沿霍雷亚街到 4 号看乌拉尼亚宫，或回桥上拍南岸两座转角楼。', '能把这里安排在短程河畔散步里吗？', '可以。用桥和斑马线把霍雷亚街 2 号、1 号及费迪南德国王街的两座宫邸串起来。']),
  palace('teleki', 'Palatul Teleki', 'Strada Mihail Kogălniceanu 7',
    ['Teleki Palace', 'This palace is an example of secular Transylvanian Baroque on the former Wolf Street. The Kogălniceanu branch of the Octavian Goga County Library is based here.', 'From the south of Unirii Square, take Strada Universității and turn onto Mihail Kogălniceanu; stop at number 7.', 'View the street front straight on, then continue up the street to contrast the Baroque residence with the Gothic Reformed Church.', 'Stay on Kogălniceanu to reach the church and Tailors’ Tower.', 'What occupies the building today?', 'Visit Cluj identifies it as the Kogălniceanu branch of the Octavian Goga County Library. Contact the library for its access and opening arrangements.'],
    ['泰莱基宫', '泰莱基宫是原狼街上非宗教类巴洛克建筑的代表，现设奥克塔维安·戈加县图书馆科格尔尼恰努分馆。', '从联合广场南侧走大学街，转入米哈伊尔·科格尔尼恰努街，到 7 号停下。', '先正面观察窗门排列，再往前看哥特式归正教堂，对比住宅与教堂的风格。', '沿科格尔尼恰努街继续走，可到归正教堂和裁缝塔。', '这栋楼现在是什么用途？', '克卢日旅游局列为奥克塔维安·戈加县图书馆分馆。若要入内，请联系图书馆查看开放安排。']),
  {
    slug: 'central-park', localName: 'Parcul Central Simion Bărnuțiu', address: 'Parcul Central Simion Bărnuțiu',
    kind: 'park', source: spot('parcul-central-simion-barnutiu-2'),
    copy: {
      en: ['Simion Bărnuțiu Central Park', 'Cluj’s nineteenth-century public park follows the Someșul Mic. The lake, bandstand and former casino tell the story of a green space designed for music and public recreation.', 'From the square, head west along Memorandumului and take the park-side approach near the Hungarian theatre.', 'At the lake, look for the former casino and the bandstand from the public path. Photograph the buildings across the water when reflections are clear.', 'Continue through the park toward Cluj Arena or return along the Someșul Mic.', 'Do I need a ticket to walk around the lake?', 'Visit Cluj lists free admission to the public park. An event or a separate facility may have its own admission.'],
      zh: ['西米翁·伯尔努齐乌中央公园', '克卢日这座十九世纪公共公园沿小索梅什河展开。湖、乐亭与原赌场建筑见证了绿地如何承载音乐表演与市民休闲。', '从联合广场沿纪念书街向西，从匈牙利剧院附近接入公园步道。', '在湖边步道找原赌场和乐亭。水面平静时，从对岸拍建筑倒影。', '穿过公园可往克卢日体育场，也可沿小索梅什河折返。', '绕湖散步需要买票吗？', '克卢日旅游局列为免费公共公园。活动或独立设施可能有自己的票务。'],
    },
  },
  {
    slug: 'botanical-garden', localName: 'Grădina Botanică Alexandru Borza', address: 'Strada Republicii 42',
    kind: 'garden', source: spot('gradina-botanica-alexandru-borza-si-muzeul-botanic-ubb-2'),
    operator: { en: 'Babeș-Bolyai University', zh: '巴贝什–博尧伊大学' },
    copy: {
      en: ['Alexandru Borza Botanical Garden', 'Babeș-Bolyai University’s garden combines plant collections with landscape design. The collections cover ornamental, geographical, medicinal and systematic planting, with a Japanese garden and tropical glasshouses.', 'From Unirii Square, follow Universității south and use Strada Republicii to reach the entrance at number 42; the final approach is uphill.', 'Check the posted glasshouse schedule at the gate. If it fits your visit, see the glasshouses first and then take the garden paths toward the Japanese garden.', 'Return downhill on Republicii toward the old town, or allow extra time for the beds near the entrance.', 'What if the glasshouses are closed?', 'Make the Japanese garden and outdoor collections the focus. Check the operator’s current garden and glasshouse schedules separately.'],
      zh: ['亚历山德鲁·博尔扎植物园', '巴贝什–博尧伊大学在这里把植物收藏融入景观设计。园内设观赏、植物地理、药用与系统分类等区，还有日式庭园和热带温室。', '从联合广场沿大学街向南，再走共和国街到 42 号入口，最后一段为上坡。', '入园先看温室当天时段。若赶得上，先逛温室，再循园路去日式庭园。', '可沿共和国街下坡回老城，或留一点时间看入口附近的花圃。', '温室没开时怎么安排？', '把日式庭园和露天植物区作为重点。出发前分别查看园区和温室的时间。'],
    },
  },
  {
    slug: 'ethnographic-museum', localName: 'Muzeul Etnografic al Transilvaniei', address: 'Strada Memorandumului 21',
    kind: 'museum', source: spot('muzeul-etnografic-al-transilvaniei'),
    operator: { en: 'Transylvanian Museum of Ethnography', zh: '特兰西瓦尼亚民族志博物馆' },
    copy: {
      en: ['Transylvanian Museum of Ethnography', 'The indoor branch occupies Reduta Palace, a former social hall with earlier buildings incorporated into its fabric. The collections document rural crafts, clothing and everyday life in Transylvania.', 'Head west from Unirii Square on Memorandumului to the Reduta Palace entrance at number 21.', 'Read the display labels by region and compare textiles or tools from two different communities. Look back up at the palace front after you leave.', 'Continue west to Central Park, or give the open-air Romulus Vuia collection its own trip.', 'Which branch should I choose on a rainy day?', 'Choose Reduta Palace for the indoor collection. Romulus Vuia is the museum’s open-air site at another address.'],
      zh: ['特兰西瓦尼亚民族志博物馆', '室内馆设于雷杜塔宫，这座过去用来举办社交活动的建筑保留了更早的房屋结构。展品记录了特兰西瓦尼亚农村的手工艺、服装和日常生活。', '从联合广场沿纪念书街向西，找 21 号雷杜塔宫入口。', '按展签地区比较两地的织物或工具。出馆后回头看看宫邸正面。', '沿街向西可去中央公园。露天的罗穆卢斯·武亚园区适合另外安排一程。', '下雨天该去哪个馆区？', '到雷杜塔宫看室内馆藏。罗穆卢斯·武亚是地址不同的露天馆区。'],
    },
  },
  {
    slug: 'ethnographic-park', localName: 'Parcul Etnografic Romulus Vuia', address: 'Aleea Muzeului Etnografic',
    kind: 'museum', source: spot('parcul-etnografic-romulus-vuia-2'),
    operator: { en: 'Transylvanian Museum of Ethnography', zh: '特兰西瓦尼亚民族志博物馆' },
    copy: {
      en: ['Romulus Vuia Ethnographic Park', 'Founded in 1929, the open-air branch brings together farmsteads and vernacular buildings from different areas. Its gates, wells and workshops are as revealing as its wooden churches.', 'Plan a separate journey from the square. Set the route to the open-air museum on Aleea Muzeului Etnografic, near the Hoia area.', 'Start with one farmstead group, then follow signs to the wooden church from Cizer to see how the carpentry changes with the building’s purpose.', 'On the way out, note the differences between the carved gates and workshop fittings. Save the Reduta Palace collection for a stop in the center.', 'Should I wear walking shoes?', 'Yes. The exhibits are spread across an open-air site; choose shoes for outdoor paths and check the forecast.'],
      zh: ['罗穆卢斯·武亚露天民族志公园', '露天馆区创立于 1929 年，展示不同地区的农舍和乡土建筑。木教堂值得看，门楼、水井与作坊也能看出地方工艺。', '从联合广场单独安排一程，定位到霍亚一带民族志博物馆巷的露天馆区。', '先看一组农舍，再循指示到齐泽尔木教堂，比较木工做法怎样随建筑用途而改变。', '离开时可再看雕花门和作坊的构件。雷杜塔宫室内馆适合回市中心后参观。', '需要穿适合走路的鞋吗？', '建议穿。展品分布在露天园区，出发前看天气并准备适合户外步道的鞋。'],
    },
  },
  {
    slug: 'history-museum', localName: 'Muzeul Național de Istorie a Transilvaniei', address: 'Strada Constantin Daicoviciu 2',
    kind: 'museum', source: spot('muzeul-national-de-istorie-a-transilvaniei'),
    operator: { en: 'National Museum of Transylvanian History', zh: '特兰西瓦尼亚国家历史博物馆' },
    copy: {
      en: ['National Museum of Transylvanian History', 'The museum occupies the neoclassical Petrichevich-Horvath house. Its collections range from archaeology and Roman material to medieval ceramics, metalwork and documents.', 'Walk from the square through Strada Matei Corvin and Museum Square, then take the turn onto Constantin Daicoviciu to number 2.', 'Check the current exhibitions before choosing rooms. Use the labels to connect local archaeological finds with the old town outside.', 'Return through Museum Square for Mikes Palace and the Carolina Obelisk.', 'Can I expect the same exhibits on every visit?', 'Check the museum’s current programme before travelling. The collection spans many periods and individual objects may be off display.'],
      zh: ['特兰西瓦尼亚国家历史博物馆', '国家历史博物馆设于新古典主义风格的佩特里切维奇–霍尔瓦特宅邸。藏品从考古与罗马时期遗物延伸到中世纪陶器、金属器和文献。', '从联合广场经马泰·科尔温街、博物馆广场，转入康斯坦丁·戴科维丘街找到 2 号。', '先看当天展览再选展厅。对照展签的考古发现地点，回到街上就容易把遗物和老城联系起来。', '经博物馆广场折回，可顺看米凯什宫与卡罗琳娜方尖碑。', '每次到访都能看到同样的展品吗？', '出发前查看馆方当前展览。馆藏时期跨度广，个别文物可能轮换下展。'],
    },
  },
  {
    slug: 'religious-freedom-house', localName: 'Casa Libertății Religioase', address: 'Bulevardul 21 Decembrie 1989 14',
    kind: 'venue', source: spot('casa-libertatii-religioase'),
    copy: {
      en: ['House of Religious Freedom', 'This restored former residence of the Unitarian bishops brings together Gothic and Renaissance details. Its museum rooms tell the story of the local Unitarian church through ritual objects and documents.', 'Leave Unirii Square eastward on Bulevardul 21 Decembrie 1989 and locate number 14.', 'If exhibition rooms are open, look for the displays associated with Ferenc Dávid. On the street, compare the building with the nearby Lutheran church.', 'Continue along the boulevard to Avram Iancu Square and the Orthodox Cathedral.', 'What will help me recognise the entrance?', 'Look for Casa Libertății Religioase at number 14. Confirm exhibition access before relying on an indoor visit.'],
      zh: ['宗教自由之家', '这座修复过的一位论派主教旧邸保留哥特式和文艺复兴建筑细节。馆内通过礼仪器物和文献，介绍当地一位论派教会的历史。', '从联合广场往东走上 1989 年 12 月 21 日大道，找到 14 号。', '展室开放时，可找与费伦茨·达维德有关的展品。回到街上再与附近的路德宗教堂作比较。', '继续沿大道步行，可到阿夫拉姆·扬库广场的东正教主教座堂。', '怎么认入口？', '在 14 号找 Casa Libertății Religioase 的标识。如果主要想看展，建议先确认当日开放情况。'],
    },
  },
  {
    slug: 'vivarium', localName: 'Vivariul UBB', address: 'Strada Clinicilor 5–7',
    kind: 'museum', source: spot('vivariul-ubb'),
    operator: { en: 'Babeș-Bolyai University', zh: '巴贝什–博尧伊大学' },
    copy: {
      en: ['UBB Vivarium', 'The university opened its vivarium in 2001 with reptiles and amphibians. This is a compact indoor visit where you can slow down at individual enclosures and compare habitats.', 'From the square, walk west on Strada Napoca and continue toward the university buildings on Strada Clinicilor; find numbers 5–7.', 'Read the habitat labels before trying to spot the animals. A motionless animal may blend into its enclosure. Keep flash off and follow the keepers’ signs.', 'For another life-sciences stop, move on to the botanical garden on Republicii; its entrance is on a different street.', 'How can I help children see more?', 'Pick two enclosures and give their inhabitants time to come into view. Use the labels to point out what to look for and keep hands off the glass.'],
      zh: ['巴贝什–博尧伊大学活体动物馆', '大学的活体动物馆于 2001 年开放，最初收藏爬行动物和两栖动物。馆内规模适中，适合逐个观察展箱，比较动物的栖息环境。', '从广场沿纳波卡街往西，接诊所街（Strada Clinicilor），找大学楼群的 5 至 7 号。', '先看栖息地说明再找动物，静止的动物可能藏在背景里。关闭闪光灯，遵循工作人员的告示。', '喜欢生命科学的游客可接着去共和国街上的植物园，两者入口在不同街道。', '带孩子怎样看得更仔细？', '先挑两个展箱，给动物一点出现的时间。用展签提示孩子观察重点，避免拍打玻璃。'],
    },
  },
  {
    slug: 'paleontology-museum', localName: 'Muzeul de Paleontologie și Stratigrafie UBB', address: 'Strada Mihail Kogălniceanu 1',
    kind: 'museum', source: spot('muzeul-de-paleontologie-si-stratigrafie-ubb'),
    operator: { en: 'Faculty of Biology and Geology, Babeș-Bolyai University', zh: '巴贝什–博尧伊大学生物与地质学院' },
    copy: {
      en: ['Museum of Paleontology and Stratigraphy', 'The university museum groups fossils by their biological relationships and by the rock layers in which they formed. Its vertebrate displays draw on material from the Hațeg and Transylvanian basins.', 'Walk south on Strada Universității and find the university’s building at the start of Mihail Kogălniceanu. Ask reception for the paleontology rooms.', 'Start with vertebrates from Hațeg, then compare them with the large Pleistocene cave bear. The labels let you put them in very different periods.', 'Continue along Kogălniceanu to Teleki Palace and the Wolf Street Reformed Church.', 'What is a good first gallery with children?', 'Use the vertebrate displays, including local dinosaur finds and the cave bear, to make the timeline tangible. Check access with the university ahead of your visit.'],
      zh: ['古生物与地层学博物馆', '大学博物馆按生物亲缘关系与化石所在岩层编排藏品。脊椎动物展览可见哈采格盆地与特兰西瓦尼亚盆地出土的材料。', '沿大学街向南，到米哈伊尔·科格尔尼恰努街起点的大学楼，向接待处询问古生物展室。', '先看哈采格的脊椎动物，再和更新世的大型洞熊作比较，借展签看两者相隔多远。', '沿科格尔尼恰努街继续走，可到泰莱基宫和狼街归正教堂。', '带孩子先看什么好？', '可从当地恐龙化石和洞熊等脊椎动物展品入手，建立地质时间概念。出发前向大学查询参观安排。'],
    },
  },
  {
    slug: 'orthodox-cathedral', localName: 'Catedrala Mitropolitană Ortodoxă', address: 'Piața Avram Iancu',
    kind: 'church', source: spot('catedrala-mitropolitana-ortodoxa-2'),
    operator: { en: 'Orthodox Archdiocese of Vad, Feleac and Cluj', zh: '瓦德、费莱亚克与克卢日东正教总教区' },
    copy: {
      en: ['Orthodox Metropolitan Cathedral', 'The cathedral took shape between 1923 and 1933. Its central plan and dome combine Byzantine and Romanian architectural traditions; restored interiors include Murano mosaics.', 'Take the boulevard east from Unirii Square and enter Avram Iancu Square at the marked crossing.', 'Begin at the open side of the square to see the dome and towers together. During permitted visiting periods, look up at the interior mosaic.', 'Cross at the designated crossing to see the theatre building from its own frontage, or loop back past the House of Religious Freedom.', 'How should I time an interior visit?', 'Check the archdiocese’s service information. Give worshippers space during services and ask before taking photographs inside.'],
      zh: ['克卢日东正教主教座堂', '这座主教座堂建于 1923 至 1933 年。集中式平面和穹顶融合拜占庭与罗马尼亚建筑传统，修复后的室内可见穆拉诺马赛克。', '从联合广场沿大道向东，从标记过街处进入阿夫拉姆·扬库广场。', '在广场开阔一侧先看穹顶和塔楼。允许参观时入内，抬头观察马赛克。', '经指定过街处到剧院一侧看立面，或经宗教自由之家折回。', '什么时候适合入内？', '先查看教区礼拜安排。仪式期间给礼拜者留出空间，室内拍摄前先征询许可。'],
    },
  },
  {
    slug: 'central-cemetery', localName: 'Cimitirul Central Hajongard', address: 'Strada Avram Iancu 26',
    kind: 'outdoor', source: spot('cimitirul-central'),
    operator: { en: 'Cluj-Napoca municipal cemeteries service', zh: '克卢日-纳波卡市公墓管理部门' },
    copy: {
      en: ['Hajongard Central Cemetery', 'This hillside cemetery has served Cluj since the late sixteenth century. Inscriptions and funerary architecture reflect the religious and linguistic communities that shaped the city.', 'Walk south from Unirii Square to Strada Avram Iancu and use the public entrance at number 26.', 'Use the cemetery map linked by Visit Cluj to choose a few points rather than attempting every hillside path. Stay to the paths and give mourners room.', 'From the gate, continue east along Avram Iancu for the city wall area or return to the university streets.', 'How do I find a historic grave?', 'Start with the notable-graves map linked by the city’s tourism page and use the section markings on the ground.'],
      zh: ['哈永加德中央公墓', '这片坡地公墓从十六世纪末开始服务克卢日。不同语言的铭文及墓园建筑反映了长期生活在城里的各宗教和语言社群。', '从联合广场向南走到阿夫拉姆·扬库街，经 26 号的公共入口进入。', '用克卢日旅游局链接的墓园地图选几个点即可，不必走遍坡道。沿小径走，为悼念者留出空间。', '出门沿阿夫拉姆·扬库街向东可去老城墙一带，也可以回到大学街区。', '怎样找到特定历史人物的墓？', '先看旅游局页面链接的名人墓地图，到场后结合各分区标记寻找。'],
    },
  },
  {
    slug: 'lutheran-church', localName: 'Biserica Evanghelică-Lutherană Pietati', address: 'Bulevardul 21 Decembrie 1989 1',
    kind: 'church', source: spot('biserica-evanghelica-lutherana-parohia-cluj-biserica-pietati'),
    operator: { en: 'Cluj Evangelical Lutheran Parish', zh: '克卢日福音路德宗教区' },
    copy: {
      en: ['Pietati Lutheran Church', 'The Lutheran congregation enlarged its presence in the city center with this church, consecrated in 1829. Its tower was raised again in 1914 as the surrounding streetscape grew taller.', 'At the northeast side of Unirii Square, find number 1 where Bulevardul 21 Decembrie 1989 begins.', 'Step back on the public pavement to see how the slim tower punctuates a row of taller commercial frontages.', 'Continue east to the House of Religious Freedom for a second perspective on the city’s religious communities.', 'Is weekday access the same as the Sunday service schedule?', 'They serve different purposes. Check parish information for visits and services separately, or plan to see the tower from the boulevard.'],
      zh: ['皮耶塔蒂路德宗教堂', '当地路德宗信众在市中心建起这座教堂，于 1829 年祝圣。随着街区楼房越建越高，教堂塔楼在 1914 年再度加高。', '到联合广场东北侧，找 1989 年 12 月 21 日大道起点的 1 号。', '在人行道后退一点，看纤细塔楼如何从一排较高的商业楼之间突出。', '沿大道向东到宗教自由之家，可继续了解本城其他宗教社群。', '工作日参观时间和周日礼拜时间一样吗？', '请分别查阅教区发布的参观和礼拜安排，也可以在大道上直接看塔楼。'],
    },
  },
  {
    slug: 'bob-church', localName: 'Biserica Greco-Catolică Învierea Domnului Bob', address: 'Strada Episcop Ioan Bob',
    kind: 'church', source: spot('biserica-greco-catolica-invierea-domnului-biserica-bob-2'),
    copy: {
      en: ['Bob Greek Catholic Church', 'Named for Bishop Ioan Bob, this early-19th-century church is an important landmark of the Romanian Greek Catholic community. Its compact west façade reflects Late Baroque and Neoclassical influences.', 'Leave the square on Strada Napoca and turn onto the quieter Episcop Ioan Bob Street.', 'Start at the west frontage for the bell tower. If visitors are being admitted, look for the dome and the bishop’s carved arms, following the parish’s guidance.', 'Continue toward Memorandumului and the Ethnographic Museum at number 21.', 'What is the church’s dedication?', 'It is dedicated to the Resurrection of the Lord. Bob is the name of the bishop associated with its construction.'],
      zh: ['鲍勃希腊礼天主教堂', '这座十九世纪初的教堂以约安·鲍勃主教命名，是罗马尼亚希腊礼天主教社群的重要地标。紧凑的西立面结合晚期巴洛克和新古典主义。', '从广场经纳波卡街出去，转入更安静的约安·鲍勃主教街。', '先看西立面的钟塔。允许入内时，按教区指引寻找穹顶和雕刻的主教徽章。', '继续走向纪念书街，可到 21 号民族志博物馆。', '教堂纪念什么？', '教堂以主复活为奉献主题。「鲍勃」来自主持筹建的主教姓氏。'],
    },
  },
  {
    slug: 'hill-trinity-church', localName: 'Biserica Ortodoxă Sfânta Treime din Deal', address: 'Strada Bisericii Ortodoxe',
    kind: 'church', source: spot('biserica-ortodoxa-sfanta-treime-din-deal-2'),
    copy: {
      en: ['Holy Trinity Church on the Hill', 'Local craftspeople and merchants helped establish this Orthodox church in the 1790s. The hill church served as a cathedral in the early twentieth century, before the current metropolitan cathedral took over that role.', 'Head southwest from Unirii Square through the university district and use the named church pin for the uphill stretch on Strada Bisericii Ortodoxe.', 'From the street, look at the tower framing the entrance. If the parish is admitting visitors, notice how diagonal pillars shape the interior.', 'Continue to the botanical garden on Republicii as a second hillside stop.', 'Is this the large cathedral on Avram Iancu Square?', 'Use Strada Bisericii Ortodoxe for the older hill church. For the metropolitan cathedral, head to Avram Iancu Square east of Unirii Square.'],
      zh: ['山坡圣三一东正教堂', '1790 年代，本地工匠和商人出资协助建立这座东正教堂。现今的主教座堂启用前，这座小教堂曾在二十世纪初承担过主教座堂的职能。', '从联合广场往西南经过大学街区。到山坡地段，用地图上的教堂专属标记进入东正教堂街。', '从街上看塔楼如何框住入口。教区允许参观时，再留意斜置的柱墩如何组织室内空间。', '可将共和国街植物园作为第二个坡地游览点。', '这里是阿夫拉姆·扬库广场的大教堂吗？', '这是东正教堂街上年代更早的山坡教堂。现在的主教座堂位于联合广场以东。'],
    },
  },
  {
    slug: 'wolf-street-church', localName: 'Biserica Reformată de pe strada Lupului', address: 'Strada Mihail Kogălniceanu 21',
    kind: 'church', source: spot('biserica-reformata-de-pe-strada-lupului'),
    copy: {
      en: ['Wolf Street Reformed Church', 'This Gothic hall church began as part of a Franciscan foundation backed by Matthias Corvinus. Its Reformed-era rebuilding produced the star-vaulted nave, and the church preserves heraldic funeral memorials.', 'From the square, take Strada Universității to Mihail Kogălniceanu and follow it east to number 21.', 'Look at the full length of the church from the public street. If visitor access is available, compare the vault over the nave with the vault over the choir.', 'Continue to the nearby Tailors’ Tower to see the line of the former fortification.', 'Will maps show a street called Wolf Street?', 'Wolf Street is the historical name. For today’s address, use Mihail Kogălniceanu 21.'],
      zh: ['狼街归正教堂', '这座哥特式大厅教堂原属于马加什·科尔维努斯支持建立的方济各会修院。归正宗时期的重建留下了星形拱顶，堂内也保存着带家族纹章的纪念物。', '从广场经大学街走到米哈伊尔·科格尔尼恰努街，向东走到 21 号。', '先在公共街道看建筑全长。若开放参观，可比较中殿和唱诗席上方的拱顶。', '继续走到附近的裁缝塔，看看旧城防线如何穿过街区。', '地图上能直接找到「狼街」吗？', '狼街是旧名，今天请用米哈伊尔·科格尔尼恰努街 21 号导航。'],
    },
  },
  {
    slug: 'rooster-church', localName: 'Biserica Reformată cu Cocoș', address: 'Strada Moților 84',
    kind: 'church', source: spot('biserica-reformata-din-orasul-de-sus-biserica-cu-cocos'),
    copy: {
      en: ['Reformed Church with the Rooster', 'Architect Károly Kós drew on Transylvanian medieval forms and folk art for this 1913–1914 church. The rooster at the top of its south tower gives the building its nickname.', 'Head west from Unirii Square via Memorandumului and continue along Calea Moților to number 84.', 'Stay on the sidewalk across from the church to take in its asymmetrical massing. Look for the rooster above the southern tower.', 'Walk back toward the center or connect with the Central Park paths for a quieter leg.', 'What should I look for if the church is open?', 'Look up for painted ceiling panels influenced by motifs from the Călata region. Check visiting arrangements before entering.'],
      zh: ['公鸡归正教堂', '建筑师卡罗伊·科什在 1913 至 1914 年修建的教堂里融入了特兰西瓦尼亚中世纪建筑和民间艺术。南塔顶的公鸡让教堂得到这个别名。', '从联合广场经纪念书街向西，再沿莫齐洛尔大道走到 84 号。', '在人行道看建筑不对称的整体轮廓，再从南塔高处找公鸡。', '可沿原路返回市中心，也可接中央公园步道，换一段更安静的走法。', '教堂开门时，室内什么值得看？', '抬头看受克勒塔地区纹样影响的彩绘天花板。入内前先确认参观安排。'],
    },
  },
  {
    slug: 'university-sports-park', localName: 'Parcul Sportiv Universitar Iuliu Hațieganu', address: 'Strada Pandurilor 7',
    kind: 'outdoor', source: spot('parcul-sportiv-universitar-prof-dr-i-hatieganu-2'),
    operator: { en: 'Babeș-Bolyai University', zh: '巴贝什–博尧伊大学' },
    copy: {
      en: ['Iuliu Hațieganu University Sports Park', 'The university sports park dates from the early 1930s. It combines tree-lined paths and open lawns with facilities used for teaching and training.', 'From Unirii Square, head west past Central Park and Cluj Arena. Use Strada Pandurilor 7 as the destination for the separate university grounds.', 'Start with the park paths and read the signs for reserved sports areas. The lawns and tree cover give the best sense of the original campus plan.', 'Return toward Cluj Arena and continue along the river for a longer walk.', 'Can I use a pitch or the swimming pool spontaneously?', 'The grounds and individual facilities have separate access arrangements. Check the university’s current hours, fees and booking conditions for the facility you need.'],
      zh: ['尤柳·哈齐耶加努大学体育公园', '大学体育公园建于二十世纪三十年代初，把林荫步道和草坪与教学、训练场地布置在一起。', '从联合广场向西经中央公园和克卢日体育场，以潘杜里洛尔街 7 号大学园区为目的地。', '先走园区小道，留意预约场地的指示。草坪与树荫最能看出校园规划的原有布局。', '回到克卢日体育场一带，想多走一点可继续接河边步道。', '可以临时使用球场或游泳池吗？', '园区和各运动设施的开放方式不同。行前向大学查询对应场地时段、费用和预约条件。'],
    },
  },
  {
    slug: 'mina', localName: 'MINA Cluj Museum of Immersive New Art', address: 'Strada Orăștie 10',
    kind: 'venue', source: spot('mina-museum-of-immersive-new-art'),
    operator: { en: 'MINA Museum of Immersive New Art', zh: 'MINA 沉浸式新艺术博物馆' },
    copy: {
      en: ['MINA Cluj Immersive Art Museum', 'MINA is a digital art venue with large projections, themed shows and activities for families. Programs rotate, so choose a specific show before making the trip from the old town.', 'Set the route to Orăștie 10 on the east side of Cluj-Napoca. Allow a separate transit or taxi leg from Unirii Square.', 'Check in for your selected show and give your eyes time to adjust as you enter. If seating or standing areas vary, choose a view that takes in several walls.', 'Leave time to check the family activity schedule, then return to the center separately.', 'Do all shows suit very young children?', 'Read the individual show description first. For visitors sensitive to loud sound or moving projections, ask the venue about the selected show and its family sessions.'],
      zh: ['MINA 克卢日沉浸式艺术馆', 'MINA 通过大型投影、主题节目和家庭活动展现数字艺术。节目会更换，建议从老城出发前选好具体场次。', '定位克卢日-纳波卡东侧的奥勒什蒂耶街 10 号，从联合广场另外安排公交或出租车行程。', '按所选场次入场，给眼睛一点适应时间。观众区有不同位置时，挑一个能同时看到几面投影的位置。', '再留一点时间看家庭活动安排，结束后另行返回市中心。', '每场节目都适合幼儿吗？', '先看具体场次说明。对大音量或移动投影敏感的游客，可以先向场馆询问所选场次和亲子节目。'],
    },
  },
  {
    slug: 'tailors-tower', localName: 'Turnul Croitorilor', address: 'Strada Baba Novac 2',
    kind: 'venue', source: spot('turnul-croitorilor'),
    operator: { en: 'Cluj-Napoca municipal cultural venues service', zh: '克卢日-纳波卡市文化场馆管理部门' },
    copy: {
      en: ['Tailors’ Tower', 'The tower once guarded the southeast corner of the expanded medieval walls and was maintained by the tailors’ guild. It now serves as a municipal cultural venue.', 'Walk from Unirii Square through the university district and follow Mihail Kogălniceanu east to the Baba Novac end.', 'From the public pavement, see how the tower projects from the line of wall. Check the city’s current exhibition and access information if you want to enter.', 'Return along the former wall line or continue toward Avram Iancu Square.', 'Is there an alternative if I miss the exhibition hours?', 'The Visit Cluj page links to a 3D tour, and you can still see how the tower and adjoining wall join from the street.'],
      zh: ['裁缝塔', '裁缝塔曾负责守卫中世纪扩建城墙的东南角，维护工作由裁缝行会承担。今天这里是市属文化场馆。', '从联合广场穿过大学街区，沿米哈伊尔·科格尔尼恰努街向东走到巴巴·诺瓦克街一端。', '在人行道看塔楼如何突出于城墙平面。若想入内，再查市政府的当期展览和参观安排。', '可沿原城防线一带折返，也可继续去阿夫拉姆·扬库广场。', '错过开放时间还有什么看法？', '克卢日旅游局页面有三维导览，现场也可以从街上观察塔楼与墙体的衔接。'],
    },
  },
  {
    slug: 'cetatuia-park', localName: 'Parcul Cetățuia', address: 'Aleea Scărilor / Strada Călărașilor',
    kind: 'park', source: spot('parcul-cetatuia'),
    copy: {
      en: ['Cetățuia Hill Park', 'The hill north of the old town held an eighteenth-century Habsburg fortification. Surviving walls and gates share the plateau with a public promenade overlooking the city.', 'Cross the Someșul Mic from the center and follow signs toward the southern hillside approach. Expect stairs or an uphill route, depending on where you start.', 'At the southeast promenade near the cross, face the center to pick out St Michael’s tower. Stay on public paths and away from edges.', 'Allow time to descend toward the river in daylight; the central park makes a separate, flatter riverside stop.', 'Is the hill walk a good choice for a step-free outing?', 'Check the current access route carefully. The riverside Central Park is a better fit if you want to avoid the climb.'],
      zh: ['城堡山公园', '老城北面的山顶曾建有十八世纪哈布斯堡防御工事。残存城墙和城门至今仍在，公共步道则从高处俯瞰克卢日。', '从市中心过小索梅什河，沿指示往南坡入口。不同走法可能有台阶或较长上坡。', '到十字架附近的东南步道，往市中心辨认圣米迦勒教堂塔楼。沿公共步道走，远离崖边。', '留出白天下山的时间。中央公园可以另外安排为较平缓的河边散步。', '山上的行程适合需要无台阶路线的人吗？', '先核对当天实际通道。希望少走坡道或台阶时，河边的中央公园更合适。'],
    },
  },
  {
    slug: 'firefighters-tower', localName: 'Turnul Pompierilor', address: 'Strada Tipografiei',
    kind: 'venue', source: spot('turnul-pompierilor-lmi'),
    operator: { en: 'Cluj-Napoca municipal cultural venues service', zh: '克卢日-纳波卡市文化场馆管理部门' },
    copy: {
      en: ['Firefighters’ Tower', 'Originally connected to the weavers’ guild and the northern city wall, the tower later became a fire lookout. A contemporary upper level lets visitors read three periods of the building in a single climb.', 'From the square, take Regele Ferdinand north and turn onto Strada Tipografiei. Use the tower’s named pin for the entrance.', 'Look at the transitions between the masonry levels from the street. If the tower is open, follow the viewing route from the upper floor down through the exhibits.', 'Continue toward the Someșul Mic bridge for the riverside palaces or loop back to the Lutheran church.', 'Is there a lift to the top?', 'The city identifies a lift as part of the visitor route. Confirm its current operation with the venue if you need step-free access.'],
      zh: ['消防员塔', '这座塔楼最早与织工行会和北侧城墙有关，后来改作火警瞭望塔。加建的现代顶层让游客沿一次动线观察同一座塔的三个历史阶段。', '从广场沿费迪南德国王街北行，转入蒂波格拉菲耶伊街。以消防员塔的地图标记寻找入口。', '从街上观察各层砌体的变化。开放参观时，可由楼顶观景层顺着展览动线向下走。', '可继续向小索梅什河的桥头看宫邸，或绕回路德宗教堂。', '能搭电梯到观景层吗？', '市政府把电梯列入参观动线。需要无台阶通行时，请向场馆确认电梯当天的运行情况。'],
    },
  },
];

// Publish only complete entries whose photo reuse has been verified.
export const places = candidates.filter(place => place.slug === 'central-park' || place.slug in verified);

export const getPlace = (slug: string) => places.find(place => place.slug === slug);
export const getPhoto = (place: Place) => '/nearby/' + place.slug + '.jpg';
export const getVerified = (place: Place) => verified[place.slug as keyof typeof verified];

export function placeMap(place: Place) {
  const query = place.slug === 'cetatuia-park' ? 'Cetățuia Park, Cluj-Napoca, Romania' : [place.localName, ...(
    place.localName === place.address ? [] : [place.address]
  ), 'Cluj-Napoca, Romania'].join(', ');
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}

export function routeFromSquare(place: Place, mode: 'walking' | 'transit') {
  return 'https://www.google.com/maps/dir/?api=1&origin=Pia%C8%9Ba%20Unirii%2C%20Cluj-Napoca&destination='
    + encodeURIComponent(place.slug === 'cetatuia-park' ? 'Cetățuia Park, Cluj-Napoca' : place.localName + ', ' + place.address + ', Cluj-Napoca')
    + '&travelmode=' + mode;
}
