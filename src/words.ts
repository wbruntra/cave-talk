const WORDS = {
  modern: ["smartphone","refrigerator","airplane","television","microwave","elevator","bicycle","computer","helicopter","vacuum cleaner","headphones","skateboard","escalator","calculator","internet","traffic light","dishwasher","toaster","photograph","submarine","motorcycle","keyboard","printer","microphone","snowboard","parachute","ambulance","video game","laptop","selfie","battery","charger","remote control","washing machine","air conditioner","electric car","text message","wifi","drone","podcast"],
  food: ["pizza","spaghetti","chocolate","banana","hamburger","sandwich","pancake","lasagna","popcorn","watermelon","broccoli","avocado","cereal","burrito","ice cream","tomato","potato","cucumber","lemonade","pineapple","cinnamon","mayonnaise","yogurt","cupcake","lollipop","pretzel","spinach","sausage","omelet","doughnut","cheeseburger","mushroom","strawberry","blueberry","marshmallow","tortilla","meatball","peanut butter","french fries","apple pie"],
  animals: ["elephant","giraffe","penguin","kangaroo","octopus","crocodile","butterfly","dolphin","flamingo","rhinoceros","hippopotamus","gorilla","porcupine","squirrel","chameleon","dinosaur","mosquito","scorpion","peacock","armadillo","platypus","woodpecker","caterpillar","hedgehog","alligator","cheetah","zebra","tiger","panda","koala","parrot","turtle","lobster","jellyfish","seahorse","vulture","buffalo","woolly mammoth","saber-tooth tiger","pterodactyl"],
  jobs: ["doctor","teacher","firefighter","astronaut","plumber","electrician","dentist","lawyer","farmer","mechanic","pilot","carpenter","detective","librarian","magician","scientist","photographer","bartender","babysitter","accountant","veterinarian","lifeguard","politician","cashier","architect","waiter","janitor","barber","journalist","actor","dancer","singer","police officer","mailman","bodyguard","referee","tour guide"],
  places: ["library","hospital","museum","volcano","island","playground","cemetery","lighthouse","waterfall","castle","desert","jungle","stadium","bakery","pyramid","aquarium","campground","skyscraper","rainforest","farmhouse","parking lot","theater","laundromat","airport","bathroom","basement","attic","supermarket","gas station","restaurant","swimming pool","canyon","glacier","tunnel","harbor","apartment","gym","zoo"],
  things: ["umbrella","pillow","candle","mirror","scissors","ladder","hammock","backpack","telescope","compass","balloon","trophy","lantern","blanket","envelope","thermometer","calendar","suitcase","wheelbarrow","toothbrush","sunglasses","handcuffs","treasure map","fireworks","chandelier","magnet","lightbulb","doorbell","flashlight","bandage","shopping cart","birthday cake","cactus","wallet","hairbrush","bookshelf","staircase","paintbrush","stapler","jigsaw puzzle","rocking chair","fishing rod","hourglass","boomerang","anchor","remote","bathtub","umbrella stand"],
  fun: ["pirate","vampire","zombie","wizard","mermaid","unicorn","superhero","robot","dragon","snowman","scarecrow","birthday","vacation","Halloween","Christmas","wedding","karate","trampoline","roller coaster","alien","cowboy","ninja","princess","knight","werewolf","circus","parade","picnic","campfire","sleepover","hide and seek","tug of war","fortune teller","time machine","bubble gum","haunted house","snowball fight","karaoke"],
} as const;

export type WordText = (typeof WORDS)[keyof typeof WORDS][number];

export type Category = "all" | keyof typeof WORDS;

export const CATEGORIES: [Category, string][] = [
  ["all", "All"],
  ["modern", "Modern"],
  ["food", "Food"],
  ["animals", "Animals"],
  ["jobs", "Jobs"],
  ["places", "Places"],
  ["things", "Things"],
  ["fun", "Fun"],
];

export function wordsFor(category: Category): readonly WordText[] {
  if (category !== "all") return WORDS[category];
  return [...new Set(Object.values(WORDS).flat())];
}
