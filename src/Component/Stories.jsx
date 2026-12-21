import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { stories } from "./Webstories";

// 🔥 SLUG BASED DATA
const storiesData = {
"bara-imambara-lucknow": [
    { image: "/Image/bara-imambara-lucknow-01.jpg" },
    { image: "/Image/bara-imambara-lucknow-02.jpg" },
    { image: "/Image/bara-imambara-lucknow-03.jpg" },
    { image: "/Image/bara-imambara-lucknow-04.jpg" },
    { image: "/Image/bara-imambara-lucknow-05.jpg" },
    { image: "/Image/bara-imambara-lucknow-06.jpg" },
    { image: "/Image/bara-imambara-lucknow-07.jpg" },
    { image: "/Image/bara-imambara-lucknow-08.jpg" },
    { image: "/Image/bara-imambara-lucknow-09.jpg" },
    { image: "/Image/bara-imambara-lucknow-10.jpg" },
  ],


"old-lucknow-heritage-walk": [
    { image: "/Image/01- old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/02-bada-imambara-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/03-rumi-darwaza-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/04-chhota-imambara-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/05-clock-tower-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/06-husainabad-picture-gallery-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/07-satkhanda-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/08-lucknow-musical-fountain-show-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/09-best-street-food-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
    { image: "/Image/10-ru explores-old-lucknow-heritage-walk-lucknow-uttar-pradesh.jpg" },
  ],




"connaught-place-delhi": [
    { image: "/Image/connaught-place-delhi-01.jpg" },
    { image: "/Image/connaught-place-delhi-02.jpg" },
    { image: "/Image/connaught-place-delhi-03.jpg" },
    { image: "/Image/connaught-place-delhi-04.jpg" },
    { image: "/Image/connaught-place-delhi-05.jpg" },
    { image: "/Image/connaught-place-delhi-06.jpg" },
    { image: "/Image/connaught-place-delhi-07.jpg" },
    { image: "/Image/connaught-place-delhi-08.jpg" },
    { image: "/Image/connaught-place-delhi-9.jpg" },
    { image: "/Image/connaught-place-delhi-10.jpg" },
  ],

   "red-fort-delhi": [
    { image: "/Image/red-fort-delhi-01.jpg" },
    { image: "/Image/red-fort-delhi-02.jpg" },
    { image: "/Image/red-fort-delhi-03.jpg" },
    { image: "/Image/red-fort-delhi-04.jpg" },
    { image: "/Image/red-fort-delhi-05.jpg" },
    { image: "/Image/red-fort-delhi-06.jpg" },
    { image: "/Image/red-fort-delhi-07.jpg" },
    { image: "/Image/red-fort-delhi-08.jpg" },
    { image: "/Image/red-fort-delhi-09.jpg" },
  ],


"delhi-most-mysterious-places": [
    { image: "/Image/delhi-most-mysterious-places-01.jpg" },
    { image: "/Image/delhi-most-mysterious-places-02.jpg" },
    { image: "/Image/delhi-most-mysterious-places-03.jpg" },
    { image: "/Image/delhi-most-mysterious-places-04.jpg" },
    { image: "/Image/delhi-most-mysterious-places-05.jpg" },
    { image: "/Image/delhi-most-mysterious-places-06.jpg" },
    { image: "/Image/delhi-most-mysterious-places-07.jpg" },
    
  ],
"hazrat-nizamuddin-dargah-delhi": [
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-01.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-02.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-03.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-04.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-05.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-06.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-07.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-08.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-09.jpg" },
    { image: "/Image/hazrat-nizamuddin-dargah-delhi-10.jpg" },
    
  ],

  "ram-mandir-ayodhya-uttar-pradesh": [
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-01.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-02.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-03.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-04.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-05.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-06.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-07.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-08.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-09.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-10.jpg" },
    { image: "/Image/ram-mandir-ayodhya-uttar-pradesh-11.jpg" },
    
  ],

  "lotus-temple-delhi": [
    { image: "/Image/lotus-temple-delhi-01.jpg" },
    { image: "/Image/lotus-temple-delhi-02.jpg" },
    { image: "/Image/lotus-temple-delhi-03.jpg" },
    { image: "/Image/lotus-temple-delhi-04.jpg" },
    { image: "/Image/lotus-temple-delhi-05.jpg" },
    { image: "/Image/lotus-temple-delhi-06.jpg" },
    { image: "/Image/lotus-temple-delhi-07.jpg" },
    { image: "/Image/lotus-temple-delhi-08.jpg" },
    { image: "/Image/lotus-temple-delhi-09.jpg" },
    { image: "/Image/lotus-temple-delhi-10.jpg" },
    
  ],

  "india-gate-delhi": [
    { image: "/Image/india-gate-delhi-01.jpg" },
    { image: "/Image/india-gate-delhi-02.jpg" },
    { image: "/Image/india-gate-delhi-03.jpg" },
    { image: "/Image/india-gate-delhi-04.jpg" },
    { image: "/Image/india-gate-delhi-05.jpg" },
    { image: "/Image/india-gate-delhi-06.jpg" },
    { image: "/Image/india-gate-delhi-07.jpg" },
    { image: "/Image/india-gate-delhi-08.jpg" },
    { image: "/Image/india-gate-delhi-09.jpg" },
    { image: "/Image/india-gate-delhi-10.jpg" },
    
  ],

  "safdarjung-tomb-delhi": [
    { image: "/Image/safdarjung-tomb-delhi-01.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-02.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-03.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-04.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-05.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-06.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-07.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-08.jpg" },
    { image: "/Image/safdarjung-tomb-delhi-09.jpg" },    
  ],

  "hemkund-sahib-trek-uttarakhand": [
    { image: "/Image/hemkund-sahib-trek-uttarakhand-01.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-02.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-03.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-04.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-05.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-06.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-07.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-08.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-09.jpg" },
    { image: "/Image/hemkund-sahib-trek-uttarakhand-10.jpg" },
    
  ],

  "malcha-mahal-delhi": [
    { image: "/Image/malcha-mahal-delhi-01.jpg" },
    { image: "/Image/malcha-mahal-delhi-02.jpg" },
    { image: "/Image/malcha-mahal-delhi-03.jpg" },
    { image: "/Image/malcha-mahal-delhi-04.jpg" },
    { image: "/Image/malcha-mahal-delhi-05.jpg" },
    { image: "/Image/malcha-mahal-delhi-06.jpg" },
    { image: "/Image/malcha-mahal-delhi-07.jpg" },
    { image: "/Image/malcha-mahal-delhi-08.jpg" },
  ],


  "qutub-minar-delhi": [
    { image: "/Image/qutub-minar-delhi-01.jpg" },
    { image: "/Image/qutub-minar-delhi-02.jpg" },
    { image: "/Image/qutub-minar-delhi-03.jpg" },
    { image: "/Image/qutub-minar-delhi-04.jpg" },
    { image: "/Image/qutub-minar-delhi-05.jpg" },
    { image: "/Image/qutub-minar-delhi-06.jpg" },
  ],

  "mahabodhi-temple-bodh-gaya-bihar": [
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-01.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-02.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-03.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-04.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-05.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-06.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-07.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-08.jpg" },
    {image: "/Image/mahabodhi-temple-bodh-gaya-bihar-09.jpg" },
  ],
"valley-of-flowers-trek-uttarakhand": [
    { image: "/Image/valley-of-flowers-trek-uttarakhand-01.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-02.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-03.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-04.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-05.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-06.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-07.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-08.jpg" },
    { image: "/Image/valley-of-flowers-trek-uttarakhand-09.jpg" },
  ],

  "kedarkantha-trek-uttarakhand": [
    { image: "/Image/kedarkantha-trek-uttarakhand-01.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-02.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-03.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-04.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-05.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-06.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-07.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-08.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-09.jpg" },
    { image: "/Image/kedarkantha-trek-uttarakhand-10.jpg" },
  ],

  "the-great-buddha-statue-bodh-gaya-bihar": [
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-01.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-02.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-03.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-04.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-05.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-06.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-07.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-08.jpg" },
    { image: "/Image/the-great-buddha-statue-bodh-gaya-bihar-09.jpg" },
  ],

  "jama-masjid-delhi": [
    { image: "/Image/jama-masjid-delhi-01.jpg" },
    { image: "/Image/jama-masjid-delhi-02.jpg" },
    { image: "/Image/jama-masjidr-delhi-03.jpg" },
    { image: "/Image/jama-masjid-delhi-04.jpg" },
    { image: "/Image/jama-masjid-delhi-05.jpg" },
    { image: "/Image/jama-masjid-delhi-06.jpg" },
    { image: "/Image/jama-masjid-delhi-07.jpg" },
    { image: "/Image/jama-masjid-delhi-08.jpg" },
    { image: "/Image/jama-masjid-delhi-09.jpg" },
  ],
  "pench-national-park-safari-maharashtra": [
    {image: "/Image/pench-national-park-safari-maharashtra-01.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-02.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-03.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-04.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-05.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-06.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-07.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-08.jpg"},
    {image: "/Image/pench-national-park-safari-maharashtra-09.jpg"},
  ],

  "gawilgad-fort-amravati-maharashtra": [
    {image: "/Image/gawilgad-fort-amravati-maharashtra-01.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-02.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-03.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-04.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-05.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-06.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-07.jpg"},
    {image: "/Image/gawilgad-fort-amravati-maharashtra-08.jpg"},
  ],

  "nawegaon-nagzira-tiger-reserve-maharashtra": [
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-01.jpg"},
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-02.jpg"},
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-03.jpg"},
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-04.jpg"},
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-05.jpg"},
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-06.jpg"},
    {image: "/Image/nawegaon-nagzira-tiger-researve-maharashtra-07.jpg"},
    
  ],

  "humayun-tomb-delhi": [
    {image: "/Image/humayun-tomb-delhi-travel-guide-01.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-02.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-03.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-04.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-05.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-06.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-07.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-08.jpg"},
    {image: "/Image/humayun-tomb-delhi-travel-guide-09.jpg"},
    
  ],


  "akshardham-temple-delhi": [
    {image: "/Image/akshardham-temple-delhi-travel-guide-01.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-02.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-03.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-04.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-05.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-06.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-07.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-08.jpg"},
    {image: "/Image/akshardham-temple-delhi-travel-guide-09.jpg"},
  ],

  
  "all-saints-garrison-church-lucknow-uttar-pradesh-web-story": [
    {image: "/Image/01-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/02-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/03-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/04-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/05-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/06-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/07-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    {image: "/Image/08-all-saints-garrison-church-lucknow-uttar-pradesh.jpg"},
    
  ],
  "jaunpur-uttar-pradesh-web-story": [
    {image: "/Image/01-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/02-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/03-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/04-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/05-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/06-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/07-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/08-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/09-jaunpur-uttar-pradesh-web-story.jpg"},
    {image: "/Image/10-jaunpur-uttar-pradesh-web-story.jpg"},
     
  ],
  "butler-palace-lucknow-uttar-pradesh-web-story": [
    {image: "/Image/01-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/02-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/03-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/04-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/05-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/06-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/07-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/08-butler-palace-lucknow-uttar-pradesh-web-story.jpg"},
    
     
  ],
  "dudhwa-national-park-uttar-pradesh-web-story": [
    {image: "/Image/01-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/02-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/03-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/04-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/05-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/06-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/07-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/08-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/09-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/10-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/11-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    {image: "/Image/12-dudhwa-national-park-uttar-pradesh-web-story.jpg"},
    
     
  ],
 "hampi-karnataka-web-story": [
    {image: "/Image/01-hampi-karnataka-web-story.jpg"},
    {image: "/Image/02-hampi-karnataka-web-story.jpg"},
    {image: "/Image/03-hampi-karnataka-web-story.jpg"},
    {image: "/Image/04-hampi-karnataka-web-story.jpg"},
    {image: "/Image/05-hampi-karnataka-web-story.jpg"},
    {image: "/Image/06-hampi-karnataka-web-story.jpg"},
    {image: "/Image/07-hampi-karnataka-web-story.jpg"},
    {image: "/Image/08-hampi-karnataka-web-story.jpg"},
    {image: "/Image/09-hampi-karnataka-web-story.jpg"},
    {image: "/Image/10-hampi-karnataka-web-story.jpg"},
    {image: "/Image/11-hampi-karnataka-web-story.jpg"},
    {image: "/Image/12-hampi-karnataka-web-story.jpg"},
    
     
  ], 
  "teele-wali-masjid-lucknow-uttar-pradesh-web-story": [
    {image: "/Image/01-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/02-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/03-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/04-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/05-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/06-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/07-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/08-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    {image: "/Image/09-teele-wali-masjid-lucknow-uttar-pradesh-web-story.jpg"},
    
     
  ],
  "national-chambal-wildlife-sanctuary-web-story": [
    {image: "/Image/01-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/02-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/03-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/04-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/05-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/06-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/07-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/08-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/09-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/10-national-chambal-wildlife-sanctuary-web-story.jpg"},
    {image: "/Image/11-national-chambal-wildlife-sanctuary-web-story.jpg"},
    
     
  ],
  "ajmer-rajasthan-web-story": [
    {image: "/Image/01-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/02-prithviraj-chauhan-smarak-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/03-khwaja-moinuddin-chisti-dargah-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/04-dhai-din-ka-jhopda-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/05-sone-ji-ki-nasiya-nareli-temple-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/06-mayo-college-akbari-fort-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/07-sweets-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/08-kishangarh-marble-yard-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/09-pushkar-lake-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/10-anasagar-baradari-daulat-bagh-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/11-varun-sagar-ajmer-rajasthan-web-story.jpg"},
    {image: "/Image/12-ajmer-rajasthan-web-story.jpg"},
    
     
  ],
  "jaipur-rajasthan-web-story": [
    {image: "/Image/01-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/02-hawa-mahal-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/03-amer-fort-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/04-patrika-gate-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/05-albert-hall-museum-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/06-nahargarh-fort-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/07-jal-mahal-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/08-jantar-mantar-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/09-city-palace-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/10-maniharon-ki-gali-lac-bangles-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/11-raj-kachori-daal-baati-of-rajasthan-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/12-art-craft-tradition-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/13-sweets-of-rajasthan-jaipur-rajasthan-web-story.jpg"},
    {image: "/Image/14-jaipur-rajasthan-web-story.jpg"},
    
     
  ],
  "kolkata-west-bengal-web-story": [
    {image: "/Image/01-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/02-howrah-bridge-hoogly-river-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/03-marigold-market-club-kachori-bhar-chai-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/04-maa-dakshineshwari-kali-temple-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/05-kumartuli-potter-quarter-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/06-tram-yellow-taxi-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/07-boi-para-indian-coffee-house-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/08-victoria-memorial-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/09-birla-planeterium-alipore-zoo-eco-park-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/10-eden-gardens-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/11-rasgulla-mishti-doi-sandesh-sweets-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/12-biswa-bangla-gate-restaurant-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/13-maa-durga-pooja-kolkata-west-bengal-web-story.jpg"},
    {image: "/Image/14-kolkata-west-bengal-web-story.jpg"},
    
     
  ],
  "udaipur-rajasthan-web-story": [
    {image: "/Image/01-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/02-city-palace-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/03-jagdish-temple-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/04-bagore-ki-haweli-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/05-jagat-niwas-palace-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/06-ambrai-ghat-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/07-fateh-sagar-lake-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/08-saheliyon-ki-bari-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/09-doodh-talai-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/10-sajjangarh-palace-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/11-shilpgram-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/12-ahar-cenotaphs-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/13-car-museum-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/14-bahubali-hills-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/15-hathi-pol-bada-bazaar-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/16-sweets-ghewar-kachori-dal-baati-udaipur-rajasthan-web-story.jpg"},
    {image: "/Image/17-udaipur-rajasthan-web-story.jpg"},
    
     
  ],
  "ghats-of-varanasi-uttar-pradesh": [
    {image: "/Image/01-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/02-assi-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/03-tulsi-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/04-kedar-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/05-harishchandra-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/06-dashashwamedh-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/07-man-mandir-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/08-manikarnika-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/09-scindia-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/10-lalita-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/11-adi-keshav-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/12-panchganga-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/13-namo-ghat-ghats-of-varanasi-uttar-pradesh.jpg"},
    {image: "/Image/14-ghats-of-varanasi-uttar-pradesh.jpg"},
    
     
  ],
  
};

const thumbnails = {
  "connaught-place-delhi": "/Image/connaught-place-delhi-01.jpg",

  "red-fort-delhi": "/Image/red-fort-delhi-01.jpg",

  "delhi-most-mysterious-places":
    "/Image/delhi-most-mysterious-places-01.jpg",

  "hazrat-nizamuddin-dargah-delhi":
    "/Image/hazrat-nizamuddin-dargah-delhi-01.jpg",

  "qutub-minar-delhi":
    "/Image/qutub-minar-delhi-01.png",

  "mahabodhi-temple-bodh-gaya-bihar":
    "/Image/mahabodhi-temple-bodh-gaya-bihar-01.jpg",

  "valley-of-flowers-trek-uttarakhand":
    "/Image/valley-of-flowers-trek-uttarakhand-01.jpg",

  "kedarkantha-trek-uttarakhand":
    "/Image/kedarkantha-trek-uttarakhand-01.jpg",

  // fixed slug
  "the-great-buddha-statue-bodh-gaya-bihar":
    "/Image/the-great-buddha-statue-bodh-gaya-bihar-01.png",

  "jama-masjid-delhi":
    "/Image/jama-masjid-delhi-01.jpg",

  "pench-national-park-safari-maharashtra":
    "/Image/pench-national-park-safari-maharashtra-01.jpg",

  "gawilgad-fort-amravati-maharashtra":
    "/Image/gawilgad-fort-amravati-maharashtra-01.jpg",

  "nawegaon-nagzira-tiger-researve-maharashtra":
    "/Image/nawegaon-nagzira-tiger-researve-maharashtra-01.jpg",

  "humayun-tomb-delhi":
    "/Image/humayun-tomb-delhi-travel-guide-01.jpg",

  "akshardham-temple-delhi":
    "/Image/akshardham-temple-delhi-travel-guide-01.jpg"
};

export default function Stories() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const slides = storiesData[slug] || [];
  const [index, setIndex] = useState(0);

  const domain = "https://yourdomain.com";

  // 🔥 FIRST VIDEO (for schema)
  const firstVideo = slides.find((item) => item.video);

  // 🔥 VIDEO SCHEMA
  const videoSchema =
    firstVideo && thumbnails[slug]
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: slug.replaceAll("-", " "),
          description: slug.replaceAll("-", " "),
          thumbnailUrl: domain + thumbnails[slug],
          uploadDate: "2026-04-10",
          contentUrl: domain + firstVideo.video,
        }
      : null;

  if (!slides.length) {
    return (
      <div className="h-screen flex items-center justify-center text-white bg-black">
        Story not found
      </div>
    );
  }

  const nextSlide = () => index < slides.length - 1 && setIndex(index + 1);
  const prevSlide = () => index > 0 && setIndex(index - 1);

  return (
    <>
      {/* 🔥 SEO FIX */}
      <Helmet>
        {videoSchema && (
          <script type="application/ld+json">
            {JSON.stringify(videoSchema)}
          </script>
        )}
      </Helmet>

      <div className="w-full h-screen flex items-center justify-center bg-black relative px-2 sm:px-4">

        {/* CLOSE */}
        <button
          onClick={() => navigate("/webstories")}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 bg-white w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow"
        >
          ✕
        </button>

        <div className="relative flex items-center justify-center w-full max-w-md">

          {/* LEFT */}
          <button
            onClick={prevSlide}
            className="absolute left-1 sm:-left-14 top-1/2 -translate-y-1/2 z-30 bg-white w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-md"
          >
            &#8249;
          </button>

          {/* FRAME */}
          <div className="relative w-full h-screen sm:w-[380px] sm:h-[680px] rounded-none sm:rounded-2xl overflow-hidden bg-black">

            {slides[index].video ? (
              <video
                src={slides[index].video}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={slides[index].image}
                alt="story"
                className="w-full h-full object-cover"
              />
            )}

            {/* PROGRESS */}
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 flex gap-1 z-20">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full ${
                    i <= index ? "bg-white" : "bg-white/30"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* RIGHT */}
          <button
            onClick={nextSlide}
            className="absolute right-1 sm:-right-14 top-1/2 -translate-y-1/2 z-30 bg-white w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-md"
          >
            &#8250;
          </button>

        </div>
      </div>
    </>
  );
}