import React from "react";

const SectionImage = ({ src, source, alt = "Dhulikhel Nepal" }) => (
    <div className="my-6">
        <img src={src} className="w-full h-[420px] object-cover rounded-lg" alt={alt} />
        {source && <p className="text-sm text-blue-500 mt-2">Image Source: {source}</p>}
    </div>
);

const Dhulikhel = () => {
    return (
        <div className="bg-gray-50 py-10 px-4">
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 shadow rounded-lg mt-12">

                {/* TITLE */}
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Dhulikhel, Nepal: Places to Visit, Things to Do &amp; Travel Guide
                </h1>

                <p className="text-gray-600 mb-6">
                    By <span className="font-semibold">Rohit Upadhyay</span>
                </p>

                {/* IMAGE 1 */}
                <SectionImage
                    src="/Image/01-mountain-view-dhulikhel-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Dhulikhel Himalayan View Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Dhulikhel is often seen from the highway but the town has much to explore if you stay here more than a quick stop. A walk through its old Newari streets, centuries-old temples, local cafes and Himalayan viewpoints quickly shows why travellers who spend a day here often wish they had planned for another. Just over an hour from Kathmandu, Dhulikhel has welcomed merchants, pilgrims and travellers for centuries. Its location on the historic trade route between Kathmandu and Tibet helped shape the town into an important centre of commerce and culture. That history is still visible today in its traditional houses, carved wooden windows, quiet courtyards and neighbourhoods where everyday life continues much as it always has.
                </p>

                <p className="mb-4 text-gray-700">
                    Mountain views are part of Dhulikhel&apos;s appeal but they are only the beginning. Watching the sunrise over the Himalayas, walking to Namobuddha, exploring the old town, tasting authentic Newari food or simply spending time in the town&apos;s peaceful surroundings reveal a destination that feels rewarding at every step.
                </p>

                <p className="mb-6 text-gray-700">
                    This guide takes you through the best places, things to do, travel tips, local experiences and everything else you need to plan your visit to Dhulikhel.
                </p>

                {/* Dhulikhel at a Glance */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Dhulikhel at a Glance
                </h2>

                {/* IMAGE 2 */}
                <SectionImage
                    src="/Image/02-administrative-office-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Dhulikhel Municipality Nepal"
                />

                <div className="overflow-x-auto mb-8">
                    <table className="min-w-full border border-gray-200 text-left text-sm text-gray-700">
                        <thead className="bg-gray-100 font-semibold text-gray-900 border-b border-gray-200">
                            <tr>
                                <th className="px-4 py-3 border-r border-gray-200">Information</th>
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
                                <td className="px-4 py-2">Bagmati Province</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">District</td>
                                <td className="px-4 py-2">Kavrepalanchok District</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Municipality</td>
                                <td className="px-4 py-2">Dhulikhel Municipality</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Elevation</td>
                                <td className="px-4 py-2">Approximately 1,550 metres (5,085 ft) above sea level</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Distance from Kathmandu</td>
                                <td className="px-4 py-2">Around 30 km (1–1.5 hours by road)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Best Time to Visit</td>
                                <td className="px-4 py-2">October to April</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Ideal Duration</td>
                                <td className="px-4 py-2">1–2 days</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Famous For</td>
                                <td className="px-4 py-2">Himalayan views, Newari heritage, historic trade route, hiking trails and Namobuddha</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nearest Airport</td>
                                <td className="px-4 py-2">Tribhuvan International Airport, Kathmandu</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Main Activities</td>
                                <td className="px-4 py-2">Heritage walk, sunrise &amp; sunset viewpoints, hiking, monastery visits, photography and local food</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Languages Spoken</td>
                                <td className="px-4 py-2">Nepali, Newari and English (widely understood in hotels and tourist areas)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Currency</td>
                                <td className="px-4 py-2">Nepalese Rupee (NPR)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Time Zone</td>
                                <td className="px-4 py-2">Nepal Time (NPT), UTC +5:45</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* What Makes Dhulikhel Special */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    What Makes Dhulikhel Special
                </h2>

                {/* IMAGE 3 */}
                <SectionImage
                    src="/Image/03-mountain-view-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Himalayan Range View from Dhulikhel Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Dhulikhel is one of the few places in Nepal where history, culture and mountain landscapes come together naturally. A morning here can begin with views of the Himalayas, continue through centuries-old Newari streets and end at a peaceful monastery without spending hours on the road. Centuries ago, Dhulikhel was an important stop on the trade route connecting Kathmandu with Tibet. Merchants carrying salt, wool and other goods rested here before continuing into the mountains. The trade route no longer serves its old purpose but it shaped the town in lasting ways. The old bazaar, traditional houses, temples and Newari neighbourhoods grew as traders, pilgrims and local communities made Dhulikhel an important meeting point. Walking through the town today, you are following streets that have connected people, cultures and commerce for generations.
                </p>

                <p className="mb-6 text-gray-700">
                    You can spend the morning exploring the old town, hike towards Namobuddha through forested trails, enjoy wide Himalayan views in the afternoon and still be back in time to watch everyday life unfold around the market before sunset. Nothing feels disconnected because the town has grown around all these experiences over centuries, not because they were created for tourism. The mountains are unforgettable, but so are the old streets, the conversations over tea, the walk to Namobuddha and the feeling of discovering a place that still lives at its own pace. That is what makes Dhulikhel memorable. It is not built around a single attraction. It is the way history, local life and the landscape come together that stays with you long after the visit.
                </p>

                {/* Places to Visit & Things to Do in Dhulikhel */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Places to Visit &amp; Things to Do in Dhulikhel
                </h2>

                {/* Explore Dhulikhel Old Town */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Explore Dhulikhel Old Town</h3>
                {/* IMAGE 4 */}
                <SectionImage
                    src="/Image/04-temples-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Dhulikhel Old Town Temples Nepal"
                />
                <p className="mb-6 text-gray-700">
                    The best way to understand Dhulikhel is to leave the main road behind and start walking through its old town. Within a few minutes, traffic gives way to narrow brick streets where carved wooden windows, centuries-old houses and small temples become part of the neighbourhood instead of separate attractions. Shopkeepers arrange fresh vegetables outside their stores, children return home from school and locals stop to chat outside tea shops. You are simply seeing the town as it has been lived in for generations. It offers a deeper understanding of the district&apos;s cultural heritage without taking much time away from exploring the town itself. Before leaving the old town, take a break at one of the local cafes or tea shops. Watching daily life pass by with a cup of Nepali tea or fresh coffee is just as much a part of visiting Dhulikhel as exploring its streets. The old town is also home to several important religious sites including Harasiddhi Temple, Shesh Narayan Temple and Shweta Bhairava Temple, each adding to Dhulikhel&apos;s rich Newari heritage.
                </p>

                {/* Reach Maa Kali Temple Viewpoint */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Reach Maa Kali Temple Viewpoint</h3>
                {/* IMAGE 5 */}
                <SectionImage
                    src="/Image/05-kalidevi-temple-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Maa Kali Temple Viewpoint Dhulikhel Nepal"
                />
                <p className="mb-4 text-gray-700">
                    The view from Maa Kali Temple lets you gaze at Himalayan peaks like Langtang, Dorje Lakpa, Gauri Shankar and on exceptionally clear days, even Mount Everest appearing one after another along the horizon. These Himalayan peaks slowly become clearer as the morning sky brightens, which is why many people simply stand quietly and watch instead of rushing to take photographs.
                </p>
                <p className="mb-6 text-gray-700">
                    The temple itself has long been an important place of worship for the local community. You will often find locals stopping here to offer prayers before beginning their day. Early morning is the most popular time to visit but the viewpoint feels different throughout the day. After sunrise, the surrounding hills, villages and terraced fields become easier to appreciate while evenings often bring warm colours across the landscape as the sun begins to set. The atmosphere changes with the light, making every visit slightly different. Several hillside resorts are located along this ridge, allowing guests to wake up to the same Himalayan panorama without travelling far.
                </p>

                {/* Experience the Peace at Namobuddha Monastery */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Experience the Peace at Namobuddha Monastery</h3>
                {/* IMAGE 6 */}
                <SectionImage
                    src="/Image/06-namo-buddha-monastery-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Namobuddha Monastery Dhulikhel Nepal"
                />
                <p className="mb-4 text-gray-700">
                    Around 10 kilometres from the town, this peaceful hilltop monastery is one of the most respected Buddhist pilgrimage sites in Nepal. Many travellers choose to walk through forest trails and small villages while others prefer a short drive before exploring the monastery grounds on foot.
                </p>
                <p className="mb-6 text-gray-700">
                    According to Buddhist tradition, this is the place where a young prince offered his own body to a starving tigress so she could feed her cubs. The story has been passed down for centuries and remains one of the reasons why pilgrims from Nepal and around the world continue to visit Namobuddha. Colourful prayer flags move gently in the breeze, monks walk quietly between the monastery buildings and the sound of prayers often carries across the hillside. People are welcome to explore the monastery respectfully, watch the daily routines and enjoy the views of the surrounding valleys.
                </p>

                {/* Climb the Dhulikhel View Tower */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Climb the Dhulikhel View Tower</h3>
                {/* IMAGE 7 */}
                <SectionImage
                    src="/Image/07-devisthan-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Dhulikhel View Tower Nepal"
                />
                <p className="mb-6 text-gray-700">
                    If you like to see Dhulikhel from a different perspective, make time for the View Tower. Standing above the surrounding hills, it offers a wide panorama that stretches far beyond the town itself. On clear days, the Himalayan range forms the northern skyline, while forests, terraced fields and scattered villages spread across the valleys below. Looking around from the top, it is easy to understand why this part of Nepal has attracted travellers for centuries. Unlike the busier viewpoints found around Kathmandu Valley, the atmosphere here usually feels relaxed, giving you time to enjoy the surroundings without feeling hurried.
                </p>

                {/* Walk the 1000 Steps Trail */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Walk the 1000 Steps Trail</h3>
                {/* IMAGE 8 */}
                <SectionImage
                    src="/Image/08-hajar-seedi-dhuikhel-nepal.jpg"
                    source="RU Explores"
                    alt="1000 Steps Trail Dhulikhel Nepal"
                />
                <p className="mb-6 text-gray-700">
                    If you enjoy exploring a place on foot, the 1000 Steps Trail is one of the most rewarding walks around Dhulikhel. The stone staircase climbs steadily through forests, small shrines and quiet resting points before opening up to wide views of the surrounding hills. It is not a race to the top. The trail is best enjoyed at a comfortable pace, giving you time to appreciate the changing scenery along the way. Small shrines and prayer flags appear along the path, reminding you that the trail has both cultural and spiritual importance as well as natural beauty. Carry a bottle of water, wear comfortable shoes and start the walk early in the morning if you can. The cooler weather makes the climb more enjoyable and the softer light is ideal for photography. After the 1000 steps hike you will reach Shanti Ban Stupa, a peaceful Buddhist site surrounded by greenery, with a large Buddha statue and a quiet setting away from the busier parts of town.
                </p>

                {/* Maa Bhagwati Temple */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Maa Bhagwati Temple</h3>
                {/* IMAGE 9 */}
                <SectionImage
                    src="/Image/09-shree-bhagawati-temple-Dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Maa Bhagwati Temple Dhulikhel Nepal"
                />
                <p className="mb-6 text-gray-700">
                    Maa Bhagwati Temple has been part of Dhulikhel&apos;s daily life for generations. This is a place where the town quietly comes together. Local families come to offer prayers, festivals bring the temple courtyard to life and the sound of bells often becomes part of an ordinary morning in the neighbourhood. The temple also reflects Dhulikhel&apos;s long Newari heritage. Its traditional architecture, carved wooden details and peaceful surroundings offer a glimpse into the religious traditions that continue to shape the town today. Take a few minutes to walk around the temple and simply observe what is happening around you. Someone may be lighting an oil lamp, another person quietly offering flowers while neighbours pause to greet each other before heading to work. These everyday moments give Maa Bhagwati Temple its identity and remind you that faith is still woven into daily life in Dhulikhel.
                </p>

                {/* Gaukhureshwar Mahadev Temple */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Gaukhureshwar Mahadev Temple</h3>
                {/* IMAGE 10 */}
                <SectionImage
                    src="/Image/10-gaukhureshwar-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Gaukhureshwar Mahadev Temple Dhulikhel Nepal"
                />
                <p className="mb-6 text-gray-700">
                    About 20 minutes on foot from Dhulikhel towards the east, Gaukhureshwar Mahadev Temple sits near Tundikhel Recreation Park, beside a small river and surrounded by trees. The shrine is dedicated to Lord Shiva and is regarded as one of the oldest religious sites around Dhulikhel. The sound of the nearby water, trees around the temple and the absence of the usual town traffic give the place a very different feel from the better-known viewpoints.
                </p>

                {/* Local Life, Food & Traditions */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Local Life, Food &amp; Traditions
                </h2>

                {/* IMAGE 11 */}
                <SectionImage
                    src="/Image/11-bhagwati-jatra-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Local Life and Traditions in Dhulikhel Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Spend a little time in Dhulikhel and you will realize early in the morning, tea shops fill with people catching up over a cup of chiya before work. Vegetable sellers arrange fresh produce outside their shops, temple bells ring in the background and shopkeepers greet neighbours as they lift their shutters for the day.
                </p>

                <p className="mb-4 text-gray-700">
                    Dhulikhel is still home to a strong Newari community and many traditions continue as part of daily life rather than special occasions. Walk through the neighbourhoods during festivals like Indra Jatra, Bhagwati Jatra, Dashain, Tihar or Yomari Punhi and the streets become even livelier with prayers, music, family gatherings and community celebrations. Even if your visit does not coincide with a festival, you will still notice small shrines decorated with flowers, people stopping briefly to offer prayers and neighbourhood temples woven naturally into everyday life.
                </p>

                <p className="mb-6 text-gray-700">
                    Food follows the same tradition. Local restaurants prepare Newari dishes the same way families have enjoyed them for years. A plate of Samay Baji often brings together beaten rice, buffalo meat, boiled egg, spicy pickles and seasonal vegetables. Chatamari, Bara (Wo) and Choila are equally popular while Yomari appears during festivals and family celebrations. Instead of searching for a particular restaurant, walk into a place where local families are already eating. That is usually the best sign that you have found good food.
                </p>

                {/* Planning Your Visit */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Planning Your Visit
                </h2>

                {/* IMAGE 12 */}
                <SectionImage
                    src="/Image/12-devisthan-gate-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Dhulikhel Entrance Gate and Steps Nepal"
                />

                <div className="space-y-4 text-gray-700 mb-6">
                    <div>
                        <p className="font-bold text-black">Best Time to Visit Dhulikhel</p>
                        <p>Dhulikhel can be visited throughout the year but the clearest Himalayan views usually appear from October to April, when the skies remain bright after the monsoon and the weather is comfortable for walking, hiking and sightseeing. Spring, especially March and April brings colourful rhododendrons to the surrounding hills and pleasant temperatures during the day. The monsoon months from June to September transform the hills around Dhulikhel into lush green landscapes. Cloud-covered mountains can sometimes limit long-distance views but the forests, terraced fields and countryside look their freshest during this time. If you don&apos;t mind occasional rain, the quieter atmosphere can be rewarding. Winter mornings between December and February are often cold, especially before sunrise, so carrying a warm jacket is recommended if you are planning an early visit to the viewpoints.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">How to Reach Dhulikhel</p>
                        <p>The town lies about 30 kilometres east of Kathmandu along the BP Highway (Araniko Highway), making it one of the easiest hill destinations to reach from the capital.</p>
                        <p className="mt-2"><span className="font-semibold">By Road:</span> Driving from Kathmandu usually takes 1 to 1.5 hours, depending on traffic. Private taxis and ride-hailing services are the most comfortable option, especially if you are planning to visit Namobuddha or nearby attractions on the same trip. Tourist buses and local buses also run regularly from Kathmandu to Dhulikhel. Local buses are the more economical choice while tourist vehicles offer a more comfortable journey.</p>
                        <p className="mt-2"><span className="font-semibold">By Air:</span> The nearest airport is Tribhuvan International Airport in Kathmandu. From there, Dhulikhel can be reached by taxi or private vehicle.</p>
                        <p className="mt-2"><span className="font-semibold">By Bike or Motorcycle:</span> Many travellers enjoy riding to Dhulikhel by motorcycle because the route is scenic and the roads are generally in good condition. Early morning rides are especially popular with several cafes and viewpoints along the way offering pleasant places to stop before reaching the town.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Where to Stay in Dhulikhel</p>
                        <p>If waking up to Himalayan views is your priority, consider staying along the hillside ridge where many resorts are located. On clear mornings, you can enjoy the changing mountain skyline without leaving your hotel and several properties have open terraces that are perfect for sunrise or a quiet evening after a day of exploring. If you want to spend more time walking through the old town, choose a guesthouse or small hotel closer to the historic centre. Staying here puts cafes, local restaurants, temples and traditional streets within easy walking distance, making it easier to experience everyday life in Dhulikhel. Most places can also help arrange local transport, guides and day trips to nearby destinations such as Namobuddha or Panauti.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Opening Hours &amp; Entry Fees</p>
                        <p>Some attractions such as Namobuddha Monastery are open to visitors without an admission fee. A few attractions or privately managed viewpoints may have a small entry charge or parking fee. Most viewpoints are open throughout the day while temples are generally accessible from early morning until evening. If you are planning to watch the sunrise, arrive a little before dawn so you have enough time to settle in before the mountains begin to emerge.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Language &amp; Local Etiquette</p>
                        <p>Nepali is the most widely spoken language in Dhulikhel while Newari continues to be spoken in many local households. English is commonly understood in hotels, restaurants and tourist areas, so communication is rarely a problem for most travellers. A simple &ldquo;Namaste&rdquo; is always appreciated and is a polite way to greet people wherever you go. If you visit temples or monasteries, remove your shoes where required and dress respectfully, especially inside prayer areas. Always ask before photographing monks, worshippers or local residents, particularly during religious ceremonies.</p>
                        <p className="mt-2">One of the easiest ways to connect with Dhulikhel is to support local businesses. Stop for tea at a neighbourhood cafe, eat at family-run restaurants or buy handmade products from local shops. Small interactions like these often become some of the most memorable parts of the journey.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Safety Tips</p>
                        <p>Dhulikhel is generally a safe destination for travellers, even so a little preparation helps you enjoy the town more comfortably. If you are planning to visit viewpoints or walk the 1000 Steps Trail, wear comfortable footwear with a good grip. Some paths can become slippery after rain, especially during the monsoon months. Carrying a bottle of water is also a good idea if you are spending several hours exploring on foot. If you are driving from Kathmandu, start early whenever possible. Morning traffic is usually lighter, giving you more time to explore the town instead of spending it on the road.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Connectivity &amp; Mobile Network</p>
                        <p>Mobile connectivity in Dhulikhel is generally reliable. Nepal Telecom (NTC) and Ncell provide good network coverage across the town, including most hotels, restaurants and popular viewpoints. Most hotels, guesthouses, cafes and restaurants offer free Wi-Fi for their guests. If you are planning to work remotely or upload large files, it is worth checking with your accommodation about internet speed before booking, as the quality can differ from one property to another.</p>
                        <p className="mt-2">It is still a good idea to download offline maps before leaving Kathmandu, especially if you plan to walk to Namobuddha or explore the surrounding trails. They can be useful even when mobile coverage is available.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Getting Around &amp; Payments</p>
                        <p>Dhulikhel is best explored on foot. Most of the old town, market, temples and nearby viewpoints are within walking distance of each other, making it easy to explore without relying on transport. For places a little farther away, local taxis are easily available around the town. Many hotels and guesthouses can also arrange transport if you are planning day trips to Panauti, Namobuddha or nearby villages. Cash is still the most convenient way to pay at small shops and neighbourhood restaurants. Larger hotels, resorts and some restaurants accept cards and digital payments but carrying enough Nepalese Rupees for smaller purchases is always a good idea. ATMs are available in Dhulikhel if you need to withdraw cash during your stay.</p>
                    </div>
                </div>

                {/* Explore Beyond Dhulikhel */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Explore Beyond Dhulikhel
                </h2>

                {/* IMAGE 13 */}
                <SectionImage
                    src="/Image/13-kailashnath-mahadev-sangi-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Kailashnath Mahadev Statue Sanga near Dhulikhel Nepal"
                />

                <p className="mb-6 text-gray-700">
                    If you have an extra day, Dhulikhel makes a great base for exploring some of Bagmati Province&apos;s most rewarding destinations. From ancient Newari towns and peaceful river valleys to hilltop viewpoints and impressive temples, there are plenty of places worth adding to your itinerary.
                </p>

                <div className="space-y-6 text-gray-700 mb-8">
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Panauti</h4>
                        <p className="mt-1">
                            Just a short drive from Dhulikhel, Panauti is one of Nepal&apos;s oldest Newari towns. Walking through its narrow streets feels like stepping into another chapter of the Kathmandu Valley&apos;s history. Ancient temples, traditional houses and the sacred confluence of three rivers make it a rewarding destination for anyone interested in culture and heritage.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Bethanchowk (King of Hills)</h4>
                        <p className="mt-1">
                            If mountain views and hiking appeal to you, head towards Bethanchowk often called the King of Hills. One of the highest points in Kavrepalanchok District, it offers sweeping Himalayan panoramas, peaceful surroundings and beautiful sunrise views. It is a favourite among hikers, campers and photographers looking to explore beyond the usual tourist routes.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Roshi Valley</h4>
                        <p className="mt-1">
                            Roshi Valley offers a different side of the region. Winding roads pass through terraced farms, small villages and riverside landscapes, making the journey just as enjoyable as the destination. It is an excellent choice for a relaxed drive, photography or anyone wanting to experience Nepal&apos;s countryside at a slower pace.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Banepa</h4>
                        <p className="mt-1">
                            Located between Kathmandu and Dhulikhel, Banepa combines history with everyday local life. The town is known for its ancient temples, traditional Newari culture and busy local markets. If you are travelling by road, it is an easy stop that adds another historic town to your journey through the valley.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Sanga &amp; Kailashnath Mahadev Statue</h4>
                        <p className="mt-1">
                            Around 20 kilometres from Dhulikhel, Sanga is home to the Kailashnath Mahadev Statue, one of the tallest Shiva statues in the world. The impressive temple complex attracts pilgrims and travellers throughout the year and makes it convenient to include while travelling between Kathmandu and Dhulikhel.
                        </p>
                    </div>
                </div>

                {/* IMAGE 14 */}
                <SectionImage
                    src="/Image/14-shanti-ban-stupa-dhulikhel-nepal.jpg"
                    source="RU Explores"
                    alt="Golden Buddha Statue at Shanti Ban Dhulikhel Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Dhulikhel is often planned as a short stop but it is the kind of place that quietly encourages you to stay longer. A town that once welcomed traders travelling between Kathmandu and Tibet now welcomes people looking for a quieter side of Nepal. The streets are still lived in, the temples still gather local families and the mountains are simply part of the view instead of the entire reason to come here. It is not built around a single landmark or one famous viewpoint. History, local life and the surrounding hills come together so naturally that every walk adds something new.
                </p>

                <p className="mb-6 text-gray-700">
                    If your journey through Nepal brings you anywhere near Dhulikhel, don&apos;t just stop for lunch or a photograph. Stay long enough to walk the old streets, watch the town settle into the evening and understand why this small hill town has remained important for centuries.
                </p>

                {/* FAQs */}
                <h2 className="text-2xl font-bold mt-10 mb-6">
                    Frequently Asked Questions (FAQs) about Dhulikhel Nepal
                </h2>

                <div className="space-y-4 text-gray-700">
                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">1. Where is Dhulikhel located?</p>
                        <p className="mt-2">Dhulikhel is a historic hill town in Kavrepalanchok District of Bagmati Province, Nepal. It is about 30 kilometres east of Kathmandu and is easily accessible by road via the BP Highway.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">2. What is Dhulikhel famous for?</p>
                        <p className="mt-2">Dhulikhel is known for its Himalayan views, centuries-old Newari heritage, historic trade route between Kathmandu and Tibet, peaceful atmosphere and its proximity to Namobuddha Monastery, one of Nepal&apos;s most important Buddhist pilgrimage sites.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">3. How many days are enough for Dhulikhel?</p>
                        <p className="mt-2">One to two days are ideal for exploring Dhulikhel. This gives you enough time to visit the old town, viewpoints, Namobuddha, the 1000 Steps Trail and enjoy the town&apos;s local cafes and Newari culture without rushing.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">4. What is the best time to visit Dhulikhel?</p>
                        <p className="mt-2">The best time to visit Dhulikhel is from October to April, when the weather is pleasant and the Himalayan views are usually at their clearest. Spring (March–April) is especially beautiful because of blooming rhododendrons.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">5. Can Dhulikhel be visited as a day trip from Kathmandu?</p>
                        <p className="mt-2">Yes. Dhulikhel is only about 1 to 1.5 hours from Kathmandu, making it one of the most popular day trips from the capital. However, staying overnight allows you to enjoy both sunrise and the quieter evenings.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">6. What are the best places to visit in Dhulikhel?</p>
                        <p className="mt-2">Some of the most popular attractions include Dhulikhel Old Town, Kali Temple Viewpoint, Namobuddha Monastery, Dhulikhel View Tower, the 1000 Steps Trail and Bhagwati Temple.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">7. Is Namobuddha part of Dhulikhel?</p>
                        <p className="mt-2">Namobuddha is located about 10 kilometres from Dhulikhel and is one of the most popular places to visit during a trip to the town. It can be reached by road or on foot via scenic hiking trails.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">8. Is Dhulikhel worth visiting?</p>
                        <p className="mt-2">Yes. Dhulikhel offers a combination of Himalayan scenery, Newari culture, historic streets and easy access to Namobuddha, making it one of the most rewarding destinations in Bagmati Province.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">9. What food should I try in Dhulikhel?</p>
                        <p className="mt-2">Traditional Newari cuisine is a highlight. Popular dishes include Samay Baji, Chatamari, Bara (Wo), Choila and Yomari during the festival season.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">10. Are there hiking trails in Dhulikhel?</p>
                        <p className="mt-2">Yes. Dhulikhel has several scenic walking and hiking routes, including the popular 1000 Steps Trail and the trail connecting the town with Namobuddha.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">11. Is Dhulikhel suitable for families?</p>
                        <p className="mt-2">Yes. Dhulikhel is a family-friendly destination with easy walks, peaceful surroundings, cultural attractions and comfortable accommodation suitable for travellers of all ages.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">12. How do I reach Dhulikhel from Kathmandu?</p>
                        <p className="mt-2">You can reach Dhulikhel by private taxi, tourist vehicle or local bus. The drive usually takes 1 to 1.5 hours, depending on traffic.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">13. What are the best places to visit near Dhulikhel?</p>
                        <p className="mt-2">Popular nearby attractions include Panauti, Bethanchowk (King of Hills), Roshi Valley, Banepa and Sanga&apos;s Kailashnath Mahadev Statue.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">14. Is Dhulikhel safe for solo travellers?</p>
                        <p className="mt-2">Yes. Dhulikhel is generally considered a safe destination for solo travellers. Following normal travel precautions and respecting local customs is usually enough for a comfortable visit.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">15. Why should I include Dhulikhel in my Nepal itinerary?</p>
                        <p className="mt-2">Dhulikhel offers something few destinations in Nepal do—a chance to experience Himalayan views, Newari heritage, historic trade routes and one of the country&apos;s most important Buddhist pilgrimage sites, all within a compact and easily explored hill town.</p>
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
                            Hi!! I am Rohit, the explorer behind RU Explores. For me, travel is not just about reaching a destination but about understanding its culture, people, food and stories. I enjoy exploring places deeply, from mountain villages to local streets and sharing those experiences in a way that helps others travel with purpose. RU Explores is my attempt to turn travel into something more meaningful than just ticking locations off a list.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dhulikhel;
