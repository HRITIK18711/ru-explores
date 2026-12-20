import React from "react";

const SectionImage = ({ src, source, alt = "Manang Nepal" }) => (
    <div className="my-6">
        <img src={src} className="w-full h-[420px] object-cover rounded-lg" alt={alt} />
        {source && <p className="text-sm text-blue-500 mt-2">Image Source: {source}</p>}
    </div>
);

const Manang = () => {
    return (
        <div className="bg-gray-50 py-10 px-4">
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 shadow rounded-lg mt-12">

                {/* TITLE */}
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Manang Nepal: Travel Guide, Places to Visit, Route &amp; Things to Do
                </h1>

                <p className="text-gray-600 mb-6">
                    By <span className="font-semibold">Rohit Upadhyay</span>
                </p>

                <SectionImage
                    src="/Image/01-manang-annapurna-3-gangapurna-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Manang with Annapurna III and Gangapurna"
                />

                <p className="mb-4 text-gray-700">
                    The journey to Manang starts changing long before you reach the village. The green hills around the lower Marsyangdi Valley slowly become drier, the road climbs higher and the mountains begin to take over the view. Waterfalls still appear along the way but the landscape becomes more open and rocky with every turn.
                </p>

                <p className="mb-4 text-gray-700">
                    Stone houses, small fields, horses, monasteries and old mountain trails stay around you as you pass through places like Chame, Pisang and Braga. By the time you reach Manang, you are already deep into the high mountains. Then there is the village itself. You can walk its old lanes, look across the fields, visit monasteries, follow trails towards Gangapurna Lake or simply sit somewhere and watch the mountains around the valley.
                </p>

                <p className="mb-6 text-gray-700">
                    Annapurna Circuit becomes more demanding in Manang. From here, the trails lead towards Tilicho Lake, Nar–Phu and eventually Thorong La. But before going any further, it is worth spending some time here and seeing what Manang has to offer.
                </p>

                {/* Manang at a Glance */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Manang at a Glance
                </h2>

                <SectionImage
                    src="/Image/02-manang-village-nepal.jpg"
                    source="Wikipedia"
                    alt="Manang Village"
                />

                <div className="overflow-x-auto mb-8">
                    <table className="min-w-full border border-gray-200 text-left text-sm text-gray-700">
                        <thead className="bg-gray-100 font-semibold text-gray-900 border-b border-gray-200">
                            <tr>
                                <th className="px-4 py-3 border-r border-gray-200">Category</th>
                                <th className="px-4 py-3">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Country</td>
                                <td className="px-4 py-2">Nepal</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Province</td>
                                <td className="px-4 py-2">Gandaki Province</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">District</td>
                                <td className="px-4 py-2">Manang District</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">District Headquarters</td>
                                <td className="px-4 py-2">Chame</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Elevation</td>
                                <td className="px-4 py-2">Approximately 1,000 m to over 8,000 m across Manang District; Manang village is around 3,540 m</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Best Time to Visit</td>
                                <td className="px-4 py-2">March to May and September to November</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Ideal Duration</td>
                                <td className="px-4 py-2">5–7 days for the main Manang journey; longer for Tilicho Lake, Nar–Phu Valley and trekking routes</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Famous For</td>
                                <td className="px-4 py-2">Annapurna Circuit, Manang Valley, Gangapurna Lake, Tilicho Lake, high mountain villages, monasteries and Tibetan-influenced culture</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nearest Major Airport</td>
                                <td className="px-4 py-2">Pokhara International Airport</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Languages</td>
                                <td className="px-4 py-2">Nepali, Gurung, Tamang and local Manangi/Tibetan-influenced languages</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Currency</td>
                                <td className="px-4 py-2">Nepalese Rupee (NPR)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Time Zone</td>
                                <td className="px-4 py-2">Nepal Time (UTC +5:45)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Why Manang Feels Different */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Why Manang Feels Different
                </h2>

                <SectionImage
                    src="/Image/03-gangapurna-lake-manang-nepal.jpg"
                    alt="Gangapurna Lake Manang"
                />

                <p className="mb-4 text-gray-700">
                    By the time you reach Manang, you are surrounded by dry mountains, rocky slopes and wide open valleys with the Annapurna and Gangapurna ranges rising above them. The red and brown cliffs around the valley are especially striking. Water still finds its way through this dry landscape with the Marsyangdi River below and streams and waterfalls coming down the mountainsides. Then there are the lakes formed by the glaciers. The villages add another side to the landscape. Braga is built against a high cliff and Manang village has its own old stone houses, monasteries, fields and narrow paths where you can see daily village life going on around you.
                </p>

                <p className="mb-4 text-gray-700">
                    There is also a long history behind these mountains. The people of the valley have lived with the high altitude, short growing seasons and difficult mountain routes for generations. Buddhist monasteries, chortens, prayer flags, old farming areas and traditional houses are still part of the landscape rather than things kept only for visitors.
                </p>

                <p className="mb-6 text-gray-700">
                    And then there are the mountains themselves. Annapurna II, Annapurna III, Gangapurna and Tilicho Peak rise around the valley while glaciers and high trails lead further into the mountains. You can spend one day walking through an old village and the next beside a glacial lake. That mix of rivers, cliffs, dry valleys, forests, glaciers, lakes, monasteries and mountain villages is what makes Manang worth coming to.
                </p>

                {/* Places to Visit in Manang */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Places to Visit in Manang
                </h2>

                <SectionImage
                    src="/Image/04-route-to-manang-nepal.jpg"
                    source="Google Maps"
                    alt="Route to Manang Nepal"
                />

                <p className="mb-6 text-gray-700">
                    If you are coming to Manang from either Pokhara or Kathmandu, take NH17 to reach Dumre, Bhanu. From here, the road turns towards Besisahar and then follows the Marsyangdi Valley towards Manang. The road from Dumre to Besisahar is the common stretch after which the mountain road continues deeper into Manang.
                </p>

                {/* Way to Manang */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Way to Manang
                </h2>

                <p className="mb-6 text-gray-700">
                    The way to Manang is a scenic experience with mountain views, apple orchards, waterfalls, gompas and traditional villages. The road experience is as beautiful as the destination. If you start from Pokhara or Kathmandu, just reach Dumre.
                </p>

                {/* Besisahar via Dumre */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Besisahar via Dumre</h3>
                <SectionImage
                    src="/Image/05-river-rafting-nepal.jpg"
                    source="Wikipedia"
                    alt="Marsyangdi River rafting around Besisahar"
                />
                <p className="mb-4 text-gray-700">
                    Dumre is less of a sightseeing stop and more of a turning point in the journey. At Dumre, take the road towards Besisahar. This is where the journey starts feeling adventurous. The busy highway gives way to a quiet road through the hills with the Marsyangdi Valley gradually opening ahead. Dumre is a good place to take a short break before continuing towards Besisahar.
                </p>
                <p className="mb-4 text-gray-700">
                    Besisahar is spread along the Marsyangdi and is the traditional starting point of the Annapurna Circuit. You will find plenty of trekkers here getting ready for the road ahead. Walk around the bazaar, have something to eat and if you have time, Marsyangdi River rafting is another option around Besisahar, although it needs extra time and is better treated as a separate adventure rather than a quick stop on the way to Manang. For someone who wants to explore slowly, Besisahar can also be used as an overnight stop.
                </p>
                <p className="mb-6 text-gray-700">
                    From Besisahar, the journey starts changing quickly with narrower roads, steep hillsides, waterfalls and villages appearing along the river. From here, you can continue towards Jagat or take your time and make short stops along the way.
                </p>

                {/* Jagat to Chamje to Tal */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Jagat to Chamje to Tal</h3>
                <SectionImage
                    src="/Image/06-suspension-bridge-jagat-nepal..jpg"
                    source="Wikimedia Commons"
                    alt="Suspension Bridge Jagat Nepal"
                />
                <p className="mb-4 text-gray-700">
                    Jagat lies above the Marsyangdi River with the river cutting through the gorge below. The suspension bridge is one of the first things you will notice here. There is also a hot spring near Jagat village, so you can make a short stop and spend some time by the river before continuing towards Chamje. Before reaching Chamje, you will see the small but beautiful Chamche Waterfall, where you can enjoy the view with a cup of tea.
                </p>
                <p className="mb-4 text-gray-700">
                    The main reason to stop at Chamje is the Octopus Waterfall. The water falls down the rock face in several streams, spreading out before joining the river below. There are also smaller waterfalls and streams along this stretch of the road.
                </p>
                <p className="mb-6 text-gray-700">
                    As you continue towards Tal, keep an eye on the valley as there are several places where the river, cliffs and waterfalls come together. Tal itself is a small settlement of stone houses, narrow lanes, prayer flags and little tea houses. The main stop here is Chahare Khola Waterfall which is close to the village and easy to include while exploring Tal. If you have chosen to travel at a slow pace, Tal is also a good place to spend the night.
                </p>

                {/* Chame */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Chame</h3>
                <SectionImage
                    src="/Image/07-Paungda Danda-chame-pisang-nepal.jpg"
                    source="Wikipedia"
                    alt="Paungda Danda Nepal"
                />
                <p className="mb-4 text-gray-700">
                    Chame is the headquarters of Manang District and one of the bigger settlements on this road with the mountains and pine-covered slopes rising around the town.
                </p>
                <p className="mb-4 text-gray-700">
                    If you have some time, walk around the bazaar and visit the Chame Gompa. The natural hot spring near the river here is another good stop. After spending hours on the mountain road, sitting in the warm water for a while can be a welcome break.
                </p>
                <p className="mb-4 text-gray-700">
                    Around Bhratang, the scenery changes again as large apple orchards appear beside the road. This is one of the most interesting stops on this way. Bhratang Apple Farm is known for its large-scale apple cultivation and travellers can stop at the farmhouse for fresh apples and apple juice.
                </p>
                <p className="mb-4 text-gray-700">
                    The apple farm also has a local wine-making facility where wine is made from apples grown in the area. Just beyond Bhratang, you can see the huge rock face of Paungda Danda rising above the Marsyangdi Valley. From Chame, the road continues towards Pisang through a landscape that starts becoming drier and more rugged. It is known locally as Swarga Dwar or Heaven&apos;s Gate.
                </p>
                <p className="mb-6 text-gray-700">
                    From here, the road continues towards Lower and Upper Pisang where the landscape opens up and the Annapurna range comes much closer.
                </p>

                {/* Upper Pisang */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Upper Pisang</h3>
                <SectionImage
                    src="/Image/08-buddhist-temple-pisang-nepal.jpg"
                    source="Wikipedia"
                    alt="Buddhist Temple Pisang Nepal"
                />
                <p className="mb-4 text-gray-700">
                    Upper Pisang is the older part of Pisang high above the main road and is quite different from Lower Pisang. The village also has some of the best views of Annapurna II with Pisang Peak and other mountains visible around it.
                </p>
                <p className="mb-4 text-gray-700">
                    If you have time, this is where you can leave the main road and take the high trail towards Ghyaru and Ngawal. The trail leads to a small Green Lake, locally known as Hariyo Taal. A suspension bridge and the mani wall come before the steep climb towards Ghyaru.
                </p>
                <p className="mb-4 text-gray-700">
                    The climb to Ghyaru is the toughest part of this trail, with a long series of switchbacks taking you high above the valley. Once you reach the village, stop at the large Ghyaru Stupa and look back across the valley. From here, Annapurna II, III and IV, Pisang Peak and the surrounding mountains open up in front of you.
                </p>
                <p className="mb-4 text-gray-700">
                    From Ghyaru, the trail continues along the high ridge towards Ngawal. This stretch is more about the views and the old mountain settlements along the way. Ngawal has traditional stone houses, chortens and Buddhist structures and is another good place to spend some time if you are exploring the high route.
                </p>
                <p className="mb-4 text-gray-700">
                    There is also a Guru Rinpoche Cave in the hills above Ngawal, a separate excursion for those interested in the Buddhist heritage of the area. Beyond Ngawal, the high trail reaches Karma Samten Ling Monastery before descending towards Mungji.
                </p>
                <p className="mb-6 text-gray-700">
                    The entire high route from Upper Pisang towards Ngawal is considerably more demanding than staying on the road, so it is best for travellers who have enough time and are comfortable with the climb. For everyone else, Lower Pisang is the route to follow by road.
                </p>

                {/* Lower Pisang */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Lower Pisang</h3>
                <SectionImage
                    src="/Image/09-lower-pisang-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Lower Pisang Nepal"
                />
                <p className="mb-4 text-gray-700">
                    Lower Pisang lies beside the Marsyangdi River directly on the road towards Manang. This is the route you will naturally follow if you are travelling by vehicle.
                </p>
                <p className="mb-6 text-gray-700">
                    The Lower Pisang viewpoint close to the river is worth a short stop for views of Annapurna II rising above the valley. From here, continue towards Braga, where the road enters a drier and more open part of the Marsyangdi Valley before reaching Manang.
                </p>

                {/* Braga */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Braga</h3>
                <SectionImage
                    src="/Image/10-braga-monastery-manang-nepal.jpg"
                    alt="Braga Monastery and Village"
                />
                <p className="mb-4 text-gray-700">
                    Braga (Bhraka) is only a few kilometres before Manang. It is worth leaving the road for a little while and walking through the village rather than simply passing through it. Or you can come the next day early from Manang village to explore here. The main reason to stop is Braga Monastery (Bhrakaa Gompa). The monastery is built into the cliff above the village and is believed to be around 500 years old. Inside are old Buddhist statues, masks and thangka paintings while the terrace outside opens towards the valley and the Annapurna mountains.
                </p>
                <p className="mb-4 text-gray-700">
                    For those who want to go beyond the village, Milarepa Cave is a must excursion from here. The cave is high above Braga at roughly 4,100 metres and is traditionally associated with the Tibetan Buddhist master Milarepa, who is believed to have meditated here. It is a proper hike rather than a quick roadside visit, so it is better suited to trekkers with enough time and acclimatization.
                </p>
                <p className="mb-6 text-gray-700">
                    From Braga, it is only a short drive to Manang Village.
                </p>

                {/* Places in Manang */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Places in Manang
                </h2>

                <SectionImage
                    src="/Image/11-manang-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Manang Valley"
                />

                <p className="mb-4 text-gray-700">
                    After Braga, the road continues towards Manang and this is where we finally get some time to halt and explore. Manang is also where most trekkers spend an extra night, so there is enough time to put the backpack down, walk around and see what is beyond the main trail.
                </p>
                <p className="mb-4 text-gray-700">
                    Start with the old part of the village. The main street has cafes, bakeries, shops and lodges. Stone houses, small fields, mani walls and chortens sit close together with prayer wheels and flags appearing as you walk. There is no particular route you need to follow here. Just wander through the lanes and you will get to see the peaceful side of the village.
                </p>
                <p className="mb-4 text-gray-700">
                    From around Manang, Annapurna III, Gangapurna, Annapurna II, Tilicho Peak and the Chulu peaks rise around the valley. In the evening, the light changes quickly across the mountains and it is worth stepping outside again after dinner just to look at the view.
                </p>
                <p className="mb-4 text-gray-700">
                    The next morning is a good time to explore higher. One of the walks from Manang takes you towards the Gangapurna Glacier viewpoint. The trail climbs gradually at first and then becomes steeper in places as it follows the mountainside. If you continue, the trail opens up to a much wider view of the glacier and the valley. After about an hour of walking, Gangapurna Glacier comes properly into view with Gangapurna Lake sitting below it. Its blue-green water stands out against the grey rocks around it. From the viewpoint, you can look across the valley and back towards Manang village which now looks much smaller below. The surrounding peaks fill most of the view while the trail continues along the mountainside. On a clear day, this is one of the best places around Manang to understand just how different the landscape has become since the lower Marsyangdi valley.
                </p>
                <p className="mb-4 text-gray-700">
                    There are several gompas around Manang as well. Praken Gompa sits above the village and is one of the more popular walks, partly because trekkers traditionally visit it for a blessing before continuing towards Thorong La. Bhojo Gompa, Pocho Gompa and Urgen Thekchho Chholing Gompa are among the other monasteries around the settlement.
                </p>
                <p className="mb-4 text-gray-700">
                    The Manang Culture Museum is another small stop worth making. It is housed in a traditional Nyeshang-style building and contains objects collected from the area, including farming tools, kitchen equipment, clothes and festival masks. There are also traditional living spaces and a prayer room inside.
                </p>
                <p className="mb-4 text-gray-700">
                    Annapurna III stands out from Manang especially when the weather is clear. You will see it from different points around the village and during the walks above it.
                </p>
                <p className="mb-6 text-gray-700">
                    There are a few peaceful places around Manang too including Ga Tso (Ga Kyu Tso), a small glacial lake across from the village. Puchan Prha is another local viewpoint with wider mountain views. These are more for those who have an extra bit of time than places that need to be fitted into every itinerary.
                </p>

                {/* High-Altitude Excursions from Manang */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    High-Altitude Excursions from Manang
                </h2>

                <SectionImage
                    src="/Image/12-khicho-lake-manang-nepal.jpg"
                    alt="Khicho Ice Lake Manang Nepal"
                />

                <p className="mb-4 text-gray-700">
                    One of the best-known day hikes is Khicho Ice Lake. The trail starts from the Manang side and climbs steadily towards the lake before reaching about 4,600 metres. The climb feels harder as the air gets thinner. Here, going slowly matters more than trying to reach the top quickly.
                </p>
                <p className="mb-4 text-gray-700">
                    The views keep changing as we climb. Manang and the Marsyangdi Valley gradually drop below while Annapurna II, Annapurna III, Annapurna IV, Gangapurna, Tilicho Peak and the Chulu range come into view from higher sections of the trail. There is also a lower lake before the final climb to Khicho Tal. By the time we reach the upper lake, the surroundings are rocky and open with very little between us and the mountains.
                </p>
                <p className="mb-4 text-gray-700">
                    The other major excursion takes us away from Manang towards Tilicho Lake. The lake is reached by following the trail along the Khangsar Khola. Khangsar is an old settlement with traditional stone houses and fields and it is also the last proper village before the trail becomes much more remote.
                </p>
                <p className="mb-4 text-gray-700">
                    From Khangsar, the route continues towards Shree Kharka. The valley becomes rougher and the trail climbs through increasingly barren surroundings. Shree Kharka is an important overnight stop for trekkers heading towards Tilicho and from here the route continues towards the base camp.
                </p>
                <p className="mb-4 text-gray-700">
                    There is also Tare Gumba along this side of the valley. The old monastery lies on the Khangsar–Tilicho route and is traditionally considered one of the older gumbas in the Manang region.
                </p>

                <SectionImage
                    src="/Image/13-tilicho-lake-manang-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Tilicho Lake Manang Nepal"
                />

                <p className="mb-6 text-gray-700">
                    Beyond Shree Kharka, the trail becomes more serious. The route towards Tilicho Base Camp crosses a long and exposed section of loose rock and scree. This is one of the parts of the Tilicho walk where it pays to slow down and pay attention to the trail. Conditions can change with weather and this is not a section where we would want to rush through simply to reach the next lodge. Eventually, the trail reaches Tilicho Base Camp at roughly 4,150 metres. By now the landscape is almost entirely high mountain terrain. The final walk to Tilicho Lake is usually started early. From Base Camp, the trail climbs steeply and continues upwards for several hours before the lake finally appears. At around 4,919 metres, Tilicho Lake sits in a high basin surrounded by the peaks of the Annapurna region.
                </p>

                {/* Annapurna Circuit Continuation */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Annapurna Circuit Continuation
                </h2>

                <SectionImage
                    src="/Image/14-thorong-la-pass-manang-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Thorong La Pass Manang Nepal"
                />

                <p className="mb-4 text-gray-700">
                    If you are continuing the Annapurna Circuit, the journey from Manang moves steadily towards the highest part of the route. From Manang, the trail heads towards Yak Kharka, then Thorong Phedi where trekkers usually spend the night before taking on the pass.
                </p>
                <p className="mb-6 text-gray-700">
                    The next morning is the big one. The trail climbs from Thorong Phedi towards Thorong La Pass at 5,416 metres. It is a long climb and the altitude makes every step slower but reaching the prayer flags at the top is a moment you will remember. From the pass, the trail descends towards Muktinath and the landscape changes again as we leave the high pass behind.
                </p>

                {/* Nar–Phu Valley */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Nar–Phu Valley
                </h2>

                <SectionImage
                    src="/Image/15-nar-phu-valley-nepal.jpg"
                    alt="Nar Phu Valley Manang Nepal"
                />

                <p className="mb-4 text-gray-700">
                    If you have a few extra days on the Annapurna Circuit, Nar–Phu Valley is worth considering. From Manang, continue along the main circuit towards Koto and from there the trail turns into the restricted valley.
                </p>
                <p className="mb-4 text-gray-700">
                    The trail first takes us towards Meta, a small settlement surrounded by dry hills and steep rocky slopes. After crossing the river and entering the narrow valley, the trail passes through steep gorges, forests and rocky sections before reaching the settlement. Meta was traditionally used by people from Nar as a winter settlement and farming area and today it is one of the first places where trekkers can stop in the valley.
                </p>
                <p className="mb-4 text-gray-700">
                    From Meta, the trail continues through the valley towards Chyakhu and then Kyang. Chyakhu is a very small settlement with only a handful of houses while Kyang was traditionally used by people from Phu for farming.
                </p>
                <p className="mb-4 text-gray-700">
                    Then comes Phu that makes the whole journey worthwhile. The village sits high above the river with old stone houses, narrow paths and small fields spread across the slope. The houses and the way the village is built into the mountain give Phu a very different feel from Manang and the other larger settlements on the Annapurna Circuit.
                </p>
                <p className="mb-4 text-gray-700">
                    While exploring Phu, make time for Tashi Lakhang Monastery. The monastery is one of the important Buddhist sites in the Nar–Phu Valley. There is an older monastery structure here as well as a newer building above it. From around the monastery, you can also look back towards Phu and the mountains surrounding the valley.
                </p>
                <p className="mb-4 text-gray-700">
                    The Buddhist influence is easy to notice while walking around Phu. Chortens, prayer flags, mani walls and old religious structures appear around the village.
                </p>
                <p className="mb-4 text-gray-700">
                    From Phu, the trail heads back through the valley before turning towards Nar. The two villages are often covered together, but they have their own feel. Nar is a larger settlement with tightly packed stone houses and fields around the village. Walking through its lanes gives you a chance to see how people have adapted to living in this high, dry valley. Nar also has several Nyingmapa monasteries around the village, so it is worth looking beyond the houses and fields while exploring the settlement.
                </p>
                <p className="mb-4 text-gray-700">
                    There is a small monastery along this stretch at Nar Phedi. It is a simple place but its setting makes it worth stopping for a while. Near Nar, you can also look for Thrang Choephel Ling Monastery, another important religious site in this part of the valley. The monasteries, chortens and prayer structures around Nar are closely connected with the local community, so they are better experienced by walking around slowly rather than treating them as a checklist of sights.
                </p>
                <p className="mb-4 text-gray-700">
                    Beyond Nar, the trail begins the long climb towards Kang La Pass rising to around 5,320 metres. This is the toughest part of the Nar–Phu route. Reaching the top is hard work, but the views from Kang La make the climb worthwhile with the mountains and valleys spreading out on both sides.
                </p>
                <p className="mb-6 text-gray-700">
                    Nar–Phu is a restricted trekking area and a special trekking permit is required to enter it. The Department of Immigration currently lists Nar, Phu and North Tilche under the restricted trekking routes, and the permit is issued through the authorized trekking-permit system.
                </p>

                {/* Things to Do in and around Manang */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Things to Do in and around Manang
                </h2>

                <SectionImage
                    src="/Image/16-manang-annapurna-circuit-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Things to Do in Manang Nepal"
                />

                <div className="space-y-6 text-gray-700 mb-8">
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Trek through the Manang landscape</h4>
                        <p className="mt-1">
                            There are plenty of small trails around the village where you can just walk and see where they take you. Walk past the fields, follow the old paths between the houses or take a trail a little higher above the village. You get the mountains from one side, the village from another and sometimes a completely different look at the valley than you get from the main road.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Use Manang as an acclimatization base</h4>
                        <p className="mt-1">
                            Most trekkers stop in Manang for acclimatization before going higher. The best way to use this day is to actually get out and walk. You can choose a short walk if you are feeling tired or take on something more demanding if your body is adjusting well. The idea is to spend some time at a higher altitude and then come back to Manang to sleep. This makes the stay useful rather than feeling like a forced rest day.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Walk through Manang and its villages</h4>
                        <p className="mt-1">
                            Take a couple of hours and forget about the trekking schedule. Walk through the old part of Manang, look at the stone houses, pass through the fields and follow the narrow lanes. You can also walk towards the nearby villages if you have the time. Braga is close enough to include in a longer walk. These village walks are a good way to see Manang beyond the route followed by most trekkers.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Explore Buddhist culture</h4>
                        <p className="mt-1">
                            You will notice the Buddhist side of Manang without having to look for it. Prayer wheels, mani walls, chortens and prayer flags are scattered around the village and nearby settlements. If you enter a monastery, remember that people still use these spaces for prayer and daily religious life.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Photograph the mountains and valley</h4>
                        <p className="mt-1">
                            Keep your camera with you while walking around Manang. You don&apos;t always need a viewpoint for a good photograph. The old houses, fields and prayer flags make good subjects especially when the mountains are visible behind them. Morning is usually a good time for clearer mountain views while the evening light can make the village look completely different. Walk around and you will find plenty of frames.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Watch or take part in local horse-racing traditions</h4>
                        <p className="mt-1">
                            Horse racing is connected with some of the local celebrations in Manang and can be an interesting thing to see if your visit happens at the right time. Horses have traditionally been important in the high valleys and racing brings people from the surrounding communities together. This is a seasonal experience, not a daily activity. If you are travelling during a festival period, ask locally about the events taking place.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Visit Manang&apos;s small cinema/projector hall</h4>
                        <p className="mt-1">
                            After spending your day outside, you might not expect a cinema to be one of the things to do in Manang. But small projector halls in the village sometimes show films including mountaineering and adventure films. If there is a screening during your stay, it is worth checking out. Sitting inside watching a mountain film after spending the whole day surrounded by these mountains is a rather nice way to end the evening.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Spend time in the local market and shops</h4>
                        <p className="mt-1">
                            Manang has a surprisingly busy little market for a village this high in the mountains. Walk around the shops, see what is available and watch trekkers getting ready for the days ahead. It is also a good place to pick up last-minute trekking supplies before you continue towards the higher sections of the Annapurna Circuit.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Try a short local horse ride</h4>
                        <p className="mt-1">
                            If horses are available locally and you find someone offering a suitable ride, a short horse ride around Manang can be another way to see the valley. Don&apos;t expect this to work like a regular tourist activity with fixed timings and booking counters. Availability depends on the season and the local people offering the ride, so the easiest way is to ask around after reaching Manang.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Mountain biking</h4>
                        <p className="mt-1">
                            You can also explore the Manang area on bike as it has rough tracks, steep climbs and plenty of altitude. Riding through the high valley is a completely different way of experiencing the route. The same landscape that feels demanding on foot can be quite an adventure on two wheels.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Spend an evening with the trekking crowd</h4>
                        <p className="mt-1">
                            Manang is also a good place to simply sit around and talk to other trekkers. By the evening, people who have spent the day on different trails often end up in the same lodges and cafes. There is usually plenty to talk about, where you came from, which route you took, what the weather is like ahead and whether anyone has already crossed the higher sections. You will also hear plenty of last-minute discussions about Thorong La and the days ahead. After several days on the road, this relaxed evening can be just as enjoyable as another activity.
                        </p>
                    </div>
                </div>

                {/* Food, Festivals and Local Traditions */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Food, Festivals and Local Traditions
                </h2>

                <p className="mb-4 text-gray-700">
                    Spend some time in Manang and you get a glimpse of a mountain culture that is still part of daily life. The people of Manang have traditionally depended on farming, livestock and trade. You can still see fields around the villages and animals being moved along the trails. Barley, buckwheat and potatoes are among the crops grown here and the short growing season means that farming follows the seasons closely.
                </p>

                <p className="mb-6 text-gray-700">
                    The Buddhist influence is hard to miss. Mani walls, chortens, prayer wheels and monasteries appear as you walk through Manang and the nearby villages. These are not just things put here for visitors, so take your time and be respectful when you come across them.
                </p>

                {/* Food */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Food</h3>
                <SectionImage
                    src="/Image/17-tsampa-dhido-chhurpi-manang-nepal.jpg"
                    alt="Tsampa, Dhido, Chhurpi"
                />
                <p className="mb-4 text-gray-700">
                    Food in Manang is closely connected to what can be grown and stored in the high mountains. One thing worth trying is tsampa, roasted barley flour that can be eaten in different ways. Dhido, usually made from buckwheat or other local grains, is another traditional food you may come across. You should also look for chhurpi, the Himalayan cheese made from yak or chauri milk. It can be soft and fresh or hard and chewy, depending on how it is prepared. It is traditionally useful in the mountains because it could be stored for a long time.
                </p>
                <p className="mb-6 text-gray-700">
                    You will also find familiar Himalayan food such as thukpa, Tibetan bread, momos and local pickles in Manang. If you get a chance to try butter tea or chhyang in a local place, give it a try. These are part of the food and drinking traditions of the Himalayan communities, although they may not be available everywhere.
                </p>

                {/* Festivals and Local Traditions */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Festivals and Local Traditions</h3>
                <SectionImage
                    src="/Image/18-yartung-festival-manang-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Yartung Festival"
                />
                <p className="mb-4 text-gray-700">
                    If you happen to visit Manang during a festival, you will see a very different side of the village. One of the most interesting local celebrations is Yartung, which is known especially for horse racing. The festival also brings music, dancing, religious activities and people from nearby communities together.
                </p>
                <p className="mb-4 text-gray-700">
                    Losar, the Tibetan New Year, is another important celebration among the Buddhist communities of the region. Monasteries become more active, families gather and religious ceremonies form an important part of the occasion.
                </p>
                <p className="mb-4 text-gray-700">
                    One of the easiest ways to understand Manang&apos;s traditions is to spend time around the villages instead of only visiting the main sights. You will see people working in the fields, looking after animals and using the same trails that trekkers now follow through the valley.
                </p>
                <p className="mb-6 text-gray-700">
                    The old trading history of Manang can also be felt in the villages. The area once played an important role in trade across the mountains towards Tibet and this helped Manang&apos;s communities develop connections far beyond the valley.
                </p>

                {/* Planning Your Visit to Manang */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Planning Your Visit to Manang
                </h2>
                <SectionImage
                    src="/Image/19-humde-stupa-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Humde Stupa Pisang Nepal"
                />

                <p className="mb-6 text-gray-700">
                    For most travellers, Manang is part of the Annapurna Circuit but it is also the point where you give yourself enough time to enjoy the scenic beauty of the Himalayas. A little planning here can make the rest of the journey much easier.
                </p>

                <div className="space-y-4 text-gray-700 mb-6">
                    <div>
                        <p className="font-bold text-black">Best Time to Visit Manang</p>
                        <p>The main trekking seasons are March to May and September to November. Spring brings clearer days and warmer conditions while autumn usually gives some of the best mountain views after the monsoon.</p>
                        <p className="mt-2">Manang sits in the rain-shadow area of the Annapurna range, so it makes the region more suitable for trekking during the monsoon than many other parts of Nepal. Snow and freezing temperatures can affect the higher trails, and places such as Thorong La may become difficult or inaccessible during winter. If you are planning Manang mainly for trekking, spring and autumn are the safer choices.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">How to Reach Manang</p>
                        <p>If you are coming from Kathmandu or Pokhara, stay on NH17 till Dumre, Bhanu and from there, reach Besisahar and follow the Marsyangdi Valley through Dharapani, Chame, Pisang and Braga to reach Manang. Jeeps are now available on sections of the route. The road can be rough, so don&apos;t judge the journey only by the distance on the map.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">Permits Required</p>
                        <p>If you are travelling the normal Annapurna Circuit to Manang, you need an Annapurna Conservation Area entry permit. As per the official tourism website of Nepal, the entry fee for foreign visitors is NPR 2,000 and for SAARC nationals is NPR 200.</p>
                        <p className="mt-2">Nar-Phu is a restricted trekking area, so you need a separate Restricted Area Trekking Permit in addition to the permit required for the Annapurna Conservation Area.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">How Many Days Do You Need in Manang?</p>
                        <p>Give yourself at least two nights in Manang. One night is enough if you are simply passing through but staying an extra day gives you time to explore the village and more importantly, acclimatize before heading higher.</p>
                        <p className="mt-2">If you are also planning Tilicho Lake or Nar–Phu, you will need additional days for those routes.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">Stay in Manang</p>
                        <p>Manang has a good selection of teahouses, guesthouses and lodges. Rooms are generally simple with shared bathrooms being common, although some lodges have better rooms and attached facilities.</p>
                        <p className="mt-2">You will also find Wi-Fi, charging facilities, hot showers and small shops, although these services are not always as reliable as they are in the cities. Prices also rise with altitude because almost everything has to be brought up the mountain. If you are travelling during the busy spring or autumn seasons, arriving earlier in the day gives you a better chance of getting the room you want.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">What to Pack for Manang</p>
                        <p>Carry warm layers, a good fleece or down jacket, thermal innerwear, gloves, a warm hat and proper trekking shoes. A waterproof outer layer is very useful because weather can change quickly. Sunglasses, sunscreen and lip balm are also important because the sun feels much stronger at altitude.</p>
                        <p className="mt-2">Keep a water bottle, basic medicines, a first-aid kit, headlamp, power bank and some snacks with you. If you are continuing towards Thorong La or taking one of the higher excursions from Manang, a good sleeping bag is worth carrying.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">Altitude in Manang</p>
                        <p>Manang sits at roughly 3,540 metres, so altitude is something you should take seriously. Don&apos;t arrive in Manang and immediately plan another huge climb just because you feel fine. Spend some time walking around, drink enough water and pay attention to how your body feels. Headache, dizziness, unusual tiredness, nausea or difficulty sleeping can be signs of altitude sickness.</p>
                        <p className="mt-2">If symptoms become worse, don&apos;t keep climbing. Descend and seek medical help rather than trying to push through it.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">Travel Budget</p>
                        <p>Manang is more expensive than the lower villages because supplies have to travel a long way to reach here. A basic teahouse room can still be inexpensive, particularly when you eat your meals at the same lodge but food, hot showers, Wi-Fi, charging and other extras add to the daily cost. Carry enough Nepalese rupees before reaching Manang. Do not depend on an ATM being available or working when you need it. It is better to carry some extra cash for unexpected delays, additional nights or side trips.</p>
                    </div>
                    <div>
                        <p className="font-bold text-black">Safety and Travel Tips</p>
                        <p>The biggest thing to remember in Manang is that altitude matters more than distance. Take your acclimatization day seriously and don&apos;t rush towards the higher sections of the circuit.</p>
                        <p className="mt-2">Weather can change quickly, especially on exposed trails. Start early for longer walks, check conditions before leaving and don&apos;t continue towards a high pass if the weather is turning bad.</p>
                        <p className="mt-2">Keep your valuables and documents safe, carry a copy of your passport and permits and let someone know your intended route if you are heading away from the main trail.</p>
                    </div>
                </div>

                <SectionImage
                    src="/Image/20-manang-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Manang Nepal"
                />

                <p className="mb-4 text-gray-700">
                    The road to Manang is an experience in itself. You will leave the greener valleys behind and slowly find yourself in a landscape that looks completely different. By the time you reach Manang, the mountains are bigger, the valley is drier and everything around you feels a little more remote.
                </p>

                <p className="mb-4 text-gray-700">
                    Then you start exploring it on foot. You walk through the old village, climb towards the higher trails, visit the monasteries and spend time watching everyday life in the valley. A plate of local food, a cup of tea in a small lodge, a conversation with another trekker or simply sitting outside and looking at the mountains can become part of the memory.
                </p>

                <p className="mb-4 text-gray-700">
                    Eventually, the road and trail call again. The time spent in Manang stays with you from the long road that brought you here to the quiet walks, cold mountain air, warm food and evenings spent looking at the peaks outside your window.
                </p>

                <p className="mb-6 text-gray-700">
                    That is how Manang becomes one of the memorable parts of the journey, not because you came here just to see a village but because you actually got to spend some time in it.
                </p>

                {/* FAQs */}
                <h2 className="text-2xl font-bold mt-10 mb-6">
                    Frequently Asked Questions About Manang Nepal
                </h2>

                <div className="space-y-4 text-gray-700">
                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">1. Where is Manang located?</p>
                        <p className="mt-2">Manang is a mountain village in Manang District of Gandaki Province, Nepal, in the Annapurna region. It sits at approximately 3,540 metres (11,614 feet) above sea level and is one of the main stops on the Annapurna Circuit.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">2. What is Manang famous for?</p>
                        <p className="mt-2">Manang is famous for its high-altitude mountain setting, traditional stone villages, Buddhist monasteries and its position on the Annapurna Circuit. It is also an important acclimatization stop before trekkers head towards the higher sections of the route.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">3. How high is Manang?</p>
                        <p className="mt-2">Manang is located at about 3,540 metres (11,614 feet) above sea level. Because of this altitude, most Annapurna Circuit itineraries include an extra night here to allow trekkers to acclimatize.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">4. How do you reach Manang?</p>
                        <p className="mt-2">Most travellers reach Manang through the Annapurna Circuit, following the route from Besisahar through Dharapani, Chame, Pisang and Braga. Jeeps operate on much of the road route, while trekkers can walk between the settlements.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">5. How far is Manang from Besisahar?</p>
                        <p className="mt-2">The distance between Besisahar and Manang is roughly 100 kilometres by road, although the actual travel time can vary considerably because of road conditions, weather and stops along the route.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">6. How many days should I spend in Manang?</p>
                        <p className="mt-2">Plan for at least two nights in Manang if you are trekking the Annapurna Circuit. This gives you a full day to explore the village and surrounding area while allowing your body to adjust to the altitude. You will need additional days if you plan to visit places such as Tilicho Lake or Nar–Phu Valley.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">7. What are the best places to visit in Manang?</p>
                        <p className="mt-2">Some of the main places to explore are Manang Village, Gangapurna Lake, Gangapurna Glacier viewpoint, Milarepa Cave, Praken Gumba, Bhojo Gumba, Pocho Gumba, Urgen Thekchho Chholing Gumba and the Manang Culture Museum. The old lanes and surrounding viewpoints are also worth exploring on foot.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">8. What are the best things to do in Manang?</p>
                        <p className="mt-2">You can walk through the old village and nearby settlements, explore the local Buddhist culture, photograph the mountains and valley, spend time in the market, visit the local cinema or projector hall and use your acclimatization day for a higher walk. Experienced cyclists can also explore parts of the Annapurna Circuit by mountain bike.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">9. Can I visit Gangapurna Lake from Manang?</p>
                        <p className="mt-2">Yes. Gangapurna Lake is easily accessible from Manang and can be visited as a shorter excursion while staying in the village. The trail leads towards the lake and the Gangapurna Glacier viewpoint, with good views of the surrounding mountains.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">10. Can I visit Tilicho Lake from Manang?</p>
                        <p className="mt-2">Yes. Tilicho Lake can be reached from Manang through Khangsar, Shree Kharka and Tilicho Base Camp, followed by the climb to the lake. It is a demanding high-altitude excursion and should be planned separately from a normal acclimatization walk.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">11. Is Nar–Phu Valley accessible from Manang?</p>
                        <p className="mt-2">Nar–Phu is not directly on the main Manang trekking trail. Trekkers generally travel back towards Koto and enter the restricted valley from there, following the route through Meta, Kyang, Phu and Nar. The route can later connect towards Kang La and the Annapurna Circuit.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">12. Do I need a permit to visit Manang?</p>
                        <p className="mt-2">Yes. Manang lies inside the Annapurna Conservation Area, so travellers need the applicable conservation-area entry permit. Additional permits are required for restricted areas such as Nar–Phu Valley.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">13. Do I need a special permit for Nar–Phu Valley?</p>
                        <p className="mt-2">Yes. Nar–Phu Valley is a restricted trekking area, so an additional Restricted Area Trekking Permit is required. The permit is separate from the Annapurna Conservation Area permit, and current fees depend on the season and duration of the trek.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">14. What is the best time to visit Manang?</p>
                        <p className="mt-2">The main trekking seasons are March to May and September to November. Spring brings warmer conditions, while autumn is generally known for clear mountain views. Manang&apos;s location in the Annapurna rain shadow also means it receives less monsoon rain than many areas farther south.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">15. Is Manang safe for trekking?</p>
                        <p className="mt-2">Manang is a popular trekking stop and is generally safe for travellers, but altitude is the main concern. At around 3,540 metres, trekkers should take acclimatization seriously, stay hydrated and avoid continuing higher if they develop symptoms of altitude sickness.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">16. What should I pack for Manang?</p>
                        <p className="mt-2">Carry warm layers, a fleece or down jacket, thermal clothing, gloves, a warm hat, comfortable trekking shoes, sunglasses and sunscreen. A reusable water bottle, basic medicines, first-aid supplies, power bank and some snacks are also useful. If you are continuing towards Thorong La, proper cold-weather gear and a warm sleeping bag become even more important.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">17. Is there accommodation in Manang?</p>
                        <p className="mt-2">Yes. Manang has a good selection of teahouses, guesthouses and trekking lodges. Compared with the smaller villages along the route, you will find more choices for accommodation, along with services such as charging, Wi-Fi and hot showers, although availability and reliability can vary.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">18. Can I continue the Annapurna Circuit from Manang?</p>
                        <p className="mt-2">Yes. The main route continues from Manang to Yak Kharka, Thorong Phedi and Thorong La Pass, before descending towards Muktinath. Thorong La reaches 5,416 metres, making the section after Manang considerably higher and more demanding than the trail you have followed so far.</p>
                    </div>
                </div>

                {/* About the Author */}
                <div className="mt-6 pt-8">
                    <h3 className="text-2xl font-semibold mb-6">About the Author</h3>

                    <div className="flex flex-col md:flex-row items-start gap-6">
                        <img
                            src="/Image/rohit.jpeg"
                            alt="Rohit Upadhyay"
                            className="w-44 h-44 md:w-40 md:h-40 object-cover rounded-md"
                        />

                        <p className="text-gray-800 leading-relaxed text-justify text-lg">
                            Hi, I am Rohit, the explorer behind RU Explores. For me, travel is not just about reaching a destination but about understanding its culture, people, food and stories. I enjoy exploring places deeply, from mountain villages to local streets and sharing those experiences in a way that helps others travel with purpose. RU Explores is my attempt to turn travel into something more meaningful than just ticking locations off a list.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Manang;