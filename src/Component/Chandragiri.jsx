import React from "react";

const SectionImage = ({ src, source, alt = "Chandragiri Hills Nepal" }) => (
    <div className="my-6">
        <img src={src} className="w-full h-[420px] object-cover rounded-lg" alt={alt} />
        {source && <p className="text-sm text-blue-500 mt-2">Image Source: {source}</p>}
    </div>
);

const Chandragiri = () => {
    return (
        <div className="bg-gray-50 py-10 px-4">
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 shadow rounded-lg mt-12">

                {/* TITLE */}
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Chandragiri Hills, Nepal: Best Places to Visit, Things to Do &amp; Complete Travel Guide
                </h1>

                <p className="text-gray-600 mb-6">
                    By <span className="font-semibold">Rohit Upadhyay</span>
                </p>

                <SectionImage
                    src="/Image/01-cable-car-mountain-view-chandragiri-hills-nepal.jpg"
                    source="RU Explores"
                    alt="Chandragiri Cable Car with Himalayan Views Nepal"
                />

                <p className="mb-6 text-gray-700">
                    From the streets of Kathmandu to a hilltop overlooking the valley, Chandragiri Hills transforms an ordinary day trip into something far more memorable. The cable car climbs steadily above the forest and with every passing minute the city grows smaller while the Himalayan skyline begins to take over. At the top, mountain views, the Bhaleshwor Mahadev Temple, walking trails and open spaces let you spend a few hours exploring one of the most popular hill destinations near Kathmandu. Chandragiri Hills is often known for its cable car, but the ride is only the beginning. The hilltop offers plenty to discover, from panoramic viewpoints and forest walks to local food, family attractions and one of Nepal&apos;s important Shiva temples.
                </p>

                {/* Chandragiri Hills at a Glance */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Chandragiri Hills at a Glance
                </h2>

                <SectionImage
                    src="/Image/02-entry-gate-chandragiri-hills-nepal.jpg"
                    source="RU Explores"
                    alt="Chandragiri Hills Entrance Gate Nepal"
                />

                <div className="overflow-x-auto mb-8">
                    <table className="min-w-full border border-gray-200 text-left text-sm text-gray-700">
                        <thead className="bg-gray-100 font-semibold text-gray-900 border-b border-gray-200">
                            <tr>
                                <th className="px-4 py-3 border-r border-gray-200">Category</th>
                                <th className="px-4 py-3">Information</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Location</td>
                                <td className="px-4 py-2">Chandragiri Municipality, Kathmandu District, Bagmati Province, Nepal</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Elevation</td>
                                <td className="px-4 py-2">Approximately 2,551 metres (8,369 ft) above sea level</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Best Time to Visit</td>
                                <td className="px-4 py-2">October–December and March–May</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Famous For</td>
                                <td className="px-4 py-2">Cable car, Bhaleshwor Mahadev Temple, Himalayan views, day trips from Kathmandu</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Ideal Duration</td>
                                <td className="px-4 py-2">Half-day to full-day trip</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nearest City</td>
                                <td className="px-4 py-2">Kathmandu (about 16 km from the cable car base station)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Main Attractions</td>
                                <td className="px-4 py-2">Cable Car, Bhaleshwor Mahadev Temple, View Tower, Nature Trails, Children&apos;s Park</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Activities</td>
                                <td className="px-4 py-2">Cable car ride, sightseeing, photography, temple visit, short walks, family outings</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Entry Fee</td>
                                <td className="px-4 py-2">Summit access is free; cable car tickets apply</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Best For</td>
                                <td className="px-4 py-2">Families, couples, pilgrims, photographers, nature lovers</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Why Chandragiri Hills Feels Different */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Why Chandragiri Hills Feels Different
                </h2>

                <SectionImage
                    src="/Image/03-aerial-vie-chandragiri-hills-nepal-travel-guide.jpg"
                    source="RU Explores"
                    alt="View from Chandragiri Hills Nepal"
                />

                <p className="mb-4 text-gray-700">
                    There are plenty of places around Kathmandu where you can enjoy mountain scenery. Chandragiri Hills stands out because it changes the entire setting in a surprisingly short time. One moment you are in the middle of the valley and a few minutes later you are standing above it, looking across the rooftops of Kathmandu with the Himalayas rising in the distance. That contrast is what stays with most people long after they leave.
                </p>

                <p className="mb-4 text-gray-700">
                    What makes Chandragiri memorable is the way everything comes together in one place. Standing near the viewpoint, you can watch the Kathmandu Valley on one side and the Himalayan range on the other. A short walk leads to the Bhaleshwor Mahadev Temple where the atmosphere changes once again. Continue a little further and you will find open spaces, walking paths and places to simply pause and take in the surroundings. Every part of the hilltop feels connected, making the visit flow naturally from one experience to the next.
                </p>

                <p className="mb-6 text-gray-700">
                    Chandragiri also suits different kinds of travellers without trying to be different for each of them. Families spend the day together, photographers wait for the changing light over the mountains, pilgrims visit the temple and many people come simply to enjoy a change of scenery without travelling far from Kathmandu.
                </p>

                {/* Places to Visit in Chandragiri Hills */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Places to Visit in Chandragiri Hills
                </h2>

                {/* Chandragiri Cable Car */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Chandragiri Cable Car</h3>
                <SectionImage
                    src="/Image/04-cable-car-chandragiri-hills-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Chandragiri Cable Car Nepal"
                />
                <p className="mb-6 text-gray-700">
                    The Chandragiri Hills experience begins with the cable car. Within a few minutes of boarding, the city starts to slip behind the trees. As the cabins climb higher, roads and buildings give way to thick green forests that cover the hillside. Looking back, the Kathmandu Valley slowly spreads across the horizon, offering a completely different view from the one below. The ride takes around ten minutes and covers a little over 2.5 kilometres, making it one of Nepal&apos;s longest cable car journeys. On clear days, the scenery during the ascent is just as enjoyable as the summit itself.
                </p>

                {/* Bhaleshwor Mahadev Temple */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Bhaleshwor Mahadev Temple</h3>
                <SectionImage
                    src="/Image/05-bhaleshwor-mahadev-chandragiri-hills-nepal.jpg"
                    source="RU Explores"
                    alt="Bhaleshwor Mahadev Temple Chandragiri Hills Nepal"
                />
                <p className="mb-6 text-gray-700">
                    A short walk from the cable car station brings you to Bhaleshwor Mahadev Temple, one of the most important landmarks on Chandragiri Hills. Dedicated to Lord Shiva, the temple attracts devotees throughout the year especially during Maha Shivaratri and other important Hindu festivals. According to local tradition, the temple stands at a place connected with the legend of Sati and Lord Shiva, giving it deep religious significance for many pilgrims. Beyond its spiritual importance, the temple&apos;s peaceful setting and traditional architecture make it worth visiting even for those who come mainly for the landscape.
                </p>

                {/* View Tower, Viewing Decks and Nature Trails */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">View Tower, Viewing Decks and Nature Trails</h3>
                <SectionImage
                    src="/Image/06-view-tower-chandragiri-hills-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Chandragiri Hills View Tower Nepal"
                />
                <p className="mb-4 text-gray-700">
                    The hilltop opens into a series of viewpoints that showcase two very different landscapes. On one side, the Kathmandu Valley stretches as far as the eye can see. On the other, the Himalayan range rises across the northern horizon. The scenery changes with the weather and after the monsoon or during the cooler months, the mountains often appear especially clear.
                </p>
                <p className="mb-6 text-gray-700">
                    The short forest trails pass through quiet patches of woodland where birdsong often replaces the sounds of the city below. The walk is not demanding, yet it adds another side to Chandragiri that many people miss when they focus only on the panorama.
                </p>

                {/* Hilltop Recreation Area */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Hilltop Recreation Area</h3>
                <SectionImage
                    src="/Image/07-recreational-activities-chandragiri-hills-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Chandragiri Hilltop Recreation Area Nepal"
                />
                <p className="mb-6 text-gray-700">
                    The summit is more than a place to admire the scenery. Open spaces, landscaped gardens and seating areas make it easy to slow down and enjoy the surroundings. Families often spend time in the children&apos;s play area while others simply find a quiet bench to relax before continuing their walk. The calm atmosphere, fresh air and wide-open spaces make it a pleasant place to unwind, whether you are travelling with family, friends or on your own.
                </p>

                {/* Restaurants and Cafes */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Restaurants and Cafes</h3>
                <p className="mb-6 text-gray-700">
                    From traditional Nepali meals to light snacks, tea and coffee, there are several options to suit different tastes. Large windows and outdoor seating allow diners to enjoy the mountain air while overlooking the valley below. A leisurely meal here is a fitting way to end the visit. After exploring the hilltop, it is a chance to sit back, take one last look at the scenery and enjoy the quiet before descending to Kathmandu.
                </p>

                {/* Experiences You Should Not Miss */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Experiences You Should Not Miss
                </h2>

                <SectionImage
                    src="/Image/08-kathmandu-view-chandragiri-hills-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Kathmandu Valley View from Chandragiri Hills Nepal"
                />

                <div className="space-y-6 text-gray-700 mb-8">
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Ride the Chandragiri Cable Car</h4>
                        <p className="mt-1">
                            Watch Kathmandu slowly disappear behind the forests as the cable car climbs to the summit, making the journey as memorable as the destination itself.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Watch the Sunset Over the Kathmandu Valley</h4>
                        <p className="mt-1">
                            Stay until evening to see the valley change from daylight to a sea of twinkling city lights, with the hills forming a beautiful backdrop.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Spend Some Quiet Time at Bhaleshwor Mahadev Temple</h4>
                        <p className="mt-1">
                            Step away from the crowds for a while and soak in the peaceful atmosphere of one of Chandragiri&apos;s most important religious sites.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Walk Along the Forest Trails</h4>
                        <p className="mt-1">
                            Leave the main viewpoints behind and explore the shaded walking paths that reveal a quieter side of the hill.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Enjoy a Meal with a View</h4>
                        <p className="mt-1">
                            Take a break at one of the hilltop restaurants or cafés and enjoy local food or a hot cup of tea while looking across the Kathmandu Valley.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Capture the Himalayan Panorama</h4>
                        <p className="mt-1">
                            Visit on a clear day and bring your camera, as Chandragiri offers some of the finest mountain and valley views near Kathmandu.
                        </p>
                    </div>
                </div>

                {/* Planning Your Visit */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Planning Your Visit
                </h2>

                <SectionImage
                    src="/Image/09-cable-car-visit-chandragiri-hills-nepal.jpg"
                    source="RU Explores"
                    alt="Chandragiri Cable Car Above Clouds Nepal"
                />

                <div className="space-y-4 text-gray-700 mb-6">
                    <div>
                        <p className="font-bold text-black">Best Time to Visit</p>
                        <p>Chandragiri Hills can be visited throughout the year but the experience changes with the seasons. October to December is considered the best time to visit as the skies are usually clear and the Himalayan skyline is at its finest. March to May brings pleasant weather and fresh greenery, making it another excellent season for sightseeing.</p>
                        <p className="mt-2">The monsoon months (June to September) transform the hills into a lush green landscape though rain and clouds may hide the mountain views. January and February are cooler but clear winter mornings often reward visitors with excellent visibility.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">How to Reach</p>
                        <p>Chandragiri Hills is located about 16 kilometres southwest of central Kathmandu and is easily accessible by road. The quickest way to reach the cable car station is by taxi or private vehicle, with the journey taking around 30 to 45 minutes, depending on traffic. Ride-hailing services are also widely available in Kathmandu. Travellers using public transport can take a local bus or microbus towards Thankot followed by a short taxi ride or walk to the lower cable car station.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Opening Hours &amp; Cable Car Tickets</p>
                        <p>The Chandragiri Cable Car generally operates daily from 8:00 AM to 6:00 PM, though timings may be extended on weekends, public holidays or during special events. Bhaleshwor Mahadev Temple follows similar visiting hours, with increased footfall during major Hindu festivals such as Maha Shivaratri.</p>
                        <p className="mt-2 mb-4">Ticket prices vary depending on nationality and age.</p>

                        <div className="overflow-x-auto mb-4">
                            <table className="min-w-full border border-gray-200 text-left text-sm text-gray-700">
                                <thead className="bg-gray-100 font-semibold text-gray-900 border-b border-gray-200">
                                    <tr>
                                        <th className="px-4 py-3 border-r border-gray-200">Category</th>
                                        <th className="px-4 py-3 border-r border-gray-200">One-Way</th>
                                        <th className="px-4 py-3">Round Trip</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nepali Citizens</td>
                                        <td className="px-4 py-2 border-r border-gray-200">510/-</td>
                                        <td className="px-4 py-2">850/-</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">SAARC Nationals</td>
                                        <td className="px-4 py-2 border-r border-gray-200">570/-</td>
                                        <td className="px-4 py-2">950/-</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Foreign Nationals</td>
                                        <td className="px-4 py-2 border-r border-gray-200">USD 13</td>
                                        <td className="px-4 py-2">USD 23</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>Children up to 3 feet (91 cm) can travel free. Children between 3 and 4 feet (91–122 cm) receive a 40% discount, while those above 4 feet require a full ticket. Children aged 11 years or younger must be accompanied by a passenger aged 15 years or above while travelling on the cable car.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Where to Stay</p>
                        <p>Most travellers visit Chandragiri Hills as a half-day or full-day trip from Kathmandu where accommodation options range from budget hostels to luxury hotels. If you prefer staying closer to the hill, a few hotels and resorts are available near the cable car station. These are a convenient choice for travellers who want an early start or a quieter stay away from the city centre.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Language &amp; Local Etiquette</p>
                        <p>Nepali is the main language spoken in the area though English is commonly understood at the cable car station, restaurants and other tourist facilities. While visiting Bhaleshwor Mahadev Temple, dress modestly, remove your footwear before entering the temple premises and respect local customs. Speaking softly and maintaining the peaceful atmosphere is appreciated by both devotees and fellow visitors.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Safety Tips</p>
                        <p>Chandragiri Hills is generally a safe destination for visitors. Wear comfortable shoes, as exploring the hilltop involves a fair amount of walking. Carry a light jacket, even during warmer months since the summit is usually cooler than Kathmandu. If you&apos;re travelling with children, keep them close near viewpoints and walking trails. During the monsoon, some paths may become slippery, so extra care is recommended. Please use designated bins to help keep the hill clean for everyone.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Connectivity &amp; Mobile Network</p>
                        <p>Mobile network coverage is reliable across most parts of Chandragiri Hills. Many restaurants and cafés also offer Wi-Fi for customers, although internet speeds may vary depending on the number of users and weather conditions.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Getting Around &amp; Payments</p>
                        <p>Most attractions at the summit are within walking distance of one another, making it easy to explore Chandragiri on foot. Restaurants, cafes and the cable car ticket counter generally accept cash while many outlets also support digital payments and bank cards. Carrying some cash is recommended, especially for small purchases or in case of network issues. ATMs are readily available in Kathmandu but are limited around the hilltop.</p>
                    </div>
                </div>

                {/* Nearby Attractions */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Nearby Attractions
                </h2>

                <SectionImage
                    src="/Image/10-pharping-cave-kathmandu-chandragiri-hills-nepal.jpg"
                    source="RU Explores"
                    alt="Dakshinkali Temple Nepal"
                />

                <div className="space-y-6 text-gray-700 mb-8">
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Dakshinkali Temple</h4>
                        <p className="mt-1">
                            Around a 20-minute drive from Chandragiri Hills, Dakshinkali Temple is one of Nepal&apos;s most revered temples dedicated to Goddess Kali. Many travellers combine the two destinations in a single day, pairing the scenic hilltop views of Chandragiri with a visit to this important place of worship.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Taudaha Lake</h4>
                        <p className="mt-1">
                            If you are returning to Kathmandu, Taudaha Lake makes for a peaceful stop along the way. Surrounded by greenery, the lake is a favourite spot for birdwatchers during winter and offers a quiet break away from the city&apos;s traffic.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Pharping</h4>
                        <p className="mt-1">
                            Just beyond Dakshinkali lies Pharping, a small town known for its Buddhist monasteries, meditation centres and sacred caves. Whether you are interested in spirituality or simply looking for a quieter side of the Kathmandu Valley, Pharping is well worth adding to your journey.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Swayambhunath Stupa (Monkey Temple)</h4>
                        <p className="mt-1">
                            A visit to Swayambhunath Stupa adds a cultural touch to your Chandragiri trip. Set atop a hill overlooking Kathmandu, this UNESCO World Heritage Site is known for its white dome, golden spire and panoramic scenes of the valley. It is an excellent choice if you&apos;re spending more time exploring the capital.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Kathmandu Durbar Square</h4>
                        <p className="mt-1">
                            Located in the heart of Kathmandu, Kathmandu Durbar Square showcases centuries of Nepal&apos;s history through its temples, courtyards and traditional Newari architecture. If Chandragiri gives you a view of the valley, Durbar Square lets you step into the stories that shaped it.
                        </p>
                    </div>
                </div>

                <SectionImage
                    src="/Image/11-chandragiri-hills-nepal.jpg"
                    source="RU Explores"
                    alt="I Love Chandragiri Hills Nepal"
                />

                <p className="mb-6 text-gray-700">
                    Chandragiri Hills proves that you don&apos;t have to travel far from Kathmandu to enjoy some of Nepal&apos;s most rewarding views. A scenic cable car ride, sweeping Himalayan panoramas, the peaceful surroundings of Bhaleshwor Mahadev Temple and well-maintained walking trails come together to create a destination that appeals to families, nature lovers, photographers and pilgrims alike. Whether you are planning a half-day outing or adding it to a longer Kathmandu itinerary, Chandragiri offers a refreshing change of pace without requiring a long journey. Spend a few hours exploring the hilltop, take in the views, enjoy a meal overlooking the valley and let the quieter side of Kathmandu stay with you long after the cable car ride ends.
                </p>

                {/* FAQs */}
                <h2 className="text-2xl font-bold mt-10 mb-6">
                    Frequently Asked Questions (FAQs) about Chandragiri Hills Nepal
                </h2>

                <div className="space-y-4 text-gray-700">
                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">1. Where is Chandragiri Hills located?</p>
                        <p className="mt-2">Chandragiri Hills is located about 16 kilometres southwest of central Kathmandu in Nepal. It sits at an elevation of 2,551 metres and is easily reached by road and cable car, making it one of the most popular day-trip destinations from the capital.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">2. How do I get to Chandragiri Hills from Kathmandu?</p>
                        <p className="mt-2">The easiest way to reach Chandragiri Hills is by taxi or private vehicle, which usually takes 30 to 45 minutes from central Kathmandu. Local buses and microbuses also operate towards Thankot, followed by a short walk or taxi ride to the cable car station.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">3. Is Chandragiri Hills worth visiting?</p>
                        <p className="mt-2">Yes. Chandragiri Hills combines a scenic cable car ride, panoramic Himalayan views, Bhaleshwor Mahadev Temple, walking trails and restaurants in one destination. It is an excellent choice for travellers looking for a relaxing escape from Kathmandu without travelling long distances.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">4. What is the best time to visit Chandragiri Hills?</p>
                        <p className="mt-2">October to December and March to May are generally considered the best months to visit. During these seasons, the weather is pleasant and the chances of enjoying clear Himalayan views are much higher.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">5. How long should I spend at Chandragiri Hills?</p>
                        <p className="mt-2">Most visitors spend between four and six hours exploring the hilltop. This allows enough time for the cable car ride, sightseeing, temple visit, short walks, photography and a meal before returning to Kathmandu.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">6. How long is the Chandragiri Cable Car ride?</p>
                        <p className="mt-2">The cable car journey takes about ten minutes each way and covers a distance of approximately 2.5 kilometres, offering beautiful views of the surrounding forests and Kathmandu Valley during the ascent.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">7. What mountains can you see from Chandragiri Hills?</p>
                        <p className="mt-2">On clear days, visitors can enjoy views of several Himalayan peaks, including Langtang, Ganesh Himal, Dorje Lakpa, Gaurishankar and other surrounding mountain ranges. Visibility depends on the weather with mornings often offering the clearest views.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">8. Is there an entry fee for Chandragiri Hills?</p>
                        <p className="mt-2">There is no separate entry fee for the hilltop. Visitors need to purchase a cable car ticket, which includes access to the summit and its attractions.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">9. Can Chandragiri Hills be visited in one day?</p>
                        <p className="mt-2">Yes. Chandragiri Hills is one of the best day trips from Kathmandu. Many travellers also combine it with nearby attractions such as Dakshinkali Temple, Pharping or Taudaha Lake on the same day.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">10. Are food and restaurants available at Chandragiri Hills?</p>
                        <p className="mt-2">Yes. The hilltop has several restaurants and cafés serving Nepali, Asian and international cuisine, along with tea, coffee and light snacks. Many dining areas also overlook the Kathmandu Valley.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">11. Is Chandragiri Hills suitable for children and senior citizens?</p>
                        <p className="mt-2">Yes. The cable car makes the summit easily accessible for visitors of different age groups. Families with children and senior citizens can comfortably explore most of the main attractions without strenuous hiking.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">12. Can I visit Bhaleshwor Mahadev Temple without using the cable car?</p>
                        <p className="mt-2">Yes. The temple can also be reached by road, although most visitors prefer the cable car because it is quicker and offers scenic views during the journey.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">13. What should I wear when visiting Chandragiri Hills?</p>
                        <p className="mt-2">Wear comfortable walking shoes and carry a light jacket, as temperatures at the summit are usually cooler than in Kathmandu. Visitors entering Bhaleshwor Mahadev Temple should dress modestly and remove their footwear before entering the temple.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">14. Is Chandragiri Hills open throughout the year?</p>
                        <p className="mt-2">Yes. Chandragiri Hills welcomes visitors throughout the year. However, heavy rain, strong winds or maintenance work may occasionally affect cable car operations, so checking the latest updates before travelling is recommended.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">15. What are the best places to visit near Chandragiri Hills?</p>
                        <p className="mt-2">Popular nearby attractions include Dakshinkali Temple, Pharping, Taudaha Lake, Swayambhunath Stupa and Kathmandu Durbar Square. These destinations can easily be combined with Chandragiri Hills to create a full-day itinerary around Kathmandu.</p>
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
                            Hi, I’m Rohit, the explorer behind RU Explores. For me, travel is not just about reaching a destination but about understanding its culture, people, food and stories. I enjoy exploring places deeply, from mountain villages to local streets and sharing those experiences in a way that helps others travel with purpose. RU Explores is my attempt to turn travel into something more meaningful than just ticking locations off a list.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Chandragiri;
