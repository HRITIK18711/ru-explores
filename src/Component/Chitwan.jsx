import React from "react";

const SectionImage = ({ src, source, alt = "Chitwan National Park Nepal" }) => (
    <div className="my-6">
        <img src={src} className="w-full h-[420px] object-cover rounded-lg" alt={alt} />
        {source && <p className="text-sm text-blue-500 mt-2">Image Source: {source}</p>}
    </div>
);

const Chitwan = () => {
    return (
        <div className="bg-gray-50 py-10 px-4">
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 shadow rounded-lg mt-12">

                {/* TITLE */}
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Chitwan National Park Nepal: A Complete Travel Guide
                </h1>

                <p className="text-gray-600 mb-6">
                    By <span className="font-semibold">Rohit Upadhyay</span>
                </p>

                <SectionImage
                    src="/Image/01-aerial-view-chitwan-national-park-nepal.jpg"
                    source="YouTube/Wildlife Israel Yuval Dax"
                    alt="Chitwan National Park Aerial View Nepal"
                />

                <p className="mb-4 text-gray-700">
                    If your idea of Nepal begins and ends with the Himalayas, Chitwan National Park is here to surprise you. Located in the country&apos;s southern plains, this UNESCO World Heritage Site offers a completely different side of Nepal, one filled with dense forests, open grasslands, winding rivers and some of South Asia&apos;s most remarkable wildlife.
                </p>

                <p className="mb-4 text-gray-700">
                    Chitwan National Park is known around the world for its successful conservation of the endangered greater one-horned rhinoceros, giving you the rare chance to watch these remarkable animals living freely in the wild. It is also home to the elusive animals that make every safari an adventure. Beyond the wildlife, Chitwan introduces you to the rich traditions of the Tharu community whose culture has been closely connected with these forests for generations.
                </p>

                <p className="mb-4 text-gray-700">
                    Chitwan is more than spotting animals. It is about cruising along the Rapti River at sunrise, listening to the sounds of the jungle, watching the golden light spread across the grasslands and experiencing a peaceful side of Nepal that many travellers never expect.
                </p>

                <p className="mb-6 text-gray-700">
                    If you are planning your first safari or adding Chitwan to a longer Nepal itinerary, this guide covers everything you need to know, from the best experiences and wildlife to travel tips, accommodation and the best time to visit.
                </p>

                {/* Chitwan National Park at a Glance */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Chitwan National Park at a Glance
                </h2>

                <SectionImage
                    src="/Image/02-jungle-safari-chitwan-national-park-nepal.jpg"
                    alt="Jungle Wildlife Camp Chitwan National Park Sauraha"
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
                                <td className="px-4 py-2">Chitwan, Nawalpur, Parsa &amp; Makwanpur Districts</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Established</td>
                                <td className="px-4 py-2">1973 (Nepal&apos;s First National Park)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">UNESCO Status</td>
                                <td className="px-4 py-2">UNESCO World Heritage Site (1984)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Area</td>
                                <td className="px-4 py-2">952.63 sq km (367.81 sq mi)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Elevation</td>
                                <td className="px-4 py-2">Approximately 100–815 metres (328–2,674 ft) above sea level</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Best Time to Visit</td>
                                <td className="px-4 py-2">October to March</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Ideal Duration</td>
                                <td className="px-4 py-2">2–3 days</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Famous For</td>
                                <td className="px-4 py-2">Greater One-horned rhinoceros, Bengal tigers, jeep safaris, canoe rides, Tharu culture and rich wildlife</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nearest Airport</td>
                                <td className="px-4 py-2">Bharatpur Airport (about 20 km from Sauraha)</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nearest Tourist Hub</td>
                                <td className="px-4 py-2">Sauraha</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Main Activities</td>
                                <td className="px-4 py-2">Jeep safari, canoe ride, jungle walk, birdwatching, wildlife photography, Tharu cultural programme</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Languages Spoken</td>
                                <td className="px-4 py-2">Nepali is the official language. English is widely understood in hotels, safari lodges and tourist areas while Tharu is commonly spoken in local communities.</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nearest Major City</td>
                                <td className="px-4 py-2">Bharatpur</td>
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

                {/* Why Chitwan Feels Different */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Why Chitwan Feels Different
                </h2>

                <SectionImage
                    src="/Image/03-greater-rhino--chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Greater One-Horned Rhinoceros Chitwan National Park Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Chitwan National Park offers one of the richest wildlife experiences in South Asia where dense sal forests, open grasslands, winding rivers and wetlands come together to create an extraordinary natural landscape. It is Nepal&apos;s first national park and a UNESCO World Heritage Site and has played a vital role in protecting endangered wildlife while becoming one of the country&apos;s most celebrated travel destinations.
                </p>

                <p className="mb-4 text-gray-700">
                    The park is best known for its population of the greater one-horned rhinoceros and is one of the finest places in the world to see this remarkable animal in its natural habitat. It also shelters Bengal tigers, Asian elephants, gharials, sloth bears, leopards and more than 600 species of birds, making it a paradise for wildlife enthusiasts, birdwatchers and photographers. Every safari brings new sightings as the changing seasons, landscapes and wildlife create a fresh experience throughout the year.
                </p>

                <p className="mb-4 text-gray-700">
                    The Chitwan region offers much more than its forests. The Rapti and Narayani rivers add another dimension to the landscape where canoe rides, riverside sunsets and rich birdlife often become the moments people remember most. Around the park, the villages of the Tharu community introduce travellers to a culture that has lived alongside these forests for generations. Their traditions, architecture, cuisine and deep understanding of the local environment add a cultural richness that naturally complements the wildlife experience.
                </p>

                <p className="mb-6 text-gray-700">
                    What makes Chitwan stand apart is not just its wildlife. It is the way conservation, rivers and local communities have shaped the region together over generations. A safari may bring you face to face with a rhino but the stories you hear from local guides, the time spent in a Tharu village and the quiet moments along the Rapti River are just as likely to stay with you long after the journey ends.
                </p>

                {/* Places to Visit & Things to Do in Chitwan National Park */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Places to Visit &amp; Things to Do in Chitwan National Park
                </h2>

                {/* Chitwan National Park */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Chitwan National Park</h3>
                <SectionImage
                    src="/Image/04-tiger--chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Bengal Tiger in Chitwan National Park Nepal"
                />
                <p className="mb-6 text-gray-700">
                    Jeep safaris remain the most popular way to explore Chitwan, taking you deep into areas that are difficult to reach. The first safari of the day usually begins soon after sunrise, when the park is slowly coming to life. Rhinos are among the animals you&apos;re most likely to see while deer, wild boars, monkeys and many bird species appear throughout the drive. Tiger sightings are much rarer, which is exactly why they become the stories people keep talking about long after the safari is over. Every route reveals something different, which is why many travellers choose more than one safari during their stay.
                </p>

                {/* Rapti River */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Rapti River</h3>
                <SectionImage
                    src="/Image/05-rapti-river-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Rapti River Chitwan Nepal"
                />
                <p className="mb-6 text-gray-700">
                    By late afternoon, the banks of the Rapti River become one of the busiest spots around Chitwan. Some people wait for the sunset while others board traditional wooden canoes for a slow ride along the river. Looking carefully along the banks often rewards you with sightings of gharials resting in the sun, marsh mugger crocodiles near the water and kingfishers diving for fish.
                </p>

                {/* Bish Hazari Lake */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Bish Hazari Lake</h3>
                <SectionImage
                    src="/Image/06-bish-hazari-lake-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Bish Hazari Lake Chitwan Nepal"
                />
                <p className="mb-6 text-gray-700">
                    Bish Hazari Lake is recognized as a Ramsar Site (Wetland of International Importance) and it is an important part of Chitwan&apos;s ecosystem. Its network of interconnected wetlands attracts hundreds of resident and migratory birds while also supporting wildlife that moves between the lake and Chitwan National Park. Most birdwatchers head to Bish Hazari Lake early in the morning, often carrying binoculars and cameras instead of safari tickets. The lake attracts hundreds of resident and migratory birds through different seasons, making every visit slightly different. Walking around the wetlands gives you enough time to stop, listen and look closely, something that&apos;s difficult to do during a jeep safari. If you enjoy watching birds, this is a place worth setting aside a few hours for.
                </p>

                {/* Elephant Breeding Center */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Elephant Breeding Center</h3>
                <SectionImage
                    src="/Image/07-elephant-breeding-centre-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Elephant Breeding Center Chitwan Nepal"
                />
                <p className="mb-6 text-gray-700">
                    The Elephant Breeding Center offers a closer look at an animal that has long been associated with Chitwan&apos;s conservation history. The visit focuses on how Asian elephants are cared for and the role they have played in Chitwan over the years. Information panels and local guides explain how elephants have supported conservation work and park management over the years.
                </p>

                {/* Gharial Breeding Center */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Gharial Breeding Center</h3>
                <SectionImage
                    src="/Image/08-gharial-breeding-centre-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Gharial Breeding Center Chitwan Nepal"
                />
                <p className="mb-6 text-gray-700">
                    The Gharial Breeding Center introduces visitors to one of Nepal&apos;s most unusual reptiles. Young gharials of different ages are raised here before being released into suitable river habitats. A short visit explains why this crocodilian became critically endangered and the efforts being made to improve its numbers. It is a small stop but one that adds a different perspective to Chitwan&apos;s conservation story.
                </p>

                {/* Tharu Villages */}
                <h3 className="text-xl font-bold mt-6 mb-2 text-gray-900">Tharu Villages</h3>
                <SectionImage
                    src="/Image/09-tharu-village-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Tharu Village Chitwan Nepal"
                />
                <p className="mb-6 text-gray-700">
                    As the day comes to an end, many people make their way to nearby Tharu villages. The narrow lanes pass traditional homes decorated with simple patterns, while local kitchens prepare dishes that have been part of the community for generations. In the evening, cultural performances bring together music, dance and stories that reflect the Tharu way of life. Spending time here reminds you that Chitwan&apos;s identity is shaped as much by its people as by its wildlife.
                </p>

                {/* Wildlife of Chitwan National Park */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Wildlife of Chitwan National Park
                </h2>

                <SectionImage
                    src="/Image/10-wildlife-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Wildlife of Chitwan National Park Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Wildlife is the reason Chitwan stays with you long after the journey ends. A safari here rarely feels predictable. A herd of spotted deer may quietly cross the track, monkeys jump between the trees, or a peacock suddenly spreads its colourful feathers in an open clearing. Sometimes the guide slows down, points towards the grassland and everyone instinctively looks in the same direction. The greater one-horned rhinoceros is the animal most people hope to see and Chitwan is among the finest places in the world to watch these gentle giants living freely in their natural surroundings. Watching a rhino graze peacefully or walk across a forest trail reminds you just how important this park has become for wildlife conservation. The Bengal tiger is Chitwan&apos;s most elusive resident. Spotting one is rare but fresh pugmarks on the trail or an alarm call echoing through the forest is often enough to make every pair of eyes search the trees and tall grass a little more carefully. Chitwan is also one of the world&apos;s most successful examples of rhino conservation, with its population recovering through decades of protection and conservation efforts.
                </p>

                <p className="mb-6 text-gray-700">
                    The safari doesn&apos;t end with rhinos and tigers. There&apos;s always something else waiting to catch your attention. Along the Rapti River, gharials and marsh mugger crocodiles spend hours resting on the banks, while kingfishers, herons and storks search the shallow water for food. Winter brings migratory birds from different parts of the world, turning the riverbanks and wetlands into some of the busiest birdwatching spots in the park. By the time the safari ends, you realize that Chitwan is remembered for much more than a list of animals. It can be a rhino standing quietly beside the track or the sudden silence inside the jeep after an alarm call. Or it can simply be a bird your guide noticed long before anyone else did. Those small moments stay with you because they happen naturally without anyone knowing what the next turn in the trail will bring.
                </p>

                {/* Planning Your Visit */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Planning Your Visit
                </h2>

                <SectionImage
                    src="/Image/11-sauraha-chitwan-national-park-nepal.jpg"
                    alt="Sauraha Town Chitwan Nepal"
                />

                <p className="mb-6 text-gray-700">
                    A little planning can make your time in Chitwan much more enjoyable. The weather changes through the year, safari timings vary with the season and choosing the right place to stay can make a big difference to your overall experience. Here is what you should know before you go.
                </p>

                <div className="space-y-4 text-gray-700 mb-6">
                    <div>
                        <p className="font-bold text-black">Best Time to Visit</p>
                        <p>October to March is when Chitwan feels the most comfortable. The monsoon has washed the forests clean, the skies are usually clear and spending hours outdoors is easy. This is also the busiest travel season, so hotels and safari bookings fill up quickly especially during holidays.</p>
                        <p className="mt-2">If wildlife is your priority, March and April deserve a closer look. As temperatures begin to rise, animals are seen more often around rivers and waterholes. The weather is warmer than winter but many photographers prefer this time because wildlife sightings can be more frequent.</p>
                        <p className="mt-2">December to February is the season birdwatchers look forward to. Migratory birds arrive from different parts of the world, adding to the hundreds of resident species already found in the park.</p>
                        <p className="mt-2">From June to September, the monsoon changes the landscape completely. The forests turn deep green, rivers fill with rainwater and the park looks very different from winter. Heavy rainfall can affect safari routes and some activities may depend on weather conditions, so it is always worth checking local updates before finalizing your plans.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">How to Reach</p>
                        <p>Chitwan is well connected by road and air, making it easy to include in a Nepal itinerary.</p>
                        <p className="mt-2"><span className="font-semibold">By Air:</span> Bharatpur Airport is the nearest airport and receives regular flights from Kathmandu. From the airport, Sauraha is about a 30-minute drive.</p>
                        <p className="mt-2"><span className="font-semibold">By Road:</span> Tourist buses run daily from Kathmandu, Pokhara and Lumbini to Sauraha and nearby towns. The journey from Kathmandu usually takes around 5–7 hours, depending on traffic and road conditions.</p>
                        <p className="mt-2"><span className="font-semibold">By Private Vehicle:</span> If you&apos;re travelling with family or a group, a private vehicle gives you more flexibility and lets you stop along the way whenever you like.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Where to Stay</p>
                        <p>Most travellers choose Sauraha because it is close to the park entrance and has the widest range of accommodation, from budget guesthouses to riverside resorts. Many hotels can also arrange jeep safaris, guides and airport transfers, making it easy to organize most of your trip after you arrive. For a quieter stay, you can also look at lodges around Meghauli or the western side of the park. This part of Chitwan sees fewer people and is a good choice if you prefer a slower pace.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Opening Hours &amp; Entry Fees</p>
                        <p className="mb-4">Chitwan National Park remains open throughout the year, although safari timings change slightly with the seasons and weather conditions. Jeep safaris usually operate in the morning and afternoon, while canoe rides begin earlier in the day when the river is calmer. Entry fees differ for Nepali citizens, SAARC nationals and foreign visitors.</p>

                        <div className="overflow-x-auto mb-4">
                            <table className="min-w-full border border-gray-200 text-left text-sm text-gray-700">
                                <thead className="bg-gray-100 font-semibold text-gray-900 border-b border-gray-200">
                                    <tr>
                                        <th className="px-4 py-3 border-r border-gray-200">Category</th>
                                        <th className="px-4 py-3">Entry Fee (per person, per day)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Nepali Citizens</td>
                                        <td className="px-4 py-2">NPR 150 + 13% VAT</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">SAARC Nationals (including Indian citizens)</td>
                                        <td className="px-4 py-2">NPR 1,000 + 13% VAT</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Foreign Nationals</td>
                                        <td className="px-4 py-2">NPR 2,000 + 13% VAT</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Children below 10 years</td>
                                        <td className="px-4 py-2">Free</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="mb-4">Safari charges are separate from the park entry fee and vary depending on the activity you choose. It&apos;s a good idea to carry some cash, as smaller operators may not accept digital payments.</p>

                        <p className="font-bold text-black mb-2">Approximate Safari Charges (excluding park entry fee)</p>
                        <div className="overflow-x-auto mb-4">
                            <table className="min-w-full border border-gray-200 text-left text-sm text-gray-700">
                                <thead className="bg-gray-100 font-semibold text-gray-900 border-b border-gray-200">
                                    <tr>
                                        <th className="px-4 py-3 border-r border-gray-200">Activity</th>
                                        <th className="px-4 py-3">Approximate Cost</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Shared Jeep Safari (Half Day)</td>
                                        <td className="px-4 py-2">NPR 2,500–4,000 per person</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Private Jeep Safari (Full Day)</td>
                                        <td className="px-4 py-2">NPR 10,000–15,000 per vehicle</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Traditional Canoe Ride</td>
                                        <td className="px-4 py-2">Around NPR 5,000 per canoe (cost can be shared among passengers)</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Guided Jungle Walk</td>
                                        <td className="px-4 py-2">Guide fee: NPR 500–1,000 per person</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 font-medium bg-gray-50 border-r border-gray-200">Birdwatching Tour</td>
                                        <td className="px-4 py-2">NPR 2,000–4,000 per person (depending on duration and guide)</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <p className="font-bold text-black">Language &amp; Local Etiquette</p>
                        <p>Nepali is the main language spoken across the region while English is widely understood in hotels, restaurants and by safari guides. In nearby Tharu villages, you will also hear the Tharu language. While exploring villages, ask before photographing people or private homes. During safaris, keep conversations low and follow your guide&apos;s instructions. Wildlife sightings are often quiet moments and unnecessary noise can disturb the animals as well as others around you.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Safety Tips</p>
                        <p>Always stay with your guide during jungle activities and avoid getting down from the jeep unless instructed. Wild animals have the right of way, so maintaining a safe distance is important even if they appear calm. Carry drinking water, sunscreen, insect repellent and a hat, especially during the warmer months. Earth-toned clothing blends better with the surroundings and is generally preferred for wildlife safaris.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Connectivity &amp; Mobile Network</p>
                        <p>Mobile coverage is reliable in Sauraha and other developed areas around the park. Nepal Telecom (NTC) and Ncell both provide good coverage, though signals may become weaker inside the forest during safari routes. Most hotels, cafes and restaurants offer Wi-Fi although speeds can vary during busy periods.</p>
                    </div>

                    <div>
                        <p className="font-bold text-black">Getting Around &amp; Payments</p>
                        <p>Walking is the easiest way to explore Sauraha while bicycles are available for rent if you want to cover a little more ground. Hotels can also arrange taxis and local transport for places outside the town. Digital payments are becoming more common but cash is still useful for entry tickets, small shops, local markets and tips for guides or drivers.</p>
                    </div>
                </div>

                {/* Explore Beyond Chitwan National Park */}
                <h2 className="text-2xl font-bold mt-10 mb-4">
                    Explore Beyond Chitwan National Park
                </h2>

                <SectionImage
                    src="/Image/12-shashwat-dham-chitwan-national-park-nepal.jpg"
                    source="Wikimedia Commons"
                    alt="Shashwat Dham near Chitwan Nepal"
                />

                <p className="mb-6 text-gray-700">
                    If you have an extra day in Chitwan, there are a few places nearby that are well worth adding to your itinerary. From riverside towns and spiritual centres to another side of the national park, these destinations show a different side of the region and make the journey even more rewarding.
                </p>

                <div className="space-y-6 text-gray-700 mb-8">
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Devghat</h4>
                        <p className="mt-1">
                            About an hour&apos;s drive from Sauraha, Devghat is one of Nepal&apos;s most respected pilgrimage sites. This is where the Kali Gandaki and Trishuli rivers meet to form the Narayani River, attracting pilgrims, saints and local families throughout the year for prayer, rituals and festivals. Walking along the ghats, you will come across temples, ashrams and people performing daily rituals by the river. The atmosphere here is very different from Chitwan&apos;s forests, making Devghat a meaningful half-day trip if you want to experience the region beyond its wildlife.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Meghauli</h4>
                        <p className="mt-1">
                            Most travellers enter Chitwan through Sauraha but Meghauli offers a quieter way to experience the national park. Located on the western side of Chitwan, it is known for its riverside lodges, open landscapes and a more relaxed atmosphere. Jeep safaris, birdwatching and nature walks are all available from this side as well, often with fewer vehicles on the safari routes. If you prefer a slower pace without moving far from the park, Meghauli is well worth considering.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Shashwat Dham</h4>
                        <p className="mt-1">
                            Around an hour from Chitwan, Shashwat Dham brings together spirituality, architecture and peaceful gardens in one beautifully maintained complex. The temple is inspired by traditional Hindu architecture while the surrounding museum and Vedic centre offer a closer look at Nepal&apos;s spiritual heritage. If your journey continues towards Lumbini or western Nepal, this makes an easy stop along the way.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Narayani River</h4>
                        <p className="mt-1">
                            The Narayani River shapes much of daily life around Chitwan. Fishing boats, riverside settlements and wide open views give it a very different character from the forest trails inside the national park. Around Devghat and Meghauli, it becomes an important part of everyday life and spending some time by the river offers another perspective on the Chitwan region beyond the jungle.
                        </p>
                    </div>
                </div>

                <SectionImage
                    src="/Image/13-sauraha-chitwan-national-park-nepal.jpg"
                    alt="Hatti Chowk I Love Sauraha Chitwan Nepal"
                />

                <p className="mb-4 text-gray-700">
                    Chitwan National Park shows a side of Nepal that many people don&apos;t expect to find. Days here begin with the hope of spotting rhinos and tigers but they often end with memories that have little to do with a checklist of animals. A quiet canoe ride on the Rapti River, an evening in a Tharu village, the sound of birds before sunrise or a rhino appearing without warning somewhere along the trail all become part of the journey.
                </p>

                <p className="mb-6 text-gray-700">
                    The park has earned its place as one of Nepal&apos;s greatest conservation success stories, yet it never feels like a destination built around records or recognition. Life here is shaped by forests, rivers, wildlife and the communities that have lived alongside them for generations. Long after the safari is over, it is often the smallest moments that stay with you, a rhino standing beside the track, a hornbill crossing the sky or the silence that settles over the jeep when everyone is looking into the forest at the same time. Perhaps that&apos;s why so many people leave Chitwan talking less about the animals they saw and more about the moments they never expected to remember.
                </p>

                {/* FAQs */}
                <h2 className="text-2xl font-bold mt-10 mb-6">
                    Frequently Asked Questions (FAQs) about Chitwan National Park Nepal
                </h2>

                <div className="space-y-4 text-gray-700">
                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">1. What is Chitwan National Park famous for?</p>
                        <p className="mt-2">Chitwan National Park is famous for its population of the greater one-horned rhinoceros, Bengal tigers, jeep safaris, canoe rides on the Rapti River and the rich culture of the Tharu community. It was Nepal&apos;s first national park and became a UNESCO World Heritage Site in 1984.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">2. Where is Chitwan National Park located?</p>
                        <p className="mt-2">Chitwan National Park is located in south-central Nepal, mainly in Chitwan District of Bagmati Province, with parts extending into Nawalpur, Parsa and Makwanpur districts.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">3. How many days are enough for Chitwan National Park?</p>
                        <p className="mt-2">A stay of 2 to 3 days is enough to enjoy a jeep safari, canoe ride, birdwatching, a Tharu cultural programme and nearby attractions like Bish Hazari Lake.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">4. What is the best time to visit Chitwan National Park?</p>
                        <p className="mt-2">October to March is considered the best time because of pleasant weather and good wildlife viewing conditions. December to February is excellent for birdwatching, while March and April often bring rewarding wildlife sightings around rivers and waterholes.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">5. Can you see rhinos and tigers in Chitwan National Park?</p>
                        <p className="mt-2">Yes. Chitwan is one of the world&apos;s best places to see the greater one-horned rhinoceros in the wild. Bengal tigers also live in the park, although sightings are much less common and depend on timing, weather and a bit of luck.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">6. Which safari is best in Chitwan National Park?</p>
                        <p className="mt-2">Jeep safaris are the most popular because they cover a larger area of the park. Canoe rides, guided jungle walks and birdwatching tours offer different ways to explore Chitwan and are worth combining if you have enough time.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">7. Is Chitwan National Park suitable for families?</p>
                        <p className="mt-2">Yes. Families often enjoy jeep safaris, canoe rides, birdwatching, Tharu cultural performances and visits to conservation centres. Activities are available for different age groups, making Chitwan a popular destination for family holidays.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">8. What animals can you see in Chitwan National Park?</p>
                        <p className="mt-2">You may spot the greater one-horned rhinoceros, Bengal tiger, sloth bear, leopard, wild boar, spotted deer, sambar deer, rhesus macaque, grey langur, gharial, marsh mugger crocodile and more than 600 species of birds.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">9. Is Bish Hazari Lake worth visiting?</p>
                        <p className="mt-2">Yes. Bish Hazari Lake is a Ramsar Site (Wetland of International Importance) and one of the finest birdwatching locations in the Chitwan region. It also supports resident wildlife and migratory birds throughout the year.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">10. Where should you stay when visiting Chitwan National Park?</p>
                        <p className="mt-2">Most travellers stay in Sauraha which offers the widest range of hotels, resorts and guesthouses close to the park entrance. Meghauli is another excellent option for those looking for a quieter stay.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">11. What should you pack for Chitwan National Park?</p>
                        <p className="mt-2">Light, comfortable clothing in neutral colours, a hat, sunscreen, insect repellent, comfortable walking shoes, binoculars, a camera and a reusable water bottle are useful throughout the year.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">12. Is Chitwan National Park safe to visit?</p>
                        <p className="mt-2">Yes. Chitwan National Park is considered safe when you follow your guide&apos;s instructions, stay inside designated areas and maintain a respectful distance from wildlife.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">13. How much is the entry fee for Chitwan National Park?</p>
                        <p className="mt-2">Entry fees vary by nationality. At the time of writing, Nepali citizens, SAARC nationals and foreign visitors pay different rates, while children below 10 years enter free. Jeep safaris, canoe rides and other activities are charged separately from the park entry fee.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">14. What are the opening hours of Chitwan National Park?</p>
                        <p className="mt-2">The park remains open throughout the year. Safari timings vary by season, with most jeep safaris operating in the morning and afternoon. Exact timings may change depending on weather and park regulations.</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                        <p className="font-bold text-black">15. Why is Chitwan National Park a UNESCO World Heritage Site?</p>
                        <p className="mt-2">Chitwan National Park was inscribed as a UNESCO World Heritage Site in 1984 for its outstanding biodiversity and its importance in conserving endangered species such as the greater one-horned rhinoceros and the Bengal tiger.</p>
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

export default Chitwan;
