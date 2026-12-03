const INSECTS = [
  {
    "name": "Polyphemus moth",
    "num": 1,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Night",
    "weathers": [
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Rain, Storm, Windy",
    "areas": [
      "Beach",
      "Town",
      "Lookout"
    ],
    "areaLabel": "Beach, Town, Lookout",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Little wood satyr butterfly",
    "num": 2,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Lake",
      "Woodlands"
    ],
    "areaLabel": "Garden Lane, Lake, Woodlands",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Lady beetle",
    "num": 3,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Garden Lane",
      "Town",
      "Lookout",
      "Hot Spring",
      "Deep Forest"
    ],
    "areaLabel": "Garden Lane, Town, Lookout, Hot Spring, Deep Forest",
    "rarity": "Common",
    "basePrice": 45
  },
  {
    "name": "Scarites beetle",
    "num": 4,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Garden Lane",
      "Woodlands",
      "Vineyard",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Woodlands, Vineyard, Forest",
    "rarity": "Common",
    "basePrice": 45
  },
  {
    "name": "Fly",
    "num": 5,
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Lake",
      "Woodlands",
      "Town",
      "Lookout",
      "Dump"
    ],
    "areaLabel": "Garden Lane, Beach, Lake, Woodlands, Town, Lookout, Dump",
    "rarity": "Common",
    "basePrice": 10
  },
  {
    "name": "Assam silk moth",
    "num": 6,
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonLabel": "Spring, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Windy",
    "areas": [
      "Garden Lane",
      "Lookout",
      "Vineyard",
      "Hot Spring",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Lookout, Vineyard, Hot Spring, Forest",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Soldier beetle",
    "num": 7,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Lake",
      "Woodlands",
      "Town",
      "Lookout",
      "Hot Spring"
    ],
    "areaLabel": "Garden Lane, Beach, Lake, Woodlands, Town, Lookout, Hot Spring",
    "rarity": "Common",
    "basePrice": 45
  },
  {
    "name": "Tiger swallowtail butterfly",
    "num": 8,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Woodlands",
      "Vineyard",
      "Hot Spring",
      "Forest"
    ],
    "areaLabel": "Woodlands, Vineyard, Hot Spring, Forest",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Janetta forester butterfly",
    "num": 9,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Vineyard",
      "Hot Spring",
      "Forest"
    ],
    "areaLabel": "Vineyard, Hot Spring, Forest",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Ground beetle",
    "num": 10,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy",
      "Snow",
      "Blizzard"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy, Snow, Blizzard",
    "areas": [
      "Garden Lane",
      "Lake",
      "Town",
      "Lookout",
      "Vineyard"
    ],
    "areaLabel": "Garden Lane, Lake, Town, Lookout, Vineyard",
    "rarity": "Common",
    "basePrice": 45
  },
  {
    "name": "Man-faced stink bug",
    "num": 11,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Lookout",
      "Forest",
      "Deep Forest"
    ],
    "areaLabel": "Lookout, Forest, Deep Forest",
    "rarity": "Common",
    "basePrice": 25
  },
  {
    "name": "Snail",
    "num": 12,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Rain, Storm, Windy",
    "areas": [
      "Beach",
      "Lake",
      "Woodlands",
      "Town",
      "Vineyard",
      "Forest"
    ],
    "areaLabel": "Beach, Lake, Woodlands, Town, Vineyard, Forest",
    "rarity": "Common",
    "basePrice": 20
  },
  {
    "name": "Cricket",
    "num": 13,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Rain",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Lake",
      "Woodlands",
      "Lookout",
      "Vineyard",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Beach, Lake, Woodlands, Lookout, Vineyard, Forest",
    "rarity": "Common",
    "basePrice": 25
  },
  {
    "name": "Wasp",
    "num": 14,
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "time": "All Day",
    "weathers": [
      "Sunny"
    ],
    "weatherLabel": "Sunny",
    "areas": [
      "Vineyard",
      "Hot Spring",
      "Forest"
    ],
    "areaLabel": "Vineyard, Hot Spring, Forest",
    "rarity": "Common",
    "basePrice": 65
  },
  {
    "name": "Moth",
    "num": 15,
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm"
    ],
    "weatherLabel": "Sunny, Rain, Storm",
    "areas": [
      "Garden Lane",
      "Town",
      "Vineyard",
      "Hot Spring"
    ],
    "areaLabel": "Garden Lane, Town, Vineyard, Hot Spring",
    "rarity": "Common",
    "basePrice": 30
  },
  {
    "name": "Pine sphinx",
    "num": 16,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Town",
      "Lookout",
      "Beach"
    ],
    "areaLabel": "Town, Lookout, Beach",
    "rarity": "Common",
    "basePrice": 20
  },
  {
    "name": "Saddleback",
    "num": 17,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Beach",
      "Lookout",
      "Forest"
    ],
    "areaLabel": "Beach, Lookout, Forest",
    "rarity": "Common",
    "basePrice": 20
  },
  {
    "name": "Gulf fritillary",
    "num": 18,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Woodlands",
      "Lookout",
      "Vineyard"
    ],
    "areaLabel": "Garden Lane, Woodlands, Lookout, Vineyard",
    "rarity": "Common",
    "basePrice": 20
  },
  {
    "name": "Red admiral",
    "num": 19,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Windy",
    "areas": [
      "Garden Lane",
      "Forest",
      "Vineyard"
    ],
    "areaLabel": "Garden Lane, Forest, Vineyard",
    "rarity": "Common",
    "basePrice": 20
  },
  {
    "name": "Banded woollybear",
    "num": 20,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Windy",
      "Snow",
      "Blizzard"
    ],
    "weatherLabel": "Sunny, Windy, Snow, Blizzard",
    "areas": [
      "Lake",
      "Woodlands",
      "Town",
      "Lookout"
    ],
    "areaLabel": "Lake, Woodlands, Town, Lookout",
    "rarity": "Common",
    "basePrice": 20
  },
  {
    "name": "Harpalus beetle",
    "num": 21,
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonLabel": "Spring, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Town",
      "Lookout",
      "Forest",
      "Vineyard",
      "Hot Spring"
    ],
    "areaLabel": "Town, Lookout, Forest, Vineyard, Hot Spring",
    "rarity": "Uncommon",
    "basePrice": 100
  },
  {
    "name": "Firefly",
    "num": 22,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Night",
    "weathers": [
      "Sunny"
    ],
    "weatherLabel": "Sunny",
    "areas": [
      "Garden Lane",
      "Lake",
      "Woodlands",
      "Forest",
      "Deep Forest"
    ],
    "areaLabel": "Garden Lane, Lake, Woodlands, Forest, Deep Forest",
    "rarity": "Uncommon",
    "basePrice": 155
  },
  {
    "name": "Pipevine swallowtail butterfly",
    "num": 23,
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Lake",
      "Woodlands",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Lake, Woodlands, Forest",
    "rarity": "Uncommon",
    "basePrice": 75
  },
  {
    "name": "Puss moth",
    "num": 24,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Lake",
      "Forest",
      "Vineyard",
      "Hot Spring"
    ],
    "areaLabel": "Lake, Forest, Vineyard, Hot Spring",
    "rarity": "Uncommon",
    "basePrice": 75
  },
  {
    "name": "Violin beetle",
    "num": 25,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Woodlands",
      "Forest",
      "Vineyard"
    ],
    "areaLabel": "Woodlands, Forest, Vineyard",
    "rarity": "Uncommon",
    "basePrice": 100
  },
  {
    "name": "Dragonfly",
    "num": 26,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Beach",
      "Lake",
      "Town"
    ],
    "areaLabel": "Beach, Lake, Town",
    "rarity": "Uncommon",
    "basePrice": 155
  },
  {
    "name": "Praying mantis",
    "num": 27,
    "seasons": [
      "Spring",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Fall, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Beach, Forest",
    "rarity": "Uncommon",
    "basePrice": 55
  },
  {
    "name": "Grasshopper",
    "num": 28,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy",
      "Snow",
      "Blizzard"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy, Snow, Blizzard",
    "areas": [
      "Garden Lane",
      "Beach",
      "Lake",
      "Woodlands",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Beach, Lake, Woodlands, Forest",
    "rarity": "Uncommon",
    "basePrice": 55
  },
  {
    "name": "Leaf beetle",
    "num": 29,
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonLabel": "Spring, Winter",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Forest",
      "Vineyard",
      "Hot Spring",
      "Deep Forest"
    ],
    "areaLabel": "Forest, Vineyard, Hot Spring, Deep Forest",
    "rarity": "Uncommon",
    "basePrice": 100
  },
  {
    "name": "Centipede",
    "num": 30,
    "seasons": [
      "Spring",
      "Summer",
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Spring, Summer, Fall, Winter",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Woodlands",
      "Town",
      "Forest",
      "Vineyard"
    ],
    "areaLabel": "Garden Lane, Beach, Woodlands, Town, Forest, Vineyard",
    "rarity": "Uncommon",
    "basePrice": 50
  },
  {
    "name": "Striped garden caterpillar",
    "num": 31,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Hot Spring"
    ],
    "areaLabel": "Garden Lane, Beach, Hot Spring",
    "rarity": "Uncommon",
    "basePrice": 50
  },
  {
    "name": "Hickory horned devil",
    "num": 32,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm"
    ],
    "weatherLabel": "Sunny, Rain, Storm",
    "areas": [
      "Woodlands",
      "Lookout",
      "Forest"
    ],
    "areaLabel": "Woodlands, Lookout, Forest",
    "rarity": "Uncommon",
    "basePrice": 50
  },
  {
    "name": "Western tiger swallowtail",
    "num": 33,
    "seasons": [
      "Summer",
      "Winter"
    ],
    "seasonLabel": "Summer, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm"
    ],
    "weatherLabel": "Sunny, Rain, Storm",
    "areas": [
      "Garden Lane",
      "Lake",
      "Town",
      "Hot Spring"
    ],
    "areaLabel": "Garden Lane, Lake, Town, Hot Spring",
    "rarity": "Uncommon",
    "basePrice": 50
  },
  {
    "name": "Olivewing butterfly",
    "num": 34,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Lake",
      "Woodlands",
      "Forest",
      "Deep Forest"
    ],
    "areaLabel": "Lake, Woodlands, Forest, Deep Forest",
    "rarity": "Uncommon",
    "basePrice": 75
  },
  {
    "name": "Ghost mantis",
    "num": 35,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Forest"
    ],
    "areaLabel": "Garden Lane, Forest",
    "rarity": "Rare",
    "basePrice": 120
  },
  {
    "name": "Tiger beetle",
    "num": 36,
    "seasons": [
      "Spring"
    ],
    "seasonLabel": "Spring",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Lake",
      "Woodlands",
      "Lookout",
      "Town"
    ],
    "areaLabel": "Garden Lane, Beach, Lake, Woodlands, Lookout, Town",
    "rarity": "Rare",
    "basePrice": 220
  },
  {
    "name": "Yucca moth",
    "num": 37,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Beach",
      "Town",
      "Hot Spring"
    ],
    "areaLabel": "Beach, Town, Hot Spring",
    "rarity": "Rare",
    "basePrice": 165
  },
  {
    "name": "Widow spider",
    "num": 38,
    "seasons": [
      "Spring",
      "Fall"
    ],
    "seasonLabel": "Spring, Fall",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Beach",
      "Woodlands",
      "Town",
      "Lookout"
    ],
    "areaLabel": "Beach, Woodlands, Town, Lookout",
    "rarity": "Rare",
    "basePrice": 55
  },
  {
    "name": "Rove beetle",
    "num": 39,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm"
    ],
    "weatherLabel": "Sunny, Rain, Storm",
    "areas": [
      "Garden Lane",
      "Vineyard"
    ],
    "areaLabel": "Garden Lane, Vineyard",
    "rarity": "Rare",
    "basePrice": 220
  },
  {
    "name": "Spicebush swallowtail butterfly",
    "num": 40,
    "seasons": [
      "Spring",
      "Winter"
    ],
    "seasonLabel": "Spring, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Woodlands"
    ],
    "areaLabel": "Garden Lane, Beach, Woodlands",
    "rarity": "Rare",
    "basePrice": 165
  },
  {
    "name": "Cecropia caterpillar",
    "num": 41,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Garden Lane",
      "Lake",
      "Lookout",
      "Forest",
      "Vineyard"
    ],
    "areaLabel": "Garden Lane, Lake, Lookout, Forest, Vineyard",
    "rarity": "Rare",
    "basePrice": 110
  },
  {
    "name": "Maple leafcutter moth",
    "num": 42,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Windy",
    "areas": [
      "Garden Lane",
      "Beach",
      "Lake",
      "Woodlands"
    ],
    "areaLabel": "Garden Lane, Beach, Lake, Woodlands",
    "rarity": "Rare",
    "basePrice": 165
  },
  {
    "name": "Magnolia green jumper",
    "num": 43,
    "seasons": [
      "Spring",
      "Summer"
    ],
    "seasonLabel": "Spring, Summer",
    "time": "All Day",
    "weathers": [
      "Rain",
      "Storm"
    ],
    "weatherLabel": "Rain, Storm",
    "areas": [
      "Lake",
      "Forest"
    ],
    "areaLabel": "Lake, Forest",
    "rarity": "Rare",
    "basePrice": 120
  },
  {
    "name": "Luna moth",
    "num": 44,
    "seasons": [
      "Spring",
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Spring, Summer, Fall",
    "time": "All Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Town",
      "Forest",
      "Deep Forest"
    ],
    "areaLabel": "Town, Forest, Deep Forest",
    "rarity": "Rare",
    "basePrice": 165
  },
  {
    "name": "Eastern black swallowtail",
    "num": 45,
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "time": "Night",
    "weathers": [
      "Rain",
      "Storm"
    ],
    "weatherLabel": "Rain, Storm",
    "areas": [
      "Beach",
      "Lake",
      "Lookout",
      "Forest",
      "Hot Spring"
    ],
    "areaLabel": "Beach, Lake, Lookout, Forest, Hot Spring",
    "rarity": "Rare",
    "basePrice": 110
  },
  {
    "name": "Wolf spider",
    "num": 46,
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Rain",
      "Storm",
      "Windy"
    ],
    "weatherLabel": "Sunny, Rain, Storm, Windy",
    "areas": [
      "Forest",
      "Vineyard",
      "Hot Spring"
    ],
    "areaLabel": "Forest, Vineyard, Hot Spring",
    "rarity": "Super Rare",
    "basePrice": 230
  },
  {
    "name": "Orchid mantis",
    "num": 47,
    "seasons": [
      "Summer",
      "Fall"
    ],
    "seasonLabel": "Summer, Fall",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Garden Lane",
      "Forest",
      "Deep Forest"
    ],
    "areaLabel": "Garden Lane, Forest, Deep Forest",
    "rarity": "Super Rare",
    "basePrice": 230
  },
  {
    "name": "Atlas moth",
    "num": 48,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "Night",
    "weathers": [
      "Sunny",
      "Windy"
    ],
    "weatherLabel": "Sunny, Windy",
    "areas": [
      "Forest"
    ],
    "areaLabel": "Forest",
    "rarity": "Super Rare",
    "basePrice": 315
  },
  {
    "name": "Monarch caterpillar",
    "num": 49,
    "seasons": [
      "Fall",
      "Winter"
    ],
    "seasonLabel": "Fall, Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain",
      "Windy",
      "Snow"
    ],
    "weatherLabel": "Sunny, Rain, Windy, Snow",
    "areas": [
      "Garden Lane",
      "Beach",
      "Woodlands"
    ],
    "areaLabel": "Garden Lane, Beach, Woodlands",
    "rarity": "Super Rare",
    "basePrice": 210
  },
  {
    "name": "Birdwing butterfly",
    "num": 50,
    "seasons": [
      "Winter"
    ],
    "seasonLabel": "Winter",
    "time": "Day",
    "weathers": [
      "Sunny",
      "Rain"
    ],
    "weatherLabel": "Sunny, Rain",
    "areas": [
      "Lookout",
      "Forest"
    ],
    "areaLabel": "Lookout, Forest",
    "rarity": "Super Rare",
    "basePrice": 315
  },
  {
    "name": "Blue morpho butterfly",
    "num": 51,
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "time": "Day",
    "weathers": [
      "Windy"
    ],
    "weatherLabel": "Windy",
    "areas": [
      "Lake",
      "Forest"
    ],
    "areaLabel": "Lake, Forest",
    "rarity": "Legendary",
    "basePrice": 625
  },
  {
    "name": "Crowned hairstreak butterfly",
    "num": 52,
    "seasons": [
      "Summer"
    ],
    "seasonLabel": "Summer",
    "time": "All Day",
    "weathers": [
      "Sunny"
    ],
    "weatherLabel": "Sunny",
    "areas": [
      "Beach",
      "Forest"
    ],
    "areaLabel": "Beach, Forest",
    "rarity": "Legendary",
    "basePrice": 625
  },
  {
    "name": "Tarantula",
    "num": 53,
    "seasons": [
      "Fall"
    ],
    "seasonLabel": "Fall",
    "time": "Night",
    "weathers": [
      "Sunny"
    ],
    "weatherLabel": "Sunny",
    "areas": [
      "Beach",
      "Town"
    ],
    "areaLabel": "Beach, Town",
    "rarity": "Legendary",
    "basePrice": 460
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = INSECTS;
}
