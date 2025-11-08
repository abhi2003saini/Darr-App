import images from "../constant/Image/images";

export const data = [
  {
    id: '1',
    imagePath: images.hh,
    title: 'Where every stay feels like a',
    bigText: 'getaway!',
    para: 'Last minute offers on holiday homes',
  },
  {
    id: '2',
    imagePath: images.hh,
    title: 'Where every stay feels like a',
    bigText: 'getaway!',
    para: 'Last minute offers on holiday homes',
  },
  {
    id: '3',
    imagePath: images.hh,
    title: 'Where every stay feels like a',
    bigText: 'getaway!',
    para: 'Last minute offers on holiday homes',
  },
];

export const seconddata = [
  {
    id: 1,
    imagePath: images.pp,
    title: 'Riyadh',
    subtitle: '30,500 Properties',
  },
  {
    id: 2,
    imagePath: images.ffl,
    title: 'Jeddah',
    subtitle: '15,500 Properties',
  },
  {
    id: 3,
    imagePath: images.pp,
    title: 'Riyadh',
    subtitle: '30,500 Properties',
  },
];

export  const propertyTypes = [
    { label: 'All', icon: images.pools },
    {
      label: 'Villas & Appartments',
      icon: images.villas,
    },
    {
      label: 'Chalets & Resorts',
      icon: images.challet,
    },
    { label: 'Farms', icon: images.pools },
    { label: 'Camps', icon: images.camping },
  ];
 
  export const intro = [
    {
      id:1,
      imagePath:images.intro1,
    },{
      id:2,
      imagePath:images.intro2,
    },{
      id:3,
      imagePath:images.intro3,
    }
  ]

 export const Piedata = [
  {
    name: "Cleanliness",
    population: 21500000,
    color: "#FF3169",
    legendFontColor: "#7F7F7F",
    legendFontSize: 15
  },
  {
    name: "Accuracy",
    population: 2800000,
    color: "#FFA523",
    legendFontColor: "#7F7F7F",
    legendFontSize: 15
  },
  {
    name: "Check-in",
    population: 527612,
    color: "#00B4B0",
    legendFontColor: "#7F7F7F",
    legendFontSize: 15
  },
  {
    name: "Communication",
    population: 8538000,
    color: "#9F49A3",
    legendFontColor: "#7F7F7F",
    legendFontSize: 15
  },
  {
    name: "Location",
    population: 11920000,
    color: "#00A0CF",
    legendFontColor: "#7F7F7F",
    legendFontSize: 15
  }
]

export const facilitiesData = [
    {
        id: '1',
  
        title: " policyion policy", 
        options: [
            { id: 'a', name: 'Sofa Set'},
            { id: 'b', name: 'TV Area'},
        ],
    },
    {
        id: '2',
        title: 'House rules',
        options: [
            { id: 'a', name: 'Microwave'},
            { id: 'b', name: 'Fridge'},
        ],
    },
    {
        id: '3',
        title: 'Safety & property',
        options: [
            { id: 'a', name: 'Queen Bed'},
            { id: 'b', name: 'Wardrobe'},
        ],
    },
];
export const propertydata = [
  {
    id: '1',
    title: 'King Abdullah Economic',
    subtitle: 'Durrat Al Arous - Fun Beach...',
    imageSource: require('../assets/images/houseswim.png'), 
  },
  {
    id: '2',
    title: 'King Abdullah Economic',
    subtitle: 'Durrat Al Arous - Fun Beach...',
    imageSource: require('../assets/images/house2.png'), 
  },
  {
    id: '3',
    title: 'Another Great Property',
    subtitle: 'New City, Near the Park',
    imageSource: require('../assets/images/houseswim.png'), 
  },
  {
    id: '4',
    title: 'Modern Apartment',
    subtitle: 'Downtown Area',
    imageSource: require('../assets/images/houseswim.png'),
  },]
export  const Tripdata = [
    {
      id: '1',
      title: 'King Abdullah Economic City',
      subtitle: 'Room in apartment',
      image: require('../assets/images/houseswim.png'),
      dates: '13–18 Aug',
      guests: '4 guests',
      nights: '5 nights',
      status: 'Ongoing',
      price: '20000 SAR',
    },
    {
      id: '2',
      title: 'King Abdullah Economic City',
      subtitle: 'Room in apartment',
      image: require('../assets/images/house2.png'),
      dates: '13–18 Aug',
      guests: '4 guests',
      nights: '5 nights',
      status: 'Confirm',
      price: '20000 SAR',
    },
     {
      id: '3',
      title: 'King Abdullah Economic City',
      subtitle: 'Room in apartment',
      image: require('../assets/images/house3.png'),
      dates: '13–18 Aug',
      guests: '4 guests',
      nights: '5 nights',
      status: 'Completed',
      price: '20000 SAR',
    },
  ]

  
